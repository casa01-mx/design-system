import { Icon } from "@/components/brand/Icon";
import styles from "./Stepper.module.css";

interface StepperProps {
  /** Estaciones de la ruta. Máximo cinco (brandbook pág. 25). */
  steps: string[];
  /** Índice de la estación actual (0 = primera). */
  current: number;
  className?: string;
  label?: string;
}

/** Ruta por estaciones: el cliente siempre sabe en qué punto va y cuánto le falta. */
export function Stepper({ steps, current, className, label = "Progreso" }: StepperProps) {
  const list = steps.slice(0, 5);
  return (
    <ol className={[styles.stepper, className].filter(Boolean).join(" ")} aria-label={label}>
      {list.map((s, i) => {
        const state = i < current ? "done" : i === current ? "current" : "next";
        return (
          <li key={s} className={styles.step} data-state={state} aria-current={state === "current" ? "step" : undefined}>
            <span className={styles.node}>
              {state === "done" ? <Icon name="check" size={16} stroke={2.5} /> : String(i + 1).padStart(2, "0")}
            </span>
            <span className={styles.label}>
              {s}
              <span className="sr-only">{state === "done" ? " (completado)" : state === "current" ? " (estás aquí)" : ""}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
