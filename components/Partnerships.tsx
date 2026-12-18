"use client";

import { useState, type ReactNode } from "react";
import { ArrowUpRight, Info, X } from "@phosphor-icons/react";
import { CtaButton } from "./CtaButton";
import { useEnquiry } from "./EnquiryProvider";

const ENABLE_RICH_POPUP: boolean = false;

interface PartnershipHighlight {
  title: string;
  detail: string;
}

interface PartnershipModel {
  number: string;
  title: string;
  displayTitle?: ReactNode;
  description: string;
  popupPositionClass: string;
  badge: string;
  subtitle: string;
  highlights: PartnershipHighlight[];
}

const PARTNERSHIP_MODELS: PartnershipModel[] = [
  {
    number: "01",
    title: "Third-Party & Contract Manufacturing",
    description:
      "Scalable pharmaceutical manufacturing solutions tailored to diverse production requirements.",
    popupPositionClass: "md:top-3",
    badge: "WHO-GMP & Revised Schedule M Aligned",
    subtitle: "Why partner with BRIPHA for contract manufacturing",
    highlights: [
      {
        title: "State FDA Licensed",
        detail:
          "Form 25 & 28 compliant facility authorizing general, non-sterile, and specialty therapeutic drugs.",
      },
      {
        title: "Flexible MOQs",
        detail:
          "Scalable batch sizes designed for both startups and large pharmaceutical enterprises.",
      },
      {
        title: "In-House QC Testing",
        detail:
          "Fully equipped Quality Control laboratory for raw materials and finished goods.",
      },
      {
        title: "Reliable Turnaround",
        detail:
          "Optimized supply chain with road, rail, and port proximity for domestic and export orders.",
      },
    ],
  },
  {
    number: "02",
    title: "Loan Licence Manufacturing",
    description:
      "Pharmaceutical manufacturing under loan licence arrangements, subject to applicable regulatory requirements.",
    popupPositionClass: "md:top-1/2 md:-translate-y-1/2",
    badge: "State FDA Form 25 & Form 28",
    subtitle: "Regulatory alignment and documentation discipline",
    highlights: [
      {
        title: "Licensed Therapeutic Scope",
        detail:
          "Operating under State FDA Form 25 and Form 28 for general, non-sterile, and specialty drugs.",
      },
      {
        title: "WHO-GMP & Schedule M Design",
        detail:
          "Manufacturing facility engineered to meet domestic and international regulatory requirements.",
      },
      {
        title: "QMS & Data Integrity",
        detail:
          "Robust Quality Management System with strict documentation practices and regulatory adherence.",
      },
      {
        title: "Dedicated Compliance & QC",
        detail:
          "Backed by in-house raw and finished goods testing alongside dedicated Compliance, Legal, and QC teams.",
      },
    ],
  },
  {
    number: "03",
    title: "New Product Development & Manufacturing Collaborations",
    displayTitle: (
      <>
        New Product Development &amp;{" "}
        <br className="hidden sm:block" />
        Manufacturing Collaborations
      </>
    ),
    description:
      "Collaborative opportunities in new pharmaceutical product development and manufacturing.",
    popupPositionClass: "md:bottom-3",
    badge: "R&D & Formulation Scale-Up",
    subtitle: "From formulation collaboration to commercial batches",
    highlights: [
      {
        title: "Specialist R&D Leadership",
        detail:
          "Technical leadership supported by external consultants, PhDs, and seasoned formulation veterans.",
      },
      {
        title: "Dosage Form Versatility",
        detail:
          "Uncoated, film, enteric & bilayer tablets; hard gelatin & HPMC (powder & pellets) capsules; syrups, suspensions, creams, ointments & gels.",
      },
      {
        title: "Scalable Production Suites",
        detail:
          "Automated liquid oral suites (1,000–3,000 L) and semisolid batch suites (500–1,000 Kg) built for scale-up.",
      },
      {
        title: "Commercial Pack Formats",
        detail:
          "Alu-Alu & PVC/PVDC blisters, PET & glass bottles (30–200 ml), and tamper-evident Alu/Lami tubes (15–50 g).",
      },
    ],
  },
];

