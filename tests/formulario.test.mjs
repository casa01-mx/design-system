import { test } from "node:test";
import assert from "node:assert/strict";
import { visibles, siguiente, anterior, progreso, validarPaso, esUltimo, resolver } from "../lib/forms/engine.ts";
import { GENERAL_PASOS, ACOMPANADO, SOLO } from "../lib/forms/general.ts";

const paso = (id) => GENERAL_PASOS.find((p) => p.id === id);

test("con casa vista se pregunta alcaldía y año; sin casa, alcaldía de interés", () => {
  const con = visibles(GENERAL_PASOS, { casa_vista: "SÍ" }).map((p) => p.id);
  assert.ok(con.includes("alcaldia") && con.includes("anio_construccion"));
  assert.ok(!con.includes("alcaldia_interes"));
  const sin = visibles(GENERAL_PASOS, { casa_vista: "NO" }).map((p) => p.id);
  assert.ok(sin.includes("alcaldia_interes"));
  assert.ok(!sin.includes("alcaldia") && !sin.includes("anio_construccion"));
});

test("la navegación salta los pasos que no aplican, en los dos sentidos", () => {
  const a = { casa_vista: "NO" };
  assert.equal(siguiente(GENERAL_PASOS, a, "casa_vista"), "alcaldia_interes");
  assert.equal(anterior(GENERAL_PASOS, a, "alcaldia_interes"), "casa_vista");
  const b = { casa_vista: "SÍ" };
  assert.equal(siguiente(GENERAL_PASOS, b, "casa_vista"), "alcaldia");
});

test("progreso va de 0 a 100 sobre los pasos visibles", () => {
  const a = { casa_vista: "SÍ" };
  const ids = visibles(GENERAL_PASOS, a).map((p) => p.id);
  assert.equal(progreso(GENERAL_PASOS, a, ids[0]), 0);
  assert.equal(progreso(GENERAL_PASOS, a, ids.at(-1)), 100);
  assert.equal(esUltimo(GENERAL_PASOS, a, ids.at(-1)), true);
});

test("el aviso de privacidad hay que aceptarlo", () => {
  assert.deepEqual(validarPaso(paso("aviso"), {}), { acepta_aviso: "Elige una opción para continuar." });
  assert.deepEqual(validarPaso(paso("aviso"), { acepta_aviso: "NO" }), {
    acepta_aviso: "Necesitamos tu autorización para evaluar tu solicitud.",
  });
  assert.deepEqual(validarPaso(paso("aviso"), { acepta_aviso: "SÍ" }), {});
});

test("ingreso mínimo: $50,000 solo y $100,000 con alguien más", () => {
  const p = paso("ingresos");
  assert.match(validarPaso(p, { co_aplicante: SOLO, ingresos: "49999" }).ingresos, /\$50,000/);
  assert.deepEqual(validarPaso(p, { co_aplicante: SOLO, ingresos: "50000" }), {});
  assert.match(validarPaso(p, { co_aplicante: ACOMPANADO, ingresos: "80000" }).ingresos, /\$100,000/);
});

test("valor de la vivienda entre $2,000,000 y $6,000,000", () => {
  const p = paso("valor_vivienda");
  assert.match(validarPaso(p, { valor_vivienda: "1500000" }).valor_vivienda, /2,000,000/);
  assert.match(validarPaso(p, { valor_vivienda: "6500000" }).valor_vivienda, /6,000,000/);
  assert.deepEqual(validarPaso(p, { valor_vivienda: "4500000" }), {});
});

test("el ahorro puede ser 0 pero no vacío", () => {
  const p = paso("ahorro");
  assert.deepEqual(validarPaso(p, { ahorro: "0" }), {});
  assert.ok(validarPaso(p, { ahorro: "" }).ahorro);
});

test("los enunciados cambian con las respuestas", () => {
  const f = paso("ingresos").fields[0];
  assert.equal(resolver(f.label, { co_aplicante: SOLO }), "¿Cuál es tu ingreso mensual?");
  assert.match(resolver(f.label, { co_aplicante: ACOMPANADO }), /todas las personas/);
});
