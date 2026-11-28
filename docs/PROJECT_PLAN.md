# Project Plan: Full freeCodeCamp.org Clone in Next.js

Start-to-end execution blueprint for building a working clone of **https://www.freecodecamp.org/** using Next.js (App Router), Markdown-driven curriculum files, an isolated code workspace, server-graded MCQ quizzes, and user progress tracking (excluding certificate issuing).

---

## 1. Approved Tech Stack

| Layer | Library / Tool | Purpose |
|---|---|---|
| Framework | `next` (App Router), `react`, `react-dom`, `typescript` | Fullstack SSR/RSC + `app/api/v1/` route handlers |
| Styling & Icons | `tailwindcss`, `lucide-react` | Authentic freeCodeCamp dark/light theme & UI icons |
| Server State | `@tanstack/react-query` | Caching, loading/error/empty states for API data |
| Client UI State | `zustand` | Theme (`dark`/`light`), mobile menu, editor pane toggles |
| Validation | `zod` | Shared schemas for forms, API bodies, `.env`, and `.md` parsing |
| Database & ORM | `prisma`, `@prisma/client`, `@neondatabase/serverless`, `@prisma/adapter-neon` | Neon Serverless PostgreSQL + Prisma ORM (`User`, `Progress` tables) |
| Auth & Crypto | `bcryptjs`, `jose` | Password hashing & signed HTTP-only JWT session cookies |
| Markdown Engine | `gray-matter`, `react-markdown`, `remark-gfm` | Parsing `content/curriculum/**/*.md` + rendering instructions |
| Code Editor | `@uiw/react-codemirror`, `@codemirror/lang-html`, `@codemirror/lang-css`, `@codemirror/lang-javascript`, `@codemirror/theme-one-dark` | Lightweight syntax-highlighted editor for workshops & labs |
| Server Guard | `server-only` | Prevents accidental client imports of services/fs/DB |
| Unit & Integration | `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`, `msw` | Service, helper, component, and API route tests (using Prisma + Neon test branch `DATABASE_URL_TEST`) |
| E2E Testing | `@playwright/test` | Core browser user flows |

### Neon + Prisma vs. MERN Quick Mapping
| Concept | MERN (MongoDB + Mongoose) | Neon PostgreSQL + Prisma |
|---|---|---|
| Schema / Models | `src/models/*.ts` (Mongoose Schema) | `prisma/schema.prisma` (`model User`, `model Progress`) |
| Queries | `User.findOne({ email })` | `prisma.user.findUnique({ where: { email } })` |
| Hosted DB | MongoDB Atlas | Neon Serverless PostgreSQL |
| Integration Test DB | `mongodb-memory-server` | Neon test branch (`DATABASE_URL_TEST`) |

---

## 2. Target Folder Structure (`STRUCTURE_NEXTJS.md`)

