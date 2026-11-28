type ApiEnvelope<T> =
  | { success: true; data: T }
  | { success: false; error: { code: string; message: string } };

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
  }
}

// WHY: one fetch wrapper means TanStack Query hooks only deal with data or a
// typed ApiClientError, never with response.json() parsing in every component.
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");

  const response = await fetch(path, { ...init, headers });
  const payload = (await response.json()) as ApiEnvelope<T>;

  if (!response.ok || !payload.success) {
    const error = payload.success
      ? { code: "REQUEST_FAILED", message: "Request failed" }
      : payload.error;
    throw new ApiClientError(response.status, error.code, error.message);
  }

  return payload.data;
}
