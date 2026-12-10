"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Icon } from "@/components/brand/Icon";
import { icons, type IconDef, type IconName } from "@/components/brand/icons";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { Chapter } from "@/components/site/Chapter";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { EASE_IN, EASE_OUT, EASE_POP, EASE_RUTA } from "@/lib/ease";
import { motion as motionTokens } from "@/lib/tokens";
import { Origin } from "./TokensSection";
import s from "./sistema.module.css";

const GROUPS: IconDef["group"][] = ["Navegación", "Modelo", "Vivienda", "Amenidades", "Personas", "Estado", "Contacto", "Producto"];

function svgMarkup(name: IconName, size: number) {
  const sw = size <= 16 ? 2 : size >= 32 ? 1.5 : 1.75;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${icons[name].svg}</svg>`;
}

export function IconsSection() {
  const [size, setSize] = useState<"16" | "20" | "24" | "32">("24");
  const [copied, setCopied] = useState<string | null>(null);
  const entries = Object.entries(icons) as [IconName, IconDef][];
  const total = entries.length;
  const nuevos = entries.filter(([, d]) => d.origen === "nuevo").length;

  const copy = async (name: IconName) => {
    try {
      await navigator.clipboard.writeText(svgMarkup(name, +size));
      setCopied(name);
      setTimeout(() => setCopied(null), 1400);
    } catch {
      setCopied(null);
    }
  };

  return (
    <Chapter id="iconografia" n="S5" label="Iconografía" theme="white">
      <div className={s.intro}>
        <Title as="h2" size="h2" text="Trazo [r]edondo, como la ruta." />
        <Reveal>
          <p className="lead muted">
            {total} íconos en retícula de 24 px, trazo 1.75, remates redondos y sin rellenos. {total - nuevos} vienen del
            set anterior; {nuevos} se dibujaron para el modelo. Lo demás sale de Lucide con el mismo trazo.
          </p>
          <div className={s.iconTools}>
            <Tabs
              label="Tamaño"
              items={[
                { id: "16", label: "16" },
                { id: "20", label: "20" },
                { id: "24", label: "24" },
                { id: "32", label: "32" },
              ]}
              value={size}
              onChange={setSize}
            />
            <Origin o="propuesta" />
          </div>
          <p className="small">Toca un ícono para copiar su SVG.</p>
        </Reveal>
      </div>

      {GROUPS.map((g) => (
        <div key={g} className={s.iconGroup}>
          <p className="eyebrow">{g}</p>
          <div className={s.iconGrid}>
            {entries
              .filter(([, d]) => d.group === g)
              .map(([name, d]) => (
                <button key={name} type="button" className={s.iconCell} onClick={() => copy(name)} aria-label={`Copiar SVG de ${d.label}`}>
                  <motion.span
                    className={s.iconGlyph}
                    whileHover={{ scale: 1.12 }}
                    transition={{ duration: 0.35, ease: EASE_POP }}
                  >
                    <Icon name={name} size={+size} />
                  </motion.span>
                  <span className={s.iconName}>{copied === name ? "Copiado" : name}</span>
                  {d.origen === "nuevo" && <span className={s.newDot} title="Nuevo" />}
                </button>
              ))}
          </div>
        </div>
      ))}

      <div className={s.iconRules}>
        {[
          ["Trazo por tamaño", "16 px sube a 2; de 32 px en adelante baja a 1.5. El vector no cambia."],
          ["Color heredado", "currentColor: el ícono toma el color del texto. Naranja solo cuando es el foco del bloque."],
          ["Nunca solo", "En formularios, tablas o CRM, el ícono acompaña a la etiqueta; no la reemplaza."],
          ["WhatsApp de línea", "Para no romper el set. Si se necesita el logo oficial relleno, se usa el de WhatsApp."],
        ].map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.06} className={s.iconRule}>
            <strong>{t}</strong>
            <p className="small">{d}</p>
          </Reveal>
        ))}
      </div>
    </Chapter>
  );
}

const CURVES = [
  { key: "out", ease: EASE_OUT, label: "Salida suave", token: "ease-out" },
  { key: "ruta", ease: EASE_RUTA, label: "Ruta", token: "ease-ruta" },
  { key: "in", ease: EASE_IN, label: "Entrada", token: "ease-in" },
] as const;

function CurveDemo({ c, run }: { c: (typeof CURVES)[number]; run: number }) {
  const pts = c.ease;
  const d = `M0 100 C ${pts[0] * 100} ${100 - pts[1] * 100}, ${pts[2] * 100} ${100 - pts[3] * 100}, 100 0`;
  return (
    <div className={s.curve}>
      <svg viewBox="-6 -6 112 112" className={s.curveSvg} aria-hidden>
        <path d="M0 100 L100 0" stroke="var(--line)" strokeWidth="1.5" fill="none" />
        <path d={d} stroke="var(--ruta)" strokeWidth="4" fill="none" strokeLinecap="round" />
      </svg>
      <div className={s.track}>
        <motion.span
          key={run}
          className={s.dot}
          initial={{ left: "0%" }}
          animate={{ left: "100%" }}
          transition={{ duration: c.key === "ruta" ? 1.2 : 0.7, ease: c.ease }}
        />
      </div>
      <strong>{c.label}</strong>
      <code className={s.var}>--c01-{c.token}</code>
      <span className={s.mono}>{motionTokens.ease[c.key].value}</span>
      <p className="small">{motionTokens.ease[c.key].use}</p>
    </div>
  );
}

export function MotionSection() {
  const [run, setRun] = useState(0);
  const [titleKey, setTitleKey] = useState(0);
  return (
    <Chapter id="movimiento" n="S6" label="Movimiento" theme="dark">
      <div className={s.intro}>
        <Title as="h2" size="h2" text="Todo avanza, na[d]a rebota." />
        <Reveal>
          <p className="lead muted">
            El movimiento cuenta que vas hacia adelante: entra desde abajo, se asienta suave y nunca distrae. El único
            rebote es la letra en Gatyhare. Con movimiento reducido, todo aparece en su estado final.
          </p>
          <div className={s.iconTools}>
            <Origin o="propuesta" />
          </div>
        </Reveal>
      </div>

      <div className={s.curves}>
        {CURVES.map((c) => (
          <CurveDemo key={c.key} c={c} run={run} />
        ))}
      </div>
      <div className={s.center}>
        <Button variant="contorno" icon="flecha-derecha" onClick={() => setRun((r) => r + 1)}>
          Reproducir curvas
        </Button>
      </div>

      <div className={s.durations}>
        {Object.entries(motionTokens.duration).map(([k, d]) => (
          <Reveal key={k} className={s.duration}>
            <span className={s.durBar}>
              <motion.span
                key={run}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: d.ms / 1000, ease: EASE_OUT }}
              />
            </span>
            <strong>{d.ms} ms</strong>
            <code className={s.var}>--c01-duration-{k}</code>
            <span className="small">{d.use}</span>
          </Reveal>
        ))}
      </div>

      <div className={s.patterns}>
        <div className={s.pattern}>
          <p className="eyebrow">Patrón · revelado de título</p>
          <div className={s.patternStage} key={titleKey}>
            <Title as="p" size="h3" text="Vive hoy en tu ho[g]ar." />
          </div>
          <p className="small">Palabras desde una máscara (700 ms, salida suave, 60 ms entre palabras). La letra en Gatyhare entra con su palabra, sin animación aparte (v3.1).</p>
          <Button variant="contorno" size="sm" onClick={() => setTitleKey((k) => k + 1)}>
            Repetir
          </Button>
        </div>
        <div className={s.pattern}>
          <p className="eyebrow">Patrón · ruta de nodo a nodo</p>
          <p className="small">Al entrar en pantalla, la línea se dibuja completa de un nodo al siguiente (1.6 s, curva de ruta) y cada nodo se enciende cuando la línea llega a él. Nunca se queda a medio camino. Solo una sección fija que narra con el scroll, como «En ruta», la liga al scroll. Con títulos, el número del nodo va en George al tamaño del título.</p>
          <p className="eyebrow">Patrón · transición de página</p>
          <p className="small">Un panel Verde Profundo sube con la curva de ruta (750 ms), muestra el isotipo, navega y sale por arriba. El contenido nuevo se anima cuando el panel se retira.</p>
          <p className="eyebrow">Patrón · scroll suave</p>
          <p className="small">Lenis con interpolación 0.09. Respeta la preferencia de movimiento reducido: el scroll sigue al dispositivo 1:1.</p>
        </div>
      </div>
    </Chapter>
  );
}
