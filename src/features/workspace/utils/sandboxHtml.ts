import type { ChallengeFiles, CurriculumTest } from "@/features/curriculum/types";
import type { SandboxMode } from "../types";

function escapeClosingScript(code: string): string {
  return code.replace(/<\/script>/gi, "<\\/script>");
}

// WHY: building a self-contained srcDoc lets us run user HTML/CSS/JS inside a
// sandboxed iframe (without allow-same-origin) so user code can never touch the
// parent app's DOM, cookies, or localStorage.
export function buildSandboxHtml(
  files: ChallengeFiles,
  tests: CurriculumTest[],
  mode: SandboxMode = "test",
): string {
  const html = files["index.html"] ?? "";
  const css = files["styles.css"] ?? "";
  const js = escapeClosingScript(files["script.js"] ?? "");
  const serializedTests = mode === "test" ? JSON.stringify(tests) : "[]";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>${css}</style>
</head>
<body>
  ${html}
  <script>
    (function () {
      function post(payload) { window.parent.postMessage(payload, "*"); }
      ["log", "warn", "error"].forEach(function (level) {
        var orig = console[level];
        console[level] = function () {
          var msg = Array.prototype.slice.call(arguments).map(function (a) {
            return typeof a === "object" ? JSON.stringify(a) : String(a);
          }).join(" ");
          post({ type: "CONSOLE", level: level, message: msg });
          if (orig) orig.apply(console, arguments);
        };
      });
      function assert(condition, message) {
        if (!condition) throw new Error(message || "Assertion failed");
      }
      try {
        ${js}
        if ("${mode}" === "test") {
          var tests = ${serializedTests};
          var results = tests.map(function (t) {
            var started = performance.now();
            try {
              eval(t.code);
              return { text: t.text, passed: true, durationMs: Math.round(performance.now() - started) };
            } catch (err) {
              return {
                text: t.text,
                passed: false,
                error: String(err && err.message ? err.message : err),
                durationMs: Math.round(performance.now() - started)
              };
            }
          });
          post({ type: "TEST_RESULTS", results: results });
        }
      } catch (err) {
        post({ type: "CONSOLE", level: "error", message: String(err && err.message ? err.message : err) });
        if ("${mode}" === "test") {
          var errMsg = String(err && err.message ? err.message : err);
          var failResults = (${serializedTests}).map(function (t) {
            return { text: t.text, passed: false, error: errMsg, durationMs: 0 };
          });
          post({ type: "TEST_RESULTS", results: failResults });
        }
      }
    })();
  </script>
</body>
</html>`;
}
