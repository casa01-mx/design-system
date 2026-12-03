"use client";

import { MotionConfig } from "motion/react";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { TransitionProvider } from "@/components/motion/PageTransition";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <MotionConfig reducedMotion="user">
        <TransitionProvider>{children}</TransitionProvider>
      </MotionConfig>
    </SmoothScroll>
  );
}