```text
Test1/
├── AGENTS.md
├── GEMINI.md
├── opencode.json
├── CODEBASE_GUIDE.md
├── PROJECT_LOG.md
├── PROJECT_STATE.md
├── TESTED_FEATURES.md
├── API_DOCS.md
├── .env.example
├── .env.local                     # Never commit
├── middleware.ts                  # Protects /profile & /settings
├── prisma/
│   └── schema.prisma              # User & Progress SQL models (Neon PostgreSQL)
├── docs/                          # Reference specifications
├── content/
│   └── curriculum/                # ALL courses, workshops, labs, quizzes (.md)
├── public/                        # Static assets / SVGs
├── src/
│   ├── app/                       # ROUTING ONLY (no business logic)
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── global-error.tsx
│   │   ├── (public)/
│   │   │   ├── layout.tsx / loading.tsx / error.tsx
│   │   │   ├── page.tsx           # freeCodeCamp Homepage
│   │   │   └── learn/
│   │   │       ├── page.tsx       # Curriculum Map
│   │   │       └── [course]/[block]/[slug]/page.tsx
│   │   ├── (auth)/
│   │   │   ├── layout.tsx / loading.tsx / error.tsx
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx / loading.tsx / error.tsx
│   │   │   ├── profile/page.tsx   # Progress overview (NO certificates)
│   │   │   └── settings/page.tsx
│   │   └── api/v1/
│   │       ├── health/route.ts
│   │       ├── auth/{login,signup,logout,me}/route.ts
│   │       ├── curriculum/route.ts
│   │       ├── curriculum/[course]/[block]/[slug]/route.ts
│   │       ├── quizzes/grade/route.ts
│   │       ├── progress/route.ts
│   │       └── profile/route.ts
│   ├── features/
│   │   ├── landing/               # components/, data/
│   │   ├── curriculum/            # components/, hooks/, services/, schemas/, types.ts
│   │   ├── workspace/             # components/, hooks/, utils/, types.ts
│   │   ├── quiz/                  # components/, hooks/, services/, schemas/, types.ts
│   │   ├── auth/                  # components/, hooks/, services/, schemas/, types.ts
│   │   └── progress/              # components/, hooks/, services/, schemas/, types.ts
│   ├── components/
│   │   ├── ui/                    # Button, Input, Accordion, Modal, Badge, Tabs
│   │   ├── layout/                # FccNavbar, NavSearch, NavMenu, Footer
│   │   └── feedback/              # Loader, ErrorMessage, EmptyState
│   ├── hooks/                     # Shared hooks (useDebounce)
│   ├── store/                     # uiStore.ts (Zustand UI-only state)
│   ├── providers/                 # QueryProvider.tsx
│   ├── lib/
│   │   ├── env.ts                 # Zod-validated env vars
│   │   ├── db.ts                  # Singleton PrismaClient (Neon PostgreSQL)
│   │   ├── queryClient.ts
│   │   └── api/                   # client.ts, response.ts, handler.ts, validate.ts, auth.ts, rateLimit.ts, errors.ts
└── tests/
    ├── setup.ts
    ├── mocks/                     # handlers.ts, server.ts, curriculumFixtures.ts
    ├── unit/
    ├── integration/
    └── e2e/
```

---

## 3. Phase-by-Phase Execution Plan

### Phase 0: Project Setup, Base Shell & Tooling
**Tasks:**
1. Initialize Next.js (App Router, TypeScript, Tailwind CSS, `src/` dir) and install approved dependencies.
2. Add `package.json` scripts: `dev`, `build`, `start`, `typecheck` (`tsc --noEmit`), `lint`, `db:generate`, `db:migrate`, `db:push`, `test:unit`, `test:integration`, `test:e2e`, `test:all`.
3. Create `.env.example` and `.env.local` (`DATABASE_URL` Neon pooled URL, `DIRECT_URL` Neon direct URL for Prisma migrations, `DATABASE_URL_TEST` separate Neon test branch, `JWT_SECRET`, `NEXT_PUBLIC_APP_URL`), plus `src/lib/env.ts` (Zod validation), `prisma/schema.prisma`, and `src/lib/db.ts` (singleton `PrismaClient` with Neon adapter).
4. Build `src/lib/api/` (`errors.ts`, `response.ts`, `handler.ts`, `validate.ts`, `rateLimit.ts`, `client.ts`) and `src/app/api/v1/health/route.ts`.
5. Build `src/store/uiStore.ts` (dark/light theme default dark, mobile menu open, editor pane toggles), `src/providers/QueryProvider.tsx`, `src/app/globals.css` (CSS theme tokens from `docs/UI_SPEC.md`), shared `components/ui/`, `components/feedback/`, `components/layout/{FccNavbar,Footer}.tsx`, and route group `layout.tsx`/`loading.tsx`/`error.tsx`.
6. Configure `vitest.config.ts` and `tests/setup.ts`; write unit tests for `response.ts` & `validate.ts` and integration test for `GET /api/v1/health`.

**Exit Gate:** `npm run typecheck && npm run lint && npm run test:unit && npm run test:integration && npm run build` passes.

---

