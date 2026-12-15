import Link from "next/link";

interface CtaButtonProps {
  href: string;
  label: string;
  variant?: "primary" | "inverse";
  className?: string;
}

/**
 * Shared CTA button whose styling lives in globals.css (.cta-btn).
 */
export function CtaButton({
  href,
  label,
  variant = "primary",
  className = "",
}: CtaButtonProps) {
  const variantClass =
    variant === "inverse" ? "cta-btn--inverse" : "cta-btn--primary";

  const classes = ["cta-btn", variantClass, className].filter(Boolean).join(" ");

  return (
    <Link href={href} className={classes}>
      <span>{label}</span>
      <span className="cta-btn__icon">
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 3.5L10.5 8L6 12.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </Link>
  );
}
