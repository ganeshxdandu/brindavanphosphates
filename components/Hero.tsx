import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { CtaButton } from "@/components/CtaButton";

export function Hero() {
  return (
    <section
      id="home"
      className="hero-grid-surface relative mx-auto w-full max-w-[1920px] overflow-hidden rounded-[16px] sm:rounded-[20px] md:h-[740px] lg:h-auto lg:aspect-[1440/835] lg:max-h-[850px]"
    >
      {/* Top Floating Navigation Bar */}
      <Navbar />

      {/* Hero Left Content Column */}
      <div className="relative z-20 flex flex-col justify-between px-4 pb-4 pt-8 sm:px-8 sm:pb-4 sm:pt-10 md:h-[calc(100%-75px)] md:px-9 md:pb-9 md:pt-10 lg:px-[36px] lg:pb-[28px] lg:pt-[40px] xl:pb-[34px] xl:pt-[60px] min-[1440px]:pb-[38px] min-[1440px]:pt-[78px] 2xl:px-[52px]">
        <div className="max-w-[540px] md:max-w-[580px] lg:max-w-[520px] xl:max-w-[780px] min-[1440px]:max-w-[800px]">
          <h1 className="text-[44px] min-[390px]:text-[48px] font-medium leading-[1.08] tracking-[-0.025em] text-on-dark-heading sm:text-[54px] md:text-[54px] lg:text-[52px] xl:text-[84px] xl:leading-[1.02]">
            Global Trust Through
            <br />
            Local Excellence
          </h1>

          <p className="mt-5 max-w-[372px] text-[15.5px] font-normal leading-[1.5] tracking-tight text-on-dark-body sm:text-[17px] md:mt-5 md:max-w-[385px] md:text-[16.5px] lg:mt-[18px] lg:max-w-[295px] lg:text-[15px] xl:mt-[24px] xl:max-w-[345px] xl:text-[17px] min-[1440px]:mt-[26px] min-[1440px]:max-w-[372px] min-[1440px]:text-[18.5px]">
            Pharmaceutical contract manufacturing supported by established quality
            systems, regulatory discipline and dedicated production facilities.
          </p>

          <div className="mt-7 sm:mt-8 md:mt-7 lg:mt-[26px] xl:mt-[36px] min-[1440px]:mt-[42px]">
            <CtaButton
              href="#contact"
              label="Discuss Your Manufacturing Requirement"
              variant="inverse"
            />
          </div>
        </div>

        {/* Bottom-Left Experience Stat */}
        <div className="mt-8 flex items-center gap-4 sm:mt-9 sm:gap-5 md:mt-0">
          <span className="text-[38px] font-medium leading-none tracking-[-0.025em] text-on-dark-heading sm:text-[44px] md:text-[44px] lg:text-[44px] xl:text-[64px]">
            32+
          </span>
          <p className="text-[13.5px] font-light leading-[1.34] tracking-[-0.005em] text-on-dark-muted sm:text-[14.5px] md:text-[14px] lg:text-[13.5px] xl:text-[14.5px] min-[1440px]:text-[15px]">
            Years Of Group
            <br />
            Manufacturing
            <br />
            Experience
          </p>
        </div>
      </div>

      {/* Hero Subject Cutout + Anchored Callout Badge */}
      <div className="pointer-events-none relative z-10 mt-14 w-[106%] max-w-none translate-x-[4%] translate-y-[4%] select-none sm:ml-auto sm:mr-0 sm:-mt-16 sm:w-[82%] sm:translate-x-[10%] sm:translate-y-[4.5%] md:absolute md:bottom-0 md:right-0 md:mx-0 md:mt-0 md:w-[72%] md:max-w-[660px] md:translate-x-[12%] md:translate-y-[4%] lg:w-[70%] lg:max-w-[980px] lg:translate-x-[15%] lg:translate-y-[3.5%] xl:w-[67%] xl:max-w-[1000px] xl:translate-x-[17.5%] xl:translate-y-[2%] min-[1440px]:w-[70%] min-[1440px]:max-w-[1040px] min-[1440px]:translate-x-[14.2%] min-[1440px]:translate-y-[2%]">
        {/* Floating Callout Pill + Angled Leader Line anchored to microscope */}
        <div className="absolute left-[38%] -top-[44px] z-20 flex justify-start sm:left-auto sm:right-[89.5%] sm:top-[33%] sm:mb-0 sm:pl-0 md:right-[91.5%] md:top-[33%] lg:right-[101.5%] lg:top-[66%] xl:right-[91.5%] xl:top-[31%] min-[1440px]:top-[33%]">
          <div className="relative inline-flex h-[34px] items-center gap-2 rounded-full bg-pill pl-3 pr-3.5 text-[12.5px] font-normal text-brand shadow-[var(--shadow-badge)] md:h-[38px] md:gap-2.5 md:pl-3.5 md:pr-4 md:text-[13.5px] lg:h-[34px] lg:gap-2 lg:pl-3 lg:pr-3.5 lg:text-[12.5px] xl:h-[40px] xl:gap-2.5 xl:pl-3.5 xl:pr-4 xl:text-[14px]">
            {/* Mobile angled leader line pointing down-left from above image to microscope column */}
            <svg
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute right-[calc(100%-3px)] top-[18px] w-[34px] min-[375px]:w-[44px] sm:hidden"
            >
              <polyline
                points="44,1 20,12 2,42"
                stroke="rgba(255,255,255,0.88)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-brand md:h-[18px] md:w-[18px] lg:h-4 lg:w-4 xl:h-5 xl:w-5"
            >
              <circle
                cx="10"
                cy="10"
                r="8.25"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M6.7 10.2L8.9 12.4L13.5 7.8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="whitespace-nowrap">In-House Quality Control</span>

            {/* Leader line for tablet (sm, md) and desktop (xl+) upper shoulder */}
            <svg
              width="40"
              height="38"
              viewBox="0 0 40 38"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none hidden sm:block sm:absolute sm:left-[calc(100%-3px)] sm:top-[20px] sm:w-[32px] md:top-[23px] md:w-[36px] lg:hidden xl:block xl:top-[24px] xl:w-[40px]"
            >
              <polyline
                points="0,1 16,10 38,36"
                stroke="rgba(255,255,255,0.88)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Leader line for 1024px (lg) lower-arm placement */}
            <svg
              width="28"
              height="14"
              viewBox="0 0 28 14"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none hidden lg:block lg:absolute lg:left-full lg:top-[16px] xl:hidden"
            >
              <polyline
                points="0,2 14,2 26,11"
                stroke="rgba(255,255,255,0.88)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <Image
          src="/hero.png"
          alt="Pharmaceutical researcher inspecting a slide through a laboratory microscope"
          width={2160}
          height={1620}
          priority
          className="block h-auto w-full object-contain object-bottom"
        />
      </div>
    </section>
  );
}
