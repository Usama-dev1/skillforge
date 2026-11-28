# Learning Project — Admin, Course Authoring & AI Agent Guide

Complete reference for signing into Admin Studio, authoring 100% Markdown-driven courses/workshops/labs/quizzes/practice drills (with textual diagrams, charts, and worked examples), and prompting AI agents to expand the site safely.

---

## 1. Admin Login & All Site Links

### How to Create Your Admin Login (Zero Hardcoded Passwords)
For security, no default admin password is stored in code. Create your admin account in 2 steps:

1. Add these two lines to your local `.env` file (never commit `.env`):
   ```env
   ADMIN_EMAIL="admin@yourdomain.com"
   ADMIN_PASSWORD="YourStrongPassword123!"
   ```
2. Run the idempotent seeder:
   ```powershell
   npm run db:seed
   ```
3. Open **`http://localhost:3000/admin/login`** and sign in with that email and password.

### Site URL Directory

| Area | URL | Purpose |
|---|---|---|
| **Homepage** | `/` | Hero, 4 course tracks, testimonials, FAQ |
| **Curriculum Map** | `/learn` | All courses, Continue banner, filters, Course Guides (diagrams/charts/examples) |
| **Course Anchor** | `/learn#<course-slug>` | Auto-expands that course accordion |
| **IDE / Quiz / Practice** | `/learn/<course>/<block>/<slug>` | Split-pane IDE (Workshop/Lab), Focus-mode Quiz, or Practice Drills |
| **Learning Tracker** | `/tracker` | Daily goal, streaks, 16-week heatmap, interactive monthly calendar, weekly chart |
| **Profile & Settings** | `/profile`, `/settings` | Stats, recent activity, display name, theme, daily goal, password |
| **Learner Auth** | `/login`, `/signup` | Learner sign-in / registration (HTTP-only `lp_session` cookie) |
| **Admin Login** | `/admin/login` | Admin-only sign-in page |
| **Admin Dashboard** | `/admin` | Stats, courses list, `Import .md Files`, `Export JSON`, `New Course` |
| **Course & Block Manager** | `/admin/courses/<courseId>` | Add/reorder/publish/unpublish/delete blocks & items |
| **Item Studio (New / Edit)** | `/admin/items/new?blockId=<id>&type=<type>` & `/admin/items/<itemId>` | Dual-mode Form Builder (with live Sandbox Test button) + Raw Markdown + Live Preview |

---

## 2. Two Ways to Add Courses & Content

1. **Markdown Files + Sync (Best for Git & AI Agents):**
   - Add `.md` files under `content/curriculum/<course-slug>/...`
   - Run `npm run db:seed` (or click **Import .md Files** in `/admin`).
2. **Admin Studio UI (`/admin`):**
   - Click **New Course** → **Manage Blocks** → **+ Add Item**.
   - Use **Builder** mode (click **Test Solution in Sandbox** for workshops/labs before saving), switch to **Markdown** mode to fine-tune diagrams/charts, preview in **Preview**, and click **Save Item**.

---

## 3. Exact Markdown Format Specification

Every file MUST match the Zod schemas in `src/features/curriculum/schemas/curriculumSchemas.ts`.

### Directory Layout
```text
content/curriculum/
└── <course-slug>/
    ├── index.md                     # Course metadata + Overview + Diagrams/Charts/Examples
    ├── 01-<workshop-slug>/
    │   ├── index.md                 # type: workshop
    │   ├── step-01.md               # order: 1
    │   └── step-02.md               # order: 2
    ├── 02-<quiz-slug>/
    │   ├── index.md                 # type: quiz
    │   └── quiz.md
    ├── 03-<lab-slug>/
    │   ├── index.md                 # type: lab
    │   └── lab.md
    └── 04-<practice-slug>/
        ├── index.md                 # type: practice
        └── practice.md
```

### A. Course `index.md` (with Diagram, Chart & Worked Example)
````markdown
---
id: my-course-slug
title: My Course Title
slug: my-course-slug
order: 5
icon: code
difficulty: beginner        # beginner | intermediate | advanced
estimatedMinutes: 90
summary: One-sentence summary shown on /learn.
---

## Overview
Short plain-English introduction.

```diagram title="Concept Flowchart" caption="Optional caption under diagram."
[ Input ] -> [ Process ] -> [ Output ]
```

```chart title="Bar Chart Example" type="bar" unit="pts"
High Priority | 100 | Explanation note
Medium Priority | 50 | Explanation note
Low Priority | 10 | Explanation note
```

```chart title="Step Pipeline Example" type="steps"
Step One | Explain what happens first.
Step Two | Explain what happens next.
```

```chart title="Comparison Matrix Example" type="matrix"
Feature | Option A | Option B
Speed | Fast | Moderate
Use Case | Layouts | 2D Grids
```

## Examples

### Worked Example Title
```html
<section class="card"><h2>Hello</h2></section>
```
> **Output:** Renders a semantic card with a heading.
> **Why it works:** `<section>` groups related content cleanly.
````

