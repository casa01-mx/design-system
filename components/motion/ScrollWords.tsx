"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

/**
 * Párrafo que se ilumina palabra por palabra al hacer scroll.
 * `[x]` marca una letra en Gatyhare (máximo una).
 */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className} aria-label={text.replace(/\[(.+?)\]/g, "$1")}>
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const parts = word.split(/(\[.+?\])/).filter(Boolean);
  return (
    <motion.span style={{ opacity }} aria-hidden>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <span key={i} className="g">
            {p.slice(1, -1)}
          </span>
        ) : (
          p
        ),
      )}{" "}
    </motion.span>
  );
}
