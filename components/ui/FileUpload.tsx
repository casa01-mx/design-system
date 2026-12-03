"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/brand/Icon";
import { EASE_OUT } from "@/lib/ease";
import styles from "./FileUpload.module.css";

export interface UploadedFile {
  name: string;
  size: number;
}

interface FileUploadProps {
  label: string;
  hint?: string;
  /** Extensiones aceptadas, p. ej. [".pdf", ".jpg", ".png"]. */
  accept?: string[];
  maxMB?: number;
  multiple?: boolean;
  value: UploadedFile[];
  onChange: (files: UploadedFile[]) => void;
  error?: string;
  optional?: boolean;
}

const fmt = (b: number) => (b > 1_000_000 ? `${(b / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1000))} KB`);

/**
 * Carga de documentos (propuesta): arrastrar o elegir, valida tipo y peso en el
 * navegador y muestra cada archivo con su estado. No sube nada: el envío es del producto.
 */
export function FileUpload({
  label,
  hint,
  accept = [".pdf", ".jpg", ".jpeg", ".png"],
  maxMB = 10,
  multiple = false,
  value,
  onChange,
  error,
  optional,
}: FileUploadProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  // Estado de la revisión en línea de cada archivo (en producto la hace el CRM; aquí se simula).
  const [revision, setRevision] = useState<Record<string, "revisando" | "listo">>({});

  const add = (list: FileList | null) => {
    if (!list?.length) return;
    const files = Array.from(list);
    const bad = files.find((f) => !accept.some((ext) => f.name.toLowerCase().endsWith(ext)));
    if (bad) {
      setLocalError(`«${bad.name}» no es un formato aceptado. Sube ${accept.join(", ").toUpperCase().replace(/\./g, "")}.`);
      return;
    }
    const big = files.find((f) => f.size > maxMB * 1_000_000);
    if (big) {
      setLocalError(`«${big.name}» pesa ${fmt(big.size)}. El máximo es ${maxMB} MB.`);
      return;
    }
    setLocalError(null);
    const next = files.map((f) => ({ name: f.name, size: f.size }));
    onChange(multiple ? [...value, ...next] : next.slice(0, 1));
    setRevision((r) => ({ ...r, ...Object.fromEntries(next.map((f) => [f.name, "revisando" as const])) }));
    setTimeout(
      () => setRevision((r) => ({ ...r, ...Object.fromEntries(next.map((f) => [f.name, "listo" as const])) })),
      1400,
    );
  };

  const shown = localError ?? error;

  return (
    <div className={styles.upload} data-invalid={shown ? true : undefined}>
      <div className={styles.head}>
        <label htmlFor={id} className={styles.label}>
          {label}
          {optional && <span className={styles.optional}> · opcional</span>}
        </label>
        {hint && <p className={styles.hint}>{hint}</p>}
      </div>

      <div
        className={styles.drop}
        data-over={over || undefined}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          add(e.dataTransfer.files);
        }}
      >
        <span className={styles.dropIcon}>
          <Icon name="descarga" size={22} />
        </span>
        <p>
          Arrastra tu archivo aquí o{" "}
          <button type="button" className={styles.pick} onClick={() => input.current?.click()}>
            elígelo de tu equipo
          </button>
        </p>
        <p className={styles.formats}>
          {accept.join(" · ").toUpperCase().replace(/\./g, "")} · hasta {maxMB} MB
        </p>
        <input
          ref={input}
          id={id}
          type="file"
          className="sr-only"
          accept={accept.join(",")}
          multiple={multiple}
          aria-describedby={shown ? `${id}-err` : undefined}
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      <AnimatePresence initial={false}>
        {value.map((f) => (
          <motion.div
            key={f.name}
            className={styles.file}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <span className={styles.fileIcon}>
              <Icon name="documento" size={18} />
            </span>
            <span className={styles.fileName}>{f.name}</span>
            <span className={styles.fileSize}>{fmt(f.size)}</span>
            {revision[f.name] === "revisando" ? (
              <span className={styles.checking} role="status">
                <span className={styles.spinner} aria-hidden /> Revisando el documento…
              </span>
            ) : (
              <span className={styles.ok}>
                <Icon name="check" size={14} stroke={2.5} /> Documento válido
              </span>
            )}
            <button
              type="button"
              className={styles.remove}
              aria-label={`Quitar ${f.name}`}
              onClick={() => onChange(value.filter((x) => x.name !== f.name))}
            >
              <Icon name="cerrar" size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>

      {shown && (
        <p id={`${id}-err`} className={styles.error} role="alert">
          <Icon name="alerta" size={16} />
          {shown}
        </p>
      )}
    </div>
  );
}
