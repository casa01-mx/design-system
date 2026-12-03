"use client";

import { useRef } from "react";
import { useInView, type UseInViewOptions } from "motion/react";
import { useTransition } from "./PageTransition";

/** true cuando el elemento entra en pantalla y el panel de transición ya se retiró. */
export function useShow<T extends Element>(margin: UseInViewOptions["margin"] = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, margin });
  const { ready } = useTransition();
  return { ref, show: inView && ready };
}
