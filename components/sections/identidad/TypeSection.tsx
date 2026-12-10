"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/brand/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { Chapter } from "@/components/site/Chapter";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Pill } from "@/components/ui/Pill";
import { EASE_POP } from "@/lib/ease";
import { typeScale } from "@/lib/tokens";
import s from "./identidad.module.css";

const ROUND = new Set(["r", "a", "o", "e", "d", "p"]);
const FUNCIONALES = new Set([
  "el", "la", "los", "las", "un", "una", "unos", "unas", "lo", "de", "del", "a", "al", "en", "con", "por", "para",
  "sin", "sobre", "y", "o", "u", "e", "que", "tu", "su", "mi", "se",
]);

/** Laboratorio de la letra intervenida: valida las reglas del brandbook (pág. 24). */
function LetterLab() {
  const [text, setText] = useState("Tu hogar propio.");
  const [pos, setPos] = useState<number>(10); // la «r» de «propio»

  const chars = useMemo(() => Array.from(text), [text]);
  const safePos = pos < chars.length ? pos : -1;
  const letter = safePos >= 0 ? chars[safePos] : "";

  // Palabra que contiene la letra elegida
  const word = useMemo(() => {
    if (safePos < 0) return "";
    let a = safePos, b = safePos;
    while (a > 0 && /\p{L}/u.test(chars[a - 1])) a--;
    while (b < chars.length - 1 && /\p{L}/u.test(chars[b + 1])) b++;
    return chars.slice(a, b + 1).join("");
  }, [chars, safePos]);

  const checks = [
    { ok: safePos >= 0 && /\p{L}/u.test(letter), text: "Una sola letra por título." },
    { ok: ROUND.has(letter.toLowerCase()), text: "De trazo redondo: r, a, o, e, d, p." },
    { ok: word.length > 0 && !FUNCIONALES.has(word.toLowerCase()), text: "Nunca en artículos ni preposiciones." },
  ];

  return (
    <div className={s.lab}>
      <div className={s.labPreview} data-theme="dark">
        <p className={s.labTitle} aria-live="polite">
          {chars.map((c, i) =>
            i === safePos ? (
              <motion.span
                key={`${i}-${c}`}
                className="g"
                style={{ display: "inline-block" }}
                initial={{ scale: 0.3, rotate: -20, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE_POP }}
              >
                {c}
              </motion.span>
            ) : (
              <button key={i} type="button" className={s.labChar} onClick={() => setPos(i)} aria-label={`Intervenir la letra ${c}`}>
                {c}
              </button>
            ),
          )}
        </p>
        <p className="small">Toca una letra para intervenirla.</p>
      </div>
      <div className={s.labSide}>
        <Field
          label="Escribe un título"
          value={text}
          maxLength={40}
          onChange={(e) => {
            setText(e.target.value);
            setPos(-1);
          }}
        />
        <ul className={s.checks}>
          {checks.map((c) => (
            <li key={c.text} data-ok={c.ok || undefined}>
              <span className={s.checkIcon}>
                <Icon name={c.ok ? "check" : "cerrar"} size={14} stroke={2.75} />
              </span>
              {c.text}
            </li>
          ))}
        </ul>
        <AnimatePresence>
          {checks.every((c) => c.ok) && (
            <motion.p
              className={s.labOk}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              Listo para usarse: la letra cae en la palabra «{word}».
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const SPEC = [
  {
    kind: "Display · títulos",
    name: "George Sans Geometric",
    cls: "display",
    detail: "SemiBold Italic · tracking −50 · en minúsculas salvo nombres propios.",
  },
  {
    kind: "Acento · una letra",
    name: "Gatyhare",
    cls: "g",
    detail: "Bold · una sola letra dentro de una palabra escrita en George, al mismo tamaño. Es la tipografía de la que nace el logo.",
  },
  {
    kind: "Texto · todo lo demás",
    name: "Poppins",
    cls: "poppins",
    detail: "Antetítulos SemiBold, píldoras Medium, apoyo Regular y botones Bold. Es la tipografía del descriptor.",
  },
];

export function TypeSection() {
  const sizes = typeScale.filter((t) => t.social);
  return (
    <>
      <Chapter id="tipografia" n="11" label="Tipografía" theme="white">
        <Title as="h2" size="h2" text="Tres voces, una sola [d]irección." className={s.mb} />
        <div className={s.specimens}>
          {SPEC.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1} className={s.specimen}>
              <p className="eyebrow">{f.kind}</p>
              <p className={`${s.aa} ${f.cls === "poppins" ? s.poppins : f.cls}`}>Aa</p>
              <p className={s.specName}>{f.name}</p>
              <p className="small">{f.detail}</p>
              <p className={`${s.alphabet} ${f.cls === "poppins" ? s.poppins : f.cls}`}>
                abcdefghijklmnñopqrstuvwxyz
                <br />
                0123456789 ¿?¡!.,:
              </p>
            </Reveal>
          ))}
        </div>
      </Chapter>

      <Chapter id="letra" n="11" label="Jerarquía y letra intervenida" theme="dark">
        <div className={s.hier}>
          <Reveal className={s.hierDemo}>
            <Pill variant="naranja" size="sm">
              Dos caminos,
            </Pill>
            <p className={s.hierEyebrow}>Un mismo destino:</p>
            <p className={s.hierTitle}>
              Tu hogar
              <br />p<span className="g">r</span>opio.
            </p>
            <p className={s.hierSupport}>Entrega inmediata · CDMX</p>
            <Button variant="amarillo" size="sm">
              Conoce más
            </Button>
          </Reveal>
          <div>
            <Title as="h2" size="h2" text="La letra inte[r]venida." className={s.mbSm} />
            <Reveal>
              <ol className={s.order}>
                <li><span>1</span> Píldora · Poppins Medium</li>
                <li><span>2</span> Antetítulo · Poppins SemiBold, +200</li>
                <li><span>3</span> Título · George + una letra en Gatyhare</li>
                <li><span>4</span> Apoyo o botón · Poppins Regular, +50 / Bold, +200</li>
              </ol>
            </Reveal>
            <Reveal>
              <table className={s.sizes}>
                <thead>
                  <tr>
                    <th scope="col">Estilo</th>
                    <th scope="col">Social</th>
                    <th scope="col">Web</th>
                  </tr>
                </thead>
                <tbody>
                  {sizes.map((t) => (
                    <tr key={t.token}>
                      <th scope="row">{t.name}</th>
                      <td>{t.social} px</td>
                      <td>{t.size} px</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </div>
        <Reveal>
          <LetterLab />
        </Reveal>
      </Chapter>
    </>
  );
}
