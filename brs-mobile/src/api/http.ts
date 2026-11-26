import { DEFAULT_API_URL, REQUEST_TIMEOUT_MS } from '../config';

/**
 * In-memory copy of the session, kept in sync by AuthContext (the source of
 * truth, which persists both values to SecureStore).
 */
let currentApiUrl: string = DEFAULT_API_URL;
let currentToken: string | null = null;
let onUnauthorized: (() => void) | null = null;

export function setApiUrl(url: string) {
  currentApiUrl = url.replace(/\/+$/, '');
}
export function getApiUrl(): string {
  return currentApiUrl;
}
export function setToken(token: string | null) {
  currentToken = token;
}
export function getToken(): string | null {
  return currentToken;
}
/** Registered once by AuthContext; called whenever an authenticated request comes back 401. */
export function setUnauthorizedHandler(fn: (() => void) | null) {
  onUnauthorized = fn;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type Query = Record<string, string | number | undefined | null>;

function buildUrl(path: string, query?: Query) {
  const url = new URL(currentApiUrl + '/api' + path);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v));
    }
  }
  return url.toString();
}

async function coreRequest(
  method: string,
  path: string,
  opts: { query?: Query; body?: unknown; skipAuth?: boolean } = {}
): Promise<Response> {
  const url = buildUrl(path, opts.query);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (!opts.skipAuth && currentToken) headers.Authorization = `Bearer ${currentToken}`;

    const res = await fetch(url, {
      method,
      headers,
      body: opts.body !== undefined && method !== 'GET' ? JSON.stringify(opts.body) : undefined,
      signal: controller.signal,
    });

    if (res.status === 401 && !opts.skipAuth) onUnauthorized?.();
    return res;
  } catch (e) {
    if (e instanceof Error && e.name === 'AbortError') {
      throw new ApiError(`انتهت مهلة الاتصال بالخادم: ${url}`, 0);
    }
    const detail = e instanceof Error && e.message ? ` (${e.message})` : '';
    throw new ApiError(`تعذر الاتصال بالخادم: ${url}${detail}`, 0);
  } finally {
    clearTimeout(timeout);
  }
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  let payload: unknown = null;
  try {
    payload = await res.json();
  } catch {
    // no body / not JSON
  }
  if (!res.ok) {
    const serverMsg =
      payload && typeof payload === 'object' && 'error' in payload && typeof (payload as { error: unknown }).error === 'string'
        ? (payload as { error: string }).error
        : null;
    throw new ApiError(serverMsg || 'خطأ في الخادم', res.status);
  }
  return payload as T;
}

export const http = {
  get: async <T>(path: string, query?: Query, skipAuth = false) =>
    parseJsonOrThrow<T>(await coreRequest('GET', path, { query, skipAuth })),
  post: async <T>(path: string, body?: unknown, skipAuth = false) =>
    parseJsonOrThrow<T>(await coreRequest('POST', path, { body, skipAuth })),
  /** Full URL (with /api prefix) for use outside this client, e.g. WebView / file download. */
  buildUrl,
};
