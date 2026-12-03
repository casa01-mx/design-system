import type { Metadata } from "next";
import { Icon } from "@/components/brand/Icon";
import type { IconName } from "@/components/brand/icons";
import { ChapterRail } from "@/components/motion/ChapterRail";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { EnRuta } from "@/components/sections/home/EnRuta";
import { ArchetypeBar, CopyButton, Personality, ValueTable } from "@/components/sections/estrategia/Animated";
import { Chapter } from "@/components/site/Chapter";
import { PartHero } from "@/components/site/PartHero";
import { NextPart } from "@/components/site/NextPart";
import { Node } from "@/components/ui/Node";
import { Pill } from "@/components/ui/Pill";
import { chapters } from "@/lib/site";
import { DATOS } from "@/lib/simulador";
import s from "./estrategia.module.css";

export const metadata: Metadata = { title: "Estrategia" };

const OBJETIVOS = [
  "Hacer fácil de entender un modelo nuevo.",
  "Convertir el acompañamiento en el diferencial.",
  "Transformar la renta en patrimonio.",
  "Ser cercana, transparente y confiable.",
];

const CAMINOS = [
  {
    pill: "Si todavía no tienes enganche",
    title: "Renta con opción a compra",
    rows: [
      ["Para entrar", "Anticipo equivalente a 2 rentas."],
      ["Cada mes", "Renta + prima de opción + abono al precio."],
      ["Al final", "Compras con hipoteca; tus abonos se aplican al precio."],
    ],
  },
  {
    pill: "Si ya tienes el 10 %",
    title: "Financiamiento",
    rows: [
      ["Para entrar", "10 % de enganche; la vivienda se escritura a tu nombre."],
      ["Cada mes", "Intereses + abono a capital."],
      ["Al final", "Refinancias con banco o Infonavit, sujeto a elegibilidad."],
    ],
  },
];

const PERSONAS: { icon: IconName; title: string; intro: string; busca: string; frena: string; mueve: string }[] = [
  {
    icon: "familia",
    title: "Familia con 1 hijo",
    intro: "Quiere echar raíces donde ya construyó su vida: la escuela, el trabajo y su red de apoyo.",
    busca: "Estabilidad, mudarse pronto y un camino claro. Saber cuánto, por cuánto tiempo y qué pasa si algo cambia.",
    frena: "Comprometer el ingreso por décadas y perder lo que ya pagó. Decide despacio y en familia.",
    mueve: "Dejar patrimonio a su hijo. Que su techo no dependa de un arrendador.",
  },
  {
    icon: "pareja",
    title: "Pareja DINK",
    intro: "Dos ingresos, planes compartidos y ganas de construir algo juntos sin renunciar a su estilo de vida.",
    busca: "Flexibilidad, un estilo de vida urbano y aprovechar sus dos sueldos.",
    frena: "Atarse a una deuda larga, depender de dos ingresos y no saber si tendrán hijos.",
    mueve: "Construir patrimonio sin sacrificar el presente; una base segura para lo que venga.",
  },
  {
    icon: "usuario",
    title: "Soltero independiente",
    intro: "Profesional con ingresos estables, listo para tener un espacio propio a su ritmo.",
    busca: "Independencia, practicidad y un proceso simple, sin letra pequeña.",
    frena: "Cargar el pago con un solo ingreso, no calificar y decidir en solitario.",
    mueve: "El orgullo del logro y la libertad de vivir a su manera.",
  },
];

const VOZ = [
  { t: "Cercana", d: "Habla de tú, con calidez, desde el momento de vida de cada persona.", si: "Vive hoy en tu hogar.", no: "Estimado cliente, le informamos…" },
  { t: "Clara", d: "Explica cada paso, pago y requisito con palabras simples.", si: "Entras con un anticipo de 2 rentas.", no: "Esquema de arrendamiento con opción de adquisición." },
  { t: "Confiable", d: "Transparente, sin promesas exageradas. Cada caso se evalúa.", si: "Evaluamos tu caso y te decimos qué camino te conviene.", no: "¡Aprobación garantizada!" },
  { t: "Optimista", d: "En positivo y en presente. Celebra cada avance.", si: "Tu historial no define tu hogar.", no: "¿Te rechazó el banco otra vez?" },
];

