# Codebase Guide

Simple index of all key modules in this repository.

## Project Tracking & Specs
- `AGENTS.md`, `GEMINI.md` — Harness rules, file-size limits (<= 150 lines), security guardrails.
- `CODEBASE_GUIDE.md`, `PROJECT_STATE.md`, `PROJECT_LOG.md`, `TESTED_FEATURES.md`, `API_DOCS.md`.
- `docs/` — `PROJECT_PLAN.md`, `MARKDOWN_SCHEMA.md`, `UI_SPEC.md`, `API_SPEC.md`, `TEST_PLAN.md`, `AUTHORING_AND_AGENT_GUIDE.md`.

## Database & Content
- `prisma/schema.prisma` — Neon PostgreSQL schema (`User` with `role`/`dailyGoal`, `Course`, `Block`, `CurriculumItem`, `Progress` — no certificates).
- `prisma/seed.mjs` — Seeds `content/curriculum/**/*.md` + optional env-configured admin user (`npm run db:seed`).
- `content/curriculum/` — 4 Markdown courses (`responsive-web-design`, `javascript-algorithms`, `css-layout-styling`, `interactive-dom-apis`) with workshops, labs, quizzes, practice drills, diagrams, charts, and worked examples.

## App Router (`src/app/` — Routing Only)
- `(public)/` — `/` (landing), `/learn` (curriculum map), `/learn/[course]/[block]/[slug]` (IDE / Quiz / Practice), `/playground` (sandboxed JS Playground).
- `(auth)/` — `/login`, `/signup`.
- `(dashboard)/` — `/tracker` (calendar & streaks), `/profile`, `/settings`.
- `(admin)/admin/` — `/admin/login`, `/admin`, `/admin/items`, `/admin/mcp`, `/admin/courses/[id]`, `/admin/items/new`, `/admin/items/[id]`.
- `api/v1/` — `health`, `curriculum`, `quizzes/grade`, `practice/check`, `auth/*`, `progress`, `progress/calendar`, `profile`, `admin/*`, `mcp`.

## Features (`src/features/`)
- `curriculum/` — `parseLearningBlocks.ts`, `parsePracticeDrills.ts`, `parseItemMarkdown.ts`, `curriculumRepo.ts` (DB + `.md` fallback), `DiagramCard`, `TextualChart`, `ExampleCard`, `LearningMarkdown`, `ContinueBanner`, `CurriculumFilterBar`, `CurriculumCatalogGrid`, `BlockPreviewModal`, `PaginationBar`, `CourseAccordion`, `BlockCard`.
- `workspace/` — Sandboxed `sandboxHtml.ts` (`preview` + `test` + `durationMs`), `formatCode.ts`, `useCodeDrafts.ts`, `useCodeRunner.ts`, `CodeEditorPane`, `WorkspaceHeader`, `InstructionPane`, `PreviewFrame` (Desktop/Tablet/Mobile), `ConsolePane`, `WorkspaceShell` (mobile 3-tab IDE).
- `practice/` — `checkPracticeService.ts`, `PracticeRunner`, `PracticeDrillCard`.
- `quiz/` — `gradeQuizService.ts`, `QuizRunner` (focus mode, shortcuts, flag, retry missed), `QuizQuestionCard`, `QuizResults`.
- `admin/` — `adminSchemas.ts`, `markdownSerializer.ts`, `importMarkdownService.ts`, `adminCourseService.ts`, `adminItemService.ts`, `adminStatsService.ts`, `AdminGuard`, `AdminShell` (sidebar), `AdminStatsGrid`, `AdminLoginView`, `AdminDashboardView`, `AdminItemsView`, `CourseFormModal`, `CourseDetailManager`, `ChallengeBuilder` (with sandbox check), `QuizBuilder`, `PracticeBuilder`, `MarkdownSnippetBar`, `ItemStudio` (split-screen).
- `tracker/` — `trackerStats.ts`, `trackerService.ts`, `useTrackerCalendar.ts`, `StreakStatsRow`, `ActivityHeatmap`, `MonthlyCalendar`, `DayActivityPanel`, `WeeklyAndCourseSummary`, `TrackerDashboard`.
- `mcp/` — `types.ts`, `mcpSchemas.ts`, `mcpAuth.ts`, `mcpToolDefs.ts`, `mcpResources.ts`, `mcpCourseTool.ts`, `mcpDispatcher.ts`, `McpDocsView.tsx` (Streamable HTTP MCP server at `/api/v1/mcp` + embedded guide at `/admin/mcp`).
- `playground/` — `types.ts`, `snippetsFundamentals.ts`, `snippetsScopeEngine.ts`, `snippetsAsyncEs.ts`, `snippetsBrowserPerf.ts`, `playgroundSnippets.ts`, `jsSandboxHtml.ts`, `useJsPlayground.ts`, `ConceptSidebar` (collapsible + paginated), `PlaygroundToolbar`, `PlaygroundConsole`, `JsPlaygroundShell` (34 ordered JS concepts at `/playground`).
- `auth/`, `progress/`, `landing/`.

## Tests (`tests/`)
- `tests/unit/` — 12 Vitest + RTL test files.
- `tests/integration/` — 7 Vitest route integration test files.
- `tests/e2e/` — 4 Playwright E2E specs (`playwright.config.ts`).
