"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Arc } from "@/components/brand/Arc";
import { Logo } from "@/components/brand/Logo";
import { useTransition } from "@/components/motion/PageTransition";
import { EASE_OUT, EASE_RUTA } from "@/lib/ease";
import { SITE } from "@/lib/site";
import styles from "./HomeHero.module.css";

export function HomeHero() {
  const { ready: transitionReady } = useTransition();
  const reduce = useReducedMotion() ?? false;
  const ready = transitionReady || reduce;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const logoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const logoScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const arcY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const arcR = useTransform(scrollYProgress, [0, 1], [-6, 10]);

  const show = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 0.9, ease: EASE_OUT, delay },
  });

  return (
    <section ref={ref} className={styles.hero} data-theme="dark">
      <motion.div className={styles.arc} style={{ y: arcY, rotate: arcR }} aria-hidden>
        <Arc className={styles.arcSvg} />
      </motion.div>
      <motion.div className={styles.arc2} style={{ y: arcY }} aria-hidden>
        <Arc className={styles.arcSvg} />
      </motion.div>

      <div className={`container ${styles.top}`}>
        <motion.p className="eyebrow" data-anim {...show(0.2)}>
          Manual de marca · v{SITE.brandbookVersion}
        </motion.p>
        <motion.p className={`eyebrow ${styles.right}`} data-anim {...show(0.3)}>
          Uso interno y proveedores
        </motion.p>
      </div>

      <motion.div className={`container ${styles.center}`} style={{ y: logoY, scale: logoScale }}>
        <h1 className="sr-only">Casa 01 · Manual de marca y sistema de diseño</h1>
        <motion.div
          className={styles.logoWrap}
          data-anim
          initial={reduce ? false : { clipPath: "inset(-10% 100% -10% 0%)" }}
          animate={{ clipPath: ready ? "inset(-10% 0% -10% 0%)" : "inset(-10% 100% -10% 0%)" }}
          transition={{ duration: 1.6, ease: EASE_RUTA, delay: 0.15 }}
        >
          <Logo className={styles.logo} descriptorColor="var(--c01-crema)" />
        </motion.div>
      </motion.div>

      <div className={`container ${styles.bottom}`}>
        <motion.p className={`lead ${styles.lead}`} data-anim {...show(1.1)}>
          Estrategia, identidad visual y sistema de diseño de Casa 01: todo lo que necesitas para que cada pieza
          lleve a las personas a su hogar.
        </motion.p>
        <motion.div className={styles.cue} data-anim {...show(1.3)} aria-hidden>
          <span>Desplázate</span>
          <span className={styles.cueNode}>
            <motion.span
              className={styles.cueDot}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
