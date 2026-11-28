# OpenCode Agent Harness Instructions

You are building a full, working clone of **https://www.freecodecamp.org/** in **Next.js (App Router + TypeScript + Tailwind CSS)**.
Follow every rule in `GEMINI.md` and every specification in `docs/`.

---

## 1. Mission & Strict Scope

### What You MUST Build
- Authentic freeCodeCamp UI & navigation (`#0a0a23` header, live search bar, centered logo, Menu dropdown, Dark/Light theme toggle, footer).
- freeCodeCamp Homepage clone (`/`) with Hero, company logos, alumni testimonials, dynamic course tracks, and FAQ accordion.
- Curriculum Map (`/learn`) with collapsible course/block accordions, type badges (`Workshop`, `Lab`, `Quiz`), numbered step grids, and completion checkmarks.
- Interactive split-pane Coding IDE (`/learn/[course]/[block]/[slug]`) for **Workshops** and **Labs** (CodeMirror 6 editor, live HTML/CSS preview, JS console output, sandboxed test runner, hints, reset, completion modal).
- Interactive **MCQ Quiz Runner** (`/learn/[course]/[block]/[slug]`) with server-side grading and per-question explanations.
- **100% Markdown-Driven Curriculum:** ALL courses, workshops, labs, and MCQ quizzes MUST load dynamically from `.md` files inside `content/curriculum/`. Never hardcode curriculum items in TypeScript/React components.
- Authentication & Progress Tracking (`/login`, `/signup`, `/profile`, `/settings`) backed by Neon PostgreSQL + Prisma and HTTP-only JWT session cookies.

### What You MUST Exclude
- **NO Certificate Issuing / Claiming:** Do not build certificate generation, claiming, verification URLs, or certificate PDFs/views anywhere in the app or database.

---

## 2. Document Map

| Document | Purpose |
|---|---|
| `GEMINI.md` | Global user coding rules, learning mode, file-size limits, stack & testing rules |
| `docs/PROJECT_PLAN.md` | Tech stack, full folder tree, and Phase 0 -> Phase 6 atomic execution plan |
| `docs/MARKDOWN_SCHEMA.md` | Exact `.md` file structure, templates, Zod schemas, and starter content manifest |
| `docs/UI_SPEC.md` | Design tokens, layout specs, IDE `postMessage` sandbox protocol, accessibility rules |
| `docs/API_SPEC.md` | Standard `{ success, data/error }` envelope, status codes, and all 11 `/api/v1/` routes |
| `docs/TEST_PLAN.md` | Vitest, RTL, MSW, Neon test branch + Prisma, and Playwright specs + phase exit gates |
| `CODEBASE_GUIDE.md` | Live file index (read at start of every task; update whenever files change) |
| `PROJECT_STATE.md` | Current phase & active checklist (read at start of every task; clear when phase finishes) |
| `PROJECT_LOG.md` | One-line log per completed feature/phase (what and why) |
| `TESTED_FEATURES.md` | `Tested` vs `Untested` tracker (move items to `Tested` ONLY after tests pass) |
| `API_DOCS.md` | Implemented API endpoints reference (update as each route is built) |

---

## 3. Non-Negotiable Engineering Rules

