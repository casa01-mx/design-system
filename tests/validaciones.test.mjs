import { test } from "node:test";
import assert from "node:assert/strict";
import { validar, soloDigitos, formatoTelefono } from "../lib/validaciones.ts";

test("requerido: vacío o solo espacios falla con mensaje claro", () => {
  assert.equal(validar.requerido("", "tu nombre"), "Escribe tu nombre.");
  assert.equal(validar.requerido("   ", "tu nombre"), "Escribe tu nombre.");
  assert.equal(validar.requerido("Ana", "tu nombre"), null);
});

test("correo: formato básico", () => {
  assert.equal(validar.correo("ana@correo.com"), null);
  assert.match(validar.correo("ana@correo") ?? "", /correo/);
  assert.match(validar.correo("") ?? "", /correo/);
});

test("teléfono: 10 dígitos de México, ignora espacios y guiones", () => {
  assert.equal(validar.telefono("55 1234 5678"), null);
  assert.equal(validar.telefono("55-1234-5678"), null);
  assert.match(validar.telefono("55 1234 567") ?? "", /10 dígitos/);
});

test("CURP: 18 caracteres con estructura oficial", () => {
  assert.equal(validar.curp("GODE561231HDFRRN09"), null);
  assert.equal(validar.curp("gode561231hdfrrn09"), null);
  assert.match(validar.curp("GODE561231HDFRRN0") ?? "", /18/);
  assert.match(validar.curp("1234567890ABCDEFGH") ?? "", /CURP/);
});

test("RFC persona física: 13 caracteres", () => {
  assert.equal(validar.rfc("GODE561231GR8"), null);
  assert.match(validar.rfc("GODE561231") ?? "", /13/);
});

test("código postal: 5 dígitos", () => {
  assert.equal(validar.cp("03100"), null);
  assert.match(validar.cp("3100") ?? "", /5 dígitos/);
});

test("ingreso: número positivo", () => {
  assert.equal(validar.ingreso("45,000"), null);
  assert.match(validar.ingreso("0") ?? "", /ingreso/);
  assert.match(validar.ingreso("") ?? "", /ingreso/);
});

test("mayor de edad a partir de fecha ISO", () => {
  const hoy = new Date("2026-12-03");
  assert.equal(validar.mayorDeEdad("1990-05-10", hoy), null);
  assert.match(validar.mayorDeEdad("2010-01-01", hoy) ?? "", /18/);
  assert.match(validar.mayorDeEdad("", hoy) ?? "", /fecha/);
});

test("helpers de formato", () => {
  assert.equal(soloDigitos("$ 45,000 MXN"), "45000");
  assert.equal(formatoTelefono("5512345678"), "55 1234 5678");
  assert.equal(formatoTelefono("551234"), "55 1234");
});
