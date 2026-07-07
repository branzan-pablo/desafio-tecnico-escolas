// Base URL for the mock API. It does not need to resolve to a real host because
// MSW intercepts the request inside the app. Keeping it in a single place means
// pointing the app at a real backend later is a one-line change.
export const API_BASE_URL = 'https://api.mock.local';

// Error thrown for any non-2xx response, carrying the status so callers can
// react to it (for example, treating 404 as "not found").
export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
  signal?: AbortSignal;
}

// Thin typed wrapper around fetch. It serializes the body as JSON, throws on
// error responses, and returns the parsed payload (or undefined for 204).
export async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, signal } = options;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });

  if (!response.ok) {
    throw new HttpError(
      response.status,
      `Request to ${path} failed with status ${response.status}`,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
