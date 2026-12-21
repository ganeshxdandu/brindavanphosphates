"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowsOutSimple,
  Boat,
  CaretLeft,
  CaretRight,
  ShieldCheck,
  Train,
  Truck,
  X,
} from "@phosphor-icons/react";

import { CorporateFilm } from "./CorporateFilm";

const CONNECTIVITY_INDICATORS = [
  {
    label: "Road Connectivity",
    detail: "Direct NH-48 access; links to the Delhi\u2013Mumbai freight corridor.",
    Icon: Truck,
  },
  {
    label: "Rail Connectivity",
    detail: "Panoli station locally; Bharuch Junction (~20 km) for trunk lines.",
    Icon: Train,
  },
  {
    label: "Proximity to Major Ports",
    detail:
      "Dahej & Hazira for regional sea/bulk cargo; JNPT (~300 km) for deep-sea exports; Surat Airport (75 km) for air cargo.",
    Icon: Boat,
  },
  {
    label: "Pharma Readiness",
    detail: "Supports GDP/cold-chain cutoffs with multi-route redundancy.",
    Icon: ShieldCheck,
  },
] as const;

type FacilityCategory =
  | "Oral Solids"
  | "Oral Liquids"
  | "Semisolids"
  | "Packaging & Utilities";

type FilterTab = "All Infrastructure" | FacilityCategory;

interface FacilityPhoto {
  id: string;
  src: string;
  label: string;
  category: FacilityCategory;
}

const FILTER_TABS: FilterTab[] = [
  "All Infrastructure",
  "Oral Solids",
  "Oral Liquids",
  "Semisolids",
  "Packaging & Utilities",
];

const FACILITY_PHOTOS: FacilityPhoto[] = [
  {
    id: "fluid-bed-granulation",
    src: "/gallery/bripha-fluid-bed-granulation-processing-suite.webp",
    label: "Fluid Bed Granulation Processing Suite",
    category: "Oral Solids",
  },
  {
    id: "liquid-oral-plant",
    src: "/gallery/bripha-liquid-oral-manufacturing-plant.webp",
    label: "Liquid Oral Manufacturing Plant",
    category: "Oral Liquids",
  },
  {
    id: "ointment-plant-01",
    src: "/gallery/bripha-ointment-manufacturing-plant-01.webp",
    label: "Ointment Manufacturing Plant I",
    category: "Semisolids",
  },
  {
    id: "blister-line-01",
    src: "/gallery/bripha-blister-packaging-machine-line-01.webp",
    label: "Blister Packaging Line I",
    category: "Packaging & Utilities",
  },
  {
    id: "tablet-press-01",
    src: "/gallery/bripha-tablet-compression-machine-press-01.webp",
    label: "Tablet Compression Press I",
    category: "Oral Solids",
  },
  {
    id: "storage-tanks",
    src: "/gallery/bripha-pharmaceutical-storage-tanks.webp",
    label: "Pharmaceutical Storage Tanks",
    category: "Oral Liquids",
  },
  {
    id: "ointment-tube-01",
    src: "/gallery/bripha-ointment-tube-filling-machine-01.webp",
    label: "Ointment Tube Filling Line I",
    category: "Semisolids",
  },
  {
    id: "tablet-strip-packing",
    src: "/gallery/bripha-tablet-strip-packaging-machine.webp",
    label: "Tablet Strip Packaging Machine",
    category: "Packaging & Utilities",
  },
  {
    id: "tablet-ganscoater",
    src: "/gallery/bripha-automated-tablet-coating-ganscoater.webp",
    label: "Automated Tablet Coating (Ganscoater)",
    category: "Oral Solids",
  },
  {
    id: "batch-coding-conveyor",
    src: "/gallery/bripha-batch-coding-conveyor-packaging.webp",
    label: "Batch Coding & Conveyor Packaging",
    category: "Packaging & Utilities",
  },
  {
    id: "capsule-filling",
    src: "/gallery/bripha-automatic-capsule-filling-machine.webp",
    label: "Automatic Capsule Filling Machine",
    category: "Oral Solids",
  },
  {
    id: "bottle-filling-sealing",
    src: "/gallery/bripha-liquid-oral-bottle-filling-sealing.webp",
    label: "Liquid Oral Bottle Filling & Sealing",
    category: "Oral Liquids",
  },
  {
    id: "ointment-plant-02",
    src: "/gallery/bripha-ointment-manufacturing-plant-02.webp",
    label: "Ointment Manufacturing Plant II",
    category: "Semisolids",
  },
  {
    id: "blister-line-02",
    src: "/gallery/bripha-blister-packaging-machine-line-02.webp",
    label: "Blister Packaging Line II",
    category: "Packaging & Utilities",
  },
  {
    id: "capsule-blending",
    src: "/gallery/bripha-capsule-powder-blending-machine.webp",
    label: "Capsule Powder Blending Machine",
    category: "Oral Solids",
  },
  {
    id: "rotary-bottle-washing",
    src: "/gallery/bripha-rotary-bottle-washing-machine.webp",
    label: "Rotary Bottle Washing Machine",
    category: "Oral Liquids",
  },
  {
    id: "ointment-tube-02",
    src: "/gallery/bripha-ointment-tube-filling-machine-02.webp",
    label: "Ointment Tube Filling Line II",
    category: "Semisolids",
  },
  {
    id: "carton-strapping",
    src: "/gallery/bripha-carton-strapping-packaging-machine.webp",
    label: "Carton Strapping & Packaging Line",
    category: "Packaging & Utilities",
  },
  {
    id: "tablet-press-02",
    src: "/gallery/bripha-tablet-compression-machine-press-02.webp",
    label: "Tablet Compression Press II",
    category: "Oral Solids",
  },
  {
    id: "coater-ducting",
    src: "/gallery/bripha-tablet-auto-coater-ducting-system.webp",
    label: "Auto-Coater Exhaust & Ducting System",
    category: "Packaging & Utilities",
  },
];

