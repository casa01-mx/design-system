/**
 * Tokens de Casa 01: fuente única de verdad.
 * scripts/build-tokens.mjs genera a partir de aquí styles/tokens.css y los
 * entregables de public/tokens (CSS, preset de Tailwind v4 y JSON).
 *
 * `origen: "brandbook"` = definido en el manual de marca v1.0.
 * `origen: "propuesta"` = extensión del sistema de diseño, pendiente de aprobación.
 *
 * v3.1 (10 dic 2026): con la landing aprobada por la gerencia, la acción pasa a Amarillo Sol
 * y Naranja Señal queda como señal (antetítulos, chips y la ruta sobre claro).
 */
import type { Level } from "./contrast.ts";

export type Origen = "brandbook" | "propuesta";

export interface BrandColor {
  token: string;
  name: string;
  hex: string;
  rgb: [number, number, number];
  cmyk: [number, number, number, number];
  role: string;
  share: number;
}

export const palette: BrandColor[] = [
  {
    token: "verde-profundo",
    name: "Verde Profundo",
    hex: "#0E4C4B",
    rgb: [14, 76, 75],
    cmyk: [93, 36, 55, 57],
    role: "Principal y dominante. Confianza, solidez y dirección.",
    share: 55,
  },
  {
    token: "crema",
    name: "Crema",
    hex: "#F4F4F4",
    rgb: [244, 244, 244],
    cmyk: [5, 4, 4, 0],
    role: "El claro de la marca: calma y espacio.",
    share: 30,
  },
  {
    token: "verde-brote",
    name: "Verde Brote",
    hex: "#AAC655",
    rgb: [170, 198, 85],
    cmyk: [43, 6, 82, 0],
    role: "Avance: cada etapa cumplida en la ruta.",
    share: 8,
  },
  {
    token: "naranja-senal",
    name: "Naranja Señal",
    hex: "#E45C10",
    rgb: [228, 92, 16],
    cmyk: [0, 73, 100, 6],
    role: "Señal: antetítulos, chips de valor, cifras y la ruta sobre fondo claro.",
    share: 5,
  },
  {
    token: "amarillo-sol",
    name: "Amarillo Sol",
    hex: "#FACD4C",
    rgb: [250, 205, 76],
    cmyk: [6, 20, 80, 0],
    role: "Acción: los botones de llamado a la acción, sobre cualquier fondo. Sobre Verde Profundo también resalta cifras y nodos.",
    share: 2,
  },
];

export const hex = Object.fromEntries(palette.map((c) => [c.token, c.hex])) as Record<
  "verde-profundo" | "crema" | "verde-brote" | "naranja-senal" | "amarillo-sol",
  string
>;

/** Neutros (propuesta): Verde Profundo mezclado sobre Crema. 800 = Verde Profundo. */
export const neutrals = {
  "0": "#FFFFFF",
  "50": "#EDEFEF",
  "100": "#E4E8E8",
  "200": "#D4DCDC",
  "300": "#B4C5C5",
  "400": "#8DA8A8",
  "500": "#6A8F8F",
  "600": "#457474",
  "700": "#316564",
  "800": "#0E4C4B",
  "900": "#0A3534",
} as const;

export interface StateColor {
  name: string;
  /** Color del indicador (ícono, borde, punto). */
  fill: string;
  /** Color del texto del mensaje. */
  ink: string;
  /** Fondo suave del aviso. */
  soft: string;
  note: string;
}

/** Estados (propuesta). El único color nuevo es el naranja de error. */
export const states: Record<"success" | "warning" | "error" | "info", StateColor> = {
  success: {
    name: "Éxito",
    fill: "#AAC655",
    ink: "#0E4C4B",
    soft: "#EEF4DD",
    note: "Verde Brote como indicador; el texto va en Verde Profundo.",
  },
  warning: {
    name: "Aviso",
    fill: "#FACD4C",
    ink: "#0E4C4B",
    soft: "#FEF5DB",
    note: "Amarillo Sol como indicador; el texto va en Verde Profundo.",
  },
  error: {
    name: "Error",
    fill: "#B64A0D",
    ink: "#B64A0D",
    soft: "#FCEBE2",
    note: "Naranja Señal oscurecido 20 % para llegar a AA. Siempre con ícono y texto.",
  },
  info: {
    name: "Información",
    fill: "#0E4C4B",
    ink: "#0E4C4B",
    soft: "#E4E8E8",
    note: "Verde Profundo sobre neutro 100.",
  },
};

