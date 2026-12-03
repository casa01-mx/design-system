"use client";

import { useId, useRef } from "react";
import { motion } from "motion/react";
import styles from "./Tabs.module.css";

interface TabsProps<T extends string> {
  items: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  className?: string;
}

/** Selector segmentado (propuesta). El indicador se desliza entre opciones. */
export function Tabs<T extends string>({ items, value, onChange, label, className }: TabsProps<T>) {
  const group = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + items.length) % items.length;
    onChange(items[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className={[styles.tabs, className].filter(Boolean).join(" ")} role="tablist" aria-label={label}>
      {items.map((it, i) => {
        const active = it.id === value;
        return (
          <button
            key={it.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            className={styles.tab}
            data-active={active || undefined}
            onClick={() => onChange(it.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {active && (
              <motion.span
                layoutId={`tab-${group}`}
                className={styles.indicator}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
            <span className={styles.text}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}
