"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { useThemeAt } from "./useThemeAt";
import styles from "./ChapterRail.module.css";

export interface Chapter {
  id: string;
  n: string;
  label: string;
}

/** Índice lateral: la ruta de la página, con un nodo por capítulo. */
export function ChapterRail({ chapters }: { chapters: Chapter[] }) {
  const theme = useThemeAt("center");
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const [away, setAway] = useState(false);
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = window.innerHeight * 0.42;
      let idx = 0;
      chapters.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= y) idx = i;
      });
      setActive(idx);
      const footer = document.querySelector("footer");
      const first = document.getElementById(chapters[0]?.id ?? "");
      setAway(
        (!!footer && footer.getBoundingClientRect().top < window.innerHeight * 0.55) ||
          (!!first && first.getBoundingClientRect().top > window.innerHeight * 0.9),
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [chapters]);

  return (
    <nav className={styles.rail} data-rail-theme={theme} data-away={away || undefined} aria-label="Capítulos de esta página">
      <div className={styles.track} aria-hidden>
        <motion.div className={styles.fill} style={{ scaleY: fill }} />
      </div>
      <ol className={styles.list}>
        {chapters.map((c, i) => (
          <li key={c.id}>
            <a
              href={`#${c.id}`}
              className={styles.item}
              data-active={i === active || undefined}
              data-past={i < active || undefined}
              aria-current={i === active ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                lenis?.scrollTo(`#${c.id}`, { offset: -88 });
              }}
            >
              <span className={styles.node}>{c.n}</span>
              <span className={styles.label}>{c.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
