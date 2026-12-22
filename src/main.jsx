/**
 * Starts the browser application and records safe lifecycle and error events.
 * This static site has no server-side startup or dependency connections.
 */
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { createLogger, startupConfigSummary } from "./lib/logger.js";
import "./styles.css";

const logger = createLogger("browser");

/**
 * Reports an uncaught browser exception without logging raw page payloads.
 * @param {ErrorEvent} event Browser error event.
 */
function reportBrowserError(event) {
  logger.error("uncaught-browser-error", "An uncaught browser error occurred", {
    error: event.error,
    filename: event.filename,
    line: event.lineno,
    column: event.colno,
    route: window.location.pathname,
  });
}

/**
 * Reports an unhandled promise rejection with centrally redacted error details.
 * @param {PromiseRejectionEvent} event Browser rejection event.
 */
function reportUnhandledRejection(event) {
  logger.error(
    "unhandled-promise-rejection",
    "An unhandled promise rejection occurred",
    {
      reason:
        event.reason instanceof Error ? event.reason : String(event.reason),
      route: window.location.pathname,
    },
  );
}

/**
 * Records a best-effort page shutdown event for browser diagnostics.
 */
function reportPageHide() {
  logger.info("page-shutdown", "The portfolio page is leaving the foreground", {
    route: window.location.pathname,
  });
}

window.addEventListener("error", reportBrowserError);
window.addEventListener("unhandledrejection", reportUnhandledRejection);
window.addEventListener("pagehide", reportPageHide);

logger.info(
  "startup-config-loaded",
  "Safe static-site startup configuration loaded",
  startupConfigSummary(),
);

const rootElement = document.getElementById("root");

if (!rootElement) {
  logger.error("root-element-missing", "The application root element is missing");
  throw new Error('Unable to start the portfolio: missing "#root" element.');
}

logger.info("application-render-started", "Rendering the portfolio application");
createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
logger.info("application-ready", "The portfolio application is ready");
