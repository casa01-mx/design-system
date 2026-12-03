"use client";

import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/brand/Icon";
import type { IconName } from "@/components/brand/icons";
import { EASE_OUT } from "@/lib/ease";
import styles from "./Toast.module.css";

export type Tone = "success" | "warning" | "error" | "info";

const ICON: Record<Tone, IconName> = { success: "check", warning: "alerta", error: "alerta", info: "info" };

export interface ToastItem {
  id: number;
  tone: Tone;
  title: string;
  message?: string;
}

/** Aviso en línea (propuesta): el color nunca va solo, siempre con ícono y texto. */
export function Notice({ tone, title, message, onClose }: Omit<ToastItem, "id"> & { onClose?: () => void }) {
  return (
    <div className={styles.notice} data-tone={tone} role={tone === "error" ? "alert" : "status"}>
      <span className={styles.icon}>
        <Icon name={ICON[tone]} size={18} stroke={2.25} />
      </span>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        {message && <p className={styles.message}>{message}</p>}
      </div>
      {onClose && (
        <button type="button" className={styles.close} onClick={onClose} aria-label="Cerrar aviso">
          <Icon name="cerrar" size={16} />
        </button>
      )}
    </div>
  );
}

/** Pila de avisos flotantes, abajo a la derecha. */
export function ToastStack({ items, onDismiss }: { items: ToastItem[]; onDismiss: (id: number) => void }) {
  return (
    <div className={styles.stack} aria-live="polite">
      <AnimatePresence initial={false}>
        {items.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          >
            <Notice tone={t.tone} title={t.title} message={t.message} onClose={() => onDismiss(t.id)} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
