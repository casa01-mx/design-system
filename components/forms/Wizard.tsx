"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Arc } from "@/components/brand/Arc";
import { Icon } from "@/components/brand/Icon";
import { Isotipo } from "@/components/brand/Isotipo";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { EASE_OUT } from "@/lib/ease";
import {
  anterior,
  esUltimo,
  progreso,
  resolver,
  siguiente,
  validarPaso,
  visibles,
  type Answers,
  type Field,
  type Step,
} from "@/lib/forms/engine";
import { formatoMiles, formatoTelefono, soloDigitos } from "@/lib/validaciones";
import styles from "./Wizard.module.css";

interface WizardProps {
  steps: Step[];
  storageKey: string;
  outcomeTitle: (a: Answers) => string;
  outcomeText: string;
  summary?: (a: Answers) => [string, string][];
}

const LETRAS = "ABCDEFGH";

/**
 * Formulario de una pregunta por pantalla (patrón de `application-form-casa01`).
 * Valida al avanzar; después del primer intento, en vivo. Guarda el avance en el dispositivo.
 */
export function Wizard({ steps, storageKey, outcomeTitle, outcomeText, summary }: WizardProps) {
  const [answers, setAnswers] = useState<Answers>({});
  const [current, setCurrent] = useState(steps[0].id);
  const [tried, setTried] = useState(false);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [restored, setRestored] = useState(false);
  const reduce = useReducedMotion();
  const bodyRef = useRef<HTMLDivElement>(null);
  const uid = useId();

  // Restaurar después de montar (sin diferencias de hidratación).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const s = JSON.parse(raw) as { answers: Answers; current: string };
        if (steps.some((p) => p.id === s.current)) {
          setAnswers(s.answers);
          setCurrent(s.current);
        }
      }
    } catch {
      /* borrador ilegible: se empieza de cero */
    }
    setRestored(true);
  }, [storageKey, steps]);

  useEffect(() => {
    if (!restored || done) return;
    localStorage.setItem(storageKey, JSON.stringify({ answers, current }));
  }, [answers, current, restored, done, storageKey]);

  const step = useMemo(() => visibles(steps, answers).find((s) => s.id === current) ?? steps[0], [steps, answers, current]);
  const errors = tried ? validarPaso(step, answers) : {};
  const pct = progreso(steps, answers, step.id);
  const last = esUltimo(steps, answers, step.id);
  const prev = anterior(steps, answers, step.id);
  const hasAnswers = Object.keys(answers).length > 0;

  const set = (name: string, value: string) => setAnswers((a) => ({ ...a, [name]: value }));

  const go = (id: string | null, d: number) => {
    if (!id) return;
    setDir(d);
    setTried(false);
    setCurrent(id);
  };

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const errs = validarPaso(step, answers);
    if (Object.keys(errs).length) {
      setTried(true);
      const first = Object.keys(errs)[0];
      requestAnimationFrame(() => document.getElementById(`${uid}-${first}`)?.focus());
      return;
    }
    if (last) {
      setSending(true);
      setTimeout(() => {
        setSending(false);
        setDone(true);
        localStorage.removeItem(storageKey);
      }, 900);
      return;
    }
    go(siguiente(steps, answers, step.id), 1);
  };

  // Foco al primer control al cambiar de paso.
  useEffect(() => {
    if (!restored) return;
    const t = setTimeout(() => bodyRef.current?.querySelector<HTMLElement>("input, select, [role=radio]")?.focus({ preventScroll: true }), 380);
    return () => clearTimeout(t);
  }, [current, restored]);

  const reset = () => {
    localStorage.removeItem(storageKey);
    setAnswers({});
    setTried(false);
    setDone(false);
    setDir(-1);
    setCurrent(steps[0].id);
  };

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 32 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -24 }),
  };

  return (
    <div className={styles.page} data-theme="light">
      <div className={styles.band} data-theme="dark">
        <Arc className={styles.bandArc} />
        <Logo descriptor={false} className={styles.bandLogo} />
      </div>
      <div className={styles.isoWrap}>
        <span className={styles.iso}>
          <Isotipo />
        </span>
      </div>

      <div className={styles.column}>
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          {done ? (
            <motion.div
              key="done"
              className={styles.outcome}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              role="status"
            >
              <span className={styles.outcomeIcon}>
                <Icon name="check" size={28} stroke={2.5} />
              </span>
              <h3 className={styles.outcomeTitle}>{outcomeTitle(answers)}</h3>
              <p className={styles.help}>{outcomeText}</p>
              <ol className={styles.next}>
                <li data-done>
                  <span>
                    <Icon name="check" size={12} stroke={3} />
                  </span>
                  Aplicaste
                </li>
                <li data-current>
                  <span>2</span>Revisamos tu información
                </li>
                <li>
                  <span>3</span>Te escribimos por WhatsApp
                </li>
              </ol>
              {summary && (
                <dl className={styles.summary}>
                  {summary(answers).map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <Button variant="contorno" size="sm" onClick={reset}>
                Empezar de nuevo
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key={step.id}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: EASE_OUT }}
              onSubmit={submit}
              noValidate
              className={styles.form}
            >
              {!step.intro && (
                <div className={styles.top}>
                  {prev && (
                    <button type="button" className={styles.back} onClick={() => go(prev, -1)}>
                      <Icon name="flecha-derecha" size={16} stroke={2.25} className={styles.backIcon} />
                      Atrás
                    </button>
                  )}
                  <div className={styles.progress}>
                    <div className={styles.progressMeta}>
                      <span>{step.progressLabel}</span>
                      <span>{pct} %</span>
                    </div>
                    <div className={styles.track} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Avance de tu aplicación">
                      <motion.span className={styles.fill} initial={false} animate={{ width: `${Math.max(pct, 3)}%` }} transition={{ duration: 0.6, ease: EASE_OUT }}>
                        <span className={styles.node} />
                      </motion.span>
                    </div>
                  </div>
                </div>
              )}

              {step.intro && (
                <div className={styles.intro}>
                  {step.title && <h3 className={styles.introTitle}>{step.title}</h3>}
                  {step.paragraphs?.map((p) => (
                    <p key={p} className={styles.help}>
                      {p}
                    </p>
                  ))}
                </div>
              )}

              <div ref={bodyRef} className={styles.fields}>
                {step.fields
                  .filter((f) => !f.showWhen || f.showWhen(answers))
                  .map((f) => (
                    <FieldBlock
                      key={f.name}
                      id={`${uid}-${f.name}`}
                      field={f}
                      answers={answers}
                      value={answers[f.name] ?? ""}
                      error={errors[f.name]}
                      onChange={(v) => set(f.name, v)}
                      compact={step.fields.length > 1}
                    />
                  ))}
              </div>

              {tried && Object.keys(errors).length > 0 && (
                <p className={styles.global} role="alert">
                  Revisa lo marcado para continuar.
                </p>
              )}

              <div className={styles.actions}>
                <Button type="submit" variant="profundo" icon={sending ? undefined : "flecha-derecha"} disabled={sending}>
                  {sending ? "Enviando…" : last ? "Enviar aplicación" : step.intro ? "Comenzar" : "Siguiente"}
                </Button>
                <span className={styles.enter} aria-hidden>
                  o presiona <kbd>Enter</kbd>
                </span>
              </div>
              {hasAnswers && (
                <p className={styles.saved}>
                  <Icon name="check" size={14} stroke={2.5} /> Guardamos tu avance en este dispositivo.
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function FieldBlock({
  id,
  field: f,
  answers,
  value,
  error,
  onChange,
  compact,
}: {
  id: string;
  field: Field;
  answers: Answers;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  compact: boolean;
}) {
  const label = resolver(f.label, answers) ?? "";
  const help = resolver(f.help, answers);
  const describedBy = [help ? `${id}-help` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  const indicador = f.indicador?.({ ...answers, [f.name]: value });

  const control = () => {
    if (f.input === "choice") return <Choices id={id} options={f.options ?? []} value={value} onChange={onChange} invalid={!!error} label={label} describedBy={describedBy} />;
    if (f.input === "select")
      return (
        <div className={styles.control} data-invalid={error ? true : undefined}>
          <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={error ? true : undefined} aria-describedby={describedBy} data-empty={!value || undefined}>
            <option value="" disabled>
              Elige una opción
            </option>
            {f.options?.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <span className={styles.chev} aria-hidden>
            <Icon name="chevron-abajo" size={20} />
          </span>
        </div>
      );
    const isMoney = f.input === "money";
    const isTel = f.input === "tel";
    return (
      <div className={styles.control} data-invalid={error ? true : undefined}>
        {isMoney && <span className={styles.cell}>$</span>}
        {isTel && <span className={styles.cell}>MX +52</span>}
        <input
          id={id}
          type={f.input === "email" ? "email" : f.input === "tel" ? "tel" : "text"}
          inputMode={isMoney || isTel || f.input === "year" ? "numeric" : undefined}
          autoComplete={f.autoComplete}
          placeholder={f.placeholder}
          value={isMoney ? formatoMiles(value) : isTel ? formatoTelefono(value) : value}
          maxLength={f.input === "year" ? 4 : undefined}
          onChange={(e) => onChange(isMoney || isTel || f.input === "year" ? soloDigitos(e.target.value) : e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
        {isMoney && <span className={`${styles.cell} ${styles.suffix}`}>MXN</span>}
      </div>
    );
  };

  return (
    <div className={`${styles.block} ${f.half ? styles.half : ""}`}>
      {f.input === "choice" ? (
        <p className={compact ? styles.labelSm : styles.question} id={`${id}-label`}>
          {label}
        </p>
      ) : (
        <label htmlFor={id} className={compact ? styles.labelSm : styles.question}>
          {label}
        </label>
      )}
      {help && (
        <p id={`${id}-help`} className={styles.help}>
          {help}
        </p>
      )}
      {control()}
      {indicador && <p className={styles.indicador}>{indicador}</p>}
      {error && (
        <p id={`${id}-err`} className={styles.error} role="alert">
          <Icon name="alerta" size={16} />
          {error}
        </p>
      )}
    </div>
  );
}

/** Opciones como tarjetas con letra: se eligen con clic o con la tecla de su letra. No avanzan solas. */
function Choices({
  id,
  options,
  value,
  onChange,
  invalid,
  label,
  describedBy,
}: {
  id: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  invalid: boolean;
  label: string;
  describedBy?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA" || e.metaKey || e.ctrlKey) return;
      const i = LETRAS.indexOf(e.key.toUpperCase());
      if (i >= 0 && i < options.length) {
        onChange(options[i]);
        refs.current[i]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [options, onChange]);

  const onArrow = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    // Enter: elige la opción con foco; si ya estaba elegida, avanza (envía el paso).
    if (e.key === "Enter") {
      e.preventDefault();
      if (options[i] === value) e.currentTarget.form?.requestSubmit();
      else onChange(options[i]);
      return;
    }
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + options.length) % options.length;
    onChange(options[n]);
    refs.current[n]?.focus();
  };

  const sel = options.indexOf(value);
  return (
    <div role="radiogroup" aria-labelledby={`${id}-label`} aria-describedby={describedBy} aria-invalid={invalid || undefined} className={styles.choices} aria-label={label}>
      {options.map((o, i) => {
        const checked = o === value;
        return (
          <button
            key={o}
            id={i === 0 ? id : undefined}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked || (sel < 0 && i === 0) ? 0 : -1}
            className={styles.choice}
            data-invalid={invalid || undefined}
            onClick={() => onChange(o)}
            onKeyDown={(e) => onArrow(e, i)}
          >
            <span className={styles.key}>{checked ? <Icon name="check" size={14} stroke={3} /> : LETRAS[i]}</span>
            <span className={styles.choiceText}>{o}</span>
          </button>
        );
      })}
    </div>
  );
}
