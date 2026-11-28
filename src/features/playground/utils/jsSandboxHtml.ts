function escapeClosingScript(code: string): string {
  return code.replace(/<\/script>/gi, "<\\/script>");
}

// WHY: runs user JS inside a sandbox="allow-scripts" iframe (no allow-same-origin)
// so code can never access parent DOM, cookies, or localStorage, while postMessage
// streams console output, async errors, and execution duration back cleanly.
export function buildJsSandboxHtml(code: string, runId: number): string {
  const safeCode = escapeClosingScript(code);

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /></head>
<body>
  <script>
    (function () {
      var runId = ${runId};
      var started = performance.now();
      function post(payload) { window.parent.postMessage(Object.assign({ runId: runId }, payload), "*"); }
      function formatArg(val) {
        if (val instanceof Error) return val.name + ": " + val.message;
        if (typeof val === "object" && val !== null) {
          try { return JSON.stringify(val, null, 2); } catch (_) { return String(val); }
        }
        return String(val);
      }
      ["log", "info", "warn", "error"].forEach(function (level) {
        var orig = console[level];
        console[level] = function () {
          var parts = Array.prototype.slice.call(arguments).map(formatArg);
          post({ type: "PG_LOG", level: level, message: parts.join(" ") });
          if (orig) orig.apply(console, arguments);
        };
      });
      window.addEventListener("error", function (e) {
        post({ type: "PG_LOG", level: "error", message: e.message || "Runtime error" });
      });
      window.addEventListener("unhandledrejection", function (e) {
        var reason = e.reason instanceof Error ? e.reason.message : String(e.reason);
        post({ type: "PG_LOG", level: "error", message: "Unhandled Promise rejection: " + reason });
      });
      Promise.resolve()
        .then(function () {
          return (async function () {
            ${safeCode}
          })();
        })
        .then(function () {
          setTimeout(function () {
            post({ type: "PG_DONE", ok: true, durationMs: Math.round(performance.now() - started) });
          }, 220);
        })
        .catch(function (err) {
          post({ type: "PG_LOG", level: "error", message: formatArg(err) });
          post({ type: "PG_DONE", ok: false, durationMs: Math.round(performance.now() - started) });
        });
    })();
  </script>
</body>
</html>`;
}