### B. Block `index.md`
```markdown
---
id: unique-block-id
title: Block Title
slug: 01-block-slug
type: workshop      # workshop | lab | quiz | practice
order: 1
summary: Short block description.
---
```

### C. Workshop Step (`step-01.md`) or Lab (`lab.md`)
````markdown
---
id: unique-item-id
title: Step 1 - Build a Card
slug: step-01              # use "lab" for lab.md
type: workshop             # workshop | lab
order: 1
difficulty: beginner
estimatedMinutes: 10
language: html             # html | css | javascript
files:
  - index.html
  - styles.css
---

## Description
Explain the task clearly. Optional `diagram` or `chart` fences also work here!

## User Stories
- Add `<main class="card">` (optional for workshops, recommended for labs).

## Hints
- First progressive hint (revealed one by one).
- Second hint if still stuck.

## Seed
```html title="index.html"
<!DOCTYPE html>
<html lang="en"><body><!-- starter --></body></html>
```

```css title="styles.css"
/* starter css */
```

## Tests
- Page contains `<main class="card">`.
```js
assert(document.querySelector('main.card') !== null, 'Add main.card');
```

## Solution
```html title="index.html"
<!DOCTYPE html>
<html lang="en"><body><main class="card"></main></body></html>
```

```css title="styles.css"
.card { padding: 16px; }
```
````
*(Note: `## Solution` is stripped server-side and NEVER sent to learners.)*

### D. MCQ Quiz (`quiz.md`)
````markdown
---
id: unique-quiz-id
title: Topic Quiz
slug: quiz
type: quiz
order: 1
difficulty: beginner
estimatedMinutes: 10
passingScore: 80
---

## Question 1
Which tag defines the main content?

```html
<!-- Optional code snippet or ```diagram fence -->
```

- [ ] `<div>`
- [x] `<main>`
- [ ] `<span>`
- [ ] `<head>`

### Explanation
`<main>` identifies the dominant content of the document.
````
*(Note: `correctIndex` and `### Explanation` stay strictly on the server until submitted to `POST /api/v1/quizzes/grade`.)*

### E. Practice Drills (`practice.md`)
````markdown
---
id: unique-practice-id
title: Topic Practice Drills
slug: practice
type: practice
order: 1
difficulty: beginner
estimatedMinutes: 10
---

## Drill 1 - Code Drill Title
kind: code
language: css
Center `.box` using Flexbox.

```css title="styles.css"
.box { display: flex; }
```

### Hints
- Add `justify-content: center; align-items: center;`.

### Tests
- `.box` is centered on both axes.
```js
const el = document.querySelector('.box') || document.body.appendChild(Object.assign(document.createElement('div'), { className: 'box' }));
const s = getComputedStyle(el);
assert(s.justifyContent === 'center' && s.alignItems === 'center');
```

## Drill 2 - Predict Output Title
kind: predict
language: javascript
What exact line does this log?

```js title="script.js"
console.log([1, 2, 3].length);
```

### Hints
- Count the items in the array.

### Expected Output
`3`

### Explanation
The array contains 3 numbers, so `.length` is `3`.
````
*(Note: `### Expected Output` and `### Explanation` stay on the server and are checked via `POST /api/v1/practice/check`.)*

---

## 4. Copy-Paste Prompts for AI Agents

### Prompt 1 — Build a Complete New Course (All 4 Block Types + Visuals)
> Read `docs/AUTHORING_AND_AGENT_GUIDE.md` and `CODEBASE_GUIDE.md` first.
> Create a complete new Markdown course under `content/curriculum/<course-slug>/` on **[TOPIC, e.g., TypeScript Fundamentals]**:
> 1. `index.md` (`order: 5`) with an Overview, 1 ASCII `diagram`, 1 `chart` (`bar`, `steps`, or `matrix`), and 1 `## Examples` worked example.
> 2. `01-<workshop-slug>/` with 3 progressive steps (`step-01.md`..`step-03.md`), each with `Seed`, working `assert(...)` `Tests`, progressive `Hints`, and a passing `Solution`.
> 3. `02-<quiz-slug>/quiz.md` with 5 MCQs (include code snippets and at least 1 `diagram`), `passingScore: 80`, and clear `### Explanation` blocks.
> 4. `03-<lab-slug>/lab.md` with User Stories, multi-file Seed, 3+ `assert(...)` tests, and verified Solution.
> 5. `04-<practice-slug>/practice.md` with 4 drills (2 `kind: code`, 2 `kind: predict`).
> After writing files, update `src/features/landing/data/landingData.ts` if appropriate, run `npm run db:seed`, and verify with `npm run typecheck; if ($?) { npm run test:unit }; if ($?) { npm run test:integration }`.

