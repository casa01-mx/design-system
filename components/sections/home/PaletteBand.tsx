"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { palette, type BrandColor } from "@/lib/tokens";
import styles from "./PaletteBand.module.css";

const INK: Record<string, string> = {
  "verde-profundo": "var(--c01-crema)",
  crema: "var(--c01-verde-profundo)",
  "verde-brote": "var(--c01-verde-profundo)",
  "naranja-senal": "var(--c01-crema)",
  "amarillo-sol": "var(--c01-verde-profundo)",
};

/** La paleta pasa de partes iguales a su proporción real (55 / 30 / 8 / 5 / 2) con el scroll. */
export function PaletteBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "center 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  return (
    <div ref={ref} className={styles.band}>
      {palette.map((c) => (
        <Block key={c.token} c={c} p={p} />
      ))}
    </div>
  );
}

function Block({ c, p }: { c: BrandColor; p: MotionValue<number> }) {
  const grow = useTransform(p, [0, 1], [20, c.share]);
  const labelOpacity = useTransform(p, [0.7, 1], [1, c.share >= 8 ? 1 : 0]);
  return (
    <motion.div className={styles.block} style={{ flexGrow: grow, background: c.hex, color: INK[c.token] }}>
      <motion.div className={styles.meta} style={{ opacity: labelOpacity }}>
        <span className={styles.name}>{c.name}</span>
        <span className={styles.hex}>{c.hex}</span>
      </motion.div>
      <span className={styles.share}>{c.share} %</span>
    </motion.div>
  );
}
