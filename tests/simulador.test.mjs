import { test } from "node:test";
import assert from "node:assert/strict";
import { DATOS, ingresoTotal, cumpleIngreso, enganche, precioEnRango, formatMXN, evaluar } from "../lib/simulador.ts";

test("los datos vigentes son los del brandbook", () => {
  assert.equal(DATOS.ingresoMinimo, 50000);
  assert.equal(DATOS.maxParticipantes, 2);
  assert.deepEqual(DATOS.precio, { min: 4_000_000, max: 6_000_000 });
  assert.equal(DATOS.enganchePct, 0.1);
  assert.equal(DATOS.anticipoRentas, 2);
  assert.deepEqual(DATOS.alcaldias, ["Benito Juárez", "Cuauhtémoc", "Miguel Hidalgo", "Coyoacán", "Álvaro Obregón"]);
});

test("el ingreso se suma entre hasta 2 participantes", () => {
  assert.equal(ingresoTotal([30000, 25000]), 55000);
  assert.equal(ingresoTotal([30000, 25000, 40000]), 55000);
  assert.equal(ingresoTotal([]), 0);
  assert.equal(ingresoTotal([-5, Number.NaN]), 0);
});

test("cumpleIngreso usa el mínimo de $50,000", () => {
  assert.equal(cumpleIngreso(50000), true);
  assert.equal(cumpleIngreso(49999), false);
});

test("enganche es el 10 % del precio, redondeado a pesos", () => {
  assert.equal(enganche(4_500_000), 450_000);
  assert.equal(enganche(4_333_333), 433_333);
});

test("precioEnRango acepta de $4M a $6M", () => {
  assert.equal(precioEnRango(4_000_000), true);
  assert.equal(precioEnRango(6_000_000), true);
  assert.equal(precioEnRango(3_999_999), false);
  assert.equal(precioEnRango(6_000_001), false);
});

test("formatMXN usa separador de miles y signo de pesos", () => {
  assert.equal(formatMXN(4500000), "$4,500,000");
  assert.equal(formatMXN(0), "$0");
});

test("evaluar arma el resultado de cada camino", () => {
  const f = evaluar({ camino: "financiamiento", precio: 5_000_000, ingresos: [60000] });
  assert.equal(f.cumple, true);
  assert.equal(f.paraEntrar, "$500,000");
  const r = evaluar({ camino: "renta", precio: 5_000_000, ingresos: [20000, 20000] });
  assert.equal(r.cumple, false);
  assert.equal(r.paraEntrar, "2 rentas");
});
