"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";

interface CapabilityOption {
  label: string;
  kind: "formulation" | "packaging";
}

interface CapabilityItem {
  id: string;
  name: string;
  metric: string;
  unit: string;
  batchSize?: string;
  image: string;
  imageAlt: string;
  visualOffsetClass?: string;
  options: CapabilityOption[];
}

const CAPABILITIES: CapabilityItem[] = [
  {
    id: "tablets",
    name: "Tablets",
    metric: "74.3M",
    unit: "tablets/month",
    image: "/capabilities/tablets.png",
    imageAlt: "Scored pharmaceutical tablet rendered in 3D",
    visualOffsetClass: "scale-[0.74]",
    options: [
      { label: "Uncoated", kind: "formulation" },
      { label: "Film-Coated", kind: "formulation" },
      { label: "Enteric-Coated", kind: "formulation" },
      { label: "Bilayer", kind: "formulation" },
      { label: "Alu-Alu", kind: "packaging" },
      { label: "PVC/PVDC Blister", kind: "packaging" },
    ],
  },
  {
    id: "capsules",
    name: "Capsules",
    metric: "8.3M",
    unit: "capsules/month",
    image: "/capabilities/capsules.png",
    imageAlt: "Two-tone pharmaceutical capsule with pellets rendered in 3D",
    visualOffsetClass: "scale-[0.94] translate-x-[1%]",
    options: [
      { label: "Hard Gelatin", kind: "formulation" },
      { label: "HPMC (Powder & Pellets)", kind: "formulation" },
      { label: "Alu-Alu", kind: "packaging" },
      { label: "Blister", kind: "packaging" },
    ],
  },
  {
    id: "semisolids",
    name: "Semisolids",
    metric: "3.7M",
    unit: "tubes/month",
    batchSize: "500–1,000 kg",
    image: "/capabilities/semisolids.png",
    imageAlt: "Pharmaceutical cream and ointment tube rendered in 3D",
    visualOffsetClass: "scale-[1.06] translate-x-[8%] translate-y-[6%]",
    options: [
      { label: "Creams", kind: "formulation" },
      { label: "Ointments", kind: "formulation" },
      { label: "Gels", kind: "formulation" },
      {
        label: "Aluminium Tubes With Tamper-Evidence (15–50\u00A0G)",
        kind: "packaging",
      },
      {
        label: "Lami Tubes With Tamper-Evidence (15–50\u00A0G)",
        kind: "packaging",
      },
    ],
  },
  {
    id: "liquid-orals",
    name: "Liquid Orals",
    metric: "1.4M",
    unit: "bottles/month",
    batchSize: "1,000–3,000 L",
    image: "/capabilities/oral-liquids.png",
    imageAlt: "Pharmaceutical oral liquid glass bottle rendered in 3D",
    visualOffsetClass: "scale-[1.15] -translate-y-[3%]",
    options: [
      { label: "Syrups", kind: "formulation" },
      { label: "Suspensions", kind: "formulation" },
      { label: "PET & Glass (30–200 ML)", kind: "packaging" },
    ],
  },
];

const TICK_MASK_RADIUS = 186;
const TICK_MASK_CIRCUMFERENCE = 2 * Math.PI * TICK_MASK_RADIUS;
const DIAL_START_DEG = -90;
const INTRO_END = 0.16;
const SLIDE_SPAN = (1 - INTRO_END) / CAPABILITIES.length; // 0.21 per capability

interface RadialTick {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
  isMajor: boolean;
}

