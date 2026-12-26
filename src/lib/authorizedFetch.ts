import { useCallback } from "react";

let refreshPromise: Promise<Response> | null = null;
let refreshCooldownUntil = 0;
let consecutiveOutageFailures = 0;
let lastOutageBackoffMs = 0;

const MAX_REFRESH_ATTEMPTS_PER_REQUEST = 1;
const DEFAULT_REFRESH_COOLDOWN_MS = 30_000;
const OUTAGE_BACKOFF_BASE_MS = 5_000;
const OUTAGE_BACKOFF_MAX_MS = 120_000;
const OUTAGE_JITTER_MIN = 0.75;
const OUTAGE_JITTER_MAX = 1.25;
const MAX_RETRY_AFTER_MS = 5 * 60 * 1000;

export function useAuthorizedFetch() {
  return useCallback(createAuthorizedFetch(), []);
}

export function parseRetryAfterMs(retryAfterValue: string | null): number | null {
  if (!retryAfterValue) return null;

  if (/^(0|[1-9]\d*)$/u.test(retryAfterValue)) {
    const retryAfterSeconds = Number(retryAfterValue);
    return retryAfterSeconds > 0
      ? Math.min(retryAfterSeconds * 1000, MAX_RETRY_AFTER_MS)
      : null;
  }

  const retryAt = Date.parse(retryAfterValue);
  if (Number.isNaN(retryAt)) return null;

  const deltaMs = retryAt - Date.now();
  return deltaMs > 0 ? Math.min(deltaMs, MAX_RETRY_AFTER_MS) : null;
}

function isOutageStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

function resetOutageBackoffState() {
  consecutiveOutageFailures = 0;
  lastOutageBackoffMs = 0;
}

function nextOutageBackoffMs(): number {
  consecutiveOutageFailures += 1;

  const logarithmicGrowth = 1 + Math.log2(consecutiveOutageFailures + 1);
  const jitterSpread = OUTAGE_JITTER_MAX - OUTAGE_JITTER_MIN;
  const jitter = OUTAGE_JITTER_MIN + Math.random() * jitterSpread;

  const rawBackoffMs = Math.round(OUTAGE_BACKOFF_BASE_MS * logarithmicGrowth * jitter);
  const clampedBackoffMs = Math.min(
    Math.max(rawBackoffMs, OUTAGE_BACKOFF_BASE_MS),
    OUTAGE_BACKOFF_MAX_MS
  );

  const monotonicBackoffMs = Math.max(clampedBackoffMs, lastOutageBackoffMs);
  lastOutageBackoffMs = monotonicBackoffMs;

  return monotonicBackoffMs;
}

function applyRefreshCooldown(options: {
  isOutage: boolean;
  retryAfterHeader: string | null;
}) {
  const retryAfterMs = parseRetryAfterMs(options.retryAfterHeader);
  let cooldownMs: number;

  if (retryAfterMs !== null) {
    cooldownMs = retryAfterMs;
    if (options.isOutage) {
      consecutiveOutageFailures += 1;
    } else {
      resetOutageBackoffState();
    }
  } else if (options.isOutage) {
    cooldownMs = nextOutageBackoffMs();
  } else {
    resetOutageBackoffState();
    cooldownMs = DEFAULT_REFRESH_COOLDOWN_MS;
  }

  refreshCooldownUntil = Date.now() + cooldownMs;
}

export function createAuthorizedFetch() {
  const getCsrfToken = (): string | undefined => {
    const cookies = document.cookie;
    if (cookies.length > 32768) return undefined;
    let selected: string | undefined;
    for (const part of cookies.split(";")) {
      const row = part.trimStart();
      if (!row.startsWith("csrf-token=")) continue;
      if (selected !== undefined) return undefined;
      selected = row.slice("csrf-token=".length);
    }
    if (selected === undefined) return undefined;
    try {
      const token = decodeURIComponent(selected);
      return /^[\x21-\x7e]{1,2048}$/u.test(token) ? token : undefined;
    } catch { return undefined; }
  };

  const fetchWithAuth = async (
    input: RequestInfo,
    init: RequestInit = {}
  ): Promise<Response> => {
    const csrfToken = getCsrfToken();
    const headers = new Headers(init.headers);

    if (csrfToken) {
      headers.set("x-csrf-token", csrfToken);
    }

    return fetch(input, {
      ...init,
      credentials: "include",
      headers,
    });
  };

  const requestRefresh = async (): Promise<Response> => {
    if (!refreshPromise) {
      refreshPromise = fetchWithAuth(`/oauth/refresh-token`, {
        method: "POST",
      }).finally(() => {
        refreshPromise = null;
      });
    }

    return refreshPromise;
  };

  const authorizedFetch = async (
    input: RequestInfo,
    init: RequestInit = {}
  ): Promise<Response> => {
    const capturedInit = { ...init, headers: new Headers(init.headers ?? (typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined)) };
    let response = await fetchWithAuth(input, capturedInit);

    if (response.status !== 401) {
      return response;
    }

    if (Date.now() < refreshCooldownUntil) {
      return response;
    }

    let refreshAttempts = 0;
    while (refreshAttempts < MAX_REFRESH_ATTEMPTS_PER_REQUEST) {
      refreshAttempts += 1;

      let refreshResponse: Response;
      try {
        refreshResponse = await requestRefresh();
      } catch {
        applyRefreshCooldown({
          isOutage: true,
          retryAfterHeader: null,
        });
        return response;
      }

      if (!refreshResponse.ok) {
        applyRefreshCooldown({
          isOutage: isOutageStatus(refreshResponse.status),
          retryAfterHeader: refreshResponse.headers.get("Retry-After"),
        });
        return response;
      }

      const retryAfter = parseRetryAfterMs(
        refreshResponse.headers.get("Retry-After")
      );

      if (retryAfter !== null) {
        await new Promise((resolve) => setTimeout(resolve, retryAfter));
      }

      response = await fetchWithAuth(input, capturedInit);
      if (response.status !== 401) {
        refreshCooldownUntil = 0;
        resetOutageBackoffState();
        return response;
      }
    }

    applyRefreshCooldown({
      isOutage: false,
      retryAfterHeader: response.headers.get("Retry-After"),
    });
    return response;
  };

  return authorizedFetch;
}
