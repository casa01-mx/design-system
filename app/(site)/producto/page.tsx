import type { Metadata } from "next";
import { Icon } from "@/components/brand/Icon";
import type { IconName } from "@/components/brand/icons";
import { Badge, Bars, Btn, Kpi, Line } from "@/components/apps/kit";
import { ChapterRail } from "@/components/motion/ChapterRail";
import { Reveal } from "@/components/motion/Reveal";
import { Title } from "@/components/motion/Title";
import { Origin } from "@/components/sections/sistema/TokensSection";
import { Chapter } from "@/components/site/Chapter";
import { NextPart } from "@/components/site/NextPart";
import { PartHero } from "@/components/site/PartHero";
import { Button } from "@/components/ui/Button";
import { chapters } from "@/lib/site";
import { estados, producto, tonos, type Tono } from "@/lib/tokens";
import s from "./producto.module.css";

export const metadata: Metadata = { title: "Producto" };

const PRINCIPIOS = [
  ["Poppins y nada más", "Las herramientas no llevan George ni Gatyhare: el gesto de marca es para comunicar, no para operar."],
  ["La marca está en la estructura", "Barra lateral Verde Profundo, acción principal Verde Profundo, activo en Verde Brote y la ruta en el progreso."],
  ["Legible antes que denso", "Mínimo 12 px. Tablas en 13 px con filas de 48 px. Nada de textos de 9 o 10 px."],
  ["Todo tiene dirección", "Cada vista y cada detalle tienen URL: se comparten, se recargan y el «atrás» funciona."],
  ["Un estado, un color", "Un solo mapa estado → tono. Ninguna pantalla elige colores a mano."],
];

const APPS: { href: string; title: string; text: string; icon: IconName; screens: string[] }[] = [
  {
    href: "/apps/crm/",
    title: "CRM",
    text: "Supervisión del flujo con agentes de IA: quién pasó la pre-aprobación, en qué etapa va y qué hizo el agente.",
    icon: "tablero",
    screens: ["Pipeline de 9 etapas", "Detalle con actividad del agente", "Dashboard", "Inventario de aliados", "Entregas y crons", "Equipo y roles"],
  },
  {
    href: "/apps/portal/",
    title: "Portal de clientes",
    text: "La persona ve su ruta, paga su renta por SPEI, sube comprobantes y descarga sus documentos.",
    icon: "hogar",
    screens: ["Inicio con tu ruta", "Mi vivienda y plan de pagos", "Pagos y pendientes", "Documentos", "Configuración"],
  },
  {
    href: "/apps/admin/",
    title: "Portal administrativo",
    text: "Operación de las viviendas: acta de cierre, seguimiento, pagos, contratos y notificaciones.",
    icon: "edificio",
    screens: ["Viviendas y acta de cierre", "Seguimiento operativo", "Pagos", "Contratos y firma", "Notificaciones"],
  },
];

const MEJORAS = [
  ["Encabezado saturado", "Barra lateral con las vistas y una barra superior con búsqueda, avisos y perfil."],
  ["Textos de 9 y 10 px", "Escala con mínimo de 12 px y tabla en 13 px."],
  ["Nada en la URL", "Cada vista y detalle con su dirección."],
  ["Colores escritos a mano", "Tonos centralizados y verificados AA por test."],
  ["Tres tipos de aviso", "Un solo aviso flotante: pastilla Verde Profundo abajo al centro."],
  ["Emojis como estado", "Nodos e insignias con texto; el color nunca va solo."],
];

