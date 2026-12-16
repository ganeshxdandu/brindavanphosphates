"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { scrollPageToTop, scrollToSectionId } from "@/lib/scrollTo";
import { BriphaLogoLight } from "./BriphaLogo";
import { CtaButton } from "./CtaButton";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Quality", href: "/#quality" },
  { label: "Facility", href: "/#facility" },
  { label: "Group", href: "/#group" },
  { label: "Contact", href: "/#contact" },
];

interface NavbarBarProps {
  variant: "hero" | "minimal";
  floating?: boolean;
  pathname: string;
  mobileOpen: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
}

function NavbarBar({
  variant,
  floating = false,
  pathname,
  mobileOpen,
  onToggleMobile,
  onCloseMobile,
}: NavbarBarProps) {
  const isMinimal = variant === "minimal";
  const isHeroTransparent = variant === "hero" && !floating;
  const lenis = useLenis();

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    onCloseMobile();
    if (pathname !== "/") return;

    if (href === "/") {
      event.preventDefault();
      scrollPageToTop(lenis);
      window.history.replaceState(null, "", "/");
      return;
    }

    if (href.startsWith("/#")) {
      const targetId = href.slice(2);
      if (scrollToSectionId(lenis, targetId)) {
        event.preventDefault();
        window.history.replaceState(null, "", `/#${targetId}`);
      }
    }
  };

  const navSurfaceClass = floating
    ? "border border-border-subtle/90 bg-white/92 backdrop-blur-md shadow-[0_12px_34px_rgba(10,60,68,0.12)]"
    : isMinimal
      ? "border border-border-subtle bg-navbar shadow-none"
      : "bg-transparent shadow-none";

  return (
    <>
      <nav
        aria-label={floating ? "Floating navigation" : "Primary navigation"}
        className={`flex h-[64px] w-full items-center justify-between rounded-[12px] ${
          isHeroTransparent ? "px-1 sm:px-2" : "pl-4 pr-[4px] sm:pl-5"
        } ${navSurfaceClass}`}
      >
        {/* Left Brand Mark (pr balances right CTA width so navlinks stay centered) */}
        <Link
          href="/"
          onClick={onCloseMobile}
          className={`flex shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 lg:pr-[26px] ${
            isHeroTransparent
              ? "focus-visible:outline-white"
              : "focus-visible:outline-[var(--focus-ring)]"
          }`}
        >
          {isHeroTransparent ? (
            <BriphaLogoLight className="h-[19px] w-auto text-white sm:h-[21px]" />
          ) : (
            <Image
              src="/bripha.svg"
              alt="BRIPHA"
              width={105}
              height={17}
              priority={!floating}
              className="h-[19px] w-auto sm:h-[21px]"
            />
          )}
        </Link>

        {/* Center Navigation Links */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  className={`text-[14px] tracking-tight transition-colors ${
                    isHeroTransparent
                      ? isActive
                        ? "font-medium text-white"
                        : "font-normal text-white/80 hover:text-white"
                      : isActive
                        ? "font-medium text-brand"
                        : "font-normal text-muted hover:text-brand"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <CtaButton
            href="/#contact"
            label="Partner With Us"
            variant={isHeroTransparent ? "outline-light" : "primary"}
            onClick={onCloseMobile}
            className="hidden sm:inline-flex"
          />

          <button
            type="button"
            onClick={onToggleMobile}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className={`mr-1 flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-[8px] border transition-colors lg:hidden ${
              isHeroTransparent
                ? "border-white/35 bg-white/10 text-white hover:bg-white/20"
                : "border-border-subtle text-heading hover:bg-surface-subtle"
            }`}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3 6H17M3 10H17M3 14H17"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`mt-2 rounded-[12px] border border-border-subtle bg-white/98 p-4 backdrop-blur-md lg:hidden ${
            floating || !isMinimal
              ? "shadow-[0_14px_34px_rgba(10,60,68,0.12)]"
              : "shadow-[0_2px_8px_rgba(10,60,68,0.04)]"
          }`}
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(event) => handleNavClick(event, item.href)}
                    className={`block rounded-[8px] px-3 py-2 text-[15px] transition-colors ${
                      isActive
                        ? "bg-teal-50 font-medium text-brand"
                        : "font-normal text-body hover:bg-surface-subtle hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-border-subtle pt-3 sm:hidden">
            <CtaButton
              href="/#contact"
              label="Partner With Us"
              variant="primary"
              onClick={onCloseMobile}
            />
          </div>
        </div>
      )}
    </>
  );
}

interface NavbarProps {
  variant?: "hero" | "minimal";
}

export function Navbar({ variant = "hero" }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [floatingVisible, setFloatingVisible] = useState(false);
  const [floatingMobileOpen, setFloatingMobileOpen] = useState(false);
  const pathname = usePathname();
  const floatingMobileOpenRef = useRef(floatingMobileOpen);

  useEffect(() => {
    floatingMobileOpenRef.current = floatingMobileOpen;
  }, [floatingMobileOpen]);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let accumDelta = 0;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const step = currentY - lastY;
      lastY = currentY;

      if (currentY <= 105) {
        accumDelta = 0;
        setFloatingVisible(false);
        setFloatingMobileOpen(false);
        return;
      }

      if ((step > 0 && accumDelta < 0) || (step < 0 && accumDelta > 0)) {
        accumDelta = 0;
      }
      accumDelta += step;

      if (accumDelta <= -8) {
        setFloatingVisible(true);
        accumDelta = 0;
      } else if (accumDelta >= 12) {
        if (!floatingMobileOpenRef.current) {
          setFloatingVisible(false);
        }
        accumDelta = 0;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* In-flow Top Navbar */}
      <header className="relative z-30 w-full px-3 pt-3 sm:px-[17px] sm:pt-[17px]">
        <NavbarBar
          variant={variant}
          pathname={pathname}
          mobileOpen={mobileOpen}
          onToggleMobile={() => setMobileOpen((prev) => !prev)}
          onCloseMobile={() => setMobileOpen(false)}
        />
      </header>

      {/* Scroll-Up Floating Navbar */}
      <div
        aria-hidden={!floatingVisible}
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
          floatingVisible
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <div
          className={`mx-auto w-full max-w-[1440px] px-4 pt-3 sm:px-8 sm:pt-3.5 lg:px-[36px] ${
            floatingVisible ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <NavbarBar
            variant={variant}
            floating
            pathname={pathname}
            mobileOpen={floatingMobileOpen}
            onToggleMobile={() => setFloatingMobileOpen((prev) => !prev)}
            onCloseMobile={() => setFloatingMobileOpen(false)}
          />
        </div>
      </div>
    </>
  );
}
