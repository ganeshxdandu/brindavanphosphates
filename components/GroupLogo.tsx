import {
  GROUP_COMPANY_LOGOS_BY_ID,
  type GroupCompanyId,
  type GroupCompanyLogoConfig,
} from "@/data/groupLogos";

export interface GroupLogoProps {
  id: GroupCompanyId;
  variant?: "mono" | "color";
  /**
   * When true alongside variant="mono", renders an overlaid full-color SVG
   * layer that crossfades in smoothly when hovering a parent `.group/logo`.
   */
  hoverRevealColor?: boolean;
  /** Optical sizing preset tuned for each surface */
  sizeContext?: "strip" | "bento";
  /** Marks duplicate marquee copies as decorative for assistive technology */
  decorative?: boolean;
  className?: string;
}

function LogoSvg({
  logo,
  tone,
  decorative,
  className,
}: {
  logo: GroupCompanyLogoConfig;
  tone: "mono" | "color";
  decorative?: boolean;
  className: string;
}) {
  return (
    <svg
      viewBox={logo.viewBox}
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : logo.name}
      aria-hidden={decorative || undefined}
      className={className}
    >
      {logo.paths.map((path, idx) => (
        <path
          key={idx}
          d={path.d}
          fill={tone === "mono" ? path.monoFill : path.colorFill}
          fillOpacity={tone === "mono" ? path.monoOpacity : path.colorOpacity}
        />
      ))}
    </svg>
  );
}

/**
 * Reusable vector logo component with optical size normalization and true
 * single-colour BRIPHA teal (#12616D) or original full-colour brand treatments.
 */
export function GroupLogo({
  id,
  variant = "color",
  hoverRevealColor = false,
  sizeContext = "strip",
  decorative = false,
  className = "",
}: GroupLogoProps) {
  const logo = GROUP_COMPANY_LOGOS_BY_ID[id];
  const sizeClass =
    sizeContext === "bento" ? logo.bentoClass : logo.stripClass;

  if (variant === "mono" && hoverRevealColor) {
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center ${sizeClass} ${className}`}
      >
        <LogoSvg
          logo={logo}
          tone="mono"
          decorative={decorative}
          className="h-full w-auto max-w-none select-none transition-opacity duration-300 ease-out group-hover/logo:opacity-0 motion-reduce:transition-none"
        />
        <LogoSvg
          logo={logo}
          tone="color"
          decorative
          className="pointer-events-none absolute inset-0 h-full w-full select-none opacity-0 transition-opacity duration-300 ease-out group-hover/logo:opacity-100 motion-reduce:transition-none"
        />
      </span>
    );
  }

  return (
    <LogoSvg
      logo={logo}
      tone={variant}
      decorative={decorative}
      className={`max-w-none shrink-0 select-none ${sizeClass} ${className}`}
    />
  );
}
