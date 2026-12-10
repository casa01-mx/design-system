"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/ease";
import { useShow } from "./useShow";
import styles from "./Title.module.css";

type Size = "display" | "h1" | "h2" | "h3" | "h4";

interface TitleProps {
  /**
   * Texto del título. `[r]` marca la letra en Gatyhare (una sola por título,
   * en la palabra emocional). `\n` fuerza salto de línea.
   * Ej.: "Acortamos la distancia\nhacia tu ho[g]ar."
   */
  text: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  size?: Size;
  className?: string;
  delay?: number;
}

type Segment = { t: string; g?: boolean };

function parseWord(word: string): Segment[] {
  const out: Segment[] = [];
  const re = /\[(.+?)\]/g;
  let last = 0;
  for (const m of word.matchAll(re)) {
    if (m.index! > last) out.push({ t: word.slice(last, m.index) });
    out.push({ t: m[1], g: true });
    last = m.index! + m[0].length;
  }
  if (last < word.length) out.push({ t: word.slice(last) });
  return out;
}

export const plainTitle = (text: string) => text.replace(/\[(.+?)\]/g, "$1").replace(/\n/g, " ");

/** Título en George con la letra intervenida en Gatyhare. Se revela palabra por palabra; la letra entra con su palabra. */
export function Title({ text, as: Tag = "h2", size = "h2", className, delay = 0 }: TitleProps) {
  const { ref, show, reduce } = useShow<HTMLHeadingElement>("0px 0px -8% 0px");
  const lines = text.split("\n").map((l) => l.split(" ").filter(Boolean));
  let i = 0;

  return (
    <Tag ref={ref} className={[styles.title, styles[size], className].filter(Boolean).join(" ")} aria-label={plainTitle(text)}>
      {lines.map((words, li) => (
        <span className={styles.line} key={li} aria-hidden>
          {words.map((word, wi) => {
            const d = delay + i++ * 0.06;
            return (
              <Fragment key={wi}>
                <span className={styles.mask}>
                  <motion.span
                    className={styles.word}
                    data-anim
                    initial={reduce ? false : { y: "108%" }}
                    animate={show ? { y: "0%" } : { y: "108%" }}
                    transition={{ duration: 1, ease: EASE_OUT, delay: d }}
                  >
                    {parseWord(word).map((s, si) =>
                      s.g ? (
                        // La letra intervenida entra con su palabra, sin animación aparte (v3.1).
                        <span key={si} className={`g ${styles.g}`}>
                          {s.t}
                        </span>
                      ) : (
                        <Fragment key={si}>{s.t}</Fragment>
                      ),
                    )}
                  </motion.span>
                </span>
                {wi < words.length - 1 ? " " : null}
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
