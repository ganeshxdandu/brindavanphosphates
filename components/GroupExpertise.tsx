"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Cow, Pill, Plant } from "@phosphor-icons/react";
import { BrindavanPhosphatesLogo, CauveryAquaLogo } from "./GroupLogoStrip";
import { TealMeshBackground, type MeshBlobConfig } from "./TealMeshBackground";

const MAP_CARD_MESH: MeshBlobConfig[] = [
    {
        width: "82%",
        height: "78%",
        top: "-26%",
        left: "-28%",
        color: "#072D34",
        opacity: 0.9,
        blurPx: 68,
    },
    {
        width: "68%",
        height: "68%",
        top: "6%",
        right: "-14%",
        color: "#228596",
        opacity: 0.82,
        blurPx: 64,
    },
    {
        width: "74%",
        height: "56%",
        bottom: "-22%",
        left: "-12%",
        color: "#093A42",
        opacity: 0.78,
        blurPx: 60,
    },
    {
        width: "56%",
        height: "50%",
        bottom: "-12%",
        right: "8%",
        color: "#1B7A8A",
        opacity: 0.65,
        blurPx: 58,
    },
];

const INDUSTRIES_CARD_MESH: MeshBlobConfig[] = [
    {
        width: "110%",
        height: "58%",
        top: "-22%",
        left: "-6%",
        color: "#06252B",
        opacity: 0.94,
        blurPx: 62,
    },
    {
        width: "76%",
        height: "64%",
        bottom: "-16%",
        left: "-12%",
        color: "#258B9C",
        opacity: 0.85,
        blurPx: 66,
    },
    {
        width: "68%",
        height: "58%",
        bottom: "-8%",
        right: "-14%",
        color: "#1B7888",
        opacity: 0.78,
        blurPx: 64,
    },
    {
        width: "52%",
        height: "48%",
        top: "12%",
        right: "-18%",
        color: "#0A3C44",
        opacity: 0.65,
        blurPx: 56,
    },
];

const CERTIFICATIONS_CARD_MESH: MeshBlobConfig[] = [
    {
        width: "84%",
        height: "70%",
        top: "-26%",
        left: "-20%",
        color: "#06262C",
        opacity: 0.92,
        blurPx: 52,
    },
    {
        width: "62%",
        height: "58%",
        top: "-18%",
        right: "-16%",
        color: "#08323A",
        opacity: 0.82,
        blurPx: 50,
    },
    {
        width: "76%",
        height: "72%",
        bottom: "-24%",
        left: "16%",
        color: "#238899",
        opacity: 0.84,
        blurPx: 54,
    },
    {
        width: "55%",
        height: "52%",
        bottom: "-20%",
        left: "-15%",
        color: "#08343C",
        opacity: 0.72,
        blurPx: 48,
    },
];

interface CertificationSlide {
    id: string;
    name: string;
    caption: string;
    src: string;
    width: number;
    height: number;
    className: string;
}

const GROUP_CERTIFICATIONS: CertificationSlide[] = [
    {
        id: "fami-qs",
        name: "FAMI-QS",
        caption: "Feed Safety & Quality System",
        src: "/fami_qs.svg",
        width: 150,
        height: 46,
        className: "h-[36px] w-auto select-none sm:h-[40px]",
    },
    {
        id: "indocert",
        name: "INDOCERT",
        caption: "Organic & Quality Certification",
        src: "/indocert.svg",
        width: 1179,
        height: 211,
        className:
            "h-[32px] w-auto max-w-[220px] select-none brightness-0 invert sm:h-[36px]",
    },
    {
        id: "iso-9001",
        name: "ISO 9001:2015",
        caption: "ISO 9001:2015 · Quality Management",
        src: "/iso.svg",
        width: 596,
        height: 544,
        className: "h-[60px] w-auto select-none sm:h-[66px]",
    },
    {
        id: "bis",
        name: "BIS Certification",
        caption: "BIS · Bureau of Indian Standards",
        src: "/bis.svg",
        width: 360,
        height: 254,
        className: "h-[54px] w-auto select-none sm:h-[60px]",
    },
];

