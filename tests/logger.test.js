/**
 * Verifies the browser logger's structured record, startup allow-list, and redaction contract.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { createLogger, startupConfigSummary } from "../src/lib/logger.js";

/**
 * Captures a single structured console record emitted by the supplied operation.
 * @param {"debug"|"info"|"warn"|"error"} level Console severity to capture.
 * @param {Function} operation Operation that emits one logger record.
 * @returns {object} Parsed JSON log record.
 */
function captureRecord(level, operation) {
  let record;
  const original = console[level];

  console[level] = (line) => {
    record = JSON.parse(line);
  };

  try {
    operation();
  } finally {
    console[level] = original;
  }

  return record;
}

test("records include timestamp, severity, service, module, event, and metadata", () => {
  const logger = createLogger("tests");
  const record = captureRecord("info", () => {
    logger.info("render-complete", "Portfolio rendered", { route: "/" });
  });

  assert.match(record.timestamp, /^\d{4}-\d{2}-\d{2}T.*Z$/);
  assert.equal(record.level, "info");
  assert.equal(record.service, "ranul-portfolio");
  assert.equal(record.module, "tests");
  assert.equal(record.event, "render-complete");
  assert.equal(record.message, "Portfolio rendered");
  assert.deepEqual(record.metadata, { route: "/" });
});

test("startup diagnostics contain only allow-listed, non-secret fields", () => {
  const summary = startupConfigSummary("production");

  assert.deepEqual(summary, {
    service: "ranul-portfolio",
    environment: "production",
    runtime: "browser",
    hosting: "static",
  });
  assert.equal(JSON.stringify(summary).includes("token"), false);
  assert.equal(JSON.stringify(summary).includes("secret"), false);
  assert.equal(startupConfigSummary("unexpected").environment, "unknown");
});

test("nested secrets and error details are redacted without losing useful context", () => {
  const logger = createLogger("tests");
  const error = new Error("Request failed: Authorization: Bearer abc123");
  const record = captureRecord("error", () => {
    logger.error("request-failed", "A request failed", {
      error,
      credentials: { password: "private-value" },
      endpoint: "https://user:pass@example.com/api",
      details: {
        api_key: "nested-secret",
        note: "password=inline-secret",
      },
    });
  });

  assert.equal(record.metadata.error.name, "Error");
  assert.match(record.metadata.error.message, /Request failed: Authorization/);
  assert.match(record.metadata.error.message, /\[REDACTED\]/);
  assert.equal(record.metadata.credentials, "[REDACTED]");
  assert.equal(
    record.metadata.endpoint,
    "https://[REDACTED]@example.com/api",
  );
  assert.equal(record.metadata.details.api_key, "[REDACTED]");
  assert.equal(record.metadata.details.note, "password=[REDACTED]");
  assert.doesNotMatch(
    JSON.stringify(record),
    /abc123|private-value|user:pass|nested-secret|inline-secret/,
  );
});

test("cyclic metadata is serialized safely", () => {
  const logger = createLogger("tests");
  const metadata = {};
  metadata.self = metadata;

  const record = captureRecord("warn", () => {
    logger.warn("diagnostic", "Cyclic context", metadata);
  });

  assert.deepEqual(record.metadata, { self: "[Circular]" });
});

test("logger rejects a blank module name", () => {
  assert.throws(() => createLogger(" "), {
    name: "TypeError",
    message: "A non-empty logger module name is required.",
  });
});
