// Extrae viewBox y trazos de los SVG oficiales a components/brand/paths.ts
// para dibujarlos inline con currentColor. Uso: node scripts/brand-paths.mjs
import { readFileSync, writeFileSync } from "node:fs";
const A = "new-brand/Brandbook-Casa01-HTML/assets";
const files = {
  logo: `${A}/logo/casa01-logo-verde-profundo.svg`,
  logoSolo: `${A}/logo/casa01-logo-verde-profundo-sin-descriptor.svg`,
  isotipo: `${A}/isotipo/casa01-isotipo-verde-profundo.svg`,
  arco: `${A}/ruta/casa01-recurso-arco-verde-brote.svg`,
};
const out = {};
for (const [k, f] of Object.entries(files)) {
  const s = readFileSync(f, "utf8");
  const viewBox = s.match(/viewBox="([^"]+)"/)[1];
  const paths = [...s.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1]);
  out[k] = { viewBox, paths };
}
// Silueta del isotipo: solo el contorno exterior (el subtrazo más grande), sin el «01».
{
  const subs = out.isotipo.paths[0].split(/(?=M)/).filter(Boolean);
  const area = (d) => {
    const n = (d.match(/-?\d+\.?\d*/g) ?? []).map(Number);
    const xs = n.filter((_, i) => i % 2 === 0);
    const ys = n.filter((_, i) => i % 2 === 1);
    return (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys));
  };
  const outer = subs.reduce((a, b) => (area(b) > area(a) ? b : a));
  out.silueta = { viewBox: out.isotipo.viewBox, paths: [outer] };
}
writeFileSync(
  "components/brand/paths.ts",
  `// Generado por scripts/brand-paths.mjs desde los SVG oficiales. No editar a mano.\nexport const brandPaths = ${JSON.stringify(out)} as const;\n`,
);
for (const [k, v] of Object.entries(out)) console.log(k, v.viewBox, v.paths.map((p) => p.length));
