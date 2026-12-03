"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Icon } from "@/components/brand/Icon";
import { useShow } from "@/components/motion/useShow";
import { EASE_OUT, EASE_POP, EASE_RUTA } from "@/lib/ease";
import styles from "./Animated.module.css";

/** Barra de arquetipo: Explorador 70 % · Creador 30 %. */
export function ArchetypeBar() {
  const { ref, show, reduce } = useShow<HTMLDivElement>();
  return (
    <div ref={ref} className={styles.arch} role="img" aria-label="Explorador 70 %, Creador 30 %">
      <motion.div
        className={styles.explorer}
        data-anim
        initial={reduce ? false : { width: "50%" }}
        animate={{ width: show ? "70%" : "50%" }}
        transition={{ duration: 1.4, ease: EASE_RUTA, delay: 0.2 }}
      >
        <span>Explorador 70 %</span>
      </motion.div>
      <div className={styles.creator}>
        <span>Creador 30 %</span>
      </div>
    </div>
  );
}

const TRAITS = [
  { left: "Amigable", right: "Autoritaria", at: 0.16 },
  { left: "Innovadora", right: "Clásica", at: 0.22 },
  { left: "Juguetona", right: "Seria", at: 0.52 },
  { left: "Masiva", right: "Premium", at: 0.6 },
];

/** Escalas de personalidad: el nodo se desliza a su posición. */
export function Personality() {
  const { ref, show, reduce } = useShow<HTMLDivElement>();
  return (
    <div ref={ref} className={styles.traits}>
      {TRAITS.map((t, i) => (
        <div key={t.left} className={styles.trait}>
          <span className={styles.traitL}>{t.left}</span>
          <span className={styles.rail} aria-hidden>
            <motion.span
              className={styles.knob}
              data-anim
              initial={reduce ? false : { left: "50%" }}
              animate={{ left: show ? `${t.at * 100}%` : "50%" }}
              transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.2 + i * 0.12 }}
            />
          </span>
          <span className={styles.traitR}>{t.right}</span>
          <span className="sr-only">
            {t.at < 0.5 ? `Más ${t.left.toLowerCase()} que ${t.right.toLowerCase()}` : `Un paso más ${t.right.toLowerCase()} que ${t.left.toLowerCase()}`}
          </span>
        </div>
      ))}
    </div>
  );
}

const VALUE = [
  ["Dejar de pagar renta sin retorno", "Abonos que se aplican al precio"],
  ["Un hogar cerca de su vida", "Viviendas en 5 alcaldías consolidadas"],
  ["Estabilidad y patrimonio", "Historial: pagos reportados a buró"],
  ["Un proceso sin letra pequeña", "Claridad: cuánto, cuánto tiempo y qué sigue"],
  ["No decidir solo", "Acompañamiento hasta la hipoteca"],
];

/** Propuesta de valor: lo que el cliente quiere → lo que Casa 01 entrega. */
export function ValueTable() {
  const { ref, show, reduce } = useShow<HTMLDivElement>();
  return (
    <div ref={ref} className={styles.value} role="table" aria-label="Propuesta de valor">
      <div className={styles.valueHead} role="row">
        <span role="columnheader">Lo que el cliente quiere</span>
        <span aria-hidden />
        <span role="columnheader">Lo que Casa 01 entrega</span>
      </div>
      {VALUE.map(([want, give], i) => (
        <div key={want} className={styles.valueRow} role="row">
          <motion.span
            role="cell"
            data-anim
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: i * 0.12 }}
          >
            {want}
          </motion.span>
          <span className={styles.link} aria-hidden>
            <motion.span
              className={styles.linkLine}
              data-anim
              initial={reduce ? false : { scaleX: 0 }}
              animate={{ scaleX: show ? 1 : 0 }}
              transition={{ duration: 0.8, ease: EASE_RUTA, delay: 0.2 + i * 0.12 }}
            />
            <motion.span
              className={styles.linkNode}
              data-anim
              initial={reduce ? false : { scale: 0 }}
              animate={{ scale: show ? 1 : 0 }}
              transition={{ duration: 0.5, ease: EASE_POP, delay: 0.85 + i * 0.12 }}
            >
              <Icon name="flecha-derecha" size={14} stroke={2.5} />
            </motion.span>
          </span>
          <motion.span
            role="cell"
            className={styles.give}
            data-anim
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }}
            transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.5 + i * 0.12 }}
          >
            {give}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

/** Botón para copiar un texto (nota legal, tokens). */
export function CopyButton({ text, label = "Copiar" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={styles.copy}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          setDone(false);
        }
      }}
    >
      <Icon name={done ? "check" : "copiar"} size={16} />
      <span aria-live="polite">{done ? "Copiado" : label}</span>
    </button>
  );
}
