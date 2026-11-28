import { AppError } from "./errors";
import { fail } from "./response";

// WHY: Next.js 15 passes dynamic route params as a Promise. Using the broad
// segment type keeps one wrapper compatible with static and dynamic routes.
export type ApiContext = {
  params: Promise<Record<string, string | string[] | undefined>>;
};

export type ApiRoute = (request: Request, context: ApiContext) => Promise<Response> | Response;

export function apiHandler(route: ApiRoute): ApiRoute {
  return async (request, context) => {
    try {
      return await route(request, context);
    } catch (error) {
      if (error instanceof AppError) {
        return fail(error.code, error.message, error.status);
      }

      // WHY: log the real error server-side but never leak stack traces or
      // database details to the client.
      console.error("Unhandled API error:", error);
      return fail("INTERNAL_ERROR", "Something went wrong. Please try again.", 500);
    }
  };
}
