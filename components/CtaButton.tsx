import Link from "next/link";
import type { ReactNode } from "react";

export type CtaIcon = "chevron" | "arrow-down" | "arrow-up-right" | "arrow-right";

interface BaseCtaProps {
  label: string;
  variant?: "primary" | "inverse";
  icon?: CtaIcon;
  className?: string;
}

type CtaLinkProps = BaseCtaProps & {
  href: string;
  download?: string;
  onClick?: () => void;
  type?: never;
};

type CtaButtonActionProps = BaseCtaProps & {
  href?: undefined;
  download?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

export type CtaButtonProps = CtaLinkProps | CtaButtonActionProps;

function renderIcon(icon: CtaIcon): ReactNode {
  switch (icon) {
    case "arrow-down":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 3.25V12.5M8 12.5L4 8.5M8 12.5L12 8.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrow-up-right":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrow-right":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3.25 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "chevron":
    default:
      return (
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
      );
  }
}

/**
 * Shared CTA button whose core styling lives in globals.css (.cta-btn).
 */
export function CtaButton({
  label,
  variant = "primary",
  icon = "chevron",
  className = "",
  ...rest
}: CtaButtonProps) {
  const variantClass =
    variant === "inverse" ? "cta-btn--inverse" : "cta-btn--primary";

  const classes = ["cta-btn", variantClass, className].filter(Boolean).join(" ");

  const content = (
    <>
      <span>{label}</span>
      <span className="cta-btn__icon">{renderIcon(icon)}</span>
    </>
  );

  if ("href" in rest && rest.href) {
    if (rest.download !== undefined) {
      return (
        <a
          href={rest.href}
          download={rest.download}
          onClick={rest.onClick}
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={rest.href} onClick={rest.onClick} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      className={`${classes} cursor-pointer`}
    >
      {content}
    </button>
  );
}
