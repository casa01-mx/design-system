"use client";

import { Icon } from "@/components/brand/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { TLink } from "@/components/motion/TLink";
import { parts } from "@/lib/site";
import styles from "./PartsIndex.module.css";

/** Índice editorial de las cuatro partes. */
export function PartsIndex() {
  return (
    <ol className={styles.list}>
      {parts.map((p, i) => (
        <Reveal as="li" key={p.href} delay={i * 0.08} className={styles.item}>
          <TLink href={p.href} className={styles.row}>
            <span className={styles.n}>{p.n}</span>
            <span className={styles.title}>{p.title.replace(/\[(.+?)\]/g, "$1")}</span>
            <span className={styles.summary}>{p.summary}</span>
            <span className={styles.arrow} aria-hidden>
              <Icon name="flecha-derecha" size={22} stroke={2.25} />
            </span>
          </TLink>
        </Reveal>
      ))}
    </ol>
  );
}