### Prompt 2 — Add Only a Workshop or Lab with Verified Tests
> Read `docs/AUTHORING_AND_AGENT_GUIDE.md`. Add a new `[workshop | lab]` block inside `content/curriculum/<course-slug>/` teaching **[CONCEPT]**. Include a `diagram` in `## Description`, multi-file `## Seed` (`index.html`, `styles.css`, `script.js` as needed), progressive `## Hints`, reliable DOM/JS `assert(...)` tests in `## Tests`, and a complete `## Solution`. Run `npm run db:seed` and `npm run test:unit` to confirm the Markdown parser validates every file cleanly.

### Prompt 3 — Add an MCQ Quiz or Practice Drill Set
> Read `docs/AUTHORING_AND_AGENT_GUIDE.md`. Create a new `[quiz | practice]` block in `content/curriculum/<course-slug>/` covering **[CONCEPT]**. Include code blocks or textual diagrams in questions, ensure every question has exactly one `- [x]` option and a `### Explanation` (or `### Expected Output` for `predict` drills), and verify no answers leak via `GET /api/v1/curriculum/<course>/<block>/<slug>`. Run `npm run db:seed` and `npm run test:integration`.

### Prompt 4 — Build New App Features Safely (Agent Architecture Prompt)
> Before coding, read `AGENTS.md`, `CODEBASE_GUIDE.md`, `PROJECT_STATE.md`, and `docs/AUTHORING_AND_AGENT_GUIDE.md`.
> Build **[FEATURE DESCRIPTION]** following every project guardrail:
> - Keep every code and test file **<= 150 lines**; flat code (max 2 levels of nesting, no nested loops/recursion).
> - `src/app/` is routing only; put all business logic, hooks, schemas, and components in `src/features/<feature>/`. Server services must start with `import "server-only"`.
> - Wrap API routes in `src/lib/api/handler.ts`, validate with Zod (`src/lib/api/validate.ts`), enforce `getSessionUser()` / `requireAdminUser()` server-side, and apply `checkRateLimit()` on mutations.
> - **Never** add certificate issuing/claiming, **never** run learner code outside `sandbox="allow-scripts"` iframe, and **never** expose solutions, `correctIndex`, pre-submit explanations, or `expectedOutput` to the client.
> - Add unit + integration tests, update `API_DOCS.md`, `CODEBASE_GUIDE.md`, `TESTED_FEATURES.md`, and `PROJECT_LOG.md`, and pass:
>   `npm run typecheck; if ($?) { npm run lint }; if ($?) { npm run test:unit }; if ($?) { npm run test:integration }`

---

## 5. Quick Verification Commands (Windows PowerShell)

```powershell
# Sync Markdown files (and optional ADMIN_EMAIL / ADMIN_PASSWORD from .env) to Neon DB
npm run db:seed

# Full quality gate
npm run typecheck; if ($?) { npm run lint }; if ($?) { npm run test:unit }; if ($?) { npm run test:integration }

# Isolated QA build + Playwright E2E (won't collide with `npm run dev` on port 3000)
$env:NEXT_DIST_DIR=".next-qa"; npm run build
$env:PLAYWRIGHT_BASE_URL="http://localhost:3001"; npm run test:e2e
```


---

## 6. Connect Any AI Agent Directly via MCP (`/api/v1/mcp`)

Instead of manually copying `.md` files or using Admin Studio, any MCP-compatible AI agent (Antigravity, Cursor, Claude, Windsurf) can connect directly to your app and create/publish complete courses in one call.

### Step 1: Set `MCP_API_KEY` in `.env` (or Vercel Environment Variables)
Pick any random 24+ character secret and restart your dev server:
```env
MCP_API_KEY="replace-with-a-random-secret-at-least-24-chars"
```

### Step 2: Paste This MCP Config into Your AI Agent
Works locally (`http://localhost:3000/api/v1/mcp`) or deployed (`https://your-app.vercel.app/api/v1/mcp`):
```json
{
  "mcpServers": {
    "learning-project": {
      "url": "http://localhost:3000/api/v1/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_MCP_API_KEY"
      }
    }
  }
}
```

### Step 3: Available MCP Tools
| Tool | What it does |
|---|---|
| `get_authoring_spec` | Gives the agent your exact Markdown schema, visual syntax (`diagram`, `chart`, `## Examples`), and no-certificate rule |
| `list_courses` | Lists existing courses, blocks, and slugs so the agent avoids duplicates |
| `validate_item_markdown` | Dry-runs any workshop/lab/quiz/practice Markdown through your Zod parser |
| `create_full_course` | Validates every item first, then publishes the entire course + blocks + items straight to Neon PostgreSQL (live on `/learn` immediately) |
| `upsert_item` | Adds or updates a single workshop step, lab, quiz, or practice drill |
| `set_course_status` | Toggles a course between `draft` and `published` |
| `delete_course` | Deletes a course by `courseSlug` |

### Step 4: One-Sentence Prompt for Any Connected Agent
> "Use the `learning-project` MCP server: first call `get_authoring_spec` and `list_courses`, then design and publish a complete Beginner course on **TypeScript Fundamentals** with 1 multi-step Workshop, 1 Lab, 1 Quiz (5 questions), and 1 Practice Drill (code + predict), including ASCII diagrams and textual charts, using `create_full_course`."
