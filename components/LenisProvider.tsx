"use client";

import { useEffect, type ReactNode } from "react";
import type { LenisOptions } from "lenis";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";

const LENIS_OPTIONS: LenisOptions = {
  lerp: 0.085,
  smoothWheel: true,
  autoRaf: true,
  allowNestedScroll: true,
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
  prevent: (node) =>
    Boolean(node.closest('[role="dialog"], [data-lenis-prevent]')),
};

function LenisModalLockSync() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const syncLockState = () => {
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    syncLockState();

    const observer = new MutationObserver(syncLockState);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });

    return () => observer.disconnect();
  }, [lenis]);

  return null;
}

export function LenisProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <LenisModalLockSync />
      {children}
    </ReactLenis>
  );
}
