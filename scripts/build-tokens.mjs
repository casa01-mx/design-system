// Genera los tokens de Casa 01 a partir de lib/tokens.ts.
//   styles/tokens.css                 → lo consume el sitio
//   public/tokens/casa01.css          → variables CSS para cualquier repo
//   public/tokens/casa01.tailwind.css → preset de Tailwind v4 (@theme)
//   public/tokens/tokens.json         → para herramientas (Figma Tokens, Style Dictionary…)
// Node ≥ 22.18 importa .ts directamente (type stripping).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as t from "../lib/tokens.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const version = JSON.parse(
  await import("node:fs").then((fs) => fs.readFileSync(resolve(root, "package.json"), "utf8")),
).version;

const FAMILY = {
  display: '"George Sans Geometric", "Poppins", sans-serif',
  accent: '"Gatyhare", "George Sans Geometric", sans-serif',
  text: '"Poppins", system-ui, sans-serif',
};

function cssVars() {
  const v = [];
  const add = (name, value, comment) => v.push(`  --c01-${name}: ${value};${comment ? ` /* ${comment} */` : ""}`);

  v.push("  /* Paleta · brandbook */");
  for (const c of t.palette) add(c.token, c.hex, `${c.share} %`);
  add("blanco", "#FFFFFF", "tarjetas sobre Crema");

  v.push("", "  /* Neutros · propuesta (Verde Profundo sobre Crema) */");
  for (const [k, hex] of Object.entries(t.neutrals)) add(`neutral-${k}`, hex);

  v.push("", "  /* Estados · propuesta */");
  for (const [k, s] of Object.entries(t.states)) {
    add(k, s.fill);
    add(`${k}-ink`, s.ink);
    add(`${k}-soft`, s.soft);
  }

  v.push("", "  /* Interacción · propuesta */");
  for (const [k, hex] of Object.entries(t.interaction)) add(k, hex);

  v.push("", "  /* Tipografía */");
  add("font-display", FAMILY.display);
  add("font-accent", FAMILY.accent);
  add("font-text", FAMILY.text);
  for (const s of t.typeScale) {
    add(`text-${s.token}`, `${s.size}px`, s.name);
    add(`text-${s.token}-leading`, String(s.lineHeight));
    add(`text-${s.token}-tracking`, s.tracking);
    add(`text-${s.token}-weight`, String(s.weight));
  }

  v.push("", "  /* Espacio, radios y ruta */");
  for (const n of t.space) add(`space-${n}`, `${n}px`);
  for (const [k, n] of Object.entries(t.radius)) add(`radius-${k}`, `${n}px`);
  add("ruta-stroke", `${t.ruta.stroke}px`);
  add("ruta-node", `${t.ruta.node}px`);

  v.push("", "  /* Producto interno · propuesta */");
  for (const s of t.producto.type) {
    add(`text-${s.token}`, `${s.size}px`, s.name);
    add(`text-${s.token}-weight`, String(s.weight));
  }
  for (const [k, n] of Object.entries(t.producto.radius)) add(`app-radius-${k}`, `${n}px`);
  for (const [k, hex] of Object.entries(t.producto.surface)) add(`app-${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}`, hex);
  t.producto.chart.forEach((hex, i) => add(`chart-${i + 1}`, hex));
  for (const [k, c] of Object.entries(t.tonos)) {
    add(`tono-${k}-bg`, c.bg);
    add(`tono-${k}-fg`, c.fg);
    add(`tono-${k}-dot`, c.dot);
  }

  v.push("", "  /* Movimiento */");
  for (const [k, e] of Object.entries(t.motion.ease)) add(`ease-${k}`, e.value);
  for (const [k, d] of Object.entries(t.motion.duration)) add(`duration-${k}`, `${d.ms}ms`);

  return v.join("\n");
}

const header = (what) =>
  `/* Casa 01 · ${what} · v${version}\n * Generado desde lib/tokens.ts. No editar a mano.\n * Tipografías: George Sans Geometric, Gatyhare y Poppins (cárgalas con @font-face).\n */\n`;

const css = `${header("Tokens CSS")}:root {\n${cssVars()}\n}\n`;

function tailwind() {
  const v = [];
  const add = (name, value) => v.push(`  --${name}: ${value};`);
  for (const c of t.palette) add(`color-${c.token}`, c.hex);
  add("color-blanco", "#FFFFFF");
  for (const [k, hex] of Object.entries(t.neutrals)) add(`color-neutral-${k}`, hex);
  for (const [k, s] of Object.entries(t.states)) {
    add(`color-${k}`, s.fill);
    add(`color-${k}-ink`, s.ink);
    add(`color-${k}-soft`, s.soft);
  }
  add("font-display", FAMILY.display);
  add("font-accent", FAMILY.accent);
  add("font-sans", FAMILY.text);
  for (const s of t.typeScale) {
    add(`text-${s.token}`, `${s.size / 16}rem`);
    add(`text-${s.token}--line-height`, String(s.lineHeight));
    add(`text-${s.token}--letter-spacing`, s.tracking);
    add(`text-${s.token}--font-weight`, String(s.weight));
  }
  for (const [k, n] of Object.entries(t.radius)) add(`radius-${k}`, `${n}px`);
  for (const [k, e] of Object.entries(t.motion.ease)) add(`ease-${k === "out" ? "c01-out" : k}`, e.value);
  return `${header("Preset Tailwind v4")}/* Uso: @import "tailwindcss"; @import "./casa01.tailwind.css"; */\n@theme {\n${v.join("\n")}\n}\n`;
}

const json = {
  name: "Casa 01",
  version,
  palette: t.palette,
  neutrals: t.neutrals,
  states: t.states,
  interaction: t.interaction,
  fonts: t.fonts,
  typeScale: t.typeScale,
  space: t.space,
  radius: t.radius,
  ruta: t.ruta,
  motion: t.motion,
  layout: t.layout,
  contrastPairs: t.pairs,
  producto: t.producto,
  tonos: t.tonos,
  estados: t.estados,
};

const write = (rel, content) => {
  const p = resolve(root, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
  console.log(`tokens → ${rel}`);
};

write("styles/tokens.css", css);
write("public/tokens/casa01.css", css);
write("public/tokens/casa01.tailwind.css", tailwind());
write("public/tokens/tokens.json", `${JSON.stringify(json, null, 2)}\n`);
