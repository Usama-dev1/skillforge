# API Documentation

Base URL: `/api/v1`
Standard success shape: `{ "success": true, "data": ... }`
Standard error shape: `{ "success": false, "error": { "code": "...", "message": "..." } }`

## Endpoints

| Method | Path | Auth | Status | Summary |
|---|---|---|---|---|
| `GET` | `/api/v1/health` | Public | Implemented | Server health check — returns `{ status: "ok", timestamp }` |
| `GET` | `/api/v1/curriculum` | Public | Implemented | List/search published courses, workshops, labs, quizzes, practices |
| `GET` | `/api/v1/curriculum/[course]/[block]/[slug]` | Public | Implemented | Single sanitized curriculum item (no solutions/answers) |
| `POST` | `/api/v1/quizzes/grade` | Public | Implemented | Server-side MCQ grading + per-question explanations (rate-limited) |
| `POST` | `/api/v1/practice/check` | Public | Implemented | Server-side predict-output drill grading (rate-limited) |
| `POST` | `/api/v1/auth/signup` | Public | Implemented | Register account and set `lp_session` HTTP-only cookie |
| `POST` | `/api/v1/auth/login` | Public | Implemented | Authenticate account with generic error message (rate-limited) |
| `POST` | `/api/v1/auth/logout` | Public | Implemented | Clear `lp_session` cookie |
| `GET` | `/api/v1/auth/me` | Required | Implemented | Return current authenticated user (`role`, `theme`, `dailyGoal`) |
| `GET` / `POST` | `/api/v1/progress` | Required | Implemented | Read completed items or upsert completion with optional `score` |
| `GET` | `/api/v1/progress/calendar` | Required | Implemented | Calendar tracker snapshot (streaks, daily goal, course breakdown, items) |
| `PATCH` | `/api/v1/profile` | Required | Implemented | Update display name, theme, dailyGoal, or password |
| `GET` / `POST` | `/api/v1/admin/courses` | Admin | Implemented | List all courses (incl. drafts) or create course |
| `GET` / `PATCH` / `DELETE` | `/api/v1/admin/courses/[id]` | Admin | Implemented | Fetch, update, or delete course |
| `POST` | `/api/v1/admin/blocks` | Admin | Implemented | Create workshop/lab/quiz/practice block inside a course |
| `PATCH` / `DELETE` | `/api/v1/admin/blocks/[id]` | Admin | Implemented | Edit, reorder, publish/unpublish, or delete block |
| `GET` / `POST` | `/api/v1/admin/items` | Admin | Implemented | List or create Markdown curriculum item (validated via Zod) |
| `GET` / `PATCH` / `DELETE` | `/api/v1/admin/items/[id]` | Admin | Implemented | Fetch raw Markdown (with solutions), update, or delete item |
| `POST` | `/api/v1/admin/import` | Admin | Implemented | Idempotently import `content/curriculum/**/*.md` into Neon DB |
| `GET` | `/api/v1/admin/export` | Admin | Implemented | Export all DB courses, blocks, and canonical Markdown as JSON |
| `GET` | `/api/v1/admin/stats` | Admin | Implemented | Overview counts for courses, blocks, items by type, users, completions |
| `GET` / `POST` | `/api/v1/mcp` | Bearer (`MCP_API_KEY`) | Implemented | Streamable HTTP MCP JSON-RPC 2.0 server (`get_authoring_spec`, `list_courses`, `validate_item_markdown`, `create_full_course`, `upsert_item`, `set_course_status`, `delete_course`) |