### Phase 1: freeCodeCamp Homepage Clone (`/`)
**Tasks:**
1. Create `src/features/landing/data/landingData.ts` (hero copy, company logos, 3 alumni testimonials, FAQ items).
2. Build modular components (each <= 150 lines):
   - `HeroSection.tsx`: Headline, subtitle, "Start learning (it's free)" yellow CTA (`/learn`), and tech company SVG strip.
   - `TestimonialsSection.tsx`: 3 alumni cards matching freeCodeCamp's photo-left / quote-right card layout.
   - `CourseTrackList.tsx`: Stacked course buttons (links to `/learn#<slug>`). Wire dynamically to `content/curriculum/` in Phase 2.
   - `FaqSection.tsx`: Accessible accordion for common questions.
3. Assemble `src/app/(public)/page.tsx` (Server Component, thin wrapper) and add component unit tests in `tests/unit/landing.test.tsx`.

**Exit Gate:** Desktop & mobile layouts match `docs/UI_SPEC.md`; unit tests + build pass.

---

### Phase 2: Markdown Curriculum Engine & `/learn` Map
**Tasks:**
1. Author starter `.md` curriculum files in `content/curriculum/` per `docs/MARKDOWN_SCHEMA.md`:
   - `responsive-web-design`: `01-cat-photo-app` (4-step HTML workshop), `02-html-basics-quiz` (5-question MCQ quiz), `03-recipe-page-lab` (HTML/CSS lab).
   - `javascript-algorithms`: `01-pyramid-generator` (4-step JS workshop), `02-js-fundamentals-quiz` (5-question MCQ quiz), `03-gradebook-lab` (JS lab).
2. Build `src/features/curriculum/`:
   - `types.ts` & `schemas/curriculumSchemas.ts`
   - `services/parseMarkdownItem.ts` & `services/markdownLoader.ts` (`import "server-only"`, caches parsed tree in prod, strips `solution` and quiz `correctIndex`/`explanation` for client safety).
   - `services/searchCurriculum.ts` (flat search over course/block/item titles & summaries).
3. Build `GET /api/v1/curriculum` (`?q=`) and `GET /api/v1/curriculum/[course]/[block]/[slug]` + integration tests.
4. Build `useCurriculum.ts` & `useCurriculumSearch.ts` hooks + `NavSearch.tsx` dropdown in `FccNavbar`.
5. Build `/learn` UI (`CurriculumMap`, `CourseAccordion`, `BlockCard`, `StepGrid`) with `Workshop` / `Lab` / `Quiz` badges and loading/error/empty states. Wire Homepage `CourseTrackList` to load courses from `markdownLoader`.

**Exit Gate:** Adding any valid `.md` file updates `/learn`, Homepage tracks, and Navbar search automatically; unit & integration tests pass.

---

### Phase 3: Interactive Workshop & Lab IDE (`/learn/[course]/[block]/[slug]`)
**Tasks:**
1. Build `src/features/workspace/`:
   - `utils/sandboxHtml.ts`: Generates isolated HTML document injecting user HTML, CSS, JS, console interception, and assertion runner (`assert(cond, msg)`).
   - `utils/sandboxProtocol.ts`: Typed `postMessage` request/response helpers + 3s timeout guard.
   - `hooks/useCodeRunner.ts`: Manages active file contents, `iframe` ref, test results, console logs, and reset state.
2. Build split-pane IDE components (each <= 150 lines):
   - `WorkspaceHeader.tsx` (breadcrumbs, file tabs, Preview/Console pane toggles)
   - `InstructionPane.tsx` (renders Markdown description/user stories + Hints accordion + `TestChecklist.tsx`)
   - `CodeEditorPane.tsx` (CodeMirror 6 with HTML/CSS/JS modes + `Ctrl+Enter` shortcut + "Check Your Code" / "Reset" buttons)
   - `PreviewFrame.tsx` (`<iframe sandbox="allow-scripts" />`) & `ConsolePane.tsx`
   - `CompletionModal.tsx` ("Submit and go to next challenge" CTA).
3. Wire `src/app/(public)/learn/[course]/[block]/[slug]/page.tsx` to render `WorkspaceShell` when `item.type === "workshop" || item.type === "lab"`.
4. Add unit tests for `sandboxHtml`, `sandboxProtocol`, and `WorkspaceShell` component flow.

