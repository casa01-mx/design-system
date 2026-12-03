"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Icon } from "@/components/brand/Icon";
import { Isotipo } from "@/components/brand/Isotipo";
import { Logo } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { Chapter } from "@/components/site/Chapter";
import { Node } from "@/components/ui/Node";
import { Slider } from "@/components/ui/Slider";
import { Notice } from "@/components/ui/Toast";
import s from "./identidad.module.css";

const VP = "#0E4C4B", VB = "#AAC655", NJ = "#E45C10", AM = "#FACD4C", CR = "#F4F4F4";

const APLICACIONES = [
  { name: "Principal", desc: "Verde Profundo sobre Crema", bg: CR, logo: VP, d: VP, file: "verde-profundo-sobre-crema" },
  { name: "Sobre oscuro", desc: "Verde Brote sobre Verde Profundo", bg: VP, logo: VB, d: VB, file: "verde-brote-sobre-verde-profundo" },
  { name: "Sobre oscuro", desc: "Crema sobre Verde Profundo", bg: VP, logo: CR, d: CR, file: "crema-sobre-verde-profundo" },
  { name: "Sobre Verde Brote", desc: "Verde Profundo", bg: VB, logo: VP, d: VP, file: "verde-profundo-sobre-verde-brote" },
  { name: "Acento", desc: "Naranja con descriptor Verde Profundo", bg: CR, logo: NJ, d: VP, file: "naranja-descriptor-verde-profundo-sobre-crema" },
  { name: "Sobre Naranja", desc: "Crema sobre Naranja Señal", bg: NJ, logo: CR, d: CR, file: "crema-sobre-naranja" },
  { name: "Sobre Naranja", desc: "Amarillo con descriptor Crema", bg: NJ, logo: AM, d: CR, file: "amarillo-descriptor-crema-sobre-naranja" },
  { name: "Una tinta", desc: "Negro, solo impresión", bg: "#FFFFFF", logo: "#000000", d: "#000000", file: "negro-sobre-blanco" },
];

const INCORRECTOS: { label: string; style?: React.CSSProperties; bg?: string; color?: string; d?: string; variant?: string }[] = [
  { label: "No deformar", style: { transform: "scaleX(1.35) scaleY(0.8)" } },
  { label: "No rotar", style: { transform: "rotate(-14deg)" } },
  { label: "No usar colores fuera de la paleta", color: "#3B5BDB" },
  { label: "No agregar sombras ni efectos", style: { filter: "drop-shadow(6px 8px 3px rgb(0 0 0 / 0.45))" } },
  { label: "No usar sin contraste", bg: AM, color: VB },
  { label: "No cambiar la tipografía del descriptor", variant: "font" },
  { label: "No encerrar en contenedores", variant: "box" },
  { label: "No combinar colores libremente", color: NJ, d: VB },
];