export default function Producto() {
  return (
    <>
      <ChapterRail chapters={chapters.producto} />
      <PartHero index={3} />

      <Chapter id="principios-producto" n="P1" label="Principios">
        <div className={s.intro}>
          <Title as="h2" size="h2" text="Sobrio por fuera, Casa 01 por [d]entro." />
          <Reveal>
            <p className="lead muted">
              Las herramientas del equipo y de los clientes usan la misma paleta, los mismos íconos y la misma ruta, en un
              tema calmado: se trabaja ocho horas al día con ellas.
            </p>
            <p className={s.origin}>
              <Origin o="propuesta" /> basado en el CRM de Casa 01 y en la plataforma de Toperty
            </p>
          </Reveal>
        </div>
        <ol className={s.principles}>
          {PRINCIPIOS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.06} className={s.principle}>
              <span>0{i + 1}</span>
              <strong>{t}</strong>
              <p className="small">{d}</p>
            </Reveal>
          ))}
        </ol>
      </Chapter>

      <Chapter id="tema" n="P2" label="Tema de producto" theme="white">
        <Title as="h2" size="h2" text="Pocas piezas, bien [a]justadas." className={s.mb} />
        <div className={s.themeGrid}>
          <Reveal className={s.panel}>
            <p className="eyebrow">Tipografía · Poppins</p>
            <div className={s.typeList}>
              {producto.type.map((t) => (
                <div key={t.token} className={s.typeRow}>
                  <span style={{ fontSize: t.size, fontWeight: t.weight, letterSpacing: t.tracking, textTransform: t.token === "app-overline" ? "uppercase" : "none" }}>
                    {t.token === "app-kpi" ? "$4,950,000" : t.name}
                  </span>
                  <code>
                    {t.size}/{t.weight}
                  </code>
                </div>
              ))}
            </div>
            <p className="small">Poppins no tiene cifras tabulares: los números van alineados a la derecha en tablas.</p>
          </Reveal>
          <div className={s.themeSide}>
            <Reveal className={s.panel}>
              <p className="eyebrow">Superficies</p>
              <div className={s.surfaces}>
                {Object.entries(producto.surface).map(([k, hex]) => (
                  <span key={k}>
                    <i style={{ background: hex }} />
                    <strong>{k}</strong>
                    <code>{hex}</code>
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal className={s.panel}>
              <p className="eyebrow">Radios y densidad</p>
              <div className={s.radii}>
                {Object.entries(producto.radius).map(([k, n]) => (
                  <span key={k} style={{ borderRadius: n }}>
                    {k} · {n === 999 ? "pill" : `${n}px`}
                  </span>
                ))}
              </div>
              <p className="small">
                Fila {producto.density.row} px (compacta {producto.density.rowCompact}) · control {producto.density.control} px · barra lateral{" "}
                {producto.density.sidebar} px · barra superior {producto.density.topbar} px.
              </p>
            </Reveal>
            <Reveal className={s.panel}>
              <p className="eyebrow">Botones de producto</p>
              <div className={s.row}>
                <Btn icon="mas">Registrar vivienda</Btn>
                <Btn kind="accent" icon="tarjeta">Pagar renta</Btn>
                <Btn kind="secondary" icon="descarga">Exportar</Btn>
                <Btn kind="ghost">Ver todos</Btn>
              </div>
              <p className="small">Mayúscula inicial y radio 10: el botón píldora en mayúsculas es para piezas de marca.</p>
            </Reveal>
          </div>
        </div>
      </Chapter>

      <Chapter id="estados" n="P3" label="Estados">
        <Title as="h2" size="h2" text="Un estado, un c[o]lor." className={s.mb} />
        <div className={s.tonos}>
          {(Object.keys(tonos) as Tono[]).map((t) => (
            <Reveal key={t} className={s.tono}>
              <Badge tono={t}>{t[0].toUpperCase() + t.slice(1)}</Badge>
              <code>--c01-tono-{t}-*</code>
            </Reveal>
          ))}
        </div>
        <div className={s.groups}>
          {Object.entries(estados).map(([g, map]) => (
            <Reveal key={g} className={s.group}>
              <p className={s.groupTitle}>{g}</p>
              <div className={s.badges}>
                {Object.keys(map).map((e) => (
                  <Badge key={e} grupo={g as keyof typeof estados}>
                    {e}
                  </Badge>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <p className="small">Fuente única: <code>estados</code> y <code>tonos</code> en lib/tokens.ts. Un test verifica que cada tono pase AA.</p>
      </Chapter>

      <Chapter id="graficas" n="P4" label="Gráficas" theme="white">
        <div className={s.intro}>
          <Title as="h2" size="h2" text="Datos que se leen de un vist[a]zo." />
          <Reveal>
            <div className={s.chartPalette}>
              {producto.chart.map((c, i) => (
                <span key={c}>
                  <i style={{ background: c }} />
                  {i + 1}
                </span>
              ))}
            </div>
            <ul className={s.list}>
              <li>Máximo cuatro series; en ese orden.</li>
              <li>Naranja Señal solo para destacar o comparar.</li>
              <li>Grilla punteada y sin ejes verticales; etiquetas en 11 px.</li>
              <li>Cada gráfica lleva su descripción para lector de pantalla.</li>
            </ul>
          </Reveal>
        </div>
        <div className={s.charts}>
          <Reveal className={s.panel}>
            <Kpi label="Solicitudes (30 días)" value="412" icon="documento" trend={{ v: "18 %", up: true }} note="vs. mes anterior" />
          </Reveal>
          <Reveal className={s.panel}>
            <Bars data={[{ label: "Pre-apr.", value: 96, tone: 4 }, { label: "Contact.", value: 71, tone: 4 }, { label: "Docs", value: 29, tone: 4 }, { label: "Aprob.", value: 14, tone: 1 }, { label: "Activos", value: 48, tone: 0 }]} height={180} />
          </Reveal>
          <Reveal className={s.panel}>
            <Line labels={["S45", "S46", "S47", "S48", "S49"]} series={[{ name: "Solicitudes", values: [64, 71, 66, 79, 74] }, { name: "Pre-aprobadas", values: [40, 44, 41, 49, 46] }]} height={180} />
          </Reveal>
        </div>
      </Chapter>

      <Chapter id="apps" n="P5" label="Las tres apps" theme="dark">
        <Title as="h2" size="h2" text="Pruébalas como si fueran [r]eales." className={s.mb} />
        <div className={s.apps}>
          {APPS.map((a, i) => (
            <Reveal key={a.href} delay={i * 0.1} className={s.app}>
              <span className={s.appIcon}>
                <Icon name={a.icon} size={24} />
              </span>
              <h3 className={s.appTitle}>{a.title}</h3>
              <p className="muted">{a.text}</p>
              <ul className={s.screens}>
                {a.screens.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <Button href={a.href} variant="amarillo" size="sm" icon="flecha-diagonal" target="_blank" rel="noopener">
                Abrir
              </Button>
            </Reveal>
          ))}
        </div>
        <p className={s.disclaimer}>Datos ficticios. Las apps no guardan nada.</p>
      </Chapter>

      <Chapter id="aprendizajes" n="P6" label="Qué mejoramos">
        <Title as="h2" size="h2" text="Lo que apr[e]ndimos de Toperty." className={s.mb} />
        <div className={s.lessons}>
          {MEJORAS.map(([a, b], i) => (
            <Reveal key={a} delay={(i % 3) * 0.06} className={s.lesson}>
              <span className={s.before}>
                <Icon name="cerrar" size={14} stroke={2.5} /> {a}
              </span>
              <span className={s.after}>
                <Icon name="check" size={14} stroke={2.5} /> {b}
              </span>
            </Reveal>
          ))}
        </div>
      </Chapter>

      <NextPart index={4} />
    </>
  );
}
