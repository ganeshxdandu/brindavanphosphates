"use client";

import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  EnvelopeSimple,
  MapPin,
} from "@phosphor-icons/react";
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
    href: "/Company%20Intro%20v2-%20Aug%202026.pdf",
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
  "WHO-GMP & Revised Schedule M",
] as const;

function BriphaLogoLight() {
  return (
    <svg
      width="105"
      height="17"
      viewBox="0 0 105 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="BRIPHA"
      className="h-[20px] w-auto text-white sm:h-[22px]"
    >
      <path
        d="M0.00343699 0.0415346C3.47749 -0.0134455 6.95154 0.0209168 10.429 0.000299245C12.1815 -0.0134458 14.1574 0.443576 15.2398 1.93835C16.1367 3.30254 16.1367 5.30244 15.0371 6.56011C14.5388 7.12022 13.8206 7.40199 13.1712 7.74218C14.1093 8.20264 15.1986 8.62874 15.7002 9.62181C16.5078 11.23 16.2844 13.4189 14.9237 14.6697C13.7416 15.8139 12.0166 16.1198 10.429 16.161C6.95498 16.1713 3.47749 16.1335 0 16.1679C0 10.7936 0.0137458 5.41584 0.00343699 0.0415346ZM3.40877 2.76305C3.40877 4.04134 3.40533 5.32306 3.38128 6.60135C5.73168 6.59447 8.08207 6.65976 10.4325 6.59791C11.5596 6.59447 12.6282 5.5258 12.3843 4.36778C12.2571 3.29567 11.0682 2.75274 10.0992 2.78367C7.86902 2.75961 5.6389 2.80772 3.40877 2.76305ZM3.42594 9.22665C3.39158 10.6321 3.39502 12.0375 3.39502 13.4429C5.74198 13.4429 8.09238 13.4807 10.4393 13.4395C11.5836 13.4051 12.8619 12.467 12.6798 11.2094C12.7176 10.041 11.5252 9.30568 10.4737 9.27132C8.12674 9.1751 5.77634 9.2507 3.42594 9.22665Z"
        fill="currentColor"
      />
      <path
        d="M19.2216 0.0658956C22.8842 0.206766 26.5781 -0.172643 30.2167 0.287575C30.9485 0.177718 31.6633 0.44 32.3642 0.611794C32.5599 1.03427 32.766 1.45689 32.9686 1.87937C31.8966 2.43601 30.7387 2.83478 29.5224 2.8657C27.1445 3.03063 24.7596 2.92064 22.3817 2.96531C22.392 3.48075 22.4027 3.99675 22.4061 4.51218C22.4165 5.73888 22.4003 6.96224 22.3935 8.18894C24.7162 8.12022 27.039 8.18188 29.3583 8.13035C30.8221 8.12348 32.2594 6.86217 32.0429 5.32273C32.0564 3.94152 30.7525 3.07873 29.5224 2.8657C30.7388 2.83477 31.8985 2.43702 32.9706 1.88035C32.7679 1.45769 32.56 1.03445 32.3642 0.611794C35.5599 1.65985 36.4167 6.12413 34.3446 8.57761C33.6711 9.53257 32.534 9.91767 31.5067 10.354C31.8743 10.7903 32.2388 11.2263 32.6063 11.6626L32.6044 11.6636C33.6935 13.1648 35.0126 14.4978 35.9677 16.0952C34.7033 16.0986 33.4424 16.0986 32.1815 16.1089C31.4256 15.1949 30.7138 14.2435 30.0507 13.2573C30.0679 13.2643 30.0855 13.2696 30.1024 13.2759C30.0861 13.2698 30.0692 13.264 30.0526 13.2573C29.3345 12.4464 28.7267 11.5459 28.0292 10.7143C26.1566 10.8277 24.2837 10.7079 22.411 10.8247C22.3973 12.5737 22.4139 14.3228 22.4208 16.0718C21.3454 16.0855 20.2701 16.0961 19.1981 16.1167C19.181 10.7665 19.1288 5.41602 19.2216 0.0658956Z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
      <path
        d="M42.2684 0.07271L42.2987 0.41939C42.2987 1.25092 42.3054 2.08251 42.3329 2.9106C42.2951 3.97584 42.303 5.03825 42.3202 6.10005C41.8435 6.32425 41.3299 6.67036 40.7987 6.67525C41.3309 6.6714 41.8456 6.32459 42.3231 6.10005C42.3128 6.73905 42.3128 7.37805 42.3163 8.01705C42.3154 8.01794 42.3133 8.01811 42.3124 8.019C42.2884 9.60591 42.3031 11.1967 42.3065 12.7836C41.4855 13.6974 40.6468 14.5936 39.7948 15.4799C39.7964 15.4803 39.7981 15.4806 39.7997 15.4809C40.6519 14.5944 41.4911 13.6967 42.3124 12.7827C42.3089 13.8856 42.3084 14.9923 42.3153 16.0952C41.2054 16.0883 40.0985 16.0956 38.9921 16.1059V15.2993C38.9905 15.2989 38.9887 15.2987 38.9872 15.2983C38.994 12.8277 38.9388 10.3568 39.0282 7.88619C39.1965 8.51497 39.3958 9.13733 39.5917 9.75923L39.5936 9.75728C39.3979 9.13597 39.1993 8.51436 39.0311 7.88619C38.9179 6.88716 38.9914 5.88131 39.0018 4.88228L39.0008 4.87935C38.939 3.27474 39.0004 1.66657 38.9901 0.0619678C40.0827 0.0654038 41.1724 0.0727089 42.2684 0.07271Z"
        fill="currentColor"
      />
      <path
        d="M46.9404 0.0695731C49.4521 0.0901861 51.9673 0.0631395 54.4824 0.0803153C56.1971 0.159349 58.0535 0.297156 59.4658 1.38989C60.249 1.93971 60.6749 2.82274 61.1318 3.63696C61.4514 5.50269 61.4136 7.66705 59.9707 9.08617C58.5653 10.5775 56.397 10.8528 54.4521 10.7532C52.5417 10.7154 50.6311 10.7735 48.7207 10.8147C48.6966 12.5672 48.7036 14.32 48.707 16.0725C47.6006 16.0828 46.4971 16.093 45.3906 16.0998C45.3941 15.7976 45.3999 15.1934 45.4033 14.8909L45.3926 12.5969C45.3902 10.3046 45.406 8.01375 45.3828 5.72289C45.3725 3.90857 45.442 2.09042 45.332 0.279534L45.5264 0.218011C45.9838 0.088824 46.4622 0.0605506 46.9404 0.0695731ZM49.123 10.3313C48.232 10.308 47.7898 11.3929 47.9121 12.1789C48.0049 13.33 48.0351 14.488 47.7568 15.6184C47.214 15.4501 46.6725 15.2826 46.1318 15.1155C46.6729 15.2828 47.2146 15.451 47.7578 15.6194C48.0361 14.4889 48.0049 13.3301 47.9121 12.1789C47.7898 11.3931 48.2326 10.3088 49.123 10.3313ZM55.6445 3.02172C53.3457 2.81211 51.0294 3.02126 48.7236 2.92504L48.6689 3.05981L48.668 3.06176C48.7092 4.76191 48.716 6.45879 48.6885 8.15551C51.0869 8.0971 53.4888 8.26538 55.8838 8.07641C56.9628 7.87023 57.6822 6.95245 57.9502 5.93188L57.9482 5.67309C57.8832 4.38168 57.0037 3.15073 55.6445 3.02172Z"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
      />
      <path
        d="M63.6153 0.0187798C64.4434 0.0978136 65.2791 0.105187 66.1141 0.108624L66.6228 0.0917778C66.6262 2.25996 66.6676 4.42828 66.6161 6.59647C70.059 6.54837 73.4985 6.61048 76.938 6.58299C76.9346 4.42161 76.9447 2.26326 76.9481 0.101885C78.0477 0.105321 79.1479 0.105254 80.251 0.105254C80.2544 2.31486 80.2569 4.52361 80.2577 6.73235L80.2543 13.3583L80.2611 16.1244C79.1478 16.121 78.0378 16.1285 76.9279 16.1491C76.9348 15.7024 76.9412 15.2549 76.9515 14.8082C76.9343 12.9907 76.9451 11.1699 76.9245 9.35242C73.4952 9.41084 70.0622 9.33821 66.6329 9.37601C66.5985 11.6302 66.6778 13.8848 66.6194 16.139C65.5164 16.1321 64.4128 16.128 63.3132 16.1177C63.3063 11.3827 63.317 6.64385 63.293 1.90887C63.3032 1.26663 63.2515 0.582092 63.6153 0.0187798Z"
        fill="currentColor"
      />
      <path
        d="M89.8242 12.6353C92.611 10.2643 96.0988 8.40875 99.8443 8.45686C101.494 8.40532 103.174 8.68022 104.631 9.48774C102.14 8.91732 99.5797 9.73515 97.2843 10.6801C96.1882 11.1371 95.2672 11.8897 94.2879 12.5426C92.8172 12.6938 91.3052 12.5151 89.8242 12.6353Z"
        fill="#F04747"
      />
      <path
        d="M98.7549 10.8291C99.559 12.5781 100.367 14.3246 101.147 16.0839C100.007 16.0942 98.8654 16.1009 97.7246 16.1181C97.0614 14.7574 96.4771 13.3622 95.8242 11.998C96.7691 11.5307 97.7482 11.1349 98.7549 10.8291Z"
        fill="currentColor"
      />
      <path
        d="M93.79 0.0497608C94.2505 0.974114 94.6803 1.91291 95.1064 2.85445C94.3639 3.3114 93.595 3.72629 92.7998 4.08296L92.4189 4.24898C92.23 3.88485 92.0512 3.5208 91.8623 3.16011C90.7353 5.586 89.6047 8.00872 88.4502 10.4209L88.4199 10.4072C87.5609 12.3142 86.5954 14.1701 85.7227 16.0703C84.5681 16.0978 83.4163 16.0937 82.2617 16.0869C83.4884 13.5957 84.7497 11.1253 86.0039 8.65132L90.2822 0.0702686C91.4504 0.0668333 92.6219 0.0669351 93.79 0.0497608Z"
        fill="currentColor"
      />
      <path
        d="M95.1104 2.85445C95.9212 4.58618 96.7566 6.30428 97.54 8.04976C96.4818 8.1013 95.4507 8.48558 94.4062 8.50972C93.6813 7.12163 93.1069 5.6617 92.4609 4.23238C93.3784 3.84411 94.2616 3.37672 95.1104 2.85445Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
                  className="inline-flex items-center rounded transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <BriphaLogoLight />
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
            onClick={scrollToTop}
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