const RADIAL_TICKS: RadialTick[] = Array.from({ length: 72 }, (_, i) => {
  const isMajor = i % 6 === 0;
  const rInner = isMajor ? 174 : 181;
  const rOuter = isMajor ? 196 : 193;
  const rad = ((DIAL_START_DEG + i * 5) * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  return {
    x1: (200 + cos * rInner).toFixed(2),
    y1: (200 + sin * rInner).toFixed(2),
    x2: (200 + cos * rOuter).toFixed(2),
    y2: (200 + sin * rOuter).toFixed(2),
    isMajor,
  };
});

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function Capabilities() {
  const tickMaskId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const introLayerRef = useRef<HTMLDivElement>(null);
  const showcaseLayerRef = useRef<HTMLDivElement>(null);
  const dialTickArcRef = useRef<SVGCircleElement>(null);
  const mobileTabsRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let rafId = 0;
    let momentumUntil = 0;

    const updateFromScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const viewportHeight =
        document.documentElement.clientHeight || window.innerHeight;
      const rect = section.getBoundingClientRect();
      const scrollDistance = Math.max(1, rect.height - viewportHeight);

      // Pinned progress across the 100vh runway (0 when top locks at 0, 1 when bottom leaves)
      const pinnedProgress = clamp01(-rect.top / scrollDistance);

      // Intro fades out across 0 -> INTRO_END while showcase glides in
      const morphT = clamp01((pinnedProgress - 0.04) / (INTRO_END - 0.04));
      const introFade = 1 - easeOutCubic(morphT);
      const showcaseReveal = easeOutCubic(
        clamp01((pinnedProgress - 0.05) / (INTRO_END - 0.05)),
      );

      if (introLayerRef.current) {
        introLayerRef.current.style.opacity = introFade.toFixed(3);
        introLayerRef.current.style.transform = `translate3d(0, ${(-18 * morphT).toFixed(2)}px, 0) scale(${(1 - 0.06 * morphT).toFixed(4)})`;
        introLayerRef.current.style.pointerEvents =
          introFade < 0.05 ? "none" : "auto";
      }

      if (showcaseLayerRef.current) {
        showcaseLayerRef.current.style.opacity = showcaseReveal.toFixed(3);
        showcaseLayerRef.current.style.transform = `translate3d(0, ${(22 * (1 - showcaseReveal)).toFixed(2)}px, 0) scale(${(0.97 + 0.03 * showcaseReveal).toFixed(4)})`;
      }

      // Compute active capability (0..3) and continuous ring progress (0 -> 1)
      let nextIndex = 0;
      let ringProgress = 0;

      if (pinnedProgress <= INTRO_END) {
        nextIndex = 0;
        const introRingT = clamp01(pinnedProgress / INTRO_END);
        ringProgress = 0.25 * easeOutCubic(introRingT);
      } else {
        const capabilitiesT = (pinnedProgress - INTRO_END) / (1 - INTRO_END);
        nextIndex = Math.min(
          CAPABILITIES.length - 1,
          Math.floor(capabilitiesT * CAPABILITIES.length),
        );
        // Reaches 0.25 at Tablets, 0.50 at Capsules, 0.75 at Semisolids, 1.00 at Liquid Orals
        const sweepT = clamp01(
          (pinnedProgress - INTRO_END) / (1 - INTRO_END - SLIDE_SPAN),
        );
        ringProgress = 0.25 + sweepT * 0.75;
      }

      if (dialTickArcRef.current) {
        const tickOffset = TICK_MASK_CIRCUMFERENCE * (1 - ringProgress);
        dialTickArcRef.current.style.strokeDashoffset = tickOffset.toFixed(2);
      }

      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const tick = () => {
      rafId = 0;
      updateFromScroll();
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

    updateFromScroll();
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

  const jumpToCapability = useCallback((index: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const viewportHeight =
      document.documentElement.clientHeight || window.innerHeight;
    const sectionTop = window.scrollY + section.getBoundingClientRect().top;
    const scrollDistance = Math.max(1, section.offsetHeight - viewportHeight);
    const targetProgress = INTRO_END + (index + 0.35) * SLIDE_SPAN;

    window.scrollTo({
      top: sectionTop + targetProgress * scrollDistance,
      behavior: "smooth",
    });
  }, []);

  const current = CAPABILITIES[activeIndex];

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      aria-label="Our Capabilities"
      className="relative h-[460vh] w-full border-y border-border-subtle/50 bg-[#f4f8f9]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#f4f8f9] supports-[height:100dvh]:h-[100dvh]">
        <div className="relative mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-4 py-6 sm:px-8 sm:py-8 lg:px-[36px] lg:py-9">
          {/* Always-visible Top Chrome Anchor */}
          <div className="relative z-30 flex shrink-0 items-center gap-4">
            <p className="flex shrink-0 items-center gap-1 font-sans text-[11px] tracking-[-0.02em] uppercase sm:text-[12px]">
              <span className="font-normal text-eyebrow">OUR</span>
              <span className="font-semibold text-heading">CAPABILITIES</span>
            </p>

            <span
              aria-hidden="true"
              className="h-px flex-1 bg-border-subtle/80"
            />

            <p
              aria-live="polite"
              className="shrink-0 font-sans text-[13px] tabular-nums tracking-[-0.02em] sm:text-[14px]"
            >
              <span className="font-medium text-heading">
                0{activeIndex + 1}
              </span>
              <span className="font-normal text-eyebrow">
                /0{CAPABILITIES.length}
              </span>
            </p>
          </div>

          {/* Intro Choreography Overlay (animates into 01/04 Tablets during initial pinned scroll) */}
          <div
            ref={introLayerRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-5 pt-10 text-center"
          >
            <h2 className="relative max-w-[680px] font-sans text-[34px] font-medium leading-[1.1] tracking-[-0.035em] text-heading sm:text-[48px] lg:text-[58px]">
              Four Dosage Forms.
              <span className="block text-statement-muted">
                Engineered for Scale.
              </span>
            </h2>

            <p className="relative mt-4 max-w-[540px] font-sans text-[15px] tracking-tight font-normal leading-[1.5] text-muted sm:text-[17px] lg:text-[20px]">
              Dedicated manufacturing lines spanning solid, semisolid, and liquid
              oral formulations.
            </p>
          </div>

          {/* Main 4-Slide Capability Stage */}
          <div
            ref={showcaseLayerRef}
            style={{ opacity: 0 }}
            className="relative z-10 flex min-h-0 flex-1 flex-col justify-between"
          >

          {/* Mobile / Tablet Selector Row (< lg) */}
          <div
            ref={mobileTabsRef}
            role="tablist"
            aria-label="Capability categories"
            className="mt-5 flex w-full items-center justify-between gap-4 overflow-x-auto border-b border-border-subtle/80 sm:mt-6 sm:justify-center sm:gap-10 lg:hidden"
          >
            {CAPABILITIES.map((cap, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => jumpToCapability(index)}
                  className={`-mb-px shrink-0 cursor-pointer border-b-2 pb-2.5 font-sans text-[13px] tracking-[-0.02em] transition-colors duration-200 min-[375px]:text-[14px] sm:text-[16px] ${
                    isActive
                      ? "border-brand font-medium text-heading"
                      : "border-transparent font-normal text-[#b5c3c6] hover:text-muted"
                  }`}
                >
                  {cap.name}
                </button>
              );
            })}
          </div>

          {/* Center Stage (stacked on mobile, side-by-side on tablet md+, symmetrical 3-column on desktop lg+) */}
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-6 py-2 sm:gap-8 md:grid md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-12 xl:gap-16">
            {/* Left Capability Menu (Desktop lg+) */}
            <div
              role="tablist"
              aria-label="Capability categories"
              className="hidden flex-col items-end gap-3.5 text-right lg:flex xl:gap-4"
            >
              {CAPABILITIES.map((cap, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpToCapability(index)}
                    className={`cursor-pointer font-sans text-[23px] leading-[1.2] tracking-[-0.03em] transition-all duration-300 xl:text-[26px] ${
                      isActive
                        ? "font-medium text-heading"
                        : "font-normal text-[#c2cfd2] hover:text-statement-muted"
                    }`}
                  >
                    {cap.name}
                  </button>
                );
              })}
            </div>

            {/* Center Radial Dial + Product Visual */}
            <div className="relative mx-auto flex h-[256px] w-[256px] items-center justify-center min-[375px]:h-[280px] min-[375px]:w-[280px] sm:h-[324px] sm:w-[324px] md:mx-0 md:h-[348px] md:w-[348px] lg:h-[404px] lg:w-[404px] xl:h-[468px] xl:w-[468px]">
              <svg
                viewBox="0 0 400 400"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  {/* Continuous progressive sweep mask illuminating radial dial ticks */}
                  <mask id={tickMaskId}>
                    <circle
                      ref={dialTickArcRef}
                      cx="200"
                      cy="200"
                      r={TICK_MASK_RADIUS}
                      fill="none"
                      stroke="white"
                      strokeWidth="36"
                      strokeDasharray={TICK_MASK_CIRCUMFERENCE}
                      strokeDashoffset={TICK_MASK_CIRCUMFERENCE * 0.75}
                      transform={`rotate(${DIAL_START_DEG} 200 200)`}
                    />
                  </mask>
                </defs>

                {/* Base calibrated dial tick ring (72 precision ticks) */}
                <g>
                  {RADIAL_TICKS.map((tick, idx) => (
                    <line
                      key={idx}
                      x1={tick.x1}
                      y1={tick.y1}
                      x2={tick.x2}
                      y2={tick.y2}
                      stroke={tick.isMajor ? "#bfd3d7" : "#dce7e9"}
                      strokeWidth={tick.isMajor ? "1.6" : "1.15"}
                      strokeLinecap="round"
                    />
                  ))}
                </g>

                {/* Active teal-illuminated dial ticks */}
                <g mask={`url(#${tickMaskId})`}>
                  {RADIAL_TICKS.map((tick, idx) => (
                    <line
                      key={idx}
                      x1={tick.x1}
                      y1={tick.y1}
                      x2={tick.x2}
                      y2={tick.y2}
                      stroke="#12616D"
                      strokeOpacity={tick.isMajor ? "1" : "0.8"}
                      strokeWidth={tick.isMajor ? "1.8" : "1.3"}
                      strokeLinecap="round"
                    />
                  ))}
                </g>
              </svg>

              {/* Soft grounded studio shadow (breathes in sync with levitation) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[19%] left-1/2 -translate-x-1/2"
              >
                <div className="h-3.5 w-[112px] animate-[capability-shadow_4.6s_ease-in-out_infinite] rounded-full bg-[#0a3c44]/10 blur-[9px] motion-reduce:animate-none sm:h-4 sm:w-[148px] lg:w-[186px] xl:w-[216px]" />
              </div>

              {/* Stacked 3D product images with directional transition + levitation */}
              <div className="relative flex h-[64%] w-[64%] items-center justify-center">
                {CAPABILITIES.map((cap, index) => {
                  const isActive = index === activeIndex;
                  const directionOffset =
                    index < activeIndex
                      ? "-translate-y-4 scale-90"
                      : index > activeIndex
                        ? "translate-y-4 scale-90"
                        : "translate-y-0 scale-100";

                  return (
                    <div
                      key={cap.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out ${
                        isActive
                          ? "opacity-100"
                          : "pointer-events-none opacity-0"
                      } ${directionOffset}`}
                    >
                      <div className="relative h-full w-full animate-[capability-levitate_4.6s_ease-in-out_infinite] will-change-transform motion-reduce:animate-none">
                        <Image
                          src={cap.image}
                          alt={cap.imageAlt}
                          fill
                          sizes="(max-width: 639px) 175px, (max-width: 1023px) 230px, 310px"
                          className={`object-contain select-none ${cap.visualOffsetClass ?? ""}`}
                          loading={index === 0 ? "eager" : undefined}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Metric + Formulations & Packaging Options */}
            <div className="mx-auto flex w-full max-w-[340px] flex-col items-center text-center md:mx-0 md:max-w-[330px] md:items-start md:text-left lg:max-w-[325px] xl:max-w-[332px]">
              <div
                key={`metric-${current.id}`}
                className="flex animate-[fadeInUp_320ms_ease-out] flex-wrap items-center justify-center gap-5 md:justify-start md:gap-6"
              >
                <div>
                  <p className="font-sans text-[38px] font-medium leading-none tracking-[-0.04em] text-heading tabular-nums min-[375px]:text-[42px] sm:text-[48px] xl:text-[54px]">
                    {current.metric}
                  </p>
                  <p className="mt-1 font-sans text-[12px] font-normal tracking-[-0.01em] text-muted sm:text-[13px]">
                    {current.unit}
                  </p>
                </div>

                {current.batchSize && (
                  <div className="border-l border-border-subtle pl-5 text-left">
                    <p className="font-sans text-[11px] font-normal tracking-[-0.01em] text-muted sm:text-[12px]">
                      Batch sizes
                    </p>
                    <p className="mt-0.5 font-sans text-[17px] font-medium leading-tight tracking-[-0.02em] text-heading tabular-nums sm:text-[20px]">
                      {current.batchSize}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-4 font-sans text-[11px] font-normal tracking-[-0.01em] text-muted sm:mt-6 sm:text-[12px]">
                Formulations &amp; Packaging Options
              </p>

              <div
                key={`pills-${current.id}`}
                className="mt-2.5 flex animate-[fadeInUp_360ms_ease-out] flex-wrap justify-center gap-1.5 sm:gap-2 md:justify-start"
              >
                {current.options.map((option) => (
                  <span
                    key={option.label}
                    className={`inline-flex items-center rounded-full border bg-card-tinted px-2.5 py-1 font-sans text-[10.5px] font-normal leading-tight tracking-[-0.01em] text-heading min-[375px]:text-[11px] sm:px-3 sm:py-[5px] sm:text-[12px] ${
                      option.kind === "packaging"
                        ? "border-dashed border-brand/35"
                        : "border-solid border-brand/35"
                    }`}
                  >
                    {option.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="flex items-center justify-between">
            <div
              className="flex items-center gap-1.5"
              aria-label="Capabilities progress"
            >
              {CAPABILITIES.map((cap, index) => {
                const isCompletedOrActive = index <= activeIndex;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    aria-label={`Jump to ${cap.name}`}
                    onClick={() => jumpToCapability(index)}
                    className={`h-[4px] w-3.5 cursor-pointer rounded-full transition-colors duration-300 sm:w-4 ${
                      isCompletedOrActive
                        ? "bg-brand"
                        : "bg-teal-200 hover:bg-teal-300"
                    }`}
                  />
                );
              })}
            </div>

            <p className="font-sans text-[10px] font-medium tracking-tight uppercase text-heading sm:text-[11px]">
              SCROLL TO EXPLORE
            </p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