const CANALES = [
  ["Anuncios", "Directo"],
  ["Orgánico", "Educativo"],
  ["WhatsApp", "Conversacional"],
  ["Landing y email", "Ordenado"],
  ["Proveedores", "Preciso"],
];

const PALABRAS = [
  ["hogar, vivienda", "casa (fuera del logo)"],
  ["anticipo de 2 rentas", "sin enganche (a secas)"],
  ["evaluamos tu caso", "aprobado, garantizado"],
  ["historial crediticio", "score malo, rechazado"],
  ["acompañamiento", "trámite, gestión"],
];

export default function Estrategia() {
  return (
    <>
      <ChapterRail chapters={chapters.estrategia} />
      <PartHero index={0} />

      {/* 01 · Por qué existe */}
      <Chapter id="por-que" n="01" label="Por qué existe Casa 01">
        <div className={s.why}>
          <div>
            <Title as="h2" size="h1" text="Acortamos la distancia hacia tu ho[g]ar." />
            <Reveal delay={0.3}>
              <p className={`lead ${s.whyLead}`}>
                Casa 01 es un modelo de acceso a vivienda para personas que pueden pagar un hogar, pero a quienes la banca
                todavía no les da crédito porque no tienen el enganche o el historial que pide una hipoteca tradicional.
              </p>
            </Reveal>
          </div>
          <dl className={s.facts}>
            {[
              ["Dónde", `Cinco alcaldías consolidadas de la CDMX: ${DATOS.alcaldias.slice(0, 4).join(", ")} y ${DATOS.alcaldias[4]}.`],
              ["Qué viviendas", "Entrega inmediata o en buen estado*, de $4M a $6M MXN. *Con hasta 3 años de antigüedad."],
              ["Cómo", "El cliente vive en su vivienda desde el primer día y construye patrimonio e historial mes a mes, hasta su hipoteca con banco o Infonavit."],
            ].map(([k, v], i) => (
              <Reveal key={k} delay={0.15 + i * 0.1} className={s.fact}>
                <dt className="eyebrow">{k}</dt>
                <dd>{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal>
          <p className={`eyebrow ${s.subhead}`}>Objetivos de la marca</p>
        </Reveal>
        <ol className={s.objectives}>
          {OBJETIVOS.map((o, i) => (
            <Reveal as="li" key={o} delay={i * 0.08} className={s.objective}>
              <Node n={i + 1} size="sm" />
              <p>{o}</p>
            </Reveal>
          ))}
        </ol>
      </Chapter>

      {/* 01 · Cómo funciona */}
      <Chapter id="como-funciona" n="01" label="Cómo funciona" theme="dark">
        <Title as="h2" size="h2" text={"Dos caminos, un mismo\ndestino: tu ho[g]ar."} className={s.mb} />
        <div className={s.paths}>
          {CAMINOS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.12} className={s.path}>
              <Pill variant="brote" size="sm">
                {c.pill}
              </Pill>
              <h3 className={s.pathTitle}>{c.title}</h3>
              <dl className={s.pathRows}>
                {c.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
        <p className={`small ${s.legal}`}>{DATOS.notaLegal}</p>
      </Chapter>

      {/* 02 · A quién le hablamos */}
      <Chapter id="a-quien" n="02" label="A quién le hablamos">
        <div className={s.audience}>
          <Title as="h2" size="h1" text="Personas que ya se ima[g]inan en su hogar." />
          <div className={s.audienceBody}>
            <Reveal>
              <p className="lead">
                Personas y familias de <strong>30 a 60 años</strong> que hoy pagan renta en la CDMX y quieren dejar de
                pagar sin retorno.
              </p>
            </Reveal>
            <div className={s.data}>
              {[
                ["$50,000", "MXN mensuales comprobables, desde"],
                ["hasta 2", "participantes pueden sumar ingresos"],
                ["5", "alcaldías donde ya viven y no quieren dejar"],
              ].map(([n, t], i) => (
                <Reveal key={n} delay={0.1 + i * 0.1} className={s.datum}>
                  <span className={s.datumN}>{n}</span>
                  <span className="small">{t}</span>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="muted">
                Investigan, comparan y deciden con información, junto con su pareja o su familia. Valoran la estabilidad,
                la claridad y la flexibilidad.
              </p>
            </Reveal>
            <Reveal className={s.pills}>
              {["Nuevo hogar", "Progreso económico", "Mejores espacios", "Inversión patrimonial"].map((p) => (
                <Pill key={p} variant="contorno" size="sm">
                  {p}
                </Pill>
              ))}
            </Reveal>
          </div>
        </div>
      </Chapter>

      {/* 02 · Buyer personas */}
      <Chapter id="personas" n="02" label="Buyer personas" theme="white">
        <Title as="h2" size="h2" text="Tres momentos de vida, una misma m[e]ta." className={s.mb} />
        <div className={s.personas}>
          {PERSONAS.map((p, i) => (
            <Reveal as="article" key={p.title} delay={i * 0.12} className={s.persona}>
              <div className={s.personaHead}>
                <Node n={i + 1} size="sm" />
                <span className={s.personaIcon}>
                  <Icon name={p.icon} size={28} />
                </span>
              </div>
              <h3 className={s.personaTitle}>{p.title}</h3>
              <p className={s.personaIntro}>{p.intro}</p>
              <dl className={s.personaRows}>
                <dt>Busca</dt>
                <dd>{p.busca}</dd>
                <dt>Le frena</dt>
                <dd>{p.frena}</dd>
                <dt>Le mueve</dt>
                <dd>{p.mueve}</dd>
              </dl>
            </Reveal>
          ))}
        </div>
      </Chapter>

      {/* 03 · Propuesta de valor */}
      <Chapter id="propuesta" n="03" label="Propuesta de valor" theme="dark">
        <Title as="h2" size="h1" text={"Te mudas hoy\ny lle[g]as al banco listo."} className={s.mb} />
        <ValueTable />
      </Chapter>

      {/* 04 · Arquetipo y personalidad */}
      <Chapter id="arquetipo" n="04" label="Arquetipo y personalidad">
        <div className={s.arch}>
          <div>
            <Title as="h2" size="h2" text={"Cercana\ny aspi[r]acional."} className={s.mbSm} />
            <Reveal>
              <ArchetypeBar />
            </Reveal>
            <div className={s.archText}>
              <Reveal>
                <p>
                  <strong>Explorador.</strong> Casa 01 es para quienes se atreven a hacerlo a su manera: con
                  flexibilidad, a su ritmo y fuera de las rutas tradicionales. Abre opciones donde el sistema ofrece una
                  sola.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  <strong>Creador.</strong> Reinventa el camino a la propiedad con un modelo que une lo mejor de rentar y
                  de comprar. Imagina soluciones donde otros solo ven requisitos.
                </p>
              </Reveal>
            </div>
            <div className={s.archIn}>
              <Reveal>
                <p className="eyebrow">Explorador en la marca</p>
                <p className="small">La ruta · Verde Brote y Naranja Señal · «tu camino», «a tu ritmo»</p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="eyebrow">Creador en la marca</p>
                <p className="small">La letra en Gatyhare · Amarillo Sol · «otra forma»</p>
              </Reveal>
            </div>
          </div>
          <Reveal className={s.personality} delay={0.15}>
            <p className={s.personalityTitle}>Personalidad</p>
            <Personality />
            <p className="small">
              Cercana y aspiracional: muy amigable e innovadora, equilibrada entre juguetona y seria, y un paso más
              premium que masiva.
            </p>
          </Reveal>
        </div>
      </Chapter>

      {/* 05 · En ruta */}
      <EnRuta id="en-ruta" />

      {/* 05 · Manifiesto */}
      <Chapter id="manifiesto" n="05" label="Manifiesto">
        <div className={s.manifesto}>
          <Title as="h2" size="h2" text="Es la versión de su vida que siempre ima[g]inan." />
          <div className={s.manifestoText}>
            <Reveal>
              <p>
                Casa 01 es para quienes ya se imaginan en su hogar. En la mesa donde desayunan los domingos, en la
                recámara que pintarán a su gusto, en la colonia donde sus hijos crecerán con los mismos amigos de
                siempre. Son personas que han trabajado por su lugar en la ciudad y están listas para que ese lugar sea
                suyo.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Casa 01 hace que ese momento llegue antes. Abre un camino propio: se mudan desde el primer día y cada mes
                construyen el patrimonio, el historial y la tranquilidad de saber que lo que pagan es su propia vivienda.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Porque tener un hogar propio no es solo un logro financiero. Es la versión de su vida que siempre
                imaginan, y hoy puede empezar.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <span className={s.signature}>Casa 01, tu nueva dirección.</span>
            </Reveal>
          </div>
        </div>
      </Chapter>

      {/* 06 · Voz y tono */}
      <Chapter id="voz" n="06" label="Voz y tono" theme="white">
        <div className={s.voiceHead}>
          <Title as="h2" size="h2" text="Hablamos como alguien que conoce el ca[m]ino." />
          <Reveal delay={0.2}>
            <p className="muted">
              La voz es lo que decimos y no cambia. El tono es cómo lo decimos y se ajusta al canal.
            </p>
            <ul className={s.channels}>
              {CANALES.map(([c, t]) => (
                <li key={c}>
                  <span>{c}</span>
                  <span className={s.channelTone}>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className={s.voice}>
          {VOZ.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.08} className={s.voiceCard}>
              <h3 className={s.voiceTitle}>{v.t}</h3>
              <p className={s.voiceDesc}>{v.d}</p>
              <div className={s.yes}>
                <span className={s.tag}>
                  <Icon name="check" size={14} stroke={2.5} /> Así sí
                </span>
                <p>«{v.si}»</p>
              </div>
              <div className={s.no}>
                <span className={s.tag}>
                  <Icon name="cerrar" size={14} stroke={2.5} /> Así no
                </span>
                <p>«{v.no}»</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Chapter>

      {/* 07 · Lenguaje y datos vigentes */}
      <Chapter id="lenguaje" n="07" label="Lenguaje y datos vigentes" theme="dark">
        <div className={s.lang}>
          <div>
            <Title as="h2" size="h2" text={"«Casa» solo\nvive en el lo[g]o."} className={s.mbSm} />
            <Reveal>
              <p className="muted">
                En titulares, textos y botones decimos hogar o vivienda. Cuando nombramos alcaldías, van las cinco. Sin
                emojis dentro del diseño.
              </p>
            </Reveal>
            <Reveal className={s.words}>
              <div className={s.wordsHead}>
                <span>Decimos</span>
                <span>Evitamos</span>
              </div>
              {PALABRAS.map(([y, n]) => (
                <div key={y} className={s.wordsRow}>
                  <span>{y}</span>
                  <span className={s.avoid}>{n}</span>
                </div>
              ))}
            </Reveal>
          </div>
          <div>
            <Reveal>
              <p className="eyebrow">Datos vigentes</p>
              <ul className={s.datos}>
                <li>
                  Ingresos desde <strong>$50,000 MXN mensuales</strong>, de una persona o sumados entre hasta{" "}
                  <strong>2 participantes</strong>.
                </li>
                <li>
                  Viviendas de <strong>$4M a $6M MXN</strong>, de entrega inmediata o en buen estado*.
                </li>
                <li>
                  <strong>Alcaldías:</strong> {DATOS.alcaldias.slice(0, 4).join(", ")} y {DATOS.alcaldias[4]}.
                </li>
                <li>Infonavit: puede ser una opción al final, sujeto a elegibilidad.</li>
              </ul>
            </Reveal>
            <Reveal className={s.legalBox} delay={0.1}>
              <p className="eyebrow">Nota legal para pauta</p>
              <p>{DATOS.notaLegal}</p>
              <CopyButton text={DATOS.notaLegal} label="Copiar nota" />
            </Reveal>
          </div>
        </div>
      </Chapter>

      <NextPart index={1} />
    </>
  );
}
