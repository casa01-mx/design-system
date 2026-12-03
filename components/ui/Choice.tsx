"use client";

import type { InputHTMLAttributes } from "react";
import { Icon } from "@/components/brand/Icon";
import styles from "./Choice.module.css";

type Base = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className"> & {
  label: string;
  description?: string;
  className?: string;
};

/** Casilla (propuesta): marcada en Verde Profundo con check en Crema. */
export function Checkbox({ label, description, className, ...input }: Base) {
  return (
    <label className={[styles.choice, className].filter(Boolean).join(" ")}>
      <input type="checkbox" className={styles.native} {...input} />
      <span className={styles.box} aria-hidden>
        <Icon name="check" size={16} stroke={2.75} />
      </span>
      <Text label={label} description={description} />
    </label>
  );
}

/** Opción única (propuesta): el punto central es un nodo de la ruta. */
export function Radio({ label, description, className, ...input }: Base) {
  return (
    <label className={[styles.choice, className].filter(Boolean).join(" ")}>
      <input type="radio" className={styles.native} {...input} />
      <span className={styles.radio} aria-hidden />
      <Text label={label} description={description} />
    </label>
  );
}

/** Interruptor (propuesta): encendido en Verde Brote. */
export function Toggle({ label, description, className, ...input }: Base) {
  return (
    <label className={[styles.choice, styles.toggleRow, className].filter(Boolean).join(" ")}>
      <Text label={label} description={description} />
      <input type="checkbox" role="switch" className={styles.native} {...input} />
      <span className={styles.toggle} aria-hidden>
        <span className={styles.knob} />
      </span>
    </label>
  );
}

function Text({ label, description }: { label: string; description?: string }) {
  return (
    <span className={styles.text}>
      <span className={styles.label}>{label}</span>
      {description && <span className={styles.desc}>{description}</span>}
    </span>
  );
}
