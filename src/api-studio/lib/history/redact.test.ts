import { describe, expect, it } from "vitest";
import { hasRedactedValues, REDACTED, redactEntry, redactUrl } from "./redact";
import type { HistoryEntry } from "./types";

function entry(overrides: Partial<HistoryEntry["request"]> = {}): HistoryEntry {
  return {
    id: "1",
    timestamp: 1,
    request: {
      method: "POST",
      url: "https://api.example.com/v1/items?page=2",
      headers: {
        Accept: "application/json",
        Authorization: "Bearer abc",
        "X-API-Key": "k-123",
        Cookie: "session=1",
        "Content-Type": "application/json",
      },
      body: '{"name":"x"}',
      ...overrides,
    },
    response: {
      ok: true,
      status: 200,
      statusText: "OK",
      headers: { "content-type": "application/json", "set-cookie": "a=b" },
      bodyText: '{"ok":true}',
      isBinary: false,
      durationMs: 1,
      sizeBytes: 11,
      finalUrl: "https://api.example.com/v1/items?page=2&access_token=zzz",
    },
  };
}

describe("redactEntry", () => {
  it("masks sensitive request and response headers and keeps the rest", () => {
    const result = redactEntry(entry());

    expect(result.request.headers).toEqual({
      Accept: "application/json",
      Authorization: REDACTED,
      "X-API-Key": REDACTED,
      Cookie: REDACTED,
      "Content-Type": "application/json",
    });
    expect(result.response.ok && result.response.headers).toEqual({
      "content-type": "application/json",
      "set-cookie": REDACTED,
    });
  });

  it("masks sensitive query values in the request and final URLs", () => {
    const result = redactEntry(
      entry({ url: "https://api.example.com/v1?page=2&api_key=secret" }),
    );

    expect(new URL(result.request.url).searchParams.get("api_key")).toBe(
      REDACTED,
    );
    expect(new URL(result.request.url).searchParams.get("page")).toBe("2");
    expect(
      result.response.ok &&
        new URL(result.response.finalUrl).searchParams.get("access_token"),
    ).toBe(REDACTED);
  });

  it("leaves the body, method and non-sensitive data untouched", () => {
    const original = entry();
    const result = redactEntry(original);

    expect(result.request.body).toBe(original.request.body);
    expect(result.request.method).toBe("POST");
    expect(result.response.ok && result.response.bodyText).toBe('{"ok":true}');
  });

  it("is idempotent", () => {
    const once = redactEntry(entry());
    expect(redactEntry(once)).toEqual(once);
  });

  it("keeps error responses as they are", () => {
    const failed: HistoryEntry = {
      ...entry(),
      response: {
        ok: false,
        kind: "timeout",
        message: "The request timed out.",
      },
    };
    expect(redactEntry(failed).response).toEqual(failed.response);
  });
});

describe("redactUrl", () => {
  it("strips embedded credentials", () => {
    expect(redactUrl("https://user:pass@example.com/path")).toBe(
      "https://example.com/path",
    );
  });

  it("returns the input unchanged when nothing is sensitive or it cannot be parsed", () => {
    expect(redactUrl("https://example.com/a?b=1")).toBe(
      "https://example.com/a?b=1",
    );
    expect(redactUrl("not a url")).toBe("not a url");
  });
});

describe("hasRedactedValues", () => {
  it("detects masked headers and masked query values", () => {
    expect(hasRedactedValues(redactEntry(entry()))).toBe(true);
    expect(
      hasRedactedValues(
        redactEntry(entry({ headers: {}, url: "https://a.io/?token=1" })),
      ),
    ).toBe(true);
    expect(hasRedactedValues(entry({ headers: { Accept: "x" } }))).toBe(false);
  });
});
