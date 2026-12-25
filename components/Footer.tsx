"use client";

import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  EnvelopeSimple,
  MapPin,
} from "@phosphor-icons/react";
import { useLenis } from "lenis/react";
import { scrollPageToTop } from "@/lib/scrollTo";
import { BriphaLogo } from "./BriphaLogo";
import { TealMeshBackground, type MeshBlobConfig } from "./TealMeshBackground";

const FOOTER_MESH_BLOBS: MeshBlobConfig[] = [
  {
    width: "66%",
    height: "78%",
    color: "#07343c",
    top: "-22%",
    left: "-10%",
    opacity: 0.9,
    blurPx: 100,
  },
  {
    width: "58%",
    height: "66%",
    color: "#12616D",
    top: "10%",
    right: "14%",
    opacity: 0.78,
    blurPx: 100,
  },
  {
    width: "62%",
    height: "74%",
    color: "#1b7e8e",
    bottom: "-28%",
    right: "-8%",
    opacity: 0.72,
    blurPx: 110,
  },
  {
    width: "52%",
    height: "62%",
    color: "#0a434d",
    bottom: "-20%",
    left: "22%",
    opacity: 0.75,
    blurPx: 96,
  },
];

const DIRECTORY_LINKS = [
  { label: "Home", href: "/" },
  { label: "Product Catalogue", href: "/products" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Quality Systems", href: "/#quality" },
  { label: "Infrastructure", href: "/#facility" },
  { label: "The Group", href: "/#group" },
] as const;

const DOSAGE_LINES = [
  { label: "Tablets", capacity: "74.3M / mo", href: "/#capabilities" },
  { label: "Capsules", capacity: "8.3M / mo", href: "/#capabilities" },
  { label: "Semisolids", capacity: "3.7M / mo", href: "/#capabilities" },
  { label: "Liquid Orals", capacity: "1.4M / mo", href: "/#capabilities" },
] as const;

const RESOURCE_LINKS = [
  {
    label: "Brochure (PDF)",
    href: "/Company%20Intro%20v3%20-%20Dec%202026.pdf",
    external: true,
  },
  {
    label: "Product Catalogue (PDF)",
    href: "/BRIPHA_Product_Catalogue.pdf",
    external: true,
  },
  {
    label: "Manufacturing Enquiry",
    href: "/#contact",
    external: false,
  },
  {
    label: "Facility on Maps",
    href: "https://maps.google.com/?q=Brindavan+Phosphates+Pvt+Ltd+BRIPHA+Panoli+GIDC+Gujarat",
    external: true,
  },
] as const;

const REGULATORY_BADGES = [
  "State FDA · Form 25 & 28",
  "WHO-GMP & Revised Schedule M Aligned",
] as const;

export function Footer() {
  const lenis = useLenis();

  const handleBackToTop = () => {
    scrollPageToTop(lenis);
  };

  return (
    <footer className="relative w-full overflow-hidden border-t border-white/10 text-white">
      <TealMeshBackground baseColor="#0c4c56" blobs={FOOTER_MESH_BLOBS} />

      {/* Architectural Upper Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-[36px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Identity & Lineage Column */}
          <div className="flex flex-col justify-between py-10 sm:py-12 lg:col-span-5 lg:py-14 lg:pr-12">
            <div>
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/"
                  className="inline-flex h-[56px] items-center justify-center rounded-[6px] bg-white/95 px-3.5 shadow-[0_8px_22px_rgba(5,31,36,0.18)] ring-1 ring-white/70 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <BriphaLogo
                    variant="color"
                    className="h-[32px] w-auto sm:h-[36px]"
                  />
                </Link>
                <span
                  aria-hidden="true"
                  className="h-3.5 w-px bg-white/25"
                />
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-white/75">
                  Brindavan Phosphates Pvt. Ltd.
                </span>
              </div>

              <p className="mt-6 max-w-[420px] font-sans text-[23px] font-medium leading-[1.18] tracking-[-0.03em] text-white sm:text-[27px]">
                Pharmaceutical contract manufacturing,{" "}
                <span className="text-[#87dce8]">
                  built for scale &amp; trust.
                </span>
              </p>

              <div className="mt-6 space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 font-sans text-[13.5px] font-normal tracking-[-0.01em] text-white/75 transition-colors hover:text-white"
                  >
                    <MapPin
                      size={16}
                      weight="regular"
                      className="shrink-0 text-[#87dce8]"
                      aria-hidden="true"
                    />
                    <span>Panoli GIDC, Gujarat, India</span>
                  </Link>

                  <a
                    href="mailto:contact@bripha.in"
                    className="inline-flex items-center gap-2 font-sans text-[13.5px] font-normal tracking-[-0.01em] text-white/85 transition-colors hover:text-[#87dce8]"
                  >
                    <EnvelopeSimple
                      size={16}
                      weight="regular"
                      className="shrink-0 text-[#87dce8]"
                      aria-hidden="true"
                    />
                    <span>contact@bripha.in</span>
                  </a>
                </div>

                <p className="font-sans text-[13.5px] font-normal tracking-[-0.01em] text-white/75">
                  Part of the{" "}
                  <Link
                    href="/#group"
                    className="font-[family-name:var(--font-serif)] text-[14.5px] font-medium tracking-[-0.01em] text-white underline decoration-white/30 underline-offset-4 transition-colors hover:text-[#87dce8] hover:decoration-[#87dce8]"
                  >
                    Brindavan–Kamadhenu Group
                  </Link>{" "}
                  <span className="text-white/55">· Est. 1993</span>
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {REGULATORY_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 font-sans text-[11.5px] font-medium tracking-[-0.01em] text-white/90"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right Structured Index Columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/12 py-10 sm:grid-cols-3 sm:py-12 lg:col-span-7 lg:border-l lg:border-t-0 lg:py-14 lg:pl-12">
            {/* Directory */}
            <div>
              <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-white/55">
                Directory
              </h2>
              <ul className="mt-4 space-y-2.5">
                {DIRECTORY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex font-sans text-[13.5px] font-normal tracking-[-0.01em] text-white/80 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dosage Forms */}
            <div>
              <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-white/55">
                Dosage Lines
              </h2>
              <ul className="mt-4 space-y-2.5">
                {DOSAGE_LINES.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-2 font-sans text-[13.5px] tracking-[-0.01em] text-white/80 transition-colors hover:text-white"
                    >
                      <span>{item.label}</span>
                      <span className="text-[11.5px] text-white/50 transition-colors group-hover:text-[#87dce8]">
                        {item.capacity}
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link
                    href="/products"
                    className="group inline-flex items-center gap-1 font-sans text-[13px] font-medium tracking-[-0.01em] text-[#87dce8] transition-colors hover:text-white"
                  >
                    <span>All 288 Formulations</span>
                    <ArrowUpRight
                      size={13}
                      weight="bold"
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources & Enquiries */}
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-white/55">
                Resources
              </h2>
              <ul className="mt-4 space-y-2.5">
                {RESOURCE_LINKS.map((item) => (
                  <li key={item.label}>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 font-sans text-[13.5px] font-normal tracking-[-0.01em] text-white/80 transition-colors hover:text-white"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          size={13}
                          weight="regular"
                          aria-hidden="true"
                          className="text-white/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#87dce8]"
                        />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-1.5 font-sans text-[13.5px] font-normal tracking-[-0.01em] text-white/80 transition-colors hover:text-white"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          size={13}
                          weight="regular"
                          aria-hidden="true"
                          className="text-white/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#87dce8]"
                        />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Meta Strip */}
      <div className="relative z-10 border-t border-white/12">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-[36px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p className="font-sans text-[12.5px] font-normal tracking-[-0.01em] text-white/65">
              &copy; 2026 Brindavan Phosphates Pvt. Ltd. (BRIPHA). All rights
              reserved.
            </p>

            <nav
              aria-label="Legal navigation"
              className="flex items-center gap-4 sm:gap-5 sm:border-l sm:border-white/15 sm:pl-4"
            >
              <Link
                href="/privacy-policy"
                className="font-sans text-[12.5px] font-medium tracking-[-0.01em] text-white/85 transition-colors hover:text-[#87dce8]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="font-sans text-[12.5px] font-medium tracking-[-0.01em] text-white/85 transition-colors hover:text-[#87dce8]"
              >
                Terms &amp; Conditions
              </Link>
            </nav>
          </div>

          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
            ISO &middot; BIS &middot; FAMI-QS &middot; INDOCERT
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-1.5 font-sans text-[12px] font-medium tracking-[-0.01em] text-white transition-colors hover:border-white/35 hover:bg-white/[0.14] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Back to top</span>
            <ArrowUp size={13} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Signature Architectural Wordmark */}
      <div
        aria-hidden="true"
        className="relative z-10 mx-auto w-full max-w-[1440px] overflow-hidden border-t border-white/10 px-4 pt-4 sm:px-8 sm:pt-6 lg:px-[36px]"
      >
        <p className="select-none bg-gradient-to-b from-white/[0.20] via-white/[0.09] to-transparent bg-clip-text py-[0.04em] text-center font-sans text-[clamp(66px,18.2vw,246px)] font-semibold uppercase leading-[0.94] tracking-[-0.045em] text-transparent">
          BRIPHA
        </p>
      </div>
    </footer>
  );
}
