"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ?? "";

export const isRecaptchaEnabled = RECAPTCHA_SITE_KEY.length > 0;

interface GrecaptchaClient {
  ready?: (callback: () => void) => void;
  render: (
    container: HTMLElement,
    parameters: {
      sitekey: string;
      theme?: "light" | "dark";
      size?: "normal" | "compact";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => number;
  reset: (widgetId?: number) => void;
}

declare global {
  interface Window {
    grecaptcha?: GrecaptchaClient;
    __onBriphaRecaptchaLoad?: () => void;
  }
}

const RECAPTCHA_SCRIPT_ID = "google-recaptcha-v2-api";
const LOAD_TIMEOUT_MS = 12000;
let recaptchaLoadPromise: Promise<GrecaptchaClient> | null = null;

function waitForGrecaptchaReady(
  resolve: (client: GrecaptchaClient) => void,
  reject: (reason: Error) => void,
  timeoutId: ReturnType<typeof setTimeout>,
) {
  const client = window.grecaptcha;
  if (!client) {
    clearTimeout(timeoutId);
    recaptchaLoadPromise = null;
    reject(new Error("reCAPTCHA failed to initialize."));
    return;
  }

  const finish = () => {
    clearTimeout(timeoutId);
    if (window.grecaptcha?.render) {
      resolve(window.grecaptcha);
    } else {
      recaptchaLoadPromise = null;
      reject(new Error("reCAPTCHA failed to initialize."));
    }
  };

  if (typeof client.ready === "function") {
    client.ready(finish);
  } else {
    finish();
  }
}

function loadRecaptchaApi(forceReload = false): Promise<GrecaptchaClient> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("reCAPTCHA requires a browser environment."));
  }

  if (window.grecaptcha?.render) {
    return Promise.resolve(window.grecaptcha);
  }

  if (forceReload) {
    document.getElementById(RECAPTCHA_SCRIPT_ID)?.remove();
    recaptchaLoadPromise = null;
  }

  if (recaptchaLoadPromise) {
    return recaptchaLoadPromise;
  }

  recaptchaLoadPromise = new Promise<GrecaptchaClient>((resolve, reject) => {
    let settled = false;
    let pollId: ReturnType<typeof setInterval> | null = null;

    const cleanupTimers = () => {
      clearTimeout(timeoutId);
      if (pollId !== null) {
        clearInterval(pollId);
        pollId = null;
      }
    };

    const timeoutId = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanupTimers();
      document.getElementById(RECAPTCHA_SCRIPT_ID)?.remove();
      recaptchaLoadPromise = null;
      reject(new Error("Google reCAPTCHA timed out while loading."));
    }, LOAD_TIMEOUT_MS);

    const resolveWhenReady = () => {
      if (settled) return;
      settled = true;
      cleanupTimers();
      waitForGrecaptchaReady(resolve, reject, timeoutId);
    };

    const fail = (message: string) => {
      if (settled) return;
      settled = true;
      cleanupTimers();
      document.getElementById(RECAPTCHA_SCRIPT_ID)?.remove();
      recaptchaLoadPromise = null;
      reject(new Error(message));
    };

    window.__onBriphaRecaptchaLoad = resolveWhenReady;

    // Poll briefly in case Fast Refresh reset module state while an existing script finished loading
    pollId = setInterval(() => {
      if (window.grecaptcha?.render) {
        resolveWhenReady();
      }
    }, 100);

    const existingScript = document.getElementById(RECAPTCHA_SCRIPT_ID);
    if (existingScript) {
      if (window.grecaptcha?.render) {
        resolveWhenReady();
      }
      return;
    }

    const script = document.createElement("script");
    script.id = RECAPTCHA_SCRIPT_ID;
    script.src =
      "https://www.google.com/recaptcha/api.js?onload=__onBriphaRecaptchaLoad&render=explicit";
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      fail("Could not load Google reCAPTCHA. Check your network connection.");
    };
    document.head.appendChild(script);
  });

  return recaptchaLoadPromise;
}

interface RecaptchaV2Props {
  /** Increment to clear the current token and reset the checkbox widget. */
  resetTrigger?: number;
  onTokenChange: (token: string | null) => void;
  className?: string;
}

