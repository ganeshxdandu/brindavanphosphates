"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { scrollPageToTop, scrollToSectionId } from "@/lib/scrollTo";

/**
 * Ensures client-side route transitions to top-level pages (e.g. /products or
 * legal pages navigated from scrolled positions) reset to the top of the page
 * while preserving browser Back/Forward restoration and hash-anchor scrolling.
 */
export function ScrollManager() {
  const pathname = usePathname();
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  const prevPathnameRef = useRef(pathname);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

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
      requestAnimationFrame(() => {
        lenisRef.current?.reset();
      });
      return;
    }

    const hash = window.location.hash;
    if (hash) {
      const targetId = hash.slice(1);
      requestAnimationFrame(() => {
        scrollToSectionId(lenisRef.current, targetId);
      });
      return;
    }

    scrollPageToTop(lenisRef.current, true);
    requestAnimationFrame(() => {
      if (window.scrollY > 0 && !window.location.hash) {
        scrollPageToTop(lenisRef.current, true);
      }
    });
  }, [pathname]);

  return null;
}
