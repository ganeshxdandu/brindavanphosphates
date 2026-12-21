"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  Brain,
  Lightning,
  NavigationArrow,
  SealCheck,
  Stack,
} from "@phosphor-icons/react";

interface PillarCard {
  title: string;
  Icon: ComponentType<{ size?: number; weight?: "fill"; className?: string }>;
}

const PILLARS: PillarCard[] = [
  {
    title: "Flexible MOQs to suit diverse production needs.",
    Icon: Stack,
  },
  {
    title: "Skilled and trained manufacturing workforce.",
    Icon: Brain,
  },
  {
    title: "Fully equipped in-house quality control laboratory.",
    Icon: Lightning,
  },
  {
    title: "Reliable turnaround with adherence to delivery timelines.",
    Icon: NavigationArrow,
  },
];

const REVEAL_WORDS = [
  "specialises",
  "in",
  "manufacturing",
  "high-quality",
  "pharmaceutical",
  "formulations,",
  "including",
  "tablets,",
  "capsules,",
  "liquid",
  "orals,",
  "and",
  "semisolids",
  "such",
  "as",
  "ointments,",
  "gels,",
  "and",
  "creams.",
];

const INITIAL_WORD_OPACITY = 0.42;
const WORD_WINDOW = 0.26;
const MOBILE_BREAK_AFTER = new Set([2, 4, 7, 11, 15]);