/** Variantes de interacción (propuesta). */
export const interaction = {
  "verde-profundo-hover": "#0B3E3E",
  "verde-brote-hover": "#99B24C",
  "naranja-senal-hover": "#C04D0D",
  "amarillo-sol-hover": "#E6BD46",
  focus: "#E45C10",
} as const;

export interface Pair {
  label: string;
  fg: string;
  bg: string;
  level: Level;
  origen: Origen;
}

export const pairs: Pair[] = [
  { label: "Crema sobre Verde Profundo", fg: "#F4F4F4", bg: "#0E4C4B", level: "AAA", origen: "brandbook" },
  { label: "Verde Brote sobre Verde Profundo", fg: "#AAC655", bg: "#0E4C4B", level: "AA", origen: "brandbook" },
  { label: "Crema sobre Naranja Señal", fg: "#F4F4F4", bg: "#E45C10", level: "AA grande", origen: "brandbook" },
  { label: "Verde Profundo sobre Crema", fg: "#0E4C4B", bg: "#F4F4F4", level: "AAA", origen: "brandbook" },
  { label: "Verde Profundo sobre Verde Brote", fg: "#0E4C4B", bg: "#AAC655", level: "AA", origen: "brandbook" },
  { label: "Verde Profundo sobre Amarillo Sol", fg: "#0E4C4B", bg: "#FACD4C", level: "AA", origen: "brandbook" },
  { label: "Verde Profundo sobre blanco", fg: "#0E4C4B", bg: "#FFFFFF", level: "AAA", origen: "propuesta" },
  { label: "Naranja Señal sobre Crema", fg: "#E45C10", bg: "#F4F4F4", level: "AA grande", origen: "propuesta" },
  { label: "Blanco sobre Naranja Señal", fg: "#FFFFFF", bg: "#E45C10", level: "AA grande", origen: "propuesta" },
  { label: "Blanco sobre Naranja Señal de interacción (chips con texto chico)", fg: "#FFFFFF", bg: "#C04D0D", level: "AA", origen: "propuesta" },
  { label: "Amarillo Sol sobre Verde Profundo", fg: "#FACD4C", bg: "#0E4C4B", level: "AA", origen: "propuesta" },
  { label: "Neutro 600 sobre Crema", fg: neutrals["600"], bg: "#F4F4F4", level: "AA", origen: "propuesta" },
  { label: "Neutro 700 sobre Crema", fg: neutrals["700"], bg: "#F4F4F4", level: "AA", origen: "propuesta" },
  { label: "Error sobre Crema", fg: states.error.ink, bg: "#F4F4F4", level: "AA", origen: "propuesta" },
  { label: "Error sobre su fondo suave", fg: states.error.ink, bg: states.error.soft, level: "AA", origen: "propuesta" },
  { label: "Verde Brote sobre Neutro 900", fg: "#AAC655", bg: neutrals["900"], level: "AA", origen: "propuesta" },
];

export const fonts = {
  display: {
    name: "George Sans Geometric",
    use: "Títulos. SemiBold Italic, tracking −50, en minúsculas salvo nombres propios.",
  },
  accent: {
    name: "Gatyhare",
    use: "Una sola letra por título, en la palabra emocional y de trazo redondo: r, a, o, e, d, p.",
  },
  text: {
    name: "Poppins",
    use: "Todo lo demás: antetítulos SemiBold, píldoras Medium, apoyo Regular, botones Bold.",
  },
} as const;