1. **File & Function Size:** Max **150 lines** per code or test file. Split into helpers, hooks, or subcomponents before exceeding 150 lines. Keep functions small and single-purpose.
2. **Flat, Beginner-Friendly Code:** Use early returns, `map` / `filter` / `find`. No nested loops, no recursion, max **2 levels of nesting**. No clever tricks or over-engineering.
3. **Simple TypeScript:** Use `type`, `interface`, and `enum`, relying on type inference where possible. No complex generics, conditional types, or mapped types.
4. **Strict Next.js Separation:**
   - `src/app/` is **routing only** (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`). Put ALL logic in `src/features/<feature>/` (`components/`, `hooks/`, `services/`, `schemas/`, `types.ts`).
   - Server Components by default; add `"use client"` only in small interactive leaf components.
   - Services hold all business logic, `.md` file reads, and DB calls, and **MUST start with `import "server-only"`**. Never import services, Prisma client/DB, or secrets into client components.
5. **API Route Rules (`src/app/api/v1/`):**
   - Wrap every handler with `src/lib/api/handler.ts`.
   - Each route handler does ONLY 4 things: **auth** (if protected), **validate** (Zod schema from `features/*/schemas/`), **call service**, **respond**.
   - Always return `{ success: true, data }` or `{ success: false, error: { code, message } }` with accurate HTTP status codes.
6. **Frontend State & States:**
   - **TanStack Query** for all server data; **Zustand** (`src/store/uiStore.ts`) for UI-only state (theme, nav menu, editor panes); **Zod** for forms (reusing the exact API schemas).
   - Every data component MUST handle **loading**, **error**, and **empty** states.
   - Every route group (`(public)`, `(auth)`, `(dashboard)`) MUST have `loading.tsx` and `error.tsx`.
7. **Security Guardrails (Zero Exceptions):**
   - **Code Runner Isolation:** NEVER run user-written HTML/CSS/JS with `eval()`, `new Function()`, or `dangerouslySetInnerHTML` on the main page. Always execute inside a sandboxed `<iframe>` (`sandbox="allow-scripts"`) communicating via `postMessage` with a **3-second timeout** guard.
   - **Quiz Answer Protection:** NEVER include `correctIndex`, `explanation` (pre-submit), or workshop `solution` blocks in any client component prop or `GET` curriculum API response. Grade strictly server-side in `POST /api/v1/quizzes/grade`.
   - **Ownership & Auth:** NEVER trust client-supplied `userId`. Read user identity strictly from the verified HTTP-only session cookie (`src/lib/api/auth.ts`).
   - **Auth Hygiene:** Hash passwords with `bcryptjs` (cost >= 10), use generic error messages on login (`"Invalid email or password"`) to prevent email enumeration, apply rate limiting on `/api/v1/auth/*` and `/api/v1/quizzes/grade`, validate `.env` with Zod (`src/lib/env.ts`), and never return password hashes, tokens, or stack traces.
8. **Learning Mode Explanations:**
   - Add concise `WHY` comments on hooks, non-obvious helpers, and security guards.
   - After finishing each phase or task, summarize in **2–3 plain sentences** what the code does and the key concept learned.

---

## 4. Strict Harness Execution Loop

Follow this loop for **every** phase from Phase 0 through Phase 6:

1. **Orient:** Read `CODEBASE_GUIDE.md`, `PROJECT_STATE.md`, the current phase in `docs/PROJECT_PLAN.md`, and the matching sections in `docs/MARKDOWN_SCHEMA.md`, `docs/UI_SPEC.md`, `docs/API_SPEC.md`, and `docs/TEST_PLAN.md`.
2. **Follow Feature Build Order:**
   `types & schema -> model -> service -> service test -> route -> route test -> API_DOCS -> hook -> components -> page -> e2e test`
3. **Verify Before Advancing:** Never skip tests or move to the next phase while checks fail. Run:
   ```bash
   npm run typecheck && npm run lint && npm run test:unit && npm run test:integration && npm run build
   ```
   (Plus `npm run test:e2e` in Phase 6.) Fix every error before marking a phase done.
4. **Update Project Docs After Every Phase:**
   - Add new/moved/deleted files to `CODEBASE_GUIDE.md`.
   - Append one line (what & why) to `PROJECT_LOG.md`.
   - Move verified items from `Untested` to `Tested` in `TESTED_FEATURES.md`.
   - Update `API_DOCS.md` for every implemented endpoint.
   - Update `PROJECT_STATE.md` to the next phase (clear old completed checklists; keep every doc <= 150 lines).
5. **Safety & Dependencies:**
   - Never auto-commit, push, or run destructive git commands unless explicitly asked by the user.
   - Never install dependencies outside the approved list in `docs/PROJECT_PLAN.md` without asking the user first.
