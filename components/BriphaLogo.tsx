import {
  BRIPHA_LOGO_PATHS,
  BRIPHA_LOGO_VIEWBOX,
} from "@/data/briphaLogoPaths";

export interface BriphaLogoProps {
  /** Use `"color"` on light surfaces and `"light"` on dark or photo surfaces. */
  variant?: "color" | "light";
  className?: string;
}

/**
 * Vector BRIPHA lockup sourced verbatim from `public/bripha.svg` with trimmed viewBox
 * and surface-aware recoloring for light (`"color"`) and dark/teal (`"light"`) backgrounds.
 */
export function BriphaLogo({
  variant = "color",
  className = "h-[34px] w-auto sm:h-[38px]",
}: BriphaLogoProps) {
  return (
    <svg
      width="1510"
      height="306"
      viewBox={BRIPHA_LOGO_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="BRIPHA — Brindavan Phosphates Pharma"
      className={className}
    >
      {BRIPHA_LOGO_PATHS.map((p, index) => {
        const fill = variant === "light" ? p.lightFill : p.colorFill;
        const opacity = variant === "light" ? p.lightOpacity : p.colorOpacity;

        return (
          <path
            key={index}
            d={p.d}
            fill={fill}
            fillOpacity={opacity < 1 ? opacity : undefined}
          />
        );
      })}
    </svg>
  );
}

/** Light-on-dark convenience wrapper kept for backwards compatibility. */
export function BriphaLogoLight({
  className = "h-[34px] w-auto sm:h-[38px]",
}: {
  className?: string;
}) {
  return <BriphaLogo variant="light" className={className} />;
}
