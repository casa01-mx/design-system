"use client";

import { ReactLenis } from "lenis/react";

/** Scroll suave global. Con movimiento reducido, Lenis sigue el dispositivo 1:1. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.09, smoothWheel: true, respectReducedMotion: true, anchors: { offset: -96 } }}
    >
      {children}
    </ReactLenis>
  );
}
