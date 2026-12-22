/**
 * Provides structured, centrally redacted browser logs for the static portfolio.
 * Records are JSON lines with UTC timestamps and stable application/module context.
 */
const applicationName = "ranul-portfolio";
const sensitiveFieldPattern =
  /authorization|cookie|password|token|secret|credential|api[-_]?key/i;
const allowedEnvironments = new Set(["development", "production", "test"]);

/**
 * Removes common credential forms from arbitrary text before it is logged.
 * @param {string} value Input text.
 * @returns {string} Text with bearer credentials, secret assignments, and URL userinfo redacted.
 */
function redactText(value) {
  return value
    .replace(/\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi, "Bearer [REDACTED]")
    .replace(
      /\b((?:access[_-]?token|refresh[_-]?token|api[_-]?key|secret|password|authorization|cookie)\s*[:=]\s*)("[^"]*"|'[^']*'|[^\s,;]+)/gi,
      "$1[REDACTED]",
    )
    .replace(/\b(https?:\/\/)[^\s/@:]+:[^\s/@]+@/gi, "$1[REDACTED]@");
}

/**
 * Converts errors to useful, centrally redacted structured log details.
 * @param {Error} error Error to serialize.
 * @returns {{ name: string, message: string, stack?: string }} Safe error summary.
 */
function serializeError(error) {
  const result = {
    name: redactText(error.name),
    message: redactText(error.message),
  };

  if (error.stack) {
    result.stack = redactText(error.stack);
  }

  return result;
}

/**
 * Recursively sanitizes structured metadata, including nested secrets and cycles.
 * @param {*} value Metadata value.
 * @param {string} key Current object key.
 * @param {WeakSet<object>} seen Objects already visited in this traversal.
 * @returns {*} JSON-safe value with sensitive fields redacted.
 */
function sanitizeValue(value, key, seen) {
  if (sensitiveFieldPattern.test(key)) {
    return "[REDACTED]";
  }

  if (typeof value === "string") {
    return redactText(value);
  }

  if (value === null || typeof value !== "object") {
    return value;
  }

  if (value instanceof Error) {
    return serializeError(value);
  }

  if (seen.has(value)) {
    return "[Circular]";
  }

  seen.add(value);
  const sanitized =
    value instanceof Array
      ? value.map((item) => sanitizeValue(item, "", seen))
      : Object.fromEntries(
          Object.entries(value).map(([field, nestedValue]) => [
            field,
            sanitizeValue(nestedValue, field, seen),
          ]),
        );
  seen.delete(value);
  return sanitized;
}

/**
 * Creates a module-scoped logger that writes structured JSON records to console.
 * @param {string} moduleName Stable component or module identifier.
 * @returns {{ debug: Function, info: Function, warn: Function, error: Function }} Logger methods.
 * @throws {TypeError} If the module name is blank or not a string.
 */
export function createLogger(moduleName) {
  if (typeof moduleName !== "string" || moduleName.trim() === "") {
    throw new TypeError("A non-empty logger module name is required.");
  }

  /**
   * Writes one JSON log record with sanitized context and metadata.
   * @param {"debug"|"info"|"warn"|"error"} level Severity of the record.
   * @param {string} event Stable operation or event name.
   * @param {string} message Human-readable description.
   * @param {object} metadata Safe operational context.
   */
  function write(level, event, message, metadata = {}) {
    const record = {
      timestamp: new Date().toISOString(),
      level,
      service: applicationName,
      module: moduleName.trim(),
      event: redactText(String(event)),
      message: redactText(String(message)),
      metadata: sanitizeValue(metadata, "", new WeakSet()),
    };

    console[level](JSON.stringify(record));
  }

  return Object.freeze({
    debug: (event, message, metadata) => write("debug", event, message, metadata),
    info: (event, message, metadata) => write("info", event, message, metadata),
    warn: (event, message, metadata) => write("warn", event, message, metadata),
    error: (event, message, metadata) => write("error", event, message, metadata),
  });
}

/**
 * Builds an allow-listed startup summary that cannot expose environment secrets.
 * @param {string} environment Build environment name.
 * @returns {{ service: string, environment: string, runtime: string, hosting: string }} Safe startup diagnostics.
 */
export function startupConfigSummary(
  environment = import.meta.env?.MODE ?? "production",
) {
  const normalizedEnvironment = allowedEnvironments.has(environment)
    ? environment
    : "unknown";

  return {
    service: applicationName,
    environment: normalizedEnvironment,
    runtime: "browser",
    hosting: "static",
  };
}
