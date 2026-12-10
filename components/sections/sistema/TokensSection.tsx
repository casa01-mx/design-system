import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { Chapter } from "@/components/site/Chapter";
import { Notice } from "@/components/ui/Toast";
import { contrastRatio } from "@/lib/contrast";
import { interaction, neutrals, pairs, palette, radius, space, states, typeScale } from "@/lib/tokens";
import s from "./sistema.module.css";

export function Origin({ o }: { o: "brandbook" | "propuesta" }) {
  return <span className={s.origin} data-o={o}>{o === "brandbook" ? "Brandbook" : "Propuesta"}</span>;
}

const PRINCIPIOS = [
  { t: "Ruta antes que adorno", d: "Cada pantalla responde dónde estás, qué sigue y cuánto falta. Si un elemento no ayuda a avanzar, sobra." },
  { t: "Plano y honesto", d: "Sin sombras ni degradados en la interfaz. La jerarquía sale del color, la tipografía y el espacio. Única excepción: una sombra de texto suave sobre fotografía, solo si el texto lo necesita." },
  { t: "Una sola letra", d: "El gesto de marca —la letra en Gatyhare— se usa una vez por título. Su escasez es lo que lo hace memorable." },
  { t: "Accesible por defecto", d: "Contraste AA como mínimo, el color nunca va solo y todo el movimiento respeta la preferencia de movimiento reducido." },
];

export function PrincipiosSection() {
  return (
    <Chapter id="principios" n="S1" label="Principios">
      <div className={s.intro}>
        <Title as="h2" size="h2" text="Un sistema que se [r]ecorre como una ruta." />
        <Reveal>
          <p className="lead muted">
            El brandbook define la marca; este sistema la lleva a producto. Cada token y componente indica su origen:
          </p>
          <p className={s.legend}>
            <Origin o="brandbook" /> definido en el manual de marca v1.0
          </p>
          <p className={s.legend}>
            <Origin o="propuesta" /> extensión para producto, pendiente de aprobación
          </p>
        </Reveal>
      </div>
      <ol className={s.principles}>
        {PRINCIPIOS.map((p, i) => (
          <Reveal as="li" key={p.t} delay={i * 0.08} className={s.principle}>
            <span className={s.principleN}>0{i + 1}</span>
            <h3>{p.t}</h3>
            <p className="muted">{p.d}</p>
          </Reveal>
        ))}
      </ol>
    </Chapter>
  );
}

function Var({ name }: { name: string }) {
  return <code className={s.var}>--c01-{name}</code>;
}

