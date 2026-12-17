import { GROUP_COMPANY_LOGOS } from "@/data/groupLogos";
import { GroupLogo } from "./GroupLogo";

function LogoTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16 lg:gap-[84px] lg:pr-[84px]"
    >
      {GROUP_COMPANY_LOGOS.map((company) => (
        <div
          key={company.id}
          className="group/logo flex shrink-0 flex-col items-center gap-2.5 opacity-80 transition-opacity duration-300 ease-out hover:opacity-100 motion-reduce:transition-none"
        >
          <div className="flex h-[44px] items-center justify-center sm:h-[48px]">
            <GroupLogo
              id={company.id}
              variant="mono"
              hoverRevealColor
              sizeContext="strip"
              decorative={hidden}
            />
          </div>

          <div className="flex flex-col items-center gap-0.5 text-center">
            <span className="whitespace-nowrap font-sans text-[11px] font-medium tracking-[-0.01em] text-brand/85 transition-colors duration-300 ease-out group-hover/logo:text-heading motion-reduce:transition-none sm:text-[12px]">
              {company.name}
            </span>
            <span className="whitespace-nowrap font-sans text-[10px] font-normal tracking-[-0.005em] text-muted/85 transition-colors duration-300 ease-out group-hover/logo:text-muted motion-reduce:transition-none sm:text-[10.5px]">
              ({company.description})
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function GroupLogoStrip() {
  return (
    <section
      aria-labelledby="group-strip-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-[36px] lg:py-[72px]"
    >
      <p
        id="group-strip-heading"
        className="text-center font-sans text-[15px] font-normal tracking-[-0.02em] text-body sm:text-[17px] lg:text-[20px]"
      >
        Part of the Brindavan Kamadhenu Group
      </p>

      <div className="logo-strip-mask mt-8 overflow-hidden sm:mt-10 lg:mt-12">
        <div className="logo-marquee">
          <LogoTrack />
          <LogoTrack hidden />
        </div>
      </div>
    </section>
  );
}
