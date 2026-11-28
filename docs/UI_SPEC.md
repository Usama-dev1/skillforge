# UI, Navigation & Sandbox Specification

Visual design tokens, navigation structure, page layouts, and isolated code execution protocol matching **freeCodeCamp.org** (excluding certificate issuing).

---

## 1. Design Tokens & Typography

Configure CSS variables in `src/app/globals.css` controlled by `data-theme="dark"` (default) and `data-theme="light"` synced with `src/store/uiStore.ts`:

| Token | Dark Theme (Default) | Light Theme | Usage |
|---|---|---|---|
| `--bg-primary` | `#0a0a23` | `#ffffff` | Main page background, Navbar |
| `--bg-secondary` | `#1b1b32` | `#f5f6f7` | Cards, IDE sidebars, FAQ items |
| `--bg-tertiary` | `#2a2a40` | `#dfdfe2` | Inputs, hover states, active tabs |
| `--text-primary` | `#ffffff` | `#0a0a23` | Headings, body text |
| `--text-secondary` | `#d0d0d5` | `#3b3b4f` | Descriptions, muted labels |
| `--border-color` | `#3b3b4f` | `#d0d0d5` | Card borders, IDE splitters |
| `--accent-gold` | `#feac32` | `#feac32` | Primary CTA buttons (`#0a0a23` text, `#f1be32` border) |
| `--accent-blue` | `#99c9ff` | `#002ead` | Links, focus rings, active breadcrumbs |
| `--success` | `#acd157` | `#00471b` | Passed test checkmarks, completed badges |
| `--danger` | `#ffadad` | `#a94442` | Failed tests, validation errors |

- **Fonts (`next/font/google`):** `Lato` (400, 700, 900) for UI & headings; `Roboto Mono` (400, 500, 700) for code editors, inline code, and test output.

---

## 2. Global Navigation (`FccNavbar` & `Footer`)

### Top Header (`height: 38px–44px`, sticky, background `#0a0a23`, text `#ffffff`)
1. **Left — Live Search (`NavSearch`):**
   - Search icon + input (`Search curriculum...`), debounced `200ms` calling `GET /api/v1/curriculum?q=...`.
   - Dropdown shows matching Courses, Blocks, Workshops, Labs, and Quizzes with type badges; keyboard `ArrowDown`/`Enter`/`Escape` supported.
2. **Center — Brand Logo:**
   - `freeCodeCamp (🔥)` wordmark linking to `/`.
3. **Right — Controls:**
   - **Theme Toggle:** Sun/Moon button updating `uiStore` + `document.documentElement.dataset.theme` (persisted in `localStorage`).
   - **Menu Dropdown:** Links to `/learn`, `/profile` (if signed in), `/settings` (if signed in), Sign Out (if signed in).
   - **Auth CTA:** Yellow `"Sign in"` button (`/login`) when logged out, or user avatar/initial pill (`/profile`) when logged in.

### Footer
- Left column: Nonprofit-style educational mission description.
- Right columns: Quick links to Curriculum (`/learn`), Courses, Profile, and Settings.

---

## 3. Page Layouts

### A. Homepage (`/`)
1. **Hero Section:** Centered container (`max-w-3xl`), bold headline (*"Learn to code — for free. Build projects. Earn skills."*), 3 concise value bullets, monochrome tech company logo row, and large yellow CTA (`"Get started (it's free)"` -> `/learn`).
2. **Testimonials Section:** `"Here is what our alumni say about freeCodeCamp:"` with 3 horizontal/stacked cards (portrait image, name & role, quote).
3. **Curriculum Tracks:** `"Earn developer skills in our free curriculum:"` — full-width stacked buttons (`#1b1b32` / `#d0d0d5` border) with course icon, title, and chevron linking to `/learn#<course-slug>`. Loaded dynamically from `content/curriculum/`.
4. **FAQ Accordion:** 5 expandable Q&A rows explaining workshops, labs, MCQ quizzes, and saving progress.

