import { useId, type CSSProperties } from "react";

export interface MarqueeProps {
  /** Words or phrases cycled in the marquee */
  items?: string[];
  /** Full loop duration in seconds (higher = slower) */
  durationSeconds?: number;
  /** Responsive CSS font-size value */
  fontSize?: string;
  /** Spacing between words and separators */
  itemGap?: string;
  /** Starting gradient colour (left) */
  fromColor?: string;
  /** Ending gradient colour (right) */
  toColor?: string;
  className?: string;
}

const DEFAULT_ITEMS = ["QUALITY", "TECHNOLOGY", "PRECISION"];

function EditorialStar({
  gradientId,
  fromColor,
  toColor,
}: {
  gradientId: string;
  fromColor: string;
  toColor: string;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="h-[0.42em] w-[0.42em] shrink-0 select-none"
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="4"
          y1="24"
          x2="44"
          y2="24"
        >
          <stop offset="0%" stopColor={fromColor} />
          <stop offset="100%" stopColor={toColor} />
        </linearGradient>
      </defs>
      <path
        d="M24 3C25.2 17.2 30.8 22.8 45 24C30.8 25.2 25.2 30.8 24 45C22.8 30.8 17.2 25.2 3 24C17.2 22.8 22.8 17.2 24 3Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
}

/**
 * Full-width editorial typography marquee divider with seamless CSS loop.
 */
export function Marquee({
  items = DEFAULT_ITEMS,
  durationSeconds = 36,
  fontSize = "clamp(54px, 9.6vw, 152px)",
  itemGap = "clamp(26px, 3.8vw, 60px)",
  fromColor = "#12616D",
  toColor = "#35A7B6",
  className = "",
}: MarqueeProps) {
  const asteriskGradientId = useId();
  const sequence = [...items, ...items];

  const textGradientStyle: CSSProperties = {
    backgroundImage: `linear-gradient(90deg, ${fromColor} 0%, ${toColor} 100%)`,
  };

  const trackStyle: CSSProperties = {
    animationDuration: `${durationSeconds}s`,
    fontSize,
  };

  const halfTrackStyle: CSSProperties = {
    gap: itemGap,
    paddingRight: itemGap,
  };

  return (
    <div
      aria-hidden="true"
      className={`-mx-2 w-[calc(100%+16px)] overflow-x-hidden bg-transparent py-12 select-none sm:-mx-2.5 sm:w-[calc(100%+20px)] sm:py-16 lg:py-24 ${className}`}
    >
      <div
        style={trackStyle}
        className="flex w-max animate-[typography-marquee-scroll_36s_linear_infinite] items-center will-change-transform motion-reduce:animate-none"
      >
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            style={halfTrackStyle}
            className="flex shrink-0 items-center"
          >
            {sequence.map((word, itemIdx) => (
              <div
                key={`${copyIdx}-${word}-${itemIdx}`}
                style={{ gap: itemGap }}
                className="flex shrink-0 items-center"
              >
                <span
                  style={textGradientStyle}
                  className="inline-block bg-clip-text py-[0.06em] pr-[0.04em] font-sans font-medium leading-[1.12] tracking-[-0.03em] text-transparent uppercase"
                >
                  {word}
                </span>

                <EditorialStar
                  gradientId={`${asteriskGradientId}-${copyIdx}-${itemIdx}`}
                  fromColor={fromColor}
                  toColor={toColor}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