**Exit Gate:** Solving starter HTML/CSS and JS workshops and labs passes assertions inside the sandboxed `iframe` and navigates to the next step; tests pass.

---

### Phase 4: MCQ Quiz Runner & Server-Side Grader
**Tasks:**
1. Build `src/features/quiz/`:
   - `types.ts` & `schemas/quizSchemas.ts` (`quizSubmissionSchema`)
   - `services/gradeQuizService.ts` (`import "server-only"`, loads quiz `.md` on server, compares selected options vs `correctIndex`, computes score vs `passingScore`, returns per-question feedback + explanations).
2. Build `POST /api/v1/quizzes/grade` (rate-limited, optionally saves progress if authenticated) + integration test verifying score calculation and that pre-submit endpoints never leak answers.
3. Build `useSubmitQuiz.ts`, `QuizRunner.tsx`, `QuizQuestionCard.tsx`, and `QuizResults.tsx`.
4. Wire `src/app/(public)/learn/[course]/[block]/[slug]/page.tsx` to render `QuizRunner` when `item.type === "quiz"`.

**Exit Gate:** Submitting an MCQ quiz grades accurately server-side, displays explanations, and triggers pass/fail feedback; integration & unit tests pass.

---

### Phase 5: Auth, Progress Tracking, Profile & Settings (No Cert Issuing)
**Tasks:**
1. Define `User` and `Progress` models in `prisma/schema.prisma` (`email @unique`, `@@unique([userId, itemId])`, foreign key relation with `onDelete: Cascade`) and run `npx prisma migrate dev`.
2. Build `src/lib/api/auth.ts` (`jose` JWT sign/verify + `getSessionUser()` from HTTP-only cookie) and `middleware.ts` (redirects unauthenticated requests on `/profile` & `/settings` to `/login`).
3. Build `src/features/auth/` (`schemas/authSchemas.ts`, `services/authService.ts` using `bcryptjs`, routes `/api/v1/auth/{signup,login,logout,me}`, hooks, `/login` & `/signup` pages). Apply rate limiting and generic auth error messages.
4. Build `src/features/progress/` (`schemas/progressSchemas.ts`, `services/progressService.ts`, routes `GET/POST /api/v1/progress` and `PATCH /api/v1/profile`, hooks `useProgress` & `useSaveProgress`).
5. Wire Workshop/Lab `CompletionModal`, Quiz pass state, and `/learn` step checkmarks to DB progress when signed in (guests can still practice freely and see a subtle sign-in prompt to save progress).
6. Build `/profile` (user info, total completed count, per-course progress bars, recent activity — **NO certificate UI**) and `/settings` (update display name, theme preference, password).
7. Write integration tests for auth & progress routes against the Neon test branch (`DATABASE_URL_TEST`) via `tests/mocks/dbHelper.ts`.

**Exit Gate:** Signup/login/logout persist sessions; completing challenges & quizzes saves to Neon PostgreSQL and updates `/learn` + `/profile`; all unit & integration tests pass.

---

### Phase 6: E2E Tests, Accessibility Audit & Final Polish
**Tasks:**
1. Configure `playwright.config.ts` and write `tests/e2e/coreFlows.spec.ts` covering:
   - Homepage loads + theme toggle + Navbar search navigates to item.
   - Guest completes a Workshop step inside the sandboxed IDE.
   - User takes and passes an MCQ Quiz.
   - User signs up, logs in, completes a challenge, reloads `/profile` and `/learn`, and verifies saved progress.
2. Verify keyboard navigation (`Tab`, `Enter`, `Ctrl+Enter`), focus rings, ARIA labels, and mobile responsiveness (`375px` & `1280px`).
3. Run full `npm run test:all && npm run typecheck && npm run lint && npm run build`.
4. Finalize `CODEBASE_GUIDE.md`, `PROJECT_LOG.md`, `PROJECT_STATE.md`, `TESTED_FEATURES.md`, and `API_DOCS.md`.

**Exit Gate:** Every unit, integration, and E2E test passes and `npm run build` succeeds with zero warnings/errors.
