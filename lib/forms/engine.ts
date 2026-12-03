/**
 * Motor de formularios de Casa 01: el mismo contrato que `application-form-casa01`
 * (y `toperty/application-form`), reducido a lo que necesita el patrón.
 * No sabe de marca ni de país: los pasos se declaran como datos.
 */

export type Answers = Record<string, string>;
export type Dyn<T> = T | ((a: Answers) => T);

export interface Field {
  name: string;
  input: "text" | "email" | "tel" | "money" | "select" | "choice" | "year";
  label: Dyn<string>;
  help?: Dyn<string>;
  placeholder?: string;
  options?: string[];
  required?: boolean;
  /** Valor obligatorio (p. ej. aceptar el aviso de privacidad). */
  requiredValue?: string;
  requiredValueMessage?: string;
  validate?: (v: string, a: Answers) => string | null;
  showWhen?: (a: Answers) => boolean;
  /** Media columna en escritorio. */
  half?: boolean;
  autoComplete?: string;
  /** Texto de apoyo que se calcula mientras se escribe (p. ej. % del ahorro). */
  indicador?: (a: Answers) => string | null;
}

export interface Step {
  id: string;
  progressLabel: string;
  /** Pantalla de entrada: sin barra de progreso ni «Atrás». */
  intro?: boolean;
  title?: string;
  paragraphs?: string[];
  fields: Field[];
  when?: (a: Answers) => boolean;
}

export const resolver = <T,>(v: Dyn<T> | undefined, a: Answers): T | undefined =>
  typeof v === "function" ? (v as (a: Answers) => T)(a) : v;

export const visibles = (steps: Step[], a: Answers) => steps.filter((s) => !s.when || s.when(a));

export function siguiente(steps: Step[], a: Answers, actual: string): string | null {
  const v = visibles(steps, a);
  const i = v.findIndex((s) => s.id === actual);
  return i >= 0 && i < v.length - 1 ? v[i + 1].id : null;
}

export function anterior(steps: Step[], a: Answers, actual: string): string | null {
  const v = visibles(steps, a);
  const i = v.findIndex((s) => s.id === actual);
  return i > 0 ? v[i - 1].id : null;
}

export function progreso(steps: Step[], a: Answers, actual: string): number {
  const v = visibles(steps, a);
  const i = v.findIndex((s) => s.id === actual);
  return v.length > 1 && i >= 0 ? Math.round((i / (v.length - 1)) * 100) : 0;
}

export const esUltimo = (steps: Step[], a: Answers, actual: string) => siguiente(steps, a, actual) === null;

/** Errores del paso por nombre de campo. Vacío = se puede avanzar. */
export function validarPaso(step: Step, a: Answers): Record<string, string> {
  const errores: Record<string, string> = {};
  for (const f of step.fields) {
    if (f.showWhen && !f.showWhen(a)) continue;
    const v = (a[f.name] ?? "").trim();
    if (!v) {
      if (f.required || f.requiredValue)
        errores[f.name] = f.input === "choice" || f.input === "select" ? "Elige una opción para continuar." : "Completa este campo.";
      continue;
    }
    if (f.requiredValue && v !== f.requiredValue) {
      errores[f.name] = f.requiredValueMessage ?? "Debes aceptar para continuar.";
      continue;
    }
    const e = f.validate?.(v, a);
    if (e) errores[f.name] = e;
  }
  return errores;
}
