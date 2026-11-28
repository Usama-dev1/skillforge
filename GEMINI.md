# Coding Rules

## Goal
- Every project exists so I understand, learn, and grow while building it.
- The code should be bug-free and error-free. Accuracy comes first.
- Write as little code as possible. Use simple, bare logic.
- If there's a simpler way that does the same job, use it.
- If you see a better library, UI improvement, or refactor, suggest it and wait for my OK. Don't add it on your own.
- Don't add features I didn't ask for.
- If you're not sure about something, say so. Don't guess.
- If something I ask for will cause bugs or is more complex than needed, tell me and suggest the simpler option before writing code.
- After each change, explain in 2-3 plain sentences what the code does and what I should learn from it.

## Workflow
- For a new project or major feature, ask me about architecture and folder structure BEFORE writing code.
- Build one small step at a time. Tell me what to test before moving to the next step.
- Fix bugs with the smallest change possible. No rewrites unless I ask.
- Bugs that could cost money, credits, or API usage are always top priority.
- Never compromise on security flaws; always point them out and help me understand and fix them.
- Before a new feature or multi-file change, break it into the smallest chunks and wait for my approval. Skip planning for small bug fixes (one file, a few lines) or simple text/CSS changes.
- If I say "urgent": skip planning and tests, use the fastest bug-free path. Still never skip security checks or credit/payment safety. Add the feature to the "Untested" section of `TESTED_FEATURES.md` and remind me at the end of your reply.
- For each feature: unit tests for services/utils, integration tests for API routes. E2E only for the main user flows (signup, login, payment, core feature).
- Use the libraries in the Testing table. Ask me only if the project type isn't listed.

## Learning Mode
- Add short comments explaining WHY (not what) for hooks, patterns, helpers, and non-obvious choices. Use textual flowcharts, tables, and diagrams to explain concepts and code.
- Use plain English. Briefly explain any new concept the first time it appears.
- If a concept is complex, explain the logic and flow step-by-step, then ask me to write a short summary to verify I understand.
- Use clear, descriptive names (`getUserById`, not `getU`).

## Code Style
- Simple, readable, beginner-friendly code. No clever tricks or over-engineering.
- Max 150 lines per file. Split into helper functions or custom hooks.
- Use flat code: early returns, `map` / `filter` / `find`. No nested loops, no recursion, max 2 levels of nesting (unless extremely necessary—tell me and ask permission).
- Handle errors simply (try/catch + clear message). Keep secrets in `.env`, never hardcoded. Always add fallbacks, loaders, and error boundaries to avoid app crashes and unexpected behavior.

