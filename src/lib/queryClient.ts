import { QueryClient } from "@tanstack/react-query";

// WHY: a factory (not a module singleton) keeps each server render's cache
// isolated; QueryProvider creates one client per browser session.
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  });
}
