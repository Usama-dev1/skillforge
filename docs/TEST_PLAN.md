# Test Plan

Production-grade testing strategy aligned with `GEMINI.md` (`Vitest + React Testing Library + MSW + Neon test branch (DATABASE_URL_TEST) + Prisma + Playwright`). Every test file MUST stay **<= 150 lines**, use plain Arrange-Act-Assert blocks, and test behavior rather than implementation details.

---

## 1. Required `package.json` Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "typecheck": "tsc --noEmit",
    "lint": "next lint",
    "test:unit": "vitest run tests/unit",
    "test:integration": "vitest run tests/integration",
    "test:e2e": "playwright test tests/e2e",
    "test:all": "vitest run && playwright test tests/e2e"
  }
}
```

---

## 2. Test Folder Layout

```text
tests/
├── setup.ts                             # @testing-library/jest-dom + MSW lifecycle
├── mocks/
│   ├── handlers.ts                      # MSW handlers for frontend component tests
│   ├── server.ts                        # setupServer(...handlers)
│   └── dbHelper.ts                      # Connects Prisma to DATABASE_URL_TEST (guards DATABASE_URL_TEST !== DATABASE_URL) and clears Progress/User tables between tests
├── unit/
│   ├── apiHelpers.test.ts               # ok(), fail(), parseBody(), AppError
│   ├── landing.test.tsx                 # Homepage hero, FAQ accordion, course list
│   ├── markdownLoader.test.ts           # Parses courses/workshops/labs/quizzes, strips answers
│   ├── sandboxHtml.test.ts              # Builds isolated srcDoc, handles syntax & timeout protocol
│   └── gradeQuizService.test.ts         # Score math, pass/fail threshold, invalid IDs
├── integration/
│   ├── healthRoute.test.ts              # GET /api/v1/health
│   ├── curriculumRoute.test.ts          # GET /api/v1/curriculum (?q= search) & single item sanitization
│   ├── quizGradeRoute.test.ts           # POST /api/v1/quizzes/grade + rate limit + Zod 400
│   ├── authRoutes.test.ts               # signup, login (anti-enumeration), me, logout
│   └── progressRoutes.test.ts           # GET/POST /api/v1/progress ownership & idempotency
└── e2e/
    └── coreFlows.spec.ts                # Core user journeys in real Chromium
```

---

## 3. Security & Edge-Case Verification Matrix

| Risk Area | What Must Be Tested | Test File |
|---|---|---|
| Quiz answer leak | `GET /api/v1/curriculum/.../quiz` omits `correctIndex` & `explanation` | `curriculumRoute.test.ts` |
| Workshop solution leak | `GET /api/v1/curriculum/.../step-01` omits `solution` | `curriculumRoute.test.ts` |
| Email enumeration | Login with wrong email vs wrong password returns identical `401` message | `authRoutes.test.ts` |
| Unauthenticated access | `GET /api/v1/progress` and `GET /api/v1/auth/me` return `401` without cookie | `progressRoutes.test.ts`, `authRoutes.test.ts` |
| Progress spoofing | `POST /api/v1/progress` with nonexistent `itemId` returns `404`; ignores body `userId` | `progressRoutes.test.ts` |
| Rate limiting | Bursting `/api/v1/auth/login` (>10/min) returns `429` | `authRoutes.test.ts` |
| Sandbox safety | `PreviewFrame` renders `<iframe sandbox="allow-scripts">` (no `allow-same-origin`) | `sandboxHtml.test.ts` |

---

## 4. E2E Core Flows (`tests/e2e/coreFlows.spec.ts`)

1. **Homepage & Navigation:** Visit `/`, verify Hero CTA, toggle dark/light theme, search `"Cat Photo"` in Navbar, click result to open workshop.
2. **Workshop Completion:** On Step 1 of Cat Photo App, enter valid `<h1>CatPhotoApp</h1>`, click **Check Your Code**, verify tests pass and completion modal advances to Step 2.
3. **MCQ Quiz Flow:** Open HTML Basics Quiz, select answers, click **Submit Quiz**, verify score banner and explanations render.
4. **Auth & Saved Progress:** Sign up on `/signup`, complete a step/quiz, reload `/learn` and `/profile`, verify completion checkmark and progress count persist (and verify NO certificate UI exists).

---

## 5. Phase Exit Gate Checklist

Run before finishing any phase:
```bash
npm run typecheck && npm run lint && npm run test:unit && npm run test:integration && npm run build
```
And in Phase 6:
```bash
npm run test:e2e
```
Only move a feature from `## Untested` to `## Tested` in `TESTED_FEATURES.md` after every test for that feature passes.