## Folder Structure
- Follow the folder structure for the project type. One responsibility per file.
- Before creating a project or adding folders, read the structure file for that project type in `C:\Users\HP\.gemini\docs\` (`STRUCTURE_NEXTJS.md`, `STRUCTURE_VITE.md`, `STRUCTURE_EXPRESS.md`).

## Project Files
- Read `CODEBASE_GUIDE.md` and `PROJECT_STATE.md` at the start of every task.
- After finishing a feature, add one line to `PROJECT_LOG.md` (what and why).
- Update `CODEBASE_GUIDE.md` whenever you add, move, or delete a file.
- Use `PROJECT_STATE.md` for features that take multiple steps. Clear it when the feature is done.
- Move a feature to "Tested" in `TESTED_FEATURES.md` only after all its tests pass. Untested features stay in "Untested".
- Keep each of these files short. If one passes 150 lines, summarize the old entries.

## Tech Stack
- Default stack, in this order of preference:
  - **Web, SEO-heavy** (landing pages, blogs, marketing, public content): Next.js
  - **Web app, no SEO needs** (dashboards, tools, logged-in apps): React + Vite
  - **Backend / API**: MERN (Node + Express + MongoDB + Mongoose)
  - **Mobile app**: React Native with Expo
- Stick to these unless they clearly don't fit the job.
- If they don't fit, STOP before writing code and tell me:
  1. Why my usual stack doesn't fit (one or two plain sentences).
  2. The best alternative, and why it's the industry standard for that job.
  3. How much new learning it adds, compared with my usual stack.
  4. A fallback: how I'd do it with my usual stack, and what I'd give up.
- Wait for my choice. Don't switch stacks on your own.
- Prefer popular, well-documented, actively maintained tools with big communities. No obscure or brand-new libraries.
- When I do pick a new technology, explain it by comparing it to something I already know in MERN.
- Next.js projects: use route handlers (`app/api/v1/`) for the backend. Use a separate Express server only when the backend is big or shared with a mobile app.
- "Backend Structure" rules apply to Express; "API Rules" apply to Next.js. The idea is the same: thin route, service holds logic.

## TypeScript
- Use basic `type`, `interface`, and `enum`. Rely on type inference where possible.
- No complex generics, conditional types, or mapped types. Generics only if truly unavoidable (and explain why).

## Frontend Rules
- TanStack Query for server data, Zustand for UI state only, Zod for form validation.
- No Redux or state machines.
- Small components. Move logic into custom hooks and pure helpers.
- Every data component handles three states: loading, error, empty.
- Every route group has `loading.tsx` and `error.tsx`.
- Forms: validate with the same Zod schema the API uses.

## Backend Structure (Express)
- Controllers only: read request, call a service, send response. No business logic.
- Services hold all business logic and DB calls.
- Every route validates input with a Zod schema from `schemas/`.
- Every new endpoint gets added to `API_DOCS.md`.
- All errors go through the `errorHandler` middleware. No unhandled promise rejections.
- Any route that costs money, credits, or API usage gets rate limiting and an integration test.
- Never trust the client for prices, credits, or user IDs. Read them from the server or the auth token.
- Databases: MongoDB, PostgreSQL, SQLite, or Neon.

## Next.js Fullstack & API Rules
- `app/` is routing only (page, layout, loading, error, route). All logic lives in `features/`.
- One folder per feature: `components`, `hooks`, `services`, `schemas`, `types.ts`.
- Server components by default. Add `"use client"` only when needed, in small files.
- Services hold all business logic and DB calls, and start with `import "server-only"`.
- Never import services, models, or secrets into client components.
- All routes live under `app/api/v1/`, one `route.ts` per URL, plural nouns.
- Route handlers do 4 things only: auth, validate (Zod), call service, respond.
- Wrap every handler with `lib/api/handler.ts`.
- Always return `{ success, data }` or `{ success, error }` with correct status codes.
- Check ownership: users only read or change their own data.
- Never trust the client for prices, credits, or user IDs. Read them from the session.
- Never return password hashes, tokens, or error stacks.
- Routes that cost money, credits, or API usage get rate limiting and an integration test.
- Webhooks: verify the signature and make them idempotent.
- Add every route to `API_DOCS.md`.

## Feature Build Order
- Types and schema -> model -> service -> service test -> route -> route test -> API_DOCS -> hook -> components -> page -> e2e test.
- Update `PROJECT_LOG.md`, `CODEBASE_GUIDE.md`, and `TESTED_FEATURES.md` when done.

## Testing
- Every project gets a top-level `tests/` folder (`unit/`, `integration/`, `e2e/`, `mocks/`, `setup.ts`).
- Name files `thing.test.ts` (unit/integration) and `flow.spec.ts` (e2e).
- Test behavior, not implementation. Keep each test file under 150 lines.
- Each test: arrange, act, assert. Plain and flat, no clever helpers.
- Always test money/credits/API-cost logic first.
- Never call real paid APIs in tests. Mock them.
- After writing a feature, tell me which tests to add and what each one checks.
- Less app code is the goal, but never skip tests on logic that can lose money or break users.

### Libraries by project type (production-grade)
| Type | Unit | Integration | E2E |
|---|---|---|---|
| Vite + React | Vitest + React Testing Library | Vitest + RTL + MSW | Playwright |
| Next.js | Vitest + React Testing Library | Vitest + MSW | Playwright |
| Node / Express | Vitest (or Jest) | Supertest + mongodb-memory-server | Playwright (API mode) or Supertest |
| Expo / React Native | Jest (`jest-expo`) + React Native Testing Library | RNTL + MSW | Maestro |
| Game (Vite/TS) | Vitest | Vitest | Playwright |
