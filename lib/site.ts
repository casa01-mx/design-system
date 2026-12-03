import type { Chapter } from "@/components/motion/ChapterRail";

export const SITE = {
  name: "Casa 01",
  title: "Casa 01 · Manual de marca y sistema de diseño",
  brandbookVersion: "1.0",
  systemVersion: "3.0",
  updated: "Diciembre 2026",
};

export interface Part {
  n: string;
  href: string;
  label: string;
  /** Título con la letra intervenida marcada entre corchetes. */
  title: string;
  summary: string;
}

export const parts: Part[] = [
  {
    n: "I",
    href: "/estrategia/",
    label: "Estrategia",
    title: "Est[r]ategia",
    summary: "Quiénes somos, a quién le hablamos y cómo lo decimos. Todo lo visual parte de aquí.",
  },
  {
    n: "II",
    href: "/identidad/",
    label: "Identidad",
    title: "I[d]entidad visual",
    summary: "Logo, color, tipografía y la ruta: las piezas con las que se construye cada aplicación.",
  },
  {
    n: "III",
    href: "/sistema/",
    label: "Sistema",
    title: "Sistema de [d]iseño",
    summary: "Tokens, componentes, iconografía y movimiento para llevar la marca a producto.",
  },
  {
    n: "IV",
    href: "/producto/",
    label: "Producto",
    title: "P[r]oducto",
    summary: "CRM y portales: un tema sobrio para las herramientas del equipo y de los clientes.",
  },
  {
    n: "V",
    href: "/recursos/",
    label: "Recursos",
    title: "Rec[u]rsos",
    summary: "Todo lo que necesitas para producir piezas de Casa 01, listo para descargar.",
  },
];

export const chapters: Record<"estrategia" | "identidad" | "sistema" | "producto" | "recursos", Chapter[]> = {
  estrategia: [
    { id: "por-que", n: "01", label: "Por qué existe" },
    { id: "a-quien", n: "02", label: "A quién le hablamos" },
    { id: "propuesta", n: "03", label: "Propuesta de valor" },
    { id: "arquetipo", n: "04", label: "Arquetipo" },
    { id: "en-ruta", n: "05", label: "En ruta" },
    { id: "voz", n: "06", label: "Voz y tono" },
    { id: "lenguaje", n: "07", label: "Lenguaje y datos" },
  ],
  identidad: [
    { id: "logo", n: "08", label: "Logo" },
    { id: "isotipo", n: "09", label: "Isotipo" },
    { id: "color", n: "10", label: "Color" },
    { id: "tipografia", n: "11", label: "Tipografía" },
    { id: "la-ruta", n: "12", label: "La ruta" },
    { id: "fotografia", n: "13", label: "Fotografía" },
    { id: "diagramacion", n: "14", label: "Diagramación" },
    { id: "aplicaciones", n: "16", label: "Aplicaciones" },
    { id: "no-hacemos", n: "17", label: "Lo que no hacemos" },
  ],
  sistema: [
    { id: "principios", n: "S1", label: "Principios" },
    { id: "tokens", n: "S2", label: "Tokens" },
    { id: "componentes", n: "S3", label: "Componentes" },
    { id: "formularios", n: "S4", label: "Formularios" },
    { id: "iconografia", n: "S5", label: "Iconografía" },
    { id: "movimiento", n: "S6", label: "Movimiento" },
    { id: "en-producto", n: "S7", label: "En producto" },
  ],
  producto: [
    { id: "principios-producto", n: "P1", label: "Principios" },
    { id: "tema", n: "P2", label: "Tema de producto" },
    { id: "estados", n: "P3", label: "Estados" },
    { id: "graficas", n: "P4", label: "Gráficas" },
    { id: "apps", n: "P5", label: "Las tres apps" },
    { id: "aprendizajes", n: "P6", label: "Qué mejoramos" },
  ],
  recursos: [
    { id: "kit", n: "18", label: "Kit de descargas" },
    { id: "tokens-codigo", n: "19", label: "Tokens en código" },
  ],
};
