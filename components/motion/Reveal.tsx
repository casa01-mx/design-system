"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/ease";
import { useShow } from "./useShow";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Desplazamiento vertical inicial en px. */
  y?: number;
  as?: "div" | "li" | "section" | "article" | "p" | "span" | "figure";
  style?: React.CSSProperties;
}

/** Aparición al entrar en pantalla: opacidad + subida corta. */
export function Reveal({ children, className, delay = 0, y = 28, as = "div", style }: RevealProps) {
  const { ref, show, reduce } = useShow<HTMLElement>();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      style={style}
      data-anim
      initial={reduce ? false : { opacity: 0, y }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
    >
      {children}
    </Comp>
  );
}
