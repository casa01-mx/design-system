"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Arc } from "@/components/brand/Arc";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { parts } from "@/lib/site";
import { PartsRoute } from "./PartsRoute";
import styles from "./PartHero.module.css";

/** Apertura de cada parte: título grande, arco de fondo con parallax y la ruta de partes. */
export function PartHero({ index }: { index: number }) {
  const part = parts[index];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const arcY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const arcR = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  return (
    <section ref={ref} className={styles.hero} data-theme="dark">
      <motion.div className={styles.arc} style={{ y: arcY, rotate: arcR }} aria-hidden>
        <Arc className={styles.arcSvg} />
      </motion.div>
      <motion.div className={`container ${styles.inner}`} style={{ opacity: fade }}>
        <Reveal y={10} delay={0.05}>
          <p className="eyebrow">Parte {part.n}</p>
        </Reveal>
        <Title as="h1" size="display" text={part.title} className={styles.title} delay={0.1} />
        <Reveal delay={0.5} className={styles.summary}>
          <p className="lead">{part.summary}</p>
        </Reveal>
      </motion.div>
      <div className={`container ${styles.route}`}>
        <PartsRoute current={index} delay={0.3} />
      </div>
    </section>
  );
}
