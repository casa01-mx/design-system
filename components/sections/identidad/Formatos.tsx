"use client";

import { Icon } from "@/components/brand/Icon";
import { Horizontal } from "@/components/motion/Horizontal";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { Chapter } from "@/components/site/Chapter";
import { Button } from "@/components/ui/Button";
import s from "./identidad.module.css";

interface Formato {
  name: string;
  w: number;
  h: number;
  m: [number, number, number, number]; // arriba, derecha, abajo, izquierda
  cols?: number;
  gutter?: number;
  note: string;
}

const FORMATOS: Formato[] = [
  { name: "Story / reel", w: 1080, h: 1920, m: [270, 108, 400, 108], cols: 6, gutter: 24, note: "108 laterales · 270 arriba · 400 abajo" },
  { name: "Carrusel", w: 1080, h: 1350, m: [108, 108, 108, 108], cols: 6, gutter: 24, note: "108 en los cuatro lados" },
  { name: "Cuadrado", w: 1080, h: 1080, m: [108, 108, 108, 108], cols: 6, gutter: 24, note: "108 en los cuatro lados" },
  { name: "Horizontal", w: 1920, h: 1080, m: [105, 150, 105, 150], cols: 12, gutter: 32, note: "150 laterales · 105 arriba y abajo" },
  { name: "Enlace", w: 1200, h: 628, m: [60, 60, 60, 60], note: "60 en los cuatro lados" },
];

const SCALE = 0.15;

function FormatBox({ f, i }: { f: Formato; i: number }) {
  const [t, r, b, l] = f.m;
  const pct = (v: number, of: number) => `${(v / of) * 100}%`;
  return (
    <Reveal delay={i * 0.08} className={s.format}>
      <div className={s.formatBox} style={{ width: f.w * SCALE, height: f.h * SCALE }}>
        <div className={s.safe} style={{ top: pct(t, f.h), right: pct(r, f.w), bottom: pct(b, f.h), left: pct(l, f.w) }}>
          {f.cols && (
            <div className={s.cols} style={{ gap: `${f.gutter! * SCALE}px`, gridTemplateColumns: `repeat(${f.cols}, 1fr)` }}>
              {Array.from({ length: f.cols }).map((_, k) => (
                <span key={k} />
              ))}
            </div>
          )}
        </div>
      </div>
      <p className="eyebrow">{f.name}</p>
      <p className={s.formatSize}>
        {f.w} × {f.h}
      </p>
      <p className="small">{f.note}</p>
    </Reveal>
  );
}

export function LayoutSection() {
  return (
    <Chapter id="diagramacion" n="14" label="Diagramación y formatos" theme="white">
      <Title as="h2" size="h2" text="Retícula, márgenes y fo[r]matos." className={s.mb} />
      <div className={s.formats}>
        {FORMATOS.map((f, i) => (
          <FormatBox key={f.name} f={f} i={i} />
        ))}
      </div>
      <div className={s.layoutCards}>
        <Reveal className={s.layoutCard}>
          <p className="eyebrow">Retícula</p>
          <p>1080: 6 columnas, medianil 24 px. Horizontal: 12 columnas, medianil 32 px (texto en 5, imagen en 6).</p>
        </Reveal>
        <Reveal className={s.layoutCard} delay={0.08}>
          <p className="eyebrow">Espaciado</p>
          <p>Múltiplos de 8.</p>
          <div className={s.spaceBars} aria-hidden>
            {[8, 16, 24, 32, 48, 64, 96].map((n) => (
              <span key={n} style={{ height: n }}>
                <em>{n}</em>
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal className={s.layoutCard} delay={0.16}>
          <p className="eyebrow">Radios y alineación</p>
          <div className={s.radii} aria-hidden>
            {[
              ["16", "Tile"],
              ["24", "Tarjeta"],
              ["40", "Foto"],
              ["999", "Píldora"],
            ].map(([r, n]) => (
              <span key={n} style={{ borderRadius: r === "999" ? 999 : +r * 0.6 }}>
                {n}
              </span>
            ))}
          </div>
          <p className="small">Horizontal a la izquierda; story y portada centrados.</p>
        </Reveal>
      </div>
      <Reveal className={s.center}>
        <Button href="/kit/casa01-plantillas.zip" download variant="profundo" icon="descarga">
          Descargar plantillas
        </Button>
      </Reveal>
    </Chapter>
  );
}

const PIEZAS = [
  { src: "/img/aplicaciones/casa01-destacada-contacto.jpg", w: 1449, h: 2576, label: "Story · 1080 × 1920" },
  { src: "/img/aplicaciones/casa01-carrusel-1-1.jpg", w: 1501, h: 1876, label: "Carrusel · 1080 × 1350" },
  { src: "/img/aplicaciones/casa01-horizontal-laf1-2.jpg", w: 2576, h: 1450, label: "Horizontal · 1920 × 1080" },
  { src: "/img/fotografia/casa01-foto-completa.jpg", w: 1449, h: 2576, label: "Story · foto completa" },
  { src: "/img/fotografia/casa01-silueta-isotipo.jpg", w: 1501, h: 1876, label: "Carrusel · silueta del isotipo" },
  { src: "/img/fotografia/casa01-contenedor.jpg", w: 1449, h: 2576, label: "Story · contenedor" },
];

export function AppsSection() {
  return (
    <section id="aplicaciones" data-theme="light" className={s.appsSection}>
      <div className="container">
        <p className={`eyebrow ${s.appsEyebrow}`}>16 · Aplicaciones</p>
        <Title as="h2" size="h1" text="La marca en mo[v]imiento." />
      </div>
      <Horizontal className={s.gallery}>
        {PIEZAS.map((p) => (
          <figure key={p.src} className={s.piece}>
            <img src={p.src} alt={`Pieza de ejemplo: ${p.label}`} width={p.w} height={p.h} loading="lazy" style={{ aspectRatio: `${p.w} / ${p.h}` }} />
            <figcaption className="eyebrow">{p.label}</figcaption>
          </figure>
        ))}
      </Horizontal>
    </section>
  );
}

const NO = [
  "Degradados, sombras en componentes, ilustración 3D o collage",
  "Más de dos acentos por pieza",
  "Emojis dentro del diseño",
  "Cifras gigantes como protagonista",
  "La palabra «casa» fuera del logo",
  "Azules, rojos o morados",
  "Deformar o recolorear el logo",
  "Más de una letra en Gatyhare por título",
];

export function DontSection() {
  return (
    <Chapter id="no-hacemos" n="17" label="Lo que no hacemos" theme="dark">
      <Title as="h2" size="h1" text="Fuera de la r[u]ta." className={s.mb} />
      <ul className={s.dont}>
        {NO.map((n, i) => (
          <Reveal as="li" key={n} delay={(i % 2) * 0.08 + Math.floor(i / 2) * 0.06}>
            <span className={s.dontX} aria-hidden>
              <Icon name="cerrar" size={14} stroke={3} />
            </span>
            {n}
          </Reveal>
        ))}
      </ul>
    </Chapter>
  );
}
