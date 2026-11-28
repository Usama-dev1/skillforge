import { describe, expect, it } from "vitest";
import { parseItemFromRawMarkdown, sanitizeCurriculumItem } from "@/features/curriculum/services/parseItemMarkdown";

const SAMPLE_PRACTICE = `---
id: sample-practice
title: Sample Practice
slug: practice
type: practice
order: 1
---

## Drill 1 - Output Check
kind: predict
language: javascript
What does this log?

\`\`\`js title="script.js"
console.log(2 + 3);
\`\`\`

### Hints
- Add the numbers.

### Expected Output
\`5\`

### Explanation
2 + 3 evaluates to 5.
`;

describe("parsePracticeDrills & sanitization", () => {
  it("parses predict drills and strips expectedOutput + explanation for client", () => {
    const raw = parseItemFromRawMarkdown(SAMPLE_PRACTICE, "sample.md", "practice");
    expect(raw.type).toBe("practice");

    const safe = sanitizeCurriculumItem(raw);
    if (safe.type !== "practice") throw new Error("Expected practice item");

    expect(safe.drills).toHaveLength(1);
    expect(safe.drills[0].kind).toBe("predict");
    expect("expectedOutput" in safe.drills[0]).toBe(false);
    expect("explanation" in safe.drills[0]).toBe(false);
  });
});
