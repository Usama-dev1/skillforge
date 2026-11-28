# Markdown Curriculum Schema Specification

All courses, workshops, labs, and MCQ quizzes live in `content/curriculum/` as `.md` files and are parsed on the server by `src/features/curriculum/services/markdownLoader.ts` (`import "server-only"`).

---

## 1. Directory Layout

```text
content/curriculum/
├── responsive-web-design/
│   ├── index.md                         # Course metadata
│   ├── 01-cat-photo-app/                # Block (workshop)
│   │   ├── index.md                     # Block metadata
│   │   ├── step-01.md
│   │   ├── step-02.md
│   │   ├── step-03.md
│   │   └── step-04.md
│   ├── 02-html-basics-quiz/             # Block (quiz)
│   │   ├── index.md
│   │   └── quiz.md
│   └── 03-recipe-page-lab/              # Block (lab)
│       ├── index.md
│       └── lab.md
└── javascript-algorithms/
    ├── index.md
    ├── 01-pyramid-generator/            # Block (workshop)
    │   ├── index.md
    │   ├── step-01.md
    │   ├── step-02.md
    │   ├── step-03.md
    │   └── step-04.md
    ├── 02-js-fundamentals-quiz/         # Block (quiz)
    │   ├── index.md
    │   └── quiz.md
    └── 03-gradebook-lab/                # Block (lab)
        ├── index.md
        └── lab.md
```

---

## 2. File Formats & Templates

### A. Course `index.md`
```markdown
---
id: responsive-web-design
title: Responsive Web Design
slug: responsive-web-design
order: 1
icon: laptop
summary: Learn HTML and CSS by building responsive web pages step by step.
---
```

### B. Block `index.md`
`type` must be `"workshop" | "lab" | "quiz"`.
```markdown
---
id: rwd-cat-photo-app
title: Learn HTML by Building a Cat Photo App
slug: 01-cat-photo-app
type: workshop
order: 1
summary: Build a simple HTML page to learn essential tags, headings, and links.
---
```

### C. Workshop Step `.md` (HTML/CSS or JS)
Required headings: `## Description`, `## Hints`, `## Seed`, `## Tests`, `## Solution`.
Code blocks inside `## Seed` and `## Solution` MUST include `title="<filename>"` in the fence meta.
Tests inside `## Tests` MUST pair a human description with a fenced `js` assertion block.

```markdown
---
id: rwd-cat-step-01
title: Step 1 - Add a Main Heading
slug: step-01
type: workshop
order: 1
language: html
files:
  - index.html
---

## Description
HTML elements have opening tags like `<h1>` and closing tags like `</h1>`.
Add an `<h1>` element inside the `<body>` with the text `CatPhotoApp`.

## Hints
- Place `<h1>CatPhotoApp</h1>` inside `<body>...</body>`.
- Check spelling and capitalization: `CatPhotoApp`.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <!-- Add your h1 element below -->
  </body>
</html>
```

## Tests
- Your page should have an `<h1>` element.
```js
assert(document.querySelector('h1') !== null, 'Create an h1 element');
```
- Your `<h1>` element should have the text `CatPhotoApp`.
```js
const h1 = document.querySelector('h1');
assert(h1 && h1.textContent.trim() === 'CatPhotoApp', 'Text must be CatPhotoApp');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <body>
    <h1>CatPhotoApp</h1>
  </body>
</html>
```
```

### D. Lab `.md`
Same structure as a Workshop step (`type: lab`), with `## User Stories` instead of step-by-step edits.

```markdown
---
id: js-gradebook-lab
title: Build a Gradebook App
slug: lab
type: lab
order: 1
language: javascript
files:
  - script.js
---

## Description
Build a function `getAverage(scores)` that returns the numeric average of an array of test scores.

## User Stories
- Define a function named `getAverage(scores)`.
- Return the sum of all numbers divided by `scores.length`.
- Return `0` if the array is empty.

## Hints
- Use `scores.reduce((sum, n) => sum + n, 0)` and divide by `scores.length`.

## Seed
```js title="script.js"
function getAverage(scores) {
  // Write your code here
}
```

## Tests
- `getAverage([100, 80, 90])` should return `90`.
```js
assert(getAverage([100, 80, 90]) === 90, 'Expected average of [100, 80, 90] to be 90');
```
- `getAverage([])` should return `0`.
```js
assert(getAverage([]) === 0, 'Empty array should return 0');
```

## Solution
```js title="script.js"
function getAverage(scores) {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}
```
```

### E. MCQ Quiz `.md`
`type: quiz` and `passingScore` (0–100, default `80`).
Each question starts with `## Question <N>`. Options use `- [ ]` (incorrect) or `- [x]` (exactly one correct option per question). `### Explanation` holds post-submission feedback.

```markdown
---
id: rwd-html-basics-quiz
title: HTML Basics Quiz
slug: quiz
type: quiz
order: 1
passingScore: 80
---

## Question 1
Which HTML element is used to define the largest heading?

```html
<!-- Choose the semantic top-level heading -->
```

- [ ] `<head>`
- [x] `<h1>`
- [ ] `<h6>`
- [ ] `<header>`

### Explanation
`<h1>` defines the highest-level (most important) heading in HTML, while `<head>` holds document metadata.
```

---

## 3. Zod Validation & Security Rules

Define schemas in `src/features/curriculum/schemas/curriculumSchemas.ts`:
- `courseFrontmatterSchema`: `{ id, title, slug, order: z.number().int().positive(), icon: z.string(), summary: z.string() }`
- `blockFrontmatterSchema`: `{ id, title, slug, type: z.enum(["workshop", "lab", "quiz"]), order: z.number().int().positive(), summary: z.string() }`
- `challengeFrontmatterSchema`: `{ id, title, slug, type: z.enum(["workshop", "lab"]), order: z.number().int().positive(), language: z.enum(["html", "css", "javascript"]), files: z.array(z.string()).min(1) }`
- `quizFrontmatterSchema`: `{ id, title, slug, type: z.literal("quiz"), order: z.number().int().positive(), passingScore: z.number().min(1).max(100).default(80) }`

> [!IMPORTANT]
> **Sanitization Rule (Server-Only Boundary):**
> - `markdownLoader.ts` may read `solution` and quiz `correctIndex` + `explanation` on the server.
> - Any data returned by `GET /api/v1/curriculum/*` or passed as props from a Server Component to a Client Component MUST strip `solution`, `correctIndex`, and `explanation`.
> - Only `POST /api/v1/quizzes/grade` reads `correctIndex` and `explanation` to score and return feedback after submission.
