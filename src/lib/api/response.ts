export type ApiSuccess<T> = {
  success: true;
  data: T;
};

export type ApiFailure = {
  success: false;
  error: {
    code: string;
    message: string;
  };
};

export function ok<T>(data: T, status = 200): Response {
  const body: ApiSuccess<T> = { success: true, data };
  return Response.json(body, { status });
}

export function fail(code: string, message: string, status = 400): Response {
  const body: ApiFailure = { success: false, error: { code, message } };
  return Response.json(body, { status });
}