const ROW_ONE_PHOTOS = FACILITY_PHOTOS.filter((_, index) => index % 2 === 0);
const ROW_TWO_PHOTOS = FACILITY_PHOTOS.filter((_, index) => index % 2 === 1);

function FacilityCard({
  photo,
  indexLabel,
  onSelect,
  className = "",
  sizes,
}: {
  photo: FacilityPhoto;
  indexLabel: string;
  onSelect: () => void;
  className?: string;
  sizes: string;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Inspect ${photo.label} (${photo.category})`}
      className={`group relative block aspect-[4/3] cursor-pointer overflow-hidden rounded-[12px] border border-border-subtle/80 bg-surface-subtle text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${className}`}
    >
      <Image
        src={photo.src}
        alt={photo.label}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />

      {/* Editorial Hover / Focus Scrim */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#07292f]/90 via-[#07292f]/30 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:opacity-100 sm:p-5">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="font-sans text-[10.5px] font-medium tracking-[0.08em] uppercase text-teal-200">
              {indexLabel} &middot; {photo.category}
            </p>
            <p className="mt-0.5 truncate font-sans text-[14px] font-medium leading-[1.25] tracking-[-0.02em] text-white sm:text-[15.5px]">
              {photo.label}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-xs transition-transform duration-300 group-hover:scale-105"
          >
            <ArrowsOutSimple size={14} weight="bold" />
          </span>
        </div>
      </div>
    </button>
  );
}

export function FacilityGallery() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All Infrastructure");
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeTab === "All Infrastructure") return FACILITY_PHOTOS;
    return FACILITY_PHOTOS.filter((photo) => photo.category === activeTab);
  }, [activeTab]);

  const activeLightboxIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredPhotos.findIndex((item) => item.id === lightboxId);
  }, [filteredPhotos, lightboxId]);

  const activePhoto =
    activeLightboxIndex >= 0 ? filteredPhotos[activeLightboxIndex] : null;

  const stepLightbox = useCallback(
    (delta: number) => {
      if (activeLightboxIndex < 0 || filteredPhotos.length === 0) return;
      const nextIndex =
        (activeLightboxIndex + delta + filteredPhotos.length) %
        filteredPhotos.length;
      setLightboxId(filteredPhotos[nextIndex].id);
    },
    [activeLightboxIndex, filteredPhotos],
  );

  useEffect(() => {
    if (!activePhoto) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxId(null);
      } else if (event.key === "ArrowRight") {
        stepLightbox(1);
      } else if (event.key === "ArrowLeft") {
        stepLightbox(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhoto, stepLightbox]);

  return (
    <section
      id="facility"
      aria-labelledby="facility-heading"
      className="w-full py-14 sm:py-20 lg:py-24"
    >
      {/* Constrained Header & Filter Controls */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[36px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <h2
            id="facility-heading"
            className="font-sans text-[30px] font-medium leading-[1.12] tracking-[-0.03em] text-heading sm:text-[38px] lg:text-[42px]"
          >
            State Of Art
            <br />
            Manufacturing Facility
          </h2>

          <p className="max-w-[400px] font-sans text-[15px] font-normal leading-[1.5] tracking-tight text-muted sm:text-[17px] lg:text-[19px]">
            Explore the infrastructure, production environments and equipment
            behind our manufacturing capabilities.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter facility infrastructure"
          className="mt-8 flex flex-wrap items-center gap-2 sm:mt-10"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer rounded-[7px] border px-3.5 py-2 font-sans text-[12.5px] font-medium tracking-[-0.01em] transition-colors sm:px-4 sm:text-[13px] ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-border-subtle bg-page text-brand hover:border-border-strong hover:bg-surface-subtle"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gallery Showcase */}
      {activeTab === "All Infrastructure" ? (
        <div className="-mx-2 mt-8 flex w-[calc(100%+16px)] flex-col gap-4 overflow-hidden sm:-mx-2.5 sm:mt-10 sm:w-[calc(100%+20px)]">
          {/* Row 1 (Drifts Left) */}
          <div className="group/row overflow-hidden">
            <div className="flex w-max animate-[facility-marquee-left_62s_linear_infinite] gap-4 pr-4 group-hover/row:[animation-play-state:paused] motion-reduce:animate-none">
              {[...ROW_ONE_PHOTOS, ...ROW_ONE_PHOTOS].map((photo, idx) => {
                const baseIndex = idx % ROW_ONE_PHOTOS.length;
                const isDuplicate = idx >= ROW_ONE_PHOTOS.length;
                const globalIndex = String(baseIndex * 2 + 1).padStart(2, "0");

                return (
                  <div
                    key={`row1-${photo.id}-${idx}`}
                    aria-hidden={isDuplicate || undefined}
                    className="w-[270px] shrink-0 sm:w-[330px] lg:w-[375px]"
                  >
                    <FacilityCard
                      photo={photo}
                      indexLabel={globalIndex}
                      onSelect={() => setLightboxId(photo.id)}
                      className="w-full"
                      sizes="(max-width: 639px) 270px, (max-width: 1023px) 330px, 375px"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 2 (Staggered Opposite Drift) */}
          <div className="group/row overflow-hidden">
            <div className="-ml-[180px] motion-reduce:ml-0">
              <div className="flex w-max animate-[facility-marquee-right_68s_linear_infinite] gap-4 pr-4 group-hover/row:[animation-play-state:paused] motion-reduce:animate-none">
                {[...ROW_TWO_PHOTOS, ...ROW_TWO_PHOTOS].map((photo, idx) => {
                  const baseIndex = idx % ROW_TWO_PHOTOS.length;
                  const isDuplicate = idx >= ROW_TWO_PHOTOS.length;
                  const globalIndex = String(baseIndex * 2 + 2).padStart(
                    2,
                    "0",
                  );

                  return (
                    <div
                      key={`row2-${photo.id}-${idx}`}
                      aria-hidden={isDuplicate || undefined}
                      className="w-[270px] shrink-0 sm:w-[330px] lg:w-[375px]"
                    >
                      <FacilityCard
                        photo={photo}
                        indexLabel={globalIndex}
                        onSelect={() => setLightboxId(photo.id)}
                        className="w-full"
                        sizes="(max-width: 639px) 270px, (max-width: 1023px) 330px, 375px"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-8 w-full max-w-[1440px] px-4 sm:mt-10 sm:px-8 lg:px-[36px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo, idx) => (
              <FacilityCard
                key={photo.id}
                photo={photo}
                indexLabel={String(idx + 1).padStart(2, "0")}
                onSelect={() => setLightboxId(photo.id)}
                className="w-full"
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 440px"
              />
            ))}
          </div>
        </div>
      )}

      {/* Corporate Film (part of Manufacturing Facility Showcase) */}
      <CorporateFilm embedded />

      {/* Strategic Location & Connectivity */}
      <div className="mx-auto mt-10 w-full max-w-[1440px] px-4 sm:mt-12 sm:px-8 lg:mt-14 lg:px-[36px]">
        <div className="border-t border-border-subtle pt-8 sm:pt-10 lg:pt-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12 xl:gap-16">
            <div className="max-w-[440px] lg:w-[360px] lg:shrink-0 xl:w-[400px]">
              <h3 className="font-sans text-[20px] font-medium leading-[1.25] tracking-[-0.025em] text-brand sm:text-[22px] lg:text-[24px]">
                Strategically Located for Global Connectivity
              </h3>
              <p className="mt-2.5 font-sans text-[14px] font-normal leading-[1.55] tracking-[-0.01em] text-muted sm:text-[15px]">
                Located in{" "}
                <span className="rounded-[5px] bg-brand/[0.08] px-1.5 py-0.5 font-medium text-brand box-decoration-clone">
                  Panoli GIDC, Gujarat
                </span>
                &mdash;built for reliable domestic supply and export dispatch.
              </p>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-x-8 lg:gap-y-6">
              {CONNECTIVITY_INDICATORS.map(({ label, detail, Icon }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon
                    size={20}
                    weight="regular"
                    className="mt-0.5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-sans text-[14px] font-medium leading-[1.35] tracking-[-0.015em] text-brand">
                      {label}
                    </p>
                    <p className="mt-1 font-sans text-[13px] font-normal leading-[1.45] tracking-[-0.01em] text-muted">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
        >
          <div
            aria-hidden="true"
            onClick={() => setLightboxId(null)}
            className="fixed inset-0 bg-teal-900/75 backdrop-blur-xs"
          />

          <div className="relative z-10 w-full max-w-[920px] animate-[fadeInUp_180ms_ease-out] overflow-hidden rounded-[16px] border border-white/15 bg-[#07292f] shadow-2xl">
            <div className="relative aspect-[4/3] w-full bg-[#0a3c44]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.label}
                fill
                sizes="(max-width: 920px) 100vw, 920px"
                className="object-cover"
              />

              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Close facility preview"
                className="absolute top-3.5 right-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#07292f]/70 text-white backdrop-blur-xs transition-colors hover:bg-[#07292f]"
              >
                <X size={16} weight="bold" aria-hidden="true" />
              </button>

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous facility image"
                    className="absolute top-1/2 left-3.5 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#07292f]/70 text-white backdrop-blur-xs transition-colors hover:bg-[#07292f]"
                  >
                    <CaretLeft size={18} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next facility image"
                    className="absolute top-1/2 right-3.5 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#07292f]/70 text-white backdrop-blur-xs transition-colors hover:bg-[#07292f]"
                  >
                    <CaretRight size={18} weight="bold" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
              <div>
                <p className="font-sans text-[11px] font-medium tracking-[0.08em] uppercase text-teal-300">
                  {activePhoto.category}
                </p>
                <p className="mt-0.5 font-sans text-[16px] font-medium tracking-[-0.02em] text-white sm:text-[18px]">
                  {activePhoto.label}
                </p>
              </div>

              <span className="font-sans text-[12.5px] font-normal tabular-nums text-white/70">
                {String(activeLightboxIndex + 1).padStart(2, "0")} /{" "}
                {String(filteredPhotos.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
