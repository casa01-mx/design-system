import { test } from "node:test";
import assert from "node:assert/strict";
import { contrastRatio, meetsLevel } from "../lib/contrast.ts";
import { pairs, palette, neutrals, states } from "../lib/tokens.ts";

test("contrastRatio coincide con WCAG en casos conocidos", () => {
  assert.equal(contrastRatio("#000000", "#FFFFFF").toFixed(2), "21.00");
  assert.equal(contrastRatio("#FFFFFF", "#FFFFFF").toFixed(2), "1.00");
  // Valores publicados en el brandbook (pág. 22)
  assert.equal(contrastRatio("#F4F4F4", "#0E4C4B").toFixed(1), "8.9");
  assert.equal(contrastRatio("#AAC655", "#0E4C4B").toFixed(1), "5.1");
});

test("meetsLevel usa 4.5 para AA y 3 para AA grande", () => {
  assert.equal(meetsLevel(4.5, "AA"), true);
  assert.equal(meetsLevel(4.49, "AA"), false);
  assert.equal(meetsLevel(3.0, "AA grande"), true);
  assert.equal(meetsLevel(7.0, "AAA"), true);
});

test("cada pareja documentada cumple el nivel que declara", () => {
  assert.ok(pairs.length >= 10);
  for (const p of pairs) {
    const ratio = contrastRatio(p.fg, p.bg);
    assert.ok(meetsLevel(ratio, p.level), `${p.label}: ${ratio.toFixed(2)} no cumple ${p.level}`);
  }
});

test("la paleta respeta los valores del brandbook", () => {
  const hex = Object.fromEntries(palette.map((c) => [c.token, c.hex]));
  assert.deepEqual(hex, {
    "verde-profundo": "#0E4C4B",
    "verde-brote": "#AAC655",
    "naranja-senal": "#E45C10",
    "amarillo-sol": "#FACD4C",
    crema: "#F4F4F4",
  });
  assert.equal(palette.reduce((s, c) => s + c.share, 0), 100);
});

test("el texto secundario y los estados son legibles sobre Crema y blanco", () => {
  for (const bg of ["#F4F4F4", "#FFFFFF"]) {
    assert.ok(contrastRatio(neutrals["600"], bg) >= 4.5, `neutral-600 sobre ${bg}`);
    assert.ok(contrastRatio(states.error.ink, bg) >= 4.5, `error sobre ${bg}`);
    assert.ok(contrastRatio(states.error.ink, states.error.soft) >= 4.5, "error sobre su fondo suave");
  }
});

test("los tonos de insignia del producto son legibles (AA)", async () => {
  const { tonos } = await import("../lib/tokens.ts");
  for (const [k, c] of Object.entries(tonos)) {
    assert.ok(contrastRatio(c.fg, c.bg) >= 4.5, `tono ${k}: ${contrastRatio(c.fg, c.bg).toFixed(2)}`);
  }
});