/**
 * Google reCAPTCHA v2 ("I'm not a robot" checkbox) wrapper with resilient script loading,
 * fresh mount nodes per lifecycle, explicit loading/retry UI, and Formspree token syncing.
 */
export function RecaptchaV2({
  resetTrigger = 0,
  onTokenChange,
  className = "",
}: RecaptchaV2Props) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const onTokenChangeRef = useRef(onTokenChange);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    onTokenChangeRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const updateScale = () => {
      const availableWidth = el.clientWidth;
      if (availableWidth <= 0) return;
      const nextScale = Math.min(1, availableWidth / 304);
      setScale(Math.round(nextScale * 1000) / 1000);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleRetry = useCallback(() => {
    setStatus("loading");
    setLoadError(null);
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!isRecaptchaEnabled) return;

    let cancelled = false;
    const container = containerRef.current;
    if (!container) return;

    loadRecaptchaApi(attempt > 0)
      .then((grecaptcha) => {
        if (cancelled || !containerRef.current) return;

        // Always mount into a fresh child node so StrictMode / remounts never reuse a bound element
        const mountNode = document.createElement("div");
        containerRef.current.replaceChildren(mountNode);

        widgetIdRef.current = grecaptcha.render(mountNode, {
          sitekey: RECAPTCHA_SITE_KEY,
          theme: "light",
          size: "normal",
          callback: (token) => onTokenChangeRef.current(token),
          "expired-callback": () => onTokenChangeRef.current(null),
          "error-callback": () => onTokenChangeRef.current(null),
        });

        setLoadError(null);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error
            ? error.message
            : "Could not load verification widget.";
        setLoadError(message);
        setStatus("error");
      });

    return () => {
      cancelled = true;
      widgetIdRef.current = null;
      if (container) {
        container.replaceChildren();
      }
    };
  }, [attempt]);

  useEffect(() => {
    if (resetTrigger === 0 || widgetIdRef.current === null) return;
    try {
      window.grecaptcha?.reset(widgetIdRef.current);
    } catch {
      // Ignore if widget DOM was torn down during unmount
    }
    onTokenChangeRef.current(null);
  }, [resetTrigger]);

  if (!isRecaptchaEnabled) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <div
        className={`rounded-[7px] border border-dashed border-[#c7d7da] bg-[#f5f8f9] px-3.5 py-2.5 font-sans text-[12px] text-muted ${className}`}
      >
        reCAPTCHA v2 placeholder — set{" "}
        <code className="font-mono text-[11px] text-heading">
          NEXT_PUBLIC_RECAPTCHA_SITE_KEY
        </code>{" "}
        in{" "}
        <code className="font-mono text-[11px] text-heading">.env.local</code>{" "}
        to render the verification checkbox.
      </div>
    );
  }

  return (
    <div className={className}>
      {status === "error" && loadError ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-[7px] border border-red-200 bg-red-50 px-3.5 py-2.5 font-sans text-[12.5px] text-red-700"
        >
          <span>{loadError}</span>
          <button
            type="button"
            onClick={handleRetry}
            className="cursor-pointer rounded bg-white px-2.5 py-1 text-[12px] font-medium text-brand shadow-xs transition-colors hover:bg-teal-50"
          >
            Retry
          </button>
        </div>
      ) : (
        <div
          ref={wrapperRef}
          className="relative w-full overflow-visible"
          style={{ minHeight: `${Math.ceil(78 * scale)}px` }}
        >
          {status === "loading" && (
            <div className="pointer-events-none absolute inset-0 z-10 flex h-[74px] w-full max-w-[304px] items-center rounded-[4px] border border-[#e3eaec] bg-[#f8fafb] px-3.5 font-sans text-[12.5px] text-muted">
              Loading verification check...
            </div>
          )}
          <div
            ref={containerRef}
            className="w-[304px] origin-top-left"
            style={
              scale < 1
                ? {
                    transform: `scale(${scale})`,
                    height: `${Math.ceil(78 * scale)}px`,
                  }
                : undefined
            }
          />
        </div>
      )}
    </div>
  );
}
