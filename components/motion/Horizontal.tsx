"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import styles from "./Horizontal.module.css";

/**
 * Sección fija que recorre su contenido en horizontal con el scroll vertical.
 * En pantallas angostas se vuelve un carrusel nativo con snap.
 */
export function Horizontal({ children, className }: { children: React.ReactNode; className?: string }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      const track = trackRef.current;
      setEnabled(mq.matches);
      if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 34, restDelta: 0.0005 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);

  return (
    <div
      ref={sectionRef}
      className={[styles.section, className].filter(Boolean).join(" ")}
      data-enabled={enabled || undefined}
      style={enabled ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className={styles.sticky}>
        <motion.div ref={trackRef} className={styles.track} style={enabled ? { x } : undefined}>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
