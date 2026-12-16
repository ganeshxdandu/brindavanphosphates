"use client";

import { useEffect, useRef, useState } from "react";

export const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ?? "";

export const isRecaptchaEnabled = RECAPTCHA_SITE_KEY.length > 0;

interface GrecaptchaClient {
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
let recaptchaLoadPromise: Promise<GrecaptchaClient> | null = null;

function loadRecaptchaApi(): Promise<GrecaptchaClient> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("reCAPTCHA requires a browser environment."));
  }

  if (window.grecaptcha?.render) {
    return Promise.resolve(window.grecaptcha);
  }

  if (recaptchaLoadPromise) {
    return recaptchaLoadPromise;
  }

  recaptchaLoadPromise = new Promise<GrecaptchaClient>((resolve, reject) => {
    window.__onBriphaRecaptchaLoad = () => {
      if (window.grecaptcha?.render) {
        resolve(window.grecaptcha);
      } else {
        recaptchaLoadPromise = null;
        reject(new Error("reCAPTCHA failed to initialize."));
      }
    };

    const existingScript = document.getElementById(RECAPTCHA_SCRIPT_ID);
    if (existingScript) return;

    const script = document.createElement("script");
    script.id = RECAPTCHA_SCRIPT_ID;
    script.src =
      "https://www.google.com/recaptcha/api.js?onload=__onBriphaRecaptchaLoad&render=explicit";
    script.async = true;
    script.defer = true;
    script.onerror = () => {
      recaptchaLoadPromise = null;
      reject(new Error("Could not load Google reCAPTCHA. Check your network."));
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
 * Google reCAPTCHA v2 ("I'm not a robot" checkbox) wrapper with explicit rendering,
 * shared script loading, StrictMode safety, and Formspree token syncing.
 */
export function RecaptchaV2({
  resetTrigger = 0,
  onTokenChange,
  className = "",
}: RecaptchaV2Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const onTokenChangeRef = useRef(onTokenChange);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    onTokenChangeRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    if (!isRecaptchaEnabled) return;

    let cancelled = false;
    const container = containerRef.current;
    if (!container) return;

    loadRecaptchaApi()
      .then((grecaptcha) => {
        if (cancelled || !containerRef.current) return;
        if (widgetIdRef.current !== null) return;

        // Clear container in case React StrictMode remounted before render completed
        containerRef.current.innerHTML = "";
        widgetIdRef.current = grecaptcha.render(containerRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          theme: "light",
          size: "normal",
          callback: (token) => onTokenChangeRef.current(token),
          "expired-callback": () => onTokenChangeRef.current(null),
          "error-callback": () => onTokenChangeRef.current(null),
        });
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        const message =
          error instanceof Error
            ? error.message
            : "Could not load verification widget.";
        setLoadError(message);
      });

    return () => {
      cancelled = true;
      widgetIdRef.current = null;
      if (container) {
        container.innerHTML = "";
      }
    };
  }, []);

  useEffect(() => {
    if (resetTrigger === 0 || widgetIdRef.current === null) return;
    window.grecaptcha?.reset(widgetIdRef.current);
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
      {loadError ? (
        <p
          role="alert"
          className="rounded-[7px] border border-red-200 bg-red-50 px-3.5 py-2 font-sans text-[12.5px] text-red-700"
        >
          {loadError}
        </p>
      ) : (
        <div className="min-h-[78px] w-full overflow-hidden">
          <div
            ref={containerRef}
            className="origin-top-left max-[380px]:scale-[0.88]"
          />
        </div>
      )}
    </div>
  );
}
