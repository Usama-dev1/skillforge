# API Specification (`/api/v1/`)

All route handlers live under `src/app/api/v1/`, are wrapped with `src/lib/api/handler.ts`, validate input with Zod schemas from `src/features/*/schemas/`, and delegate logic to `server-only` services.

---

## 1. Standard Response Contract

### Success (`200` / `201`)
```json
{
  "success": true,
  "data": {}
}
```

### Error (`400` / `401` / `403` / `404` / `409` / `429` / `500`)
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable error message"
  }
}
```
Never return password hashes, JWT strings in JSON, or raw stack traces.

---

## 2. Session Cookie & Rate Limiting

- **Auth Cookie:** Named `fcc_session`, signed JWT (`jose`, HS256 using `env.JWT_SECRET`), `HttpOnly`, `SameSite=Lax`, `Path=/`, `Secure` in production, 7-day expiry.
- **Ownership:** Protected endpoints call `getSessionUser()` from `src/lib/api/auth.ts` and ignore any `userId` sent in request bodies/queries.
- **Rate Limiting (`src/lib/api/rateLimit.ts`):**
  - `/api/v1/auth/login` & `/api/v1/auth/signup`: max 10 requests / minute per IP.
  - `/api/v1/quizzes/grade`: max 20 requests / minute per IP/user.

---

## 3. Endpoints

| Method | Path | Auth | Rate Limit | Description |
|---|---|---|---|---|
| `GET` | `/api/v1/health` | Public | No | Health check (`{ status: "ok", timestamp }`) |
| `GET` | `/api/v1/curriculum` | Public | No | Full course tree from `.md`, or filtered by `?q=<term>` |
| `GET` | `/api/v1/curriculum/[course]/[block]/[slug]` | Public | No | Single workshop, lab, or quiz (sanitized: NO solution/answers) |
| `POST` | `/api/v1/quizzes/grade` | Optional* | Yes | Grades MCQ quiz server-side; saves progress if signed in |
| `POST` | `/api/v1/auth/signup` | Public | Yes | Creates user, hashes password, sets `fcc_session` cookie |
| `POST` | `/api/v1/auth/login` | Public | Yes | Verifies credentials (generic error), sets `fcc_session` cookie |
| `POST` | `/api/v1/auth/logout` | Public | No | Clears `fcc_session` cookie |
| `GET` | `/api/v1/auth/me` | Required | No | Returns current user `{ id, name, email, theme }` |
| `GET` | `/api/v1/progress` | Required | No | Returns completed `itemIds` & per-course counts for session user |
| `POST` | `/api/v1/progress` | Required | No | Marks a workshop step, lab, or quiz as completed (idempotent) |
| `PATCH` | `/api/v1/profile` | Required | No | Updates display name, theme, or password (verifies current password) |

### Key Payload Schemas

#### `POST /api/v1/quizzes/grade`
- **Request:** `{ courseSlug: string, blockSlug: string, quizSlug: string, answers: Record<string, number> }` (key = questionId, value = chosen option index).
- **Response (`200`):**
  ```json
  {
    "success": true,
    "data": {
      "score": 80,
      "passingScore": 80,
      "passed": true,
      "correctCount": 4,
      "totalCount": 5,
      "results": [
        { "questionId": "q1", "selectedIndex": 1, "correctIndex": 1, "isCorrect": true, "explanation": "..." }
      ]
    }
  }
  ```

#### `POST /api/v1/auth/signup`
- **Request:** `{ name: string (2–50), email: string, password: string (8–72) }`
- **Response (`201`):** `{ id, name, email, theme }` (generic `"Unable to create account"` / `409` on duplicate email without leaking sensitive details).

#### `POST /api/v1/auth/login`
- **Request:** `{ email: string, password: string }`
- **Response (`200`):** `{ id, name, email, theme }`. Invalid email OR password MUST both return `401` `"Invalid email or password"`.

#### `POST /api/v1/progress`
- **Request:** `{ itemId: string, courseSlug: string, blockSlug: string, itemType: "workshop" | "lab" | "quiz" }`
- **Response (`200`):** `{ itemId, completedAt }` (idempotent upsert; validates `itemId` actually exists in `content/curriculum/`).

#### `PATCH /api/v1/profile`
- **Request:** `{ name?: string, theme?: "dark" | "light", currentPassword?: string, newPassword?: string }`
- **Response (`200`):** `{ id, name, email, theme }`.