### B. Curriculum Map (`/learn`)
- Centered container (`max-w-4xl`).
- Search/filter bar at top + overall progress summary (if logged in).
- **Course Accordions:** Expand/collapse per course, showing completion count (`X / Y completed`).
- **Block Cards:** Inside each course, each block displays a badge (`Workshop`, `Lab`, or `Quiz`), summary, and:
  - For **Workshops**: A numbered grid of step squares (`1`, `2`, `3`, ...), turning green/checked when completed.
  - For **Labs** & **Quizzes**: A direct action row with completion checkmark and `"Start Lab"` / `"Take Quiz"` button.

### C. Workshop & Lab Split-Pane IDE (`/learn/[course]/[block]/[slug]`)
```text
+-------------------------------------------------------------------------+
| Breadcrumb: Course > Block > Step N   | Tabs: index.html | [Preview][Console] |
+---------------------------------------+---------------------------------+
| InstructionPane                       | CodeEditorPane (CodeMirror 6)   |
| - Markdown description / user stories |                                 |
| - Hints Accordion                     |                                 |
| - [Check Your Code (Ctrl+Enter)]      +---------------------------------+
| - [Reset Code]                        | PreviewFrame (sandboxed iframe) |
| - TestChecklist (pass/fail icons)     | OR ConsolePane                  |
+---------------------------------------+---------------------------------+
```
- Responsive: Side-by-side split on desktop (`lg:grid-cols-2`), tabbed (`Instructions` / `Code` / `Preview`) on mobile (`< 1024px`).

### D. MCQ Quiz Runner (`/learn/[course]/[block]/[slug]`)
- Centered card (`max-w-3xl`), quiz title, passing threshold badge (e.g., `80% to pass`), and `"Question X of Y"` indicator.
- Each question renders prompt + optional syntax block + radio option cards.
- Submitting calls `POST /api/v1/quizzes/grade` and reveals score banner (`Passed!` / `Try Again`), per-question correct/incorrect highlights, and `### Explanation` blocks, plus `"Retry Quiz"` and `"Next Block"` buttons.

### E. Auth, Profile & Settings
- `/login` & `/signup`: Centered card (`max-w-md`), Zod-validated fields, inline field errors, link to switch between login/signup.
- `/profile`: User display name, join date, total completed challenges/labs/quizzes, per-course progress bars, and recent activity list. **NO certificate section or claim buttons.**
- `/settings`: Update display name, default theme, and password.

---

## 4. Sandboxed `<iframe>` Runner Protocol

1. `PreviewFrame` renders `<iframe sandbox="allow-scripts" title="Challenge Preview" />`.
2. `sandboxHtml.ts` builds an `srcDoc` containing:
   - User HTML + `<style>{userCss}</style>` (for HTML/CSS challenges).
   - Intercepted `console.log/warn/error` forwarding messages via `window.parent.postMessage({ type: 'CONSOLE', level, args }, '*')`.
   - User JS wrapped in `try/catch` + `assert(condition, message)` helper executing each test from the `.md` file and posting `{ type: 'TEST_RESULTS', results: [{ text, passed, error? }] }`.
3. `useCodeRunner.ts` attaches a `window.addEventListener('message', ...)` listener (with cleanup on unmount) and starts a **3,000ms timeout**: if the iframe hangs (e.g., infinite loop), it terminates execution by clearing `srcDoc` and reports `"Execution timed out after 3 seconds."`.

---

## 5. Loading, Error, Empty & Accessibility Rules

- Every data-driven component renders dedicated `<Loader />`, `<ErrorMessage onRetry={...} />`, or `<EmptyState />`.
- Every route group includes `loading.tsx` and `error.tsx`.
- All interactive controls have visible `focus-visible` outlines (`--accent-blue`), semantic `<button>` / `<nav>` / `<main>` landmarks, and `aria-expanded` on accordions/dropdowns.
