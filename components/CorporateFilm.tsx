"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "@phosphor-icons/react";

const YOUTUBE_VIDEO_ID = "AOSZy1CTDAI";
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`;

type ModalState = "closed" | "opening" | "open" | "closing";

export function CorporateFilm({ embedded = false }: { embedded?: boolean }) {
  const [modalState, setModalState] = useState<ModalState>("closed");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isRendered = modalState !== "closed";
  const isVisible = modalState === "open";
  const isPlayerActive = modalState === "opening" || modalState === "open";

  const openModal = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setModalState("open");
      return;
    }

    setModalState("opening");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setModalState((prev) => (prev === "opening" ? "open" : prev));
      });
    });
  };

  const closeModal = useCallback(() => {
    if (modalState !== "open" && modalState !== "opening") return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setModalState("closed");
      requestAnimationFrame(() => triggerRef.current?.focus());
      return;
    }

    setModalState("closing");
    timerRef.current = setTimeout(() => {
      setModalState("closed");
      timerRef.current = null;
      requestAnimationFrame(() => triggerRef.current?.focus());
    }, 200);
  }, [modalState]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isRendered) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (modalState === "open") {
      closeButtonRef.current?.focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isRendered, modalState, closeModal]);

  const Wrapper = embedded ? "div" : "section";

  return (
    <Wrapper
      id="corporate-film"
      aria-label={embedded ? undefined : "Corporate film"}
      className={
        embedded
          ? "mx-auto mt-8 w-full max-w-[1440px] px-4 sm:mt-10 sm:px-8 lg:mt-12 lg:px-[36px]"
          : "mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14 lg:px-[36px] lg:py-16"
      }
    >
      <div className="group relative aspect-video w-full overflow-hidden rounded-[16px] bg-black sm:rounded-[20px] lg:aspect-auto lg:h-[90vh] lg:rounded-[22px]">
        {/* Facility thumbnail poster */}
        <Image
          src="/thumbnail.webp"
          alt="BRIPHA Production Block manufacturing facility"
          fill
          sizes="(max-width: 1440px) 100vw, 1368px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        {/* Black Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/45 transition-colors duration-500 group-hover:bg-black/38 motion-reduce:transition-none"
        />

        {/* Center Minimal Circular Play Button */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/45 bg-white/15 text-white shadow-[0_12px_32px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-white/75 group-hover:bg-white/25 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-20 sm:w-20"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-5 w-5 translate-x-[1px] sm:h-6 sm:w-6"
          >
            <path d="M7.5 5.25C7.5 4.84 7.95 4.59 8.3 4.8L19.05 11.55C19.38 11.76 19.38 12.24 19.05 12.45L8.3 19.2C7.95 19.41 7.5 19.16 7.5 18.75V5.25Z" />
          </svg>
        </div>

        {/* Minimal "Play video" + Hand-Drawn Curved Arrow Pointing at Play Button */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[calc(50%+30px)] top-[calc(50%+26px)] z-10 flex items-end gap-2 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none sm:right-[calc(50%+38px)] sm:top-[calc(50%+32px)] sm:gap-2.5"
        >
          <span className="pb-0.5 font-sans text-[14px] font-medium tracking-[-0.015em] whitespace-nowrap drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)] sm:text-[16px]">
            Play video
          </span>

          <svg
            width="56"
            height="40"
            viewBox="0 0 56 40"
            fill="none"
            className="h-[32px] w-[46px] shrink-0 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:h-[40px] sm:w-[56px]"
          >
            <path
              d="M4 33C17 32 32 25 46 8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M36 9.5C40.5 8.5 44.5 7.5 47.5 6.5C47 10.2 46.8 14 47.2 17.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Full-Surface Accessible Trigger Button */}
        <button
          ref={triggerRef}
          type="button"
          onClick={openModal}
          aria-haspopup="dialog"
          aria-expanded={isRendered}
          aria-label="Watch Corporate Film: A Glimpse Into Our Operations"
          className="absolute inset-0 z-20 cursor-pointer rounded-[16px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:rounded-[20px] lg:rounded-[22px]"
        />
      </div>

      {/* Responsive Corporate Film Modal */}
      {isRendered && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="corporate-film-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 transition-opacity duration-200 ease-out motion-reduce:transition-none sm:p-8 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={closeModal}
            className="fixed inset-0 bg-[#051b20]/82 backdrop-blur-sm"
          />

          {/* Video Dialog Frame */}
          <div
            className={`relative z-10 w-full max-w-[1120px] transition-all duration-200 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-2 scale-[0.97] opacity-0"
            }`}
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div className="min-w-0">
                <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#87dce8]">
                  INSIDE BRIPHA
                </p>
                <h3
                  id="corporate-film-modal-title"
                  className="truncate font-sans text-[16px] font-medium tracking-[-0.02em] text-white sm:text-[18px]"
                >
                  A Glimpse Into Our Operations.
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close corporate film"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-colors hover:border-white/45 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                <X size={18} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-[14px] border border-white/15 bg-black shadow-2xl sm:rounded-[18px]">
              {isPlayerActive && (
                <iframe
                  src={YOUTUBE_EMBED_URL}
                  title="BRIPHA Corporate Film — A Glimpse Into Our Operations"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 h-full w-full border-0"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </Wrapper>
  );
}
