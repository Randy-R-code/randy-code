import type { HistoryEntry } from "./types";

export const REDACTED = "[redacted]";

const SENSITIVE_NAME =
  /(token|secret|api[-_]?key|password|passwd|auth|cookie)/i;
const SENSITIVE_PARAMS = new Set(["key", "sig", "signature"]);

function isSensitiveHeader(name: string): boolean {
  return SENSITIVE_NAME.test(name);
}

function isSensitiveParam(name: string): boolean {
  return SENSITIVE_NAME.test(name) || SENSITIVE_PARAMS.has(name.toLowerCase());
}

function redactHeaders(headers: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(headers).map(([name, value]) => [
      name,
      isSensitiveHeader(name) ? REDACTED : value,
    ]),
  );
}

/** Masks credentials, and sensitive query-string values, in a URL. Returns the input unchanged when it can't be parsed. */
export function redactUrl(raw: string): string {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return raw;
  }

  let changed = false;
  if (url.username || url.password) {
    url.username = "";
    url.password = "";
    changed = true;
  }

  const params = new URLSearchParams();
  url.searchParams.forEach((value, name) => {
    if (isSensitiveParam(name) && value !== REDACTED) {
      params.append(name, REDACTED);
      changed = true;
    } else {
      params.append(name, value);
    }
  });

  if (!changed) return raw;
  url.search = params.toString();
  return url.toString();
}

/**
 * Returns a copy of a history entry that is safe to persist: credentials in
 * request and response headers and URLs are masked. Request and response
 * bodies are left alone — their content can't be reliably classified.
 * Idempotent, so it can also scrub entries stored by an older version.
 */
export function redactEntry(entry: HistoryEntry): HistoryEntry {
  const { request, response } = entry;
  return {
    ...entry,
    request: {
      ...request,
      url: redactUrl(request.url),
      headers: redactHeaders(request.headers),
    },
    response: response.ok
      ? {
          ...response,
          headers: redactHeaders(response.headers),
          finalUrl: redactUrl(response.finalUrl),
        }
      : response,
  };
}

/** True when a stored request carries masked values the user must re-enter before sending. */
export function hasRedactedValues(entry: HistoryEntry): boolean {
  const { url, headers } = entry.request;
  return (
    url.includes(encodeURIComponent(REDACTED)) ||
    Object.values(headers).includes(REDACTED)
  );
}