export function TokensSection() {
  return (
    <Chapter id="tokens" n="S2" label="Tokens" theme="white">
      <div className={s.intro}>
        <Title as="h2" size="h2" text="Decisiones con n[o]mbre." />
        <Reveal>
          <p className="lead muted">
            Los valores viven en <code className={s.var}>lib/tokens.ts</code> y se publican como variables CSS{" "}
            <code className={s.var}>--c01-*</code>, preset de Tailwind v4 y JSON. Ver{" "}
            <a className={s.link} href="/recursos/#tokens-codigo">
              Recursos
            </a>
            .
          </p>
        </Reveal>
      </div>

      {/* Color */}
      <div className={s.block}>
        <div className={s.blockHead}>
          <h3 className={s.blockTitle}>Color de marca</h3>
          <Origin o="brandbook" />
        </div>
        <div className={s.tokenRow}>
          {palette.map((c) => (
            <Reveal key={c.token} className={s.colorToken}>
              <span className={s.chip} style={{ background: c.hex }} />
              <strong>{c.name}</strong>
              <Var name={c.token} />
              <span className={s.mono}>{c.hex}</span>
            </Reveal>
          ))}
        </div>
      </div>

      <div className={s.block}>
        <div className={s.blockHead}>
          <h3 className={s.blockTitle}>Neutros</h3>
          <Origin o="propuesta" />
          <p className="small">Verde Profundo mezclado sobre Crema: grises con el tono de la marca. 800 es Verde Profundo.</p>
        </div>
        <div className={s.neutrals}>
          {Object.entries(neutrals).map(([k, hex]) => (
            <Reveal key={k} className={s.neutral}>
              <span className={s.neutralChip} style={{ background: hex, color: +k >= 500 ? "#F4F4F4" : "#0E4C4B" }}>
                {k}
              </span>
              <Var name={`neutral-${k}`} />
              <span className={s.mono}>{hex}</span>
            </Reveal>
          ))}
        </div>
      </div>

      <div className={s.block}>
        <div className={s.blockHead}>
          <h3 className={s.blockTitle}>Estados</h3>
          <Origin o="propuesta" />
          <p className="small">El único color nuevo es el naranja de error. Siempre con ícono y texto: el color nunca va solo.</p>
        </div>
        <div className={s.states}>
          {(Object.keys(states) as (keyof typeof states)[]).map((k) => (
            <Reveal key={k} className={s.state}>
              <Notice tone={k} title={states[k].name} message={states[k].note} />
              <div className={s.stateVars}>
                <span><i style={{ background: states[k].fill }} /> <Var name={k} /></span>
                <span><i style={{ background: states[k].ink }} /> <Var name={`${k}-ink`} /></span>
                <span><i style={{ background: states[k].soft }} /> <Var name={`${k}-soft`} /></span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className={s.interaction}>
          {Object.entries(interaction).map(([k, hex]) => (
            <span key={k}>
              <i style={{ background: hex }} />
              <Var name={k} />
            </span>
          ))}
        </div>
      </div>

      {/* Tipografía */}
      <div className={s.block}>
        <div className={s.blockHead}>
          <h3 className={s.blockTitle}>Escala tipográfica web</h3>
        </div>
        <div className={s.typeTable}>
          {typeScale.map((t) => (
            <Reveal key={t.token} className={s.typeRow}>
              <span
                className={s.typeSample}
                style={{
                  fontFamily: t.family === "display" ? "var(--c01-font-display)" : "var(--c01-font-text)",
                  fontStyle: t.family === "display" ? "italic" : "normal",
                  fontWeight: t.weight,
                  fontSize: Math.min(t.size, 72),
                  lineHeight: t.lineHeight,
                  letterSpacing: t.tracking,
                  textTransform: t.uppercase ? "uppercase" : "none",
                }}
              >
                {t.token === "button" ? "Simula tu caso" : t.token === "eyebrow" || t.token === "label" ? "Un mismo destino" : t.family === "display" ? "Tu hogar propio" : "Entras con un anticipo de 2 rentas."}
              </span>
              <span className={s.typeMeta}>
                <strong>{t.name}</strong>
                <span className={s.mono}>
                  {t.size} px · {t.lineHeight} · {t.tracking} · {t.weight}
                </span>
                <Var name={`text-${t.token}`} />
              </span>
              <Origin o={t.origen} />
            </Reveal>
          ))}
        </div>
        <p className="small">«Display» se reserva para portadas del sitio y campañas web; en piezas sociales manda la tabla del brandbook.</p>
      </div>

      {/* Espacio y radios */}
      <div className={s.twoCol}>
        <div className={s.block}>
          <div className={s.blockHead}>
            <h3 className={s.blockTitle}>Espacio</h3>
            <Origin o="brandbook" />
          </div>
          <div className={s.spaceList}>
            {space.map((n) => (
              <Reveal key={n} className={s.spaceRow}>
                <Var name={`space-${n}`} />
                <span className={s.spaceBar} style={{ width: n * 2 }} />
                <span className={s.mono}>{n}</span>
              </Reveal>
            ))}
          </div>
          <p className="small">Múltiplos de 8 (brandbook). 4, 128 y 160 se suman para interfaz y secciones del sitio.</p>
        </div>
        <div className={s.block}>
          <div className={s.blockHead}>
            <h3 className={s.blockTitle}>Radios</h3>
            <Origin o="brandbook" />
          </div>
          <div className={s.radiusList}>
            {Object.entries(radius).map(([k, n]) => (
              <Reveal key={k} className={s.radiusItem}>
                <span className={s.radiusShape} style={{ borderRadius: n }} />
                <strong>{k === "tile" ? "Tile" : k === "card" ? "Tarjeta" : k === "photo" ? "Foto" : "Píldora"}</strong>
                <Var name={`radius-${k}`} />
                <span className={s.mono}>{n === 999 ? "completo" : `${n} px`}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Contraste */}
      <div className={s.block}>
        <div className={s.blockHead}>
          <h3 className={s.blockTitle}>Parejas de contraste verificadas</h3>
          <p className="small">Calculadas con WCAG 2.x. Un test del repo falla si alguna deja de cumplir su nivel.</p>
        </div>
        <div className={s.pairs}>
          {pairs.map((p) => {
            const r = contrastRatio(p.fg, p.bg);
            return (
              <Reveal key={p.label} className={s.pair}>
                <span className={s.pairChip} style={{ background: p.bg, color: p.fg }}>
                  Aa
                </span>
                <span className={s.pairLabel}>{p.label}</span>
                <span className={s.mono}>{r.toFixed(2)}:1</span>
                <span className={s.level}>{p.level}</span>
                <Origin o={p.origen} />
              </Reveal>
            );
          })}
        </div>
        <Notice
          tone="warning"
          title="Naranja Señal con texto claro: 3.3–3.6:1"
          message="Cumple solo para texto grande. Por eso la acción va en Amarillo Sol (6.4:1 con Verde Profundo) y los chips con texto chico van sobre el naranja de interacción (#C04D0D, 4.9:1 con blanco)."
        />
      </div>
    </Chapter>
  );
}