export function Partnerships() {
  const [hoveredNumber, setHoveredNumber] = useState<string | null>(null);
  const [pinnedNumber, setPinnedNumber] = useState<string | null>(null);
  const { openModal } = useEnquiry();

  const handleTogglePin = (num: string) => {
    setPinnedNumber((prev) => (prev === num ? null : num));
  };

  const handleMouseLeave = (num: string) => {
    setHoveredNumber((prev) => (prev === num ? null : prev));
    setPinnedNumber((prev) => (prev === num ? null : prev));
  };

  return (
    <section
      id="partnerships"
      aria-labelledby="partnerships-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-[36px] lg:py-24"
    >
      {/* Header Row */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <h2
          id="partnerships-heading"
          className="font-sans text-[30px] font-medium leading-[1.14] tracking-[-0.03em] text-heading sm:text-[38px] lg:text-[42px]"
        >
          Our Areas of <span className="text-brand">Business Interest</span>
        </h2>

        <div className="shrink-0">
          <CtaButton
            onClick={openModal}
            label="Discuss Your Manufacturing Requirements"
            variant="primary"
            icon="arrow-up-right"
          />
        </div>
      </div>

      {/* Partnership Rows */}
      <div className="mt-10 divide-y divide-border-subtle border-y border-border-subtle sm:mt-12 lg:mt-14">
        {PARTNERSHIP_MODELS.map((model) => {
          const isOpen =
            ENABLE_RICH_POPUP &&
            (hoveredNumber === model.number || pinnedNumber === model.number);
          const popupId = `partnership-popup-${model.number}`;

          return (
            <div
              key={model.number}
              onMouseEnter={
                ENABLE_RICH_POPUP
                  ? () => setHoveredNumber(model.number)
                  : undefined
              }
              onMouseLeave={
                ENABLE_RICH_POPUP
                  ? () => handleMouseLeave(model.number)
                  : undefined
              }
              onBlur={
                ENABLE_RICH_POPUP
                  ? (e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setHoveredNumber((prev) =>
                          prev === model.number ? null : prev,
                        );
                      }
                    }
                  : undefined
              }
              className={`group relative py-7 transition-colors sm:py-9 lg:py-11 ${
                isOpen ? "bg-surface-subtle/45" : "hover:bg-surface-subtle/35"
              }`}
            >
              <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                {/* Large Pale Teal Number */}
                <span
                  aria-hidden="true"
                  className="w-[64px] shrink-0 select-none font-sans text-[44px] font-medium leading-none tracking-[-0.04em] text-[#e1edf0] transition-colors group-hover:text-teal-100 sm:w-[150px] sm:text-[64px] md:w-[190px] lg:w-[230px] lg:text-[80px]"
                >
                  {model.number}
                </span>

                {/* Title & Description */}
                <div className="min-w-0 flex-1">
                  <h3 className="max-w-[560px] font-sans text-[20px] font-medium leading-[1.2] tracking-[-0.025em] text-heading sm:text-[24px] lg:text-[26px]">
                    {model.displayTitle ?? model.title}
                  </h3>
                  <p className="mt-2 max-w-[520px] font-sans text-[14.5px] tracking-tight font-normal leading-[1.55] text-muted sm:text-[16px] lg:text-[20px]">
                    {model.description}
                  </p>
                </div>

                {/* Info Icon / Trigger Button */}
                {ENABLE_RICH_POPUP ? (
                  <button
                    type="button"
                    onClick={() => handleTogglePin(model.number)}
                    onFocus={() => setHoveredNumber(model.number)}
                    aria-expanded={isOpen}
                    aria-controls={popupId}
                    aria-label={`View ${model.title} details`}
                    className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] ${
                      isOpen
                        ? "bg-brand text-white"
                        : "text-brand hover:bg-teal-50 hover:text-brand-hover"
                    }`}
                  >
                    <Info size={22} weight="regular" aria-hidden="true" />
                  </button>
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center text-brand"
                  >
                    <Info size={22} weight="regular" />
                  </span>
                )}
              </div>

              {/* Rich Hover / Focus / Tap Popup */}
              {isOpen && (
                <div
                  id={popupId}
                  role="region"
                  aria-label={`${model.title} details`}
                  className={`mt-4 w-full animate-[fadeInUp_160ms_ease-out] rounded-[14px] border border-border-subtle bg-page p-4 shadow-[0_14px_38px_rgba(7,41,47,0.14)] md:absolute md:right-14 md:z-30 md:mt-0 md:w-[420px] md:p-5 lg:right-16 lg:w-[460px] ${model.popupPositionClass}`}
                >
                  {/* Popup Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 font-sans text-[11px] font-medium tracking-[-0.01em] text-brand">
                        {model.badge}
                      </span>
                      <p className="mt-2 font-sans text-[15px] font-medium leading-[1.25] tracking-[-0.02em] text-heading">
                        {model.title}
                      </p>
                      <p className="mt-0.5 font-sans text-[12px] leading-[1.4] text-muted">
                        {model.subtitle}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleMouseLeave(model.number)}
                      aria-label={`Close ${model.title} popup`}
                      className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-subtle hover:text-heading md:hidden"
                    >
                      <X size={14} weight="bold" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Focused Highlights */}
                  <ul className="mt-3.5 space-y-2.5 border-t border-border-subtle/80 pt-3.5">
                    {model.highlights.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-start gap-2.5 font-sans text-[12.5px] leading-[1.45] text-body"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                        />
                        <span>
                          <strong className="font-medium text-heading">
                            {item.title}:
                          </strong>{" "}
                          {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Footer CTA */}
                  <div className="mt-3.5 flex items-center justify-end border-t border-border-subtle/80 pt-3">
                    <button
                      type="button"
                      onClick={openModal}
                      className="inline-flex cursor-pointer items-center gap-1 font-sans text-[12px] font-medium text-brand transition-colors hover:text-brand-hover"
                    >
                      <span>Discuss {model.title}</span>
                      <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
