"use client";

import { useId, type InputHTMLAttributes, type SelectHTMLAttributes } from "react";
import { Icon } from "@/components/brand/Icon";
import styles from "./Field.module.css";

interface FieldShell {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
}

function Messages({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  if (error)
    return (
      <p id={`${id}-msg`} className={styles.error} role="alert">
        <Icon name="alerta" size={16} />
        {error}
      </p>
    );
  if (hint)
    return (
      <p id={`${id}-msg`} className={styles.hint}>
        {hint}
      </p>
    );
  return null;
}

type FieldProps = FieldShell & Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "prefix"> & {
  prefix?: string;
  suffix?: string;
};

/** Campo de texto (propuesta): etiqueta siempre visible, radio 16 px, error con ícono y texto. */
export function Field({ label, hint, error, prefix, suffix, className, id, ...input }: FieldProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")} data-invalid={error ? true : undefined}>
      <label htmlFor={fid} className={styles.label}>
        {label}
      </label>
      <div className={styles.control}>
        {prefix && <span className={styles.affix}>{prefix}</span>}
        <input
          id={fid}
          className={styles.input}
          aria-invalid={error ? true : undefined}
          aria-describedby={hint || error ? `${fid}-msg` : undefined}
          {...input}
        />
        {suffix && <span className={styles.affix}>{suffix}</span>}
      </div>
      <Messages id={fid} hint={hint} error={error} />
    </div>
  );
}

type SelectProps = FieldShell &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "className"> & {
    options: string[];
    placeholder?: string;
  };

export function Select({ label, hint, error, className, options, placeholder, id, ...select }: SelectProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")} data-invalid={error ? true : undefined}>
      <label htmlFor={fid} className={styles.label}>
        {label}
      </label>
      <div className={styles.control}>
        <select
          id={fid}
          className={`${styles.input} ${styles.select}`}
          aria-invalid={error ? true : undefined}
          aria-describedby={hint || error ? `${fid}-msg` : undefined}
          {...select}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <span className={styles.chevron} aria-hidden>
          <Icon name="chevron-abajo" size={18} />
        </span>
      </div>
      <Messages id={fid} hint={hint} error={error} />
    </div>
  );
}
