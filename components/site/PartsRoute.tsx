"use client";

import { motion } from "motion/react";
import { TLink } from "@/components/motion/TLink";
import { useShow } from "@/components/motion/useShow";
import { EASE_POP, EASE_RUTA } from "@/lib/ease";
import { parts } from "@/lib/site";
import styles from "./PartsRoute.module.css";

/** La ruta de las cuatro partes del manual. `current` resalta la parte actual. */
export function PartsRoute({ current, delay = 0 }: { current?: number; delay?: number }) {
  const { ref, show, reduce } = useShow<HTMLDivElement>("0px 0px 0px 0px");
  return (
    <div ref={ref} className={styles.route}>
      <motion.span
        className={styles.line}
        aria-hidden
        data-anim
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: show ? 1 : 0 }}
        transition={{ duration: 1.4, ease: EASE_RUTA, delay }}
      />
      <ol className={styles.list}>
        {parts.map((p, i) => (
          <li key={p.href} className={styles.stop}>
            <TLink href={p.href} className={styles.link} data-current={i === current || undefined} aria-current={i === current ? "page" : undefined}>
              <motion.span
                className={styles.node}
                data-anim
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                animate={show ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{ duration: 0.6, ease: EASE_POP, delay: delay + 0.25 + i * 0.32 }}
              >
                {p.n}
              </motion.span>
              <motion.span
                className={styles.label}
                data-anim
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.6, delay: delay + 0.4 + i * 0.32 }}
              >
                {p.label}
              </motion.span>
            </TLink>
          </li>
        ))}
      </ol>
    </div>
  );
}
