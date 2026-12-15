"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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

interface NavbarProps {
  variant?: "hero" | "minimal";
}

export function Navbar({ variant = "hero" }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isMinimal = variant === "minimal";

  return (
    <header className="relative z-30 w-full px-3 pt-3 sm:px-[17px] sm:pt-[17px]">
      <nav
        aria-label="Primary navigation"
        className={`flex h-[58px] w-full items-center justify-between rounded-[12px] bg-navbar pl-4 pr-[5px] sm:pl-5 ${
          isMinimal
            ? "border border-border-subtle shadow-none"
            : "shadow-[var(--shadow-navbar)]"
        }`}
      >
        {/* Left Brand Mark from public/bripha.svg (pr balances right CTA width so navlinks stay centered) */}
        <Link
          href="/"
          className="flex shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring)] lg:pr-[26px]"
        >
          <Image
            src="/bripha.svg"
            alt="BRIPHA"
            width={105}
            height={17}
            priority
            className="h-[19px] w-auto sm:h-[21px]"
          />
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
                  className={`text-[14px] tracking-tight transition-colors ${
                    isActive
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
            variant="primary"
            className="hidden sm:inline-flex"
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="mr-1 flex h-[40px] w-[40px] items-center justify-center rounded-[8px] border border-border-subtle text-heading transition-colors hover:bg-surface-subtle lg:hidden"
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
          className={`mt-2 rounded-[12px] border border-border-subtle bg-navbar p-4 lg:hidden ${
            isMinimal
              ? "shadow-[0_2px_8px_rgba(10,60,68,0.04)]"
              : "shadow-[var(--shadow-navbar)]"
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
                    onClick={() => setMobileOpen(false)}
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
            <CtaButton href="/#contact" label="Partner With Us" variant="primary" />
          </div>
        </div>
      )}
    </header>
  );
}
