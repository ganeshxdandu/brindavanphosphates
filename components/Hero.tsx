"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { CtaButton } from "@/components/CtaButton";

const HERO_SLIDES = [
  {
    src: "/hero/bripha_hero_01.webp",
    mobileSrc: "/hero/bripha_hero_01_mobile.webp",
    alt: "Pharmaceutical specialist operating a stainless steel sterile processing vessel in a BRIPHA cleanroom",
  },
  {
    src: "/hero/bripha_hero_02.webp",
    mobileSrc: "/hero/bripha_hero_02_mobile.webp",
    alt: "BRIPHA manufacturing technician standing on the cleanroom production platform",
  },
] as const;

const SLIDE_INTERVAL_MS = 5500;

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [activeSlide]);

  return (
    <section
      id="home"
      aria-label="BRIPHA Hero"
      className="relative mx-auto flex h-[calc(100svh-16px)] min-h-[560px] w-full max-w-[1920px] flex-col justify-between overflow-hidden rounded-[16px] bg-[#0a2328] sm:h-[calc(100vh-20px)] sm:rounded-[20px]"
    >
      {/* Background Slideshow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <picture key={slide.src} className="absolute inset-0 block h-full w-full">
              <source media="(max-width: 767px)" srcSet={slide.mobileSrc} />
              <img
                src={slide.src}
                alt={slide.alt}
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "low"}
                decoding={idx === 0 ? "sync" : "async"}
                className={`h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            </picture>
          );
        })}

        {/* 40% Black Overlay for Contrast */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Top Overlay Navigation */}
      <Navbar />

      {/* Bottom Split Editorial Content */}
      <div className="relative z-20 mt-auto flex flex-col justify-end gap-6 px-4 pb-11 pt-16 sm:px-[25px] sm:pb-12 lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pb-12">
        <h1 className="font-sans text-[38px] font-medium leading-[1.06] tracking-[-0.03em] text-white sm:text-[52px] md:text-[58px] lg:text-[62px] xl:text-[72px] 2xl:text-[78px]">
          Global Trust Through
          <br />
          Local Excellence
        </h1>

        <div className="max-w-[400px] lg:max-w-[425px]">
          <p className="font-sans text-[14.5px] font-normal leading-[1.48] tracking-[-0.015em] text-white/90 sm:text-[16px] lg:text-[17px]">
            From tablets and capsules to oral liquids and semisolids, we
            provide high-volume, scalable production solutions tailored to your
            requirements.
          </p>

          <div className="mt-5 sm:mt-6">
            <CtaButton
              href="#contact"
              label="Discuss Your Manufacturing Requirement"
              variant="inverse"
            />
          </div>
        </div>
      </div>

      {/* Minimal Slideshow Indicators */}
      <div
        role="tablist"
        aria-label="Hero slideshow slides"
        className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show slide ${idx + 1} of ${HERO_SLIDES.length}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${
                isActive
                  ? "w-7 bg-white"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
