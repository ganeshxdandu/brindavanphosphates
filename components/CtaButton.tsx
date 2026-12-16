"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import type { MouseEvent, ReactNode } from "react";
import { scrollToSectionId } from "@/lib/scrollTo";

export type CtaIcon = "chevron" | "arrow-down" | "arrow-up-right" | "arrow-right";

interface BaseCtaProps {
  label: string;
  variant?: "primary" | "inverse" | "outline-light";
  icon?: CtaIcon;
  className?: string;
}

type CtaLinkProps = BaseCtaProps & {
  href: string;
  download?: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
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
export function CtaButton(props: CtaButtonProps) {
  const { label, variant = "primary", icon = "chevron", className = "" } =
    props;
  const pathname = usePathname();
  const lenis = useLenis();
  const variantClass =
    variant === "inverse"
      ? "cta-btn--inverse"
      : variant === "outline-light"
        ? "cta-btn--outline-light"
        : "cta-btn--primary";

  const classes = ["cta-btn", variantClass, className].filter(Boolean).join(" ");

  const content = (
    <>
      <span>{label}</span>
      <span className="cta-btn__icon">{renderIcon(icon)}</span>
    </>
  );

  if (props.href !== undefined) {
    if (props.download !== undefined) {
      return (
        <a
          href={props.href}
          download={props.download}
          onClick={props.onClick}
          className={classes}
        >
          {content}
        </a>
      );
    }

    const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
      props.onClick?.(event);
      if (event.defaultPrevented) return;

      const href = props.href;
      if (href.startsWith("#") || (pathname === "/" && href.startsWith("/#"))) {
        const targetId = href.startsWith("#") ? href.slice(1) : href.slice(2);
        if (scrollToSectionId(lenis, targetId)) {
          event.preventDefault();
          window.history.replaceState(null, "", `/#${targetId}`);
        }
      }
    };

    return (
      <Link href={props.href} onClick={handleLinkClick} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={`${classes} cursor-pointer`}
    >
      {content}
    </button>
  );
}
