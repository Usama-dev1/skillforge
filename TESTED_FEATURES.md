# Tested Features

Move a feature to `Tested` ONLY after all its unit, integration, and/or E2E tests pass.

## Tested
- Phase 0: Next.js setup, API helpers, `/api/v1/health`, shared Navbar/Footer, auth-aware `NavUserMenu`, Light/Dark theme store
- Phase 1: Homepage (`/`) with 4 course tracks, testimonials, and FAQ accordion
- Phase 2: 4 Markdown courses (`content/curriculum/**/*.md`) + Neon PostgreSQL unified repo (`curriculumRepo.ts`), `/api/v1/curriculum`, Navbar search, `/learn` map with Continue banner, filters, progress bars, and Course Guide (diagrams, textual charts, worked examples)
- Phase 3: Feature-rich Workshop & Lab split-pane CodeMirror 6 IDE (live debounced sandboxed preview, Desktop/Tablet/Mobile viewport switcher, code formatter, starter compare, font size, word wrap, auto-saved drafts, progressive hints, step navigator, timed tests, 3-tab mobile IDE)
- Phase 4: Upgraded MCQ Quiz Runner (focus mode, question navigator, keyboard shortcuts, flag-for-review, diagram/code questions, retry missed, server-side grading `POST /api/v1/quizzes/grade`) + Practice Drill Runner (`code` & server-graded `predict` drills via `POST /api/v1/practice/check`)
- Phase 5: Auth (`/login`, `/signup`), RBAC Admin Backend (`/api/v1/admin/*`) & Admin Studio CMS (`/admin`, `/admin/login`, `/admin/courses/[id]`, `/admin/items/*`), DB + guest progress sync (`/api/v1/progress`), `/profile` (no certs), `/settings` (theme + password + daily goal)
- Phase 6: Learning Tracker & Progress Calendar (`/tracker`, `/api/v1/progress/calendar`, 16-week heatmap, interactive monthly calendar, streaks, weekly chart) + Playwright E2E suite (7/7 passing)
- MCP Agent Connector (`/api/v1/mcp`): Streamable HTTP JSON-RPC 2.0 server with timing-safe Bearer auth (`MCP_API_KEY`), rate limiting, and 7 course-authoring tools (`get_authoring_spec`, `list_courses`, `validate_item_markdown`, `create_full_course`, `upsert_item`, `set_course_status`, `delete_course`)

## Untested
- JavaScript Playground (`/playground`): Sandboxed ES2023 CodeMirror editor, 5 starter snippets, Auto-Run, Ctrl+Enter shortcut, color-coded console with filters & timing (unit tests skipped per user request; production build verified)
