"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "@phosphor-icons/react";

const YOUTUBE_VIDEO_ID = "AOSZy1CTDAI";
const YOUTUBE_EMBED_URL = `https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`;

type ModalState = "closed" | "opening" | "open" | "closing";

export function CorporateFilm() {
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

  return (
    <section
      id="corporate-film"
      aria-labelledby="corporate-film-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14 lg:px-[36px] lg:py-16"
    >
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#07262c] sm:aspect-[16/9] sm:rounded-[20px] lg:aspect-[21/9] lg:rounded-[22px]">
        {/* Facility thumbnail poster */}
        <Image
          src="/thumbnail.png"
          alt="BRIPHA Production Block manufacturing facility"
          fill
          sizes="(max-width: 1440px) 100vw, 1368px"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        {/* Atmospheric Dark Scrim + Bottom-Left Editorial Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#07262c]/45 transition-colors duration-500 group-hover:bg-[#07262c]/38 motion-reduce:transition-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#061e23]/88 via-[#07262c]/35 to-transparent"
        />

        {/* Center Minimal Circular Play Button */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white shadow-[0_12px_32px_rgba(6,31,36,0.28)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-white/70 group-hover:bg-white/25 motion-reduce:transition-none motion-reduce:group-hover:scale-100 sm:h-20 sm:w-20"
        >
          <Play
            size={24}
            weight="fill"
            className="translate-x-[1.5px] sm:h-7 sm:w-7"
          />
        </div>

        {/* Bottom-Left Editorial Title & CTA */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-start p-5 sm:p-8 lg:p-11">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#87dce8] sm:text-[11.5px]">
            INSIDE BRIPHA
          </p>

          <h2
            id="corporate-film-heading"
            className="mt-2 max-w-[560px] font-sans text-[24px] font-medium leading-[1.12] tracking-[-0.03em] text-white sm:text-[32px] lg:text-[38px]"
          >
            A Glimpse Into Our Operations.
          </h2>

          <span className="mt-3.5 inline-flex items-center gap-2 border-b border-white/35 pb-0.5 font-sans text-[13.5px] font-medium tracking-[-0.01em] text-white/90 transition-colors duration-200 group-hover:border-white group-hover:text-white motion-reduce:transition-none sm:mt-4 sm:text-[14.5px]">
            <span>Watch Corporate Film</span>
            <Play size={12} weight="fill" aria-hidden="true" />
          </span>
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
    </section>
  );
}
