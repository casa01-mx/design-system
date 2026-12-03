"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT } from "@/lib/ease";
import styles from "./Accordion.module.css";

interface AccordionProps {
  items: { title: string; content: React.ReactNode }[];
  /** Índice abierto al inicio (o ninguno). */
  defaultOpen?: number;
  className?: string;
}

/** Acordeón (propuesta): uno abierto a la vez; el «+» gira a «×». */
export function Accordion({ items, defaultOpen, className }: AccordionProps) {
  const [open, setOpen] = useState<number | undefined>(defaultOpen);
  const base = useId();
  return (
    <div className={[styles.accordion, className].filter(Boolean).join(" ")}>
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <div key={it.title} className={styles.item} data-open={isOpen || undefined}>
            <h3>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? undefined : i)}
              >
                <span>{it.title}</span>
                <span className={styles.plus} aria-hidden />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={id}
                  role="region"
                  className={styles.panel}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  <div className={styles.content}>{it.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