export function AboutBripha() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const mobileRunwayRef = useRef<HTMLDivElement>(null);
  const mobileStickyRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let momentumUntil = 0;

    const updateAnimation = () => {
      const section = sectionRef.current;
      const sticky = stickyRef.current;
      if (!section || !sticky) return;

      const viewportHeight =
        document.documentElement.clientHeight || window.innerHeight;
      const isMobile =
        (document.documentElement.clientWidth || window.innerWidth) < 640;

      let progress = 0;

      if (isMobile && mobileRunwayRef.current && mobileStickyRef.current) {
        setStickyTop((prev) => (prev === 0 ? prev : 0));
        const runwayRect = mobileRunwayRef.current.getBoundingClientRect();
        const headHeight = mobileStickyRef.current.offsetHeight;
        const scrollDistance = Math.max(1, runwayRect.height - headHeight);
        const leadIn = viewportHeight * 0.08;
        const activeRange = Math.max(1, scrollDistance * 0.8 + leadIn);
        progress = Math.min(
          1,
          Math.max(0, (leadIn - runwayRect.top) / activeRange),
        );
      } else {
        const rect = section.getBoundingClientRect();
        const contentHeight = sticky.offsetHeight;
        const nextStickyTop = Math.min(0, viewportHeight - contentHeight);
        setStickyTop((prev) => (prev === nextStickyTop ? prev : nextStickyTop));

        const scrollDistance = Math.max(1, rect.height - viewportHeight);
        const leadIn = viewportHeight * 0.12;
        const activeRange = Math.max(1, scrollDistance * 0.75 + leadIn);
        progress = Math.min(
          1,
          Math.max(0, (leadIn - rect.top) / activeRange),
        );
      }

      const totalWords = REVEAL_WORDS.length;
      const step = (1 - WORD_WINDOW) / Math.max(1, totalWords - 1);

      for (let i = 0; i < totalWords; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;

        const start = i * step;
        const localProgress = Math.min(
          1,
          Math.max(0, (progress - start) / WORD_WINDOW),
        );
        const eased = 0.5 - 0.5 * Math.cos(Math.PI * localProgress);
        const opacity =
          INITIAL_WORD_OPACITY + (1 - INITIAL_WORD_OPACITY) * eased;
        el.style.opacity = opacity.toFixed(3);
      }
    };

    const tick = () => {
      rafId = 0;
      updateAnimation();
      // Keep syncing briefly after touch/scroll bursts so mobile momentum scrolling never lags
      if (performance.now() < momentumUntil) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScrollOrResize = () => {
      momentumUntil = performance.now() + 1800;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    updateAnimation();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    document.addEventListener("scroll", onScrollOrResize, {
      passive: true,
      capture: true,
    });
    window.addEventListener("touchmove", onScrollOrResize, { passive: true });
    window.addEventListener("touchend", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    const observer =
      typeof IntersectionObserver !== "undefined" && sectionRef.current
        ? new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) {
                onScrollOrResize();
              }
            },
            { threshold: 0 },
          )
        : null;

    if (observer && sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      document.removeEventListener("scroll", onScrollOrResize, {
        capture: true,
      });
      window.removeEventListener("touchmove", onScrollOrResize);
      window.removeEventListener("touchend", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-bripha-heading"
      className="relative mx-auto w-full max-w-[1440px] sm:min-h-[195vh] xl:min-h-0 xl:h-[185vh]"
    >
      <div
        ref={stickyRef}
        style={{ top: `${stickyTop}px` }}
        className="px-4 py-10 sm:sticky sm:flex sm:min-h-screen sm:flex-col sm:justify-center sm:px-8 sm:py-10 lg:px-[36px] lg:py-8"
      >
        {/* On mobile (< sm), pin the statement block at top while words fill before cards rise into place */}
        <div ref={mobileRunwayRef} className="max-sm:min-h-[125vh] sm:contents">
          <div
            ref={mobileStickyRef}
            className="max-sm:sticky max-sm:top-0 max-sm:z-20 max-sm:bg-page max-sm:pt-8 max-sm:pb-6 sm:contents"
          >
            <p className="font-sans text-[14px] font-normal tracking-[-0.01em] text-eyebrow sm:text-[15px]">
              About Us
            </p>

            <h2
              id="about-bripha-heading"
              className="mt-4 max-w-[1180px] font-sans text-[22px] font-normal leading-[1.22] tracking-[-0.01em] text-brand min-[375px]:text-[23px] min-[400px]:text-[24.5px] min-[430px]:text-[26px] sm:mt-6 sm:text-[36px] sm:leading-[1.2] sm:tracking-[-0.015em] lg:text-[44px] xl:text-[50px]"
            >
              <span>
                BRIPHA (A Unit of Brindavan Phosphates{" "}
                <span className="inline-flex h-[28px] max-w-[175px] items-center gap-1.5 overflow-hidden align-middle rounded-full border border-brand/15 bg-gradient-to-r from-card-tinted to-[#e1f0f3] px-2.5 font-sans text-[12px] font-medium leading-none tracking-[-0.01em] text-brand sm:h-[38px] sm:max-w-[220px] sm:gap-2 sm:px-3.5 sm:text-[14px] lg:h-[46px] lg:max-w-[250px] lg:px-4 lg:text-[16px] xl:h-[52px] xl:max-w-[280px] xl:text-[18px]">
                  <SealCheck
                    weight="fill"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 sm:h-5 sm:w-5 lg:h-6 lg:w-6 xl:h-7 xl:w-7"
                  />
                  <span className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,#000_8%,#000_92%,transparent_100%)]">
                    <span className="flex w-max items-center whitespace-nowrap will-change-transform animate-[typography-marquee-scroll_10s_linear_infinite]">
                      <span className="pr-4">
                        32+ Years of Trust &amp; Excellence &bull;
                      </span>
                      <span aria-hidden="true" className="pr-4">
                        32+ Years of Trust &amp; Excellence &bull;
                      </span>
                    </span>
                  </span>
                </span>
                )
              </span>{" "}
              {REVEAL_WORDS.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span
                    ref={(el) => {
                      wordRefs.current[index] = el;
                    }}
                    style={{ opacity: INITIAL_WORD_OPACITY }}
                    className="will-change-[opacity]"
                  >
                    {word}
                  </span>
                  {MOBILE_BREAK_AFTER.has(index) && <br className="sm:hidden" />}
                  {index < REVEAL_WORDS.length - 1 ? " " : ""}
                </span>
              ))}
            </h2>
          </div>
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-1 gap-2.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:mt-11 xl:grid-cols-4 xl:gap-4">
          {PILLARS.map(({ title, Icon }) => (
            <article
              key={title}
              className="flex flex-row items-center gap-3.5 rounded-[12px] bg-card-tinted p-3.5 transition-colors duration-200 hover:bg-card-hover sm:min-h-[236px] sm:flex-col sm:items-stretch sm:justify-between sm:gap-0 sm:rounded-[14px] sm:p-7 xl:min-h-[268px] xl:px-5 xl:py-7"
            >
              <div className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-card text-brand sm:h-[42px] sm:w-[42px]">
                <Icon
                  size={18}
                  weight="fill"
                  aria-hidden="true"
                  className="sm:h-5 sm:w-5"
                />
              </div>

              <h3 className="mt-0 font-sans text-[14.5px] font-medium leading-[1.3] tracking-[-0.02em] text-heading min-[375px]:text-[15px] sm:mt-10 sm:text-[21px] sm:leading-[1.26] sm:tracking-[-0.03em] lg:text-[23px] xl:text-[22px] xl:leading-[1.24] xl:tracking-[-0.045em] min-[1360px]:text-[24px]">
                {title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