export function LogoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center 50%"] });
  const clip = useTransform(scrollYProgress, [0, 1], ["inset(-5% 100% -5% 0%)", "inset(-5% 0% -5% 0%)"]);
  const [size, setSize] = useState(220);

  return (
    <>
      <Chapter id="logo" n="08" label="Logo">
        <div className={s.logoHero}>
          <Title as="h2" size="h2" text="Una ruta que lle[g]a a la vivienda." className={s.narrow} />
          <div ref={ref} className={s.logoStage}>
            <motion.div style={{ clipPath: clip }}>
              <Logo className={s.logoBig} />
            </motion.div>
          </div>
        </div>
        <ol className={s.anatomy}>
          {[
            ["Logotipo", "Gatyhare modificada en un trazo continuo: la palabra se dibuja como una ruta que llega a la vivienda."],
            ["Símbolo", "La casa con el «01» calado: la estación de llegada. Funciona sola como isotipo."],
            ["Descriptor", "«TU NUEVA DIRECCIÓN» en Poppins Medium con tracking amplio. Se puede separar según el formato y con autorización de uso; en tamaños pequeños el logo va sin descriptor."],
          ].map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.1} className={s.anatomyItem}>
              <Node n={i + 1} size="sm" />
              <p className="eyebrow">{t}</p>
              <p className="muted">{d}</p>
            </Reveal>
          ))}
        </ol>
      </Chapter>

      <Chapter id="logo-color" n="08" label="Aplicaciones de color" theme="white">
        <Title as="h3" size="h2" text="Aplicaciones de co[l]or." className={s.mb} />
        <div className={s.apps}>
          {APLICACIONES.map((a, i) => (
            <Reveal key={a.file} delay={(i % 4) * 0.07} className={s.app}>
              <div className={s.appTile} style={{ background: a.bg, color: a.logo, borderColor: a.bg === "#FFFFFF" || a.bg === CR ? "var(--line)" : a.bg }}>
                <Logo className={s.appLogo} descriptorColor={a.d} />
              </div>
              <div className={s.appMeta}>
                <div>
                  <p className={s.appName}>{a.name}</p>
                  <p className="small">{a.desc}</p>
                </div>
                <a
                  className={s.dl}
                  href={`/kit/casa01-logos.zip`}
                  download
                  aria-label={`Descargar logos (incluye ${a.desc})`}
                  title="Descargar logos"
                >
                  <Icon name="descarga" size={16} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="small">Combinaciones del moodboard oficial y del sistema de diseño. Fuera de esta lista, no se combina.</p>

        <div className={s.mono}>
          <div>
            <Title as="h3" size="h3" text="A una tinta, para cuando el co[l]or no es opción." />
            <Reveal>
              <p className="muted">
                Para sellos, grabados, facturas, documentos de proveedores e impresión a una tinta. En piezas digitales de
                marca siempre se usa la versión a color.
              </p>
            </Reveal>
          </div>
          <div className={s.monoTiles}>
            <Reveal className={s.monoTile} style={{ background: "#000", color: "#fff" }}>
              <Logo className={s.monoLogo} />
              <span>Blanco sobre negro</span>
            </Reveal>
            <Reveal className={s.monoTile} delay={0.1} style={{ background: "#fff", color: "#000", borderColor: "var(--line)" }}>
              <Logo className={s.monoLogo} />
              <span>Negro sobre blanco</span>
            </Reveal>
          </div>
        </div>
      </Chapter>

      <Chapter id="logo-proteccion" n="08" label="Área de protección y tamaño mínimo">
        <div className={s.protect}>
          <Reveal className={s.protectStage}>
            <div className={s.protectBox}>
              <span className={`${s.x} ${s.xTop}`}>x</span>
              <span className={`${s.x} ${s.xLeft}`}>x</span>
              <Logo className={s.protectLogo} />
            </div>
          </Reveal>
          <div className={s.protectText}>
            <Title as="h3" size="h3" text="Área x: la altura de la casa." />
            <Reveal>
              <p className="muted">Ningún texto, imagen ni borde entra en ese espacio, en los cuatro lados.</p>
            </Reveal>
            <Reveal className={s.mins}>
              <div>
                <p className="eyebrow">Tamaño mínimo</p>
                <p>
                  <strong>Logo</strong> 120 px · 30 mm
                </p>
                <p>
                  <strong>Isotipo</strong> 40 px · 10 mm
                </p>
              </div>
              <div>
                <p className="eyebrow">En piezas</p>
                <p className="small">Centrado arriba, apoyado en el margen superior. Ancho de 40–45 % del formato en story y de 22 % en horizontal.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className={s.sizeLab}>
          <div className={s.sizeControls}>
            <p className={s.labTitle}>Prueba el tamaño mínimo</p>
            <Slider label="Ancho del logo" value={size} min={40} max={420} step={2} onChange={setSize} format={(v) => `${v} px`} />
            {size < 120 ? (
              <Notice
                tone={size < 40 ? "error" : "warning"}
                title={size < 40 ? "Demasiado pequeño, incluso para el isotipo" : "Debajo de 120 px: usa el isotipo"}
                message="Bajo el tamaño mínimo, el logo pierde legibilidad. El isotipo funciona solo desde 40 px."
              />
            ) : (
              <Notice tone="success" title="Tamaño correcto" message={size < 200 ? "En tamaños pequeños, el logo va sin descriptor." : "Con espacio suficiente, puede llevar descriptor."} />
            )}
          </div>
          <div className={s.sizePreview} data-theme="light">
            {size < 120 ? (
              <Isotipo className={s.sizeIso} style={{ width: Math.max(size, 16) }} />
            ) : (
              <Logo descriptor={size >= 200} className={s.sizeLogo} style={{ width: size }} />
            )}
          </div>
        </Reveal>
      </Chapter>

      <Chapter id="logo-incorrecto" n="08" label="Usos incorrectos" theme="white">
        <Title as="h3" size="h2" text="El logo no se to[c]a." className={s.mb} />
        <div className={s.wrong}>
          {INCORRECTOS.map((w, i) => (
            <Reveal key={w.label} delay={(i % 4) * 0.07} className={s.wrongItem}>
              <div className={s.wrongTile} style={{ background: w.bg ?? "var(--c01-crema)" }}>
                {w.variant === "font" ? (
                  <div className={s.wrongFont} style={{ color: VP }}>
                    <Logo descriptor={false} className={s.wrongLogo} />
                    <span>Tu Nueva Dirección</span>
                  </div>
                ) : (
                  <div className={w.variant === "box" ? s.wrongBox : undefined} style={{ color: w.color ?? VP, ...w.style }}>
                    <Logo className={s.wrongLogo} descriptorColor={w.d} />
                  </div>
                )}
              </div>
              <p className={s.wrongLabel}>
                <span className={s.wrongX} aria-hidden>
                  <Icon name="cerrar" size={12} stroke={3} />
                </span>
                {w.label}
              </p>
            </Reveal>
          ))}
        </div>
      </Chapter>
    </>
  );
}
