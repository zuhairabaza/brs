/**
 * Address of the BRS backend (the Express server from the web system).
 * Can be overridden at build time with EXPO_PUBLIC_API_URL, or at runtime from
 * the "server settings" section on the login / settings screens.
 *
 * The development server listens on http://<computer-ip>:3000 (plain HTTP),
 * so the default must use http and the same port as the Express server.
 */
export const DEFAULT_API_URL: string = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.8.34:3000';

/** Old values saved by earlier builds that can no longer reach the server. */
const LEGACY_API_URLS = ['https://192.168.8.34:3001'];

export function resolveStoredApiUrl(saved: string | null | undefined): string {
  const trimmed = saved?.trim().replace(/\/+$/, '');
  if (!trimmed || LEGACY_API_URLS.includes(trimmed)) return DEFAULT_API_URL;
  return trimmed;
}

export const REQUEST_TIMEOUT_MS = 60_000; // report generation can be slow