export interface TypeStyle {
  token: string;
  name: string;
  family: "display" | "text";
  weight: number;
  /** Tamaño web del brandbook o propuesta, en px. */
  size: number;
  /** Tamaño en social (brandbook), en px. */
  social?: number;
  lineHeight: number;
  tracking: string;
  uppercase?: boolean;
  origen: Origen;
}

export const typeScale: TypeStyle[] = [
  { token: "display", name: "Display (sitio)", family: "display", weight: 600, size: 120, lineHeight: 0.92, tracking: "-0.05em", origen: "propuesta" },
  { token: "title", name: "Título", family: "display", weight: 600, size: 64, social: 130, lineHeight: 0.98, tracking: "-0.05em", origen: "brandbook" },
  { token: "highlight", name: "Destacado", family: "display", weight: 600, size: 40, social: 80, lineHeight: 1.05, tracking: "-0.04em", origen: "brandbook" },
  { token: "subtitle", name: "Subtítulo", family: "display", weight: 600, size: 28, lineHeight: 1.15, tracking: "-0.03em", origen: "propuesta" },
  { token: "lead", name: "Entrada", family: "text", weight: 300, size: 22, lineHeight: 1.5, tracking: "0", origen: "propuesta" },
  { token: "body", name: "Apoyo / cuerpo", family: "text", weight: 400, size: 16, social: 28, lineHeight: 1.6, tracking: "0.02em", origen: "brandbook" },
  { token: "small", name: "Nota", family: "text", weight: 400, size: 13, lineHeight: 1.5, tracking: "0.02em", origen: "propuesta" },
  { token: "eyebrow", name: "Antetítulo", family: "text", weight: 600, size: 16, social: 32, lineHeight: 1.2, tracking: "0.2em", uppercase: true, origen: "brandbook" },
  { token: "label", name: "Antetítulo de interfaz", family: "text", weight: 600, size: 13, lineHeight: 1.3, tracking: "0.25em", uppercase: true, origen: "propuesta" },
  { token: "pill", name: "Píldora", family: "text", weight: 500, size: 14, lineHeight: 1.2, tracking: "0.03em", origen: "brandbook" },
  { token: "button", name: "Botón", family: "text", weight: 700, size: 16, social: 34, lineHeight: 1, tracking: "0.2em", uppercase: true, origen: "brandbook" },
];

/** Espaciado: múltiplos de 8 (brandbook) + 4 y 128/160 para interfaz y secciones (propuesta). */
export const space = [4, 8, 16, 24, 32, 48, 64, 96, 128, 160] as const;

export const radius = {
  tile: 16,
  card: 24,
  photo: 40,
  pill: 999,
} as const;

/** La ruta en web: grosor constante y nodo de 6 veces el grosor (brandbook). */
export const ruta = {
  stroke: 4,
  node: 24,
  maxNodes: 5,
} as const;

export const motion = {
  ease: {
    out: { value: "cubic-bezier(0.22, 1, 0.36, 1)", use: "Entradas: títulos, tarjetas, paneles." },
    ruta: { value: "cubic-bezier(0.65, 0, 0.35, 1)", use: "La ruta y las transiciones entre páginas." },
    in: { value: "cubic-bezier(0.55, 0, 1, 0.45)", use: "Salidas breves: cierres de modal y avisos." },
  },
  duration: {
    instant: { ms: 160, use: "Hover, foco, toggles." },
    fast: { ms: 240, use: "Menús, tooltips, cambios de estado." },
    base: { ms: 400, use: "Tarjetas, modales, avisos." },
    slow: { ms: 700, use: "Títulos y revelados por scroll." },
    ruta: { ms: 1200, use: "Trazo de la ruta y transición de página." },
  },
} as const;

export const layout = {
  maxWidth: 1440,
  columns: { desktop: 12, mobile: 4 },
  gutter: { desktop: 32, mobile: 16 },
  margin: { desktop: 96, mobile: 20 },
} as const;

/* ── Producto interno (CRM, portales): tema sobrio · propuesta ─────────── */

