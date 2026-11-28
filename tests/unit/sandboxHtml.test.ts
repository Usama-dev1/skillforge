import { describe, expect, it } from "vitest";
import { buildSandboxHtml } from "@/features/workspace/utils/sandboxHtml";

describe("buildSandboxHtml", () => {
  it("injects html, css, js, and serialized tests into an isolated document", () => {
    const doc = buildSandboxHtml(
      {
        "index.html": "<h1>CatPhotoApp</h1>",
        "styles.css": "h1 { color: red; }",
        "script.js": "console.log('ready');",
      },
      [{ text: "Has h1", code: "assert(document.querySelector('h1') !== null, 'Missing h1');" }],
    );

    expect(doc).toContain("<h1>CatPhotoApp</h1>");
    expect(doc).toContain("<style>h1 { color: red; }</style>");
    expect(doc).toContain("console.log('ready');");
    expect(doc).toContain('"text":"Has h1"');
    expect(doc).toContain('window.parent.postMessage');
  });

  it("escapes closing script tags inside user javascript", () => {
    const doc = buildSandboxHtml(
      { "script.js": "const s = '</script>';" },
      [],
    );

    expect(doc).toContain("<\\/script>");
  });

  it("skips test execution in preview mode and includes durationMs in test mode", () => {
    const previewDoc = buildSandboxHtml({ "index.html": "<p>Hi</p>" }, [{ text: "T1", code: "assert(true)" }], "preview");
    const testDoc = buildSandboxHtml({ "index.html": "<p>Hi</p>" }, [{ text: "T1", code: "assert(true)" }], "test");

    expect(previewDoc).toContain('if ("preview" !== "test") return;');
    expect(testDoc).toContain("durationMs");
  });
});
