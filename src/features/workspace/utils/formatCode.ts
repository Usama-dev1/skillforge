// WHY: lightweight deterministic formatter avoids heavy parser bundles while
// keeping learner HTML, CSS, and JS tidy inside CodeMirror.
export function formatCodeSnippet(code: string, fileName: string): string {
  const normalized = code.replace(/\r\n/g, "\n").trim();
  if (!normalized) return "";

  if (fileName.endsWith(".css")) {
    return normalized
      .replace(/\{\s*/g, " {\n  ")
      .replace(/;\s*/g, ";\n  ")
      .replace(/\s*\}/g, "\n}\n")
      .replace(/  \n\}/g, "}")
      .trim() + "\n";
  }

  const lines = normalized.split("\n").map((line) => line.trimEnd());
  let indent = 0;
  const formatted: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      formatted.push("");
      continue;
    }
    const closes = line.startsWith("}") || /^<\//.test(line);
    if (closes) indent = Math.max(0, indent - 1);
    formatted.push(`${"  ".repeat(indent)}${line}`);
    const opensBlock = line.endsWith("{");
    const opensTag = /^<[a-zA-Z][^>]*>$/.test(line) && !/^<(meta|link|img|br|hr|input|!DOCTYPE)/i.test(line) && !line.includes("</");
    if (opensBlock || opensTag) indent += 1;
  }

  return formatted.join("\n") + "\n";
}