function BottleOutlineIcon() {
    return (
        <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
            className="text-white/90"
        >
            <path
                d="M11.5 3.5H16.5M11.75 3.5V6.6C11.75 7.25 11.45 7.86 10.95 8.27L9.85 9.18C9.31 9.63 9 10.29 9 10.99V22.5C9 23.6 9.9 24.5 11 24.5H17C18.1 24.5 19 23.6 19 22.5V10.99C19 10.29 18.69 9.63 18.15 9.18L17.05 8.27C16.55 7.86 16.25 7.25 16.25 6.6V3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M9 13.5H19M9 19.5H19"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function GroupExpertise() {
    const [certIndex, setCertIndex] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setCertIndex((prev) => (prev + 1) % GROUP_CERTIFICATIONS.length);
        }, 3500);
        return () => window.clearInterval(timer);
    }, []);

    const activeCert = GROUP_CERTIFICATIONS[certIndex];

    return (
        <section
            id="group"
            aria-labelledby="group-expertise-heading"
            className="mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-8 sm:py-20 lg:px-[36px] lg:py-24"
        >
            {/* Hidden SVG color-matrix filter to tint monochrome black-alpha logo-strip SVGs into muted brand teal */}
            <svg aria-hidden="true" className="sr-only">
                <defs>
                    <filter id="group-logo-teal">
                        <feColorMatrix
                            type="matrix"
                            values="0 0 0 0 0.17  0 0 0 0 0.43  0 0 0 0 0.47  0 0 0 2.5 0"
                        />
                    </filter>
                </defs>
            </svg>

            {/* Centered Section Header (left-aligned on mobile) */}
            <div className="mx-auto max-w-[780px] text-left sm:text-center">
                <h2
                    id="group-expertise-heading"
                    className="font-sans text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-heading sm:text-[38px] lg:text-[42px]"
                >
                    Over <span className="text-brand">Three Decades</span> of{" "}
                    <br className="hidden sm:block" />
                    Manufacturing Expertise
                </h2>

                <p className="mt-3.5 max-w-[680px] text-balance font-sans text-[15px] font-normal leading-[1.55] tracking-[-0.01em] text-muted sm:mx-auto sm:text-[17px] lg:text-[20px]">
                    Brindavan Phosphates Pharma is part of the
                    Kamadhenu&ndash;Brindavan Group, a diversified manufacturer
                    with expertise across animal nutrition, pharmaceuticals,
                    bio-fertilisers and plastics.
                </p>
            </div>

            {/* Bento Grid */}
            <div className="mt-10 flex flex-col gap-4 sm:mt-12 lg:mt-14">
                {/* Row 1: Group Overview (Wide) + 4-State Map */}
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.86fr)_minmax(0,1fr)]">
                    {/* Card 1: The Group */}
                    <article className="relative flex min-h-[350px] flex-col justify-between overflow-hidden rounded-[14px] border border-border-subtle/80 bg-[#f6f9fa] px-6 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-7 lg:min-h-[380px]">
                        {/* Top Eyebrow Line */}
                        <div className="relative z-10 flex items-center gap-4 font-sans text-[12px] font-normal tracking-tight text-muted sm:text-[13px]">
                            <span className="shrink-0">The Group</span>
                            <span
                                aria-hidden="true"
                                className="h-px flex-1 bg-border-subtle"
                            />
                            <span className="shrink-0 tabular-nums tracking-tighter">
                                EST. 1993
                            </span>
                        </div>

                        {/* Body */}
                        <div className="relative z-10 mt-6 flex flex-1 flex-col justify-between gap-8 lg:flex-row lg:items-stretch">
                            {/* Left Title & 32+ Metric */}
                            <div className="flex flex-col justify-between">
                                <h3 className="font-serif text-[36px] font-normal leading-[1.03] tracking-[-0.085em] text-heading sm:text-[42px] lg:text-[46px]">
                                    Brindavan
                                    <br />
                                    Kamadhenu
                                    <br />
                                    Group
                                </h3>

                                <div className="mt-8 flex items-center gap-3.5 pt-2 lg:mt-auto">
                                    <span className="font-sans text-[48px] font-medium leading-none tracking-[-0.04em] text-heading tabular-nums sm:text-[50px]">
                                        32+
                                    </span>
                                    <p className="font-sans text-[12px] font-normal tracking-tighter leading-[1.3] text-muted sm:text-[13px]">
                                        Years of
                                        <br />
                                        manufacturing
                                        <br />
                                        experience
                                    </p>
                                </div>
                            </div>

                            {/* Right 3x2 Group Company Logos */}
                            <div className="flex flex-1 flex-col items-start justify-start lg:items-end lg:pb-32">
                                <div className="grid w-full max-w-[490px] grid-cols-2 items-center gap-x-5 gap-y-4 pt-1 sm:grid-cols-3 lg:pt-2">
                                    <div className="flex items-center">
                                        <CauveryAquaLogo
                                            fillColor="#2b6e78"
                                            fillOpacity={0.78}
                                            className="h-[19px] w-auto max-w-full select-none sm:h-[21px]"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <Image
                                            src="/logo-strip/%23000e29fc.svg"
                                            alt="Kamadhenu Nutrients"
                                            width={209}
                                            height={28}
                                            unoptimized
                                            style={{
                                                filter: "url(#group-logo-teal)",
                                            }}
                                            className="h-[19px] w-auto max-w-full select-none object-contain object-left sm:h-[21px]"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <Image
                                            src="/logo-strip/%23011735fd.svg"
                                            alt="NihaPak"
                                            width={136}
                                            height={30}
                                            unoptimized
                                            style={{
                                                filter: "url(#group-logo-teal)",
                                            }}
                                            className="h-[19px] w-auto max-w-full select-none object-contain object-left sm:h-[21px]"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <Image
                                            src="/logo-strip/%23001936fd.svg"
                                            alt="V.N. Plastics"
                                            width={160}
                                            height={28}
                                            unoptimized
                                            style={{
                                                filter: "url(#group-logo-teal)",
                                            }}
                                            className="h-[18px] w-auto max-w-full select-none object-contain object-left sm:h-[20px]"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <Image
                                            src="/logo-strip/%2302132efd.svg"
                                            alt="Arizona Biotech"
                                            width={176}
                                            height={26}
                                            unoptimized
                                            style={{
                                                filter: "url(#group-logo-teal)",
                                            }}
                                            className="h-[18px] w-auto max-w-full select-none object-contain object-left sm:h-[20px]"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <BrindavanPhosphatesLogo
                                            fillColor="#2b6e78"
                                            fillOpacity={0.78}
                                            className="h-[22px] w-auto max-w-full select-none sm:h-[24px]"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Architectural Building Corner */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none -mt-12 -mb-6 -mr-6 ml-auto w-[340px] max-w-[calc(100%+24px)] select-none sm:-mt-20 sm:-mb-7 sm:-mr-8 sm:w-[440px] lg:absolute lg:right-0 lg:bottom-0 lg:m-0 lg:w-[540px] lg:max-w-none"
                        >
                            <Image
                                src="/building_corner.png"
                                alt=""
                                width={994}
                                height={595}
                                className="h-auto w-full object-contain object-bottom"
                            />
                        </div>
                    </article>

                    {/* Card 2: Industrial Presence Across 4 States */}
                    <article className="relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[14px] p-6 sm:p-7 lg:min-h-[380px]">
                        <TealMeshBackground blobs={MAP_CARD_MESH} />

                        <Image
                            src="/indian-map.svg"
                            alt="India map highlighting Uttarakhand, Uttar Pradesh, Gujarat, and Karnataka"
                            width={243}
                            height={400}
                            unoptimized
                            className="pointer-events-none absolute -top-5 -right-2 z-10 h-[355px] w-auto select-none sm:h-[385px]"
                        />

                        <h3 className="relative z-10 max-w-[220px] font-sans text-[24px] font-medium leading-[1.14] tracking-[-0.025em] text-white sm:text-[26px] lg:text-[27px]">
                            Industrial
                            <br />
                            Presence
                            <br />
                            Across 4 States.
                        </h3>
                    </article>
                </div>

                {/* Row 2: Three Equal Cards */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {/* Card 3: Expertise Across Four Industries */}
                    <article className="relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[14px] p-6 sm:p-7 lg:min-h-[336px]">
                        <TealMeshBackground blobs={INDUSTRIES_CARD_MESH} />

                        <h3 className="relative z-10 text-center font-sans text-[28px] font-medium leading-[1.18] tracking-[-0.045em] text-white sm:text-[22px]">
                            Expertise Across
                            <br />
                            Four Industries.
                        </h3>

                        <div className="relative z-10 mt-5 grid flex-1 grid-cols-2">
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent"
                            />
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-2 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                            />

                            <div className="flex flex-col items-center justify-center gap-2.5 p-3 text-center">
                                <Cow
                                    size={28}
                                    weight="light"
                                    className="text-white/90"
                                    aria-hidden="true"
                                />
                                <span className="font-sans text-[12.5px] leading-[1.3] font-normal text-white/90 sm:text-[13px]">
                                    Animal Nutrition &amp; Formulation
                                </span>
                            </div>

                            <div className="flex flex-col items-center justify-center gap-2.5 p-3 text-center">
                                <Plant
                                    size={28}
                                    weight="light"
                                    className="text-white/90"
                                    aria-hidden="true"
                                />
                                <span className="font-sans text-[12.5px] leading-[1.3] font-normal text-white/90 sm:text-[13px]">
                                    Biofertilizers &amp; Biopesticides
                                </span>
                            </div>

                            <div className="flex flex-col items-center justify-center gap-2.5 p-3 text-center">
                                <BottleOutlineIcon />
                                <span className="font-sans text-[12.5px] font-normal text-white/90 sm:text-[13px]">
                                    Polymer Packaging
                                </span>
                            </div>

                            <div className="flex flex-col items-center justify-center gap-2.5 p-3 text-center">
                                <Pill
                                    size={28}
                                    weight="light"
                                    className="text-white/90"
                                    aria-hidden="true"
                                />
                                <span className="font-sans text-[12.5px] font-normal text-white/90 sm:text-[13px]">
                                    Pharmaceuticals
                                </span>
                            </div>
                        </div>
                    </article>

                    {/* Card 4: Established Relationships With Industry Leaders */}
                    <article className="flex min-h-[320px] flex-col justify-between rounded-[14px] border border-border-subtle/80 bg-[#f6f9fa] p-5 sm:p-6 lg:min-h-[336px]">
                        <div>
                            <div className="flex h-[106px] flex-col items-center justify-center gap-2 rounded-[10px] border border-border-subtle/75 bg-white/40 px-5 text-center sm:h-[114px]">
                                <Image
                                    src="/virbac.svg"
                                    alt="Virbac"
                                    width={231}
                                    height={40}
                                    unoptimized
                                    className="h-[30px] w-auto select-none sm:h-[34px]"
                                />
                                <p className="font-sans text-[11px] font-normal tracking-[-0.01em] text-muted sm:text-[11.5px]">
                                    India&rsquo;s Largest Contract Manufacturer for Virbac
                                </p>
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-3">
                                <div className="flex h-[74px] items-center justify-center rounded-[10px] border border-border-subtle/75 bg-white/40 px-4 sm:h-[80px]">
                                    <Image
                                        src="/dehaat.svg"
                                        alt="DeHaat Seeds to Market"
                                        width={93}
                                        height={33}
                                        unoptimized
                                        className="h-[28px] w-auto select-none sm:h-[32px]"
                                    />
                                </div>

                                <div className="flex h-[74px] items-center justify-center rounded-[10px] border border-border-subtle/75 bg-white/40 px-4 sm:h-[80px]">
                                    <Image
                                        src="/gsk.svg"
                                        alt="GSK"
                                        width={81}
                                        height={25}
                                        unoptimized
                                        className="h-[21px] w-auto select-none sm:h-[24px]"
                                    />
                                </div>
                            </div>
                        </div>

                        <h3 className="mt-5 font-sans text-[28px] font-medium leading-[1.2] tracking-[-0.045em] text-heading sm:text-[24px]">
                            Established Relationships
                            <br />
                            With Industry Leaders.
                        </h3>
                    </article>

                    {/* Card 5: Certifications Across Our Group */}
                    <article className="flex min-h-[320px] flex-col gap-6 rounded-[14px] border border-border-subtle/80 bg-[#f6f9fa] p-5 sm:p-6 lg:min-h-[336px]">
                        <h3 className="font-sans text-[28px] font-medium leading-[1.2] tracking-[-0.045em] text-heading sm:text-[24px]">
                            Certifications Across
                            <br />
                            Our Group
                        </h3>

                        <div className="relative flex min-h-[182px] flex-1 flex-col items-center justify-between overflow-hidden rounded-[10px] px-5 py-5 sm:min-h-[192px]">
                            <TealMeshBackground
                                blobs={CERTIFICATIONS_CARD_MESH}
                                showGrid
                                gridSizePx={30}
                            />

                            <span
                                aria-hidden="true"
                                className="relative z-10 h-2"
                            />

                            <div
                                key={activeCert.id}
                                className="relative z-10 flex animate-[fadeInUp_260ms_ease-out] flex-col items-center justify-center gap-2.5 text-center"
                            >
                                <Image
                                    src={activeCert.src}
                                    alt={activeCert.name}
                                    width={activeCert.width}
                                    height={activeCert.height}
                                    unoptimized
                                    className={activeCert.className}
                                />
                                <span className="font-sans text-[11.5px] font-normal tracking-[-0.01em] text-white/80 sm:text-[12px]">
                                    {activeCert.caption}
                                </span>
                            </div>

                            <div
                                role="tablist"
                                aria-label="Group certifications"
                                className="relative z-10 flex items-center gap-1.5"
                            >
                                {GROUP_CERTIFICATIONS.map((cert, idx) => {
                                    const active = idx === certIndex;
                                    return (
                                        <button
                                            key={cert.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={active}
                                            aria-label={`Show ${cert.name}`}
                                            onClick={() => setCertIndex(idx)}
                                            className={`h-1.5 w-1.5 cursor-pointer rounded-full transition-colors ${
                                                active
                                                    ? "bg-white"
                                                    : "bg-white/35 hover:bg-white/60"
                                            }`}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
