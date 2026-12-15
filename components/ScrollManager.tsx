"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Ensures client-side route transitions to top-level pages (e.g. /products or
 * legal pages navigated from scrolled positions) reset to the top of the page
 * while preserving browser Back/Forward restoration and hash-anchor scrolling.
 */
export function ScrollManager() {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    const handlePopState = () => {
      isPopStateRef.current = true;
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      return;
    }

    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.slice(1);
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    requestAnimationFrame(() => {
      if (window.scrollY > 0 && !window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    });
  }, [pathname]);

  return null;
}
