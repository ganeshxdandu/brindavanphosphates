import type { ComponentType } from "react";
import {
  Buildings,
  ClipboardText,
  Flask,
  Gear,
  ListChecks,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

interface QualityPillar {
  title: string;
  description: string;
  Icon: ComponentType<{
    size?: number;
    weight?: "thin" | "light" | "regular" | "bold";
    className?: string;
    "aria-hidden"?: boolean;
  }>;
}

const QUALITY_PILLARS: QualityPillar[] = [
  {
    title: "Quality Control",
    description:
      "Testing of raw materials, packaging materials, in-process materials and finished products.",
    Icon: Flask,
  },
  {
    title: "Documentation & Batch Review",
    description:
      "Document control, batch record review, quality assurance oversight and data integrity practices.",
    Icon: ClipboardText,
  },
  {
    title: "Quality Risk & Process Management",
    description:
      "Deviation investigation, corrective and preventive action (CAPA), change control and quality risk management.",
    Icon: ListChecks,
  },
  {
    title: "Qualification & Validation",
    description:
      "Equipment calibration, qualification and process validation, as applicable.",
    Icon: Gear,
  },
];

const REGULATORY_ITEMS: QualityPillar[] = [
  {
    title: "State FDA Licensed",
    description: "Operating under Form 25 and Form 28.",
    Icon: ShieldCheck,
  },
  {
    title: "GMP-Compliant Manufacturing Infrastructure",
    description:
      "Facility designed in accordance with WHO-GMP and revised Schedule M guidelines.",
    Icon: Buildings,
  },
];

export function Quality() {
  return (
    <section
      id="quality"
      aria-labelledby="quality-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-[36px] lg:py-24"
    >
      {/* Centered Header (left-aligned on mobile) */}
      <div className="mx-auto max-w-[780px] text-left sm:text-center">
        <h2
          id="quality-heading"
          className="font-sans text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-heading sm:text-[38px] lg:text-[42px]"
        >
          Quality Is at the Core of <br className="sm:hidden" />
          <span className="text-brand">Our Operations.</span>
        </h2>

        <p className="mt-3.5 max-w-[680px] font-sans text-[15px] font-normal leading-[1.55] tracking-[-0.01em] text-muted sm:mx-auto sm:text-[17px] lg:text-[20px]">
          Our Pharmaceutical Quality System is designed around documented
          procedures, trained personnel, controlled manufacturing operations,
          laboratory testing and continuous improvement.
        </p>
      </div>

      {/* 2x2 Divided Card Grid */}
      <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-border-subtle bg-border-subtle sm:mt-12 sm:grid-cols-2 lg:mt-14">
        {QUALITY_PILLARS.map(({ title, description, Icon }) => (
          <article
            key={title}
            className="flex min-h-[210px] flex-col justify-between gap-12 bg-[#f8fbfb] p-7 transition-colors duration-200 hover:bg-surface-subtle sm:min-h-[244px] sm:p-9 lg:min-h-[268px] lg:px-11 lg:py-10"
          >
            <div>
              <Icon
                size={26}
                weight="regular"
                className="text-brand"
                aria-hidden={true}
              />
            </div>

            <div>
              <h3 className="font-sans text-[19px] font-medium leading-[1.24] tracking-[-0.025em] text-heading sm:text-[21px] lg:text-[22px]">
                {title}
              </h3>
              <p className="mt-2.5 max-w-[340px] font-sans text-[13.5px] font-normal leading-[1.55] tracking-[-0.005em] text-muted sm:text-[14px]">
                {description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Regulatory Information Strip */}
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-border-subtle bg-border-subtle sm:grid-cols-2">
        {REGULATORY_ITEMS.map(({ title, description, Icon }) => (
          <div
            key={title}
            className="flex items-start gap-4 bg-[#f8fbfb] px-6 py-5 sm:items-center sm:px-9 sm:py-6 lg:px-11"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-subtle/80 bg-card text-brand">
              <Icon size={20} weight="regular" aria-hidden={true} />
            </div>

            <div className="min-w-0">
              <h3 className="font-sans text-[15px] font-medium leading-[1.3] tracking-[-0.02em] text-heading sm:text-[16px]">
                {title}
              </h3>
              <p className="mt-0.5 max-w-[380px] text-balance font-sans text-[13px] font-normal leading-[1.45] text-muted sm:text-[13.5px]">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
