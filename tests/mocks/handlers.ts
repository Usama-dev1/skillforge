import { http, HttpResponse } from "msw";

// WHY: default guest auth handler prevents noisy unhandled-request warnings in
// component tests that render auth-aware hooks like useCurrentUser().
export const handlers = [
  http.get("/api/v1/auth/me", () =>
    HttpResponse.json({ success: false, error: { code: "UNAUTHORIZED", message: "Not signed in" } }, { status: 401 }),
  ),
];
