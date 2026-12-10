"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Isotipo } from "@/components/brand/Isotipo";
import { Icon } from "@/components/brand/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { PaletteBand } from "@/components/sections/home/PaletteBand";
import { Chapter } from "@/components/site/Chapter";
import { contrastRatio } from "@/lib/contrast";
import { EASE_POP } from "@/lib/ease";
import { palette } from "@/lib/tokens";
import s from "./identidad.module.css";

const VP = "#0E4C4B", VB = "#AAC655", NJ = "#E45C10", AM = "#FACD4C", CR = "#F4F4F4";

const ISOS = [
  { bg: VP, fg: VB, label: "Verde Brote sobre Verde Profundo" },
  { bg: CR, fg: VP, label: "Verde Profundo sobre Crema" },
  { bg: AM, fg: NJ, label: "Naranja sobre Amarillo Sol" },
  { bg: VB, fg: VP, label: "Verde Profundo sobre Verde Brote" },
  { bg: NJ, fg: CR, label: "Crema sobre Naranja Señal" },
  { bg: VP, fg: VB, label: "Avatar: con anillo de nodo", ring: true },
];

export function IsotipoSection() {
  return (
    <Chapter id="isotipo" n="09" label="Isotipo" theme="white">
      <div className={s.iso}>
        <div>
          <Title as="h2" size="h1" text={"La estación\nde lle[g]ada."} />
          <Reveal>
            <p className={`lead ${s.isoLead}`}>
              La casa con el «01» calado. Se usa sola cuando el logo completo no cabe o la marca ya está presente:
              avatar, portadas de historias destacadas, cierres de video, favicon y como contenedor de fotografía.
            </p>
          </Reveal>
        </div>
        <div className={s.isoGrid}>
          {ISOS.map((it, i) => (
            <Reveal key={i} delay={i * 0.06} className={s.isoTile} style={{ background: it.bg, color: it.fg }}>
              <motion.div
                className={it.ring ? s.isoRing : undefined}
                whileHover={{ scale: 1.08, rotate: -4 }}
                transition={{ duration: 0.5, ease: EASE_POP }}
              >
                <Isotipo className={s.isoMark} title={it.label} />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </Chapter>
  );
}

const INK: Record<string, string> = { [VP]: CR, [CR]: VP, [VB]: VP, [NJ]: CR, [AM]: VP };

const COMBOS = [
  { fg: CR, bg: VP, label: "Crema / Verde Profundo" },
  { fg: VB, bg: VP, label: "Verde Brote / Verde Profundo" },
  { fg: CR, bg: NJ, label: "Crema / Naranja Señal" },
  { fg: VP, bg: CR, label: "Verde Profundo / Crema" },
  { fg: VP, bg: VB, label: "Verde Profundo / Verde Brote" },
  { fg: VP, bg: AM, label: "Verde Profundo / Amarillo Sol" },
];

function level(r: number) {
  return r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA grande" : "No cumple";
}

export function ColorSection() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  };
  return (
    <Chapter id="color" n="10" label="Color">
      <Title as="h2" size="h2" text="Una paleta que se [s]epara de la competencia." className={s.mb} />
      <div className={s.swatches}>
        {palette.map((c, i) => (
          <Reveal key={c.token} delay={i * 0.07} className={s.swatch} style={{ background: c.hex, color: INK[c.hex], borderColor: c.hex === CR ? "var(--line)" : c.hex }}>
            <div>
              <p className={s.swatchName}>{c.name}</p>
              <p className={s.swatchRole}>{c.role}</p>
            </div>
            <dl className={s.swatchData}>
              <div>
                <dt>HEX</dt>
                <dd>
                  <button type="button" className={s.hexBtn} onClick={() => copy(c.hex)} aria-label={`Copiar ${c.hex}`}>
                    {copied === c.hex ? "Copiado" : c.hex}
                    <Icon name={copied === c.hex ? "check" : "copiar"} size={14} />
                  </button>
                </dd>
              </div>
              <div>
                <dt>RGB</dt>
                <dd>{c.rgb.join(" · ")}</dd>
              </div>
              <div>
                <dt>CMYK</dt>
                <dd>{c.cmyk.join(" · ")}</dd>
              </div>
              <div>
                <dt>Token</dt>
                <dd>{c.token}</dd>
              </div>
            </dl>
          </Reveal>
        ))}
      </div>

      <div className={s.proportion}>
        <div>
          <Title as="h3" size="h3" text="Proporción y combina[c]iones." />
          <Reveal>
            <p className="muted">Verde Profundo domina la marca. Crema da aire. Los acentos son puntuales.</p>
          </Reveal>
        </div>
        <Reveal>
          <PaletteBand />
        </Reveal>
      </div>

      <div className={s.combos}>
        {COMBOS.map((c, i) => {
          const r = contrastRatio(c.fg, c.bg);
          return (
            <Reveal key={c.label} delay={i * 0.06} className={s.combo} style={{ background: c.bg, color: c.fg, borderColor: c.bg === CR ? "var(--line)" : c.bg }}>
              <span className={s.comboAa}>Aa</span>
              <span className={s.comboLabel}>{c.label}</span>
              <span className={s.comboRatio}>
                {r.toFixed(1)}:1 · {level(r)}
              </span>
            </Reveal>
          );
        })}
      </div>
      <ol className={s.rules}>
        {[
          "Cada pieza parte de un fondo: Verde Profundo, Crema o fotografía.",
          "La acción principal va en Amarillo Sol con texto Verde Profundo, sobre cualquier fondo (v3.1).",
          "Acentos por fondo: sobre claro, Naranja Señal (antetítulos, chips, la ruta); sobre Verde Profundo, Verde Brote para la ruta y Amarillo Sol para resaltar; sobre foto con velo, Amarillo Sol.",
          "Máximo dos acentos por pieza, contando el amarillo de la acción.",
        ].map((r, i) => (
          <Reveal as="li" key={r} delay={i * 0.08}>
            <span className={s.ruleN}>{i + 1}</span>
            {r}
          </Reveal>
        ))}
      </ol>
      <p className="small">Contraste calculado en vivo con la fórmula WCAG 2.x a partir de los tokens.</p>
    </Chapter>
  );
}
