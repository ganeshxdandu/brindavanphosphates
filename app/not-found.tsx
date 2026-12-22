import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { CtaButton } from "@/components/CtaButton";
import { Navbar } from "@/components/Navbar";
import {
  TealMeshBackground,
  type MeshBlobConfig,
} from "@/components/TealMeshBackground";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found on BRIPHA. Return to our homepage or browse our WHO-GMP formulation catalogue.",
  robots: {
    index: false,
    follow: true,
  },
};

const NOT_FOUND_MESH_BLOBS: MeshBlobConfig[] = [
  {
    width: "66%",
    height: "76%",
    color: "#0b4953",
    top: "-22%",
    left: "-10%",
    opacity: 0.9,
    blurPx: 96,
  },
  {
    width: "54%",
    height: "64%",
    color: "#156e7c",
    top: "14%",
    left: "20%",
    opacity: 0.72,
    blurPx: 100,
  },
  {
    width: "62%",
    height: "70%",
    color: "#258c9c",
    bottom: "-28%",
    right: "-10%",
    opacity: 0.8,
    blurPx: 108,
  },
  {
    width: "44%",
    height: "52%",
    color: "#2ea0b2",
    bottom: "-20%",
    left: "26%",
    opacity: 0.5,
    blurPx: 96,
  },
];

const QUICK_LINKS = [
  { label: "Manufacturing Capabilities", href: "/#capabilities" },
  { label: "Quality & Compliance", href: "/#quality" },
  { label: "Formulation Catalogue", href: "/products" },
  { label: "Contact Us", href: "/#contact" },
];

export default function NotFound() {
  return (
    <main className="min-h-[calc(100dvh-160px)] w-full bg-page">
      <div className="mx-auto w-full max-w-[1440px]">
        <Navbar variant="minimal" />
      </div>

      <section
        aria-labelledby="not-found-heading"
        className="mx-auto w-full max-w-[1440px] px-4 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-8 lg:px-[36px] lg:pb-24"
      >
        <div className="relative overflow-hidden rounded-[18px] px-6 py-14 shadow-[0_24px_60px_rgba(10,60,68,0.14)] sm:rounded-[22px] sm:px-12 sm:py-20 lg:px-16 lg:py-24">
          <TealMeshBackground
            baseColor="#105b66"
            blobs={NOT_FOUND_MESH_BLOBS}
          />

          {/* Subtle architectural grid matching Hero aesthetic */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_right,rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.055)_1px,transparent_1px)] bg-[size:64px_64px]"
          />

          <div className="relative z-10 mx-auto flex max-w-[720px] flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-white/90 backdrop-blur-xs">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-teal-300"
              />
              Error 404 · Page Not Found
            </span>

            <p
              aria-hidden="true"
              className="mt-7 select-none font-sans text-[76px] font-medium leading-none tracking-[-0.05em] text-white/95 sm:text-[108px] lg:text-[124px]"
            >
              404
            </p>

            <h1
              id="not-found-heading"
              className="mt-4 font-sans text-[28px] font-medium leading-[1.14] tracking-[-0.03em] text-white sm:text-[38px] lg:text-[42px]"
            >
              This page could not be{" "}
              <span className="font-serif italic font-normal text-teal-100">
                located.
              </span>
            </h1>

            <p className="mt-4 max-w-[520px] font-sans text-[14.5px] font-normal leading-[1.6] tracking-[-0.01em] text-white/80 sm:text-[16px]">
              The route you requested may have moved, been archived, or does not
              exist. Return to our homepage or explore our WHO-GMP certified
              formulation catalogue.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              <CtaButton
                label="Back to Home"
                href="/"
                variant="inverse"
                icon="arrow-right"
              />
              <CtaButton
                label="Browse Products"
                href="/products"
                variant="outline-light"
                icon="arrow-up-right"
              />
            </div>

            {/* Quick Navigation Strip */}
            <div className="mt-12 w-full border-t border-white/15 pt-7">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-white/60">
                Popular Destinations
              </p>
              <nav
                aria-label="Helpful links"
                className="mt-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
              >
                {QUICK_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-1 font-sans text-[13.5px] font-normal tracking-[-0.01em] text-white/85 transition-colors hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={13}
                      weight="bold"
                      aria-hidden="true"
                      className="text-white/60"
                    />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