/**
 * Apps internas y portales: solo Poppins (sin George ni Gatyhare), color de
 * marca en la estructura (barra lateral, acción principal, estados) y
 * densidad media. Poppins no trae cifras tabulares: los números van
 * alineados a la derecha.
 */
export const producto = {
  type: [
    { token: "app-page", name: "Título de página", size: 24, weight: 600, lineHeight: 1.25, tracking: "-0.01em" },
    { token: "app-section", name: "Título de sección", size: 18, weight: 600, lineHeight: 1.3, tracking: "-0.005em" },
    { token: "app-kpi", name: "Cifra de KPI", size: 28, weight: 600, lineHeight: 1.1, tracking: "-0.02em" },
    { token: "app-body", name: "Cuerpo", size: 14, weight: 400, lineHeight: 1.5, tracking: "0" },
    { token: "app-table", name: "Tabla", size: 13, weight: 400, lineHeight: 1.4, tracking: "0" },
    { token: "app-label", name: "Etiqueta", size: 12, weight: 500, lineHeight: 1.3, tracking: "0.01em" },
    { token: "app-overline", name: "Sobretítulo", size: 11, weight: 600, lineHeight: 1.2, tracking: "0.12em" },
  ],
  radius: { control: 10, card: 16, panel: 20, pill: 999 },
  surface: {
    app: "#F4F4F4",
    card: "#FFFFFF",
    sunken: "#EDEFEF",
    sidebar: "#0E4C4B",
    border: "#E4E8E8",
    borderStrong: "#D4DCDC",
  },
  density: { row: 48, rowCompact: 40, control: 36, controlLg: 44, sidebar: 248, topbar: 60 },
  /** Series de gráficas, en este orden. Máximo cuatro por gráfica. */
  chart: ["#0E4C4B", "#AAC655", "#E45C10", "#FACD4C", "#6A8F8F", "#B4C5C5"],
} as const;

export type Tono = "neutro" | "info" | "espera" | "exito" | "fuerte" | "error";

/** Tonos de insignia: fondo suave + texto oscuro + punto. «fuerte» es sólido. */
export const tonos: Record<Tono, { bg: string; fg: string; dot: string }> = {
  neutro: { bg: "#E4E8E8", fg: "#316564", dot: "#8DA8A8" },
  info: { bg: "#DCE9E8", fg: "#0E4C4B", dot: "#0E4C4B" },
  espera: { bg: "#FEF5DB", fg: "#0E4C4B", dot: "#E6BD46" },
  exito: { bg: "#EEF4DD", fg: "#0E4C4B", dot: "#AAC655" },
  fuerte: { bg: "#0E4C4B", fg: "#F4F4F4", dot: "#AAC655" },
  error: { bg: "#FCEBE2", fg: "#B64A0D", dot: "#B64A0D" },
};

/** Mapa único estado → tono. Ninguna pantalla elige colores a mano. */
export const estados: Record<string, Record<string, Tono>> = {
  "Pipeline (CRM)": {
    "Pre-aprobado": "neutro",
    Contactado: "info",
    Visita: "info",
    Documentos: "espera",
    "Estudio de crédito": "espera",
    Aprobado: "exito",
    Firma: "exito",
    "Inmueble entregado": "exito",
    "Cliente activo": "fuerte",
    "Error en número": "error",
  },
  Pagos: { Pendiente: "espera", Pagado: "exito", Fallido: "error", Expirado: "neutro" },
  Obligaciones: {
    "Al día": "exito",
    "En revisión": "info",
    "Por vencer": "espera",
    Vencida: "error",
    "Con inconsistencia": "error",
    "Sin fecha": "neutro",
  },
  Seguimiento: { Hecho: "exito", Falta: "error", "Pago a plazos": "espera", "No aplica": "neutro" },
  Firma: { Firmado: "fuerte", "Pendiente de firma": "espera", "Falta firma Casa 01": "espera", Rechazado: "error", Vencido: "neutro" },
  Inventario: { Disponible: "exito", Apartado: "espera", Vendido: "neutro" },
};
