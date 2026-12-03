import { statSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { Icon } from "@/components/brand/Icon";
import type { IconName } from "@/components/brand/icons";
import { ChapterRail } from "@/components/motion/ChapterRail";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { CopyButton } from "@/components/sections/estrategia/Animated";
import { Chapter } from "@/components/site/Chapter";
import { PartHero } from "@/components/site/PartHero";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Toast";
import { chapters } from "@/lib/site";
import s from "./recursos.module.css";

export const metadata: Metadata = { title: "Recursos" };

function size(file: string) {
  try {
    const b = statSync(join(process.cwd(), "public", file)).size;
    return b > 1_000_000 ? `${(b / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1000))} KB`;
  } catch {
    return "";
  }
}

const KIT: { title: string; desc: string; formats: string; file: string; icon: IconName }[] = [
  { title: "Logo", desc: "7 versiones, con y sin descriptor", formats: "SVG · PDF · PNG 1× 2× 4× · JPG", file: "kit/casa01-logos.zip", icon: "hogar" },
  { title: "Monocromáticos", desc: "Blanco y negro", formats: "SVG · PDF · PNG", file: "kit/casa01-monocromaticos.zip", icon: "documento" },
  { title: "Isotipo", desc: "7 versiones", formats: "SVG · PDF · PNG", file: "kit/casa01-isotipos.zip", icon: "hogar" },
  { title: "Favicons", desc: "7 variantes del isotipo", formats: "ICO · PNG", file: "kit/casa01-favicons.zip", icon: "superficie" },
  { title: "Paleta", desc: "5 colores", formats: "ASE · CSS · JSON · PNG", file: "kit/casa01-paleta.zip", icon: "anticipo" },
  { title: "Ruta y nodos", desc: "Línea y nodos en tres colores", formats: "SVG · PNG", file: "kit/casa01-ruta-y-nodos.zip", icon: "ruta" },
  { title: "Recursos base", desc: "Arcos en tres colores", formats: "SVG · PNG", file: "kit/casa01-recursos-base.zip", icon: "patrimonio" },
  { title: "Plantillas de formato", desc: "6 formatos con márgenes y retícula", formats: "PNG", file: "kit/casa01-plantillas.zip", icon: "superficie" },
  { title: "Brandbook", desc: "Documento completo, 33 páginas", formats: "PDF", file: "kit/casa01-brandbook.pdf", icon: "escritura" },
];

const CSS_USE = `/* 1. Importa los tokens */
@import "./casa01.css";

/* 2. Úsalos por nombre */
.cta {
  background: var(--c01-verde-brote);
  color: var(--c01-verde-profundo);
  border-radius: var(--c01-radius-pill);
  font: 700 var(--c01-text-button)/1 var(--c01-font-text);
  letter-spacing: var(--c01-text-button-tracking);
  transition: background-color var(--c01-duration-fast) var(--c01-ease-out);
}`;

const TW_USE = `/* app.css */
@import "tailwindcss";
@import "./casa01.tailwind.css";

<!-- componente -->
<button class="bg-verde-brote text-verde-profundo rounded-pill
               font-sans text-button uppercase">
  Simula tu caso
</button>`;

const FONTS = `@font-face {
  font-family: "George Sans Geometric";
  src: url("/fonts/George-SemiboldItalic.woff2") format("woff2");
  font-weight: 600; font-style: italic; font-display: swap;
}
@font-face {
  font-family: "Gatyhare";
  src: url("/fonts/Gatyhare-Bold.woff2") format("woff2");
  font-weight: 700; font-display: swap;
}
/* Poppins 300–700: Google Fonts o self-hosting */`;

const TOKEN_FILES = [
  { file: "tokens/casa01.css", label: "Variables CSS", desc: "--c01-* para cualquier proyecto" },
  { file: "tokens/casa01.tailwind.css", label: "Preset Tailwind v4", desc: "@theme con colores, tipografía y radios" },
  { file: "tokens/tokens.json", label: "JSON", desc: "Para Figma Tokens, Style Dictionary o scripts" },
];

function Code({ title, code }: { title: string; code: string }) {
  return (
    <Reveal className={s.code}>
      <div className={s.codeHead}>
        <span className="eyebrow">{title}</span>
        <CopyButton text={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </Reveal>
  );
}

export default function Recursos() {
  return (
    <>
      <ChapterRail chapters={chapters.recursos} />
      <PartHero index={4} />

      <Chapter id="kit" n="18" label="Kit de descargas">
        <div className={s.head}>
          <Title as="h2" size="h2" text="Cada elemento por se[p]arado, o todo junto." />
          <Reveal className={s.all}>
            <p className="muted">Incluye todos los archivos, el PDF del brandbook y los tokens del sistema.</p>
            <Button href="/kit/casa01-brandbook-kit-completo.zip" download variant="profundo" size="lg" icon="descarga">
              Descargar todo
            </Button>
            <span className="small">ZIP · {size("kit/casa01-brandbook-kit-completo.zip")}</span>
          </Reveal>
        </div>

        <ul className={s.grid}>
          {KIT.map((k, i) => (
            <Reveal as="li" key={k.file} delay={(i % 3) * 0.07}>
              <a className={s.card} href={`/${k.file}`} download>
                <span className={s.cardIcon}>
                  <Icon name={k.icon} size={26} />
                </span>
                <span className={s.cardTitle}>{k.title}</span>
                <span className={s.cardDesc}>{k.desc}</span>
                <span className={s.cardFoot}>
                  <span className={s.formats}>{k.formats}</span>
                  <span className={s.weight}>{size(k.file)}</span>
                  <span className={s.cardArrow} aria-hidden>
                    <Icon name="descarga" size={18} stroke={2.25} />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.14}>
            <div className={`${s.card} ${s.cardMuted}`}>
              <span className={s.cardIcon}>
                <Icon name="documento" size={26} />
              </span>
              <span className={s.cardTitle}>Tipografías</span>
              <span className={s.cardDesc}>George Sans Geometric · Gatyhare · Poppins</span>
              <span className={s.cardFoot}>
                <span className={s.formats}>Bajo solicitud</span>
              </span>
            </div>
          </Reveal>
        </ul>
        <Notice
          tone="info"
          title="¿Y las tipografías?"
          message="George Sans Geometric y Gatyhare tienen licencia de uso web para Casa 01. Para instalarlas en tu equipo o pasarlas a un proveedor, pídelas al equipo de marca."
        />
      </Chapter>

      <Chapter id="tokens-codigo" n="19" label="Tokens en código" theme="dark">
        <div className={s.head}>
          <Title as="h2" size="h2" text="La marca, lista para p[r]oducto." />
          <Reveal>
            <p className="muted">
              Una sola fuente —<code className={s.inline}>lib/tokens.ts</code> en el repo— genera tres formatos. Si un
              valor cambia, se cambia ahí y se publica de nuevo.
            </p>
          </Reveal>
        </div>
        <ul className={s.tokenFiles}>
          {TOKEN_FILES.map((t, i) => (
            <Reveal as="li" key={t.file} delay={i * 0.08}>
              <a className={s.tokenFile} href={`/${t.file}`} download>
                <span>
                  <strong>{t.label}</strong>
                  <span className="small">{t.desc}</span>
                </span>
                <span className={s.tokenMeta}>
                  <code className={s.inline}>{t.file.split("/")[1]}</code>
                  <Icon name="descarga" size={18} />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
        <div className={s.codes}>
          <Code title="CSS" code={CSS_USE} />
          <Code title="Tailwind v4" code={TW_USE} />
          <Code title="Tipografías" code={FONTS} />
        </div>
      </Chapter>
    </>
  );
}
