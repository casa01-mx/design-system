/**
 * Formulario General de pre-aprobación de Casa 01, réplica de
 * `application-form-casa01/lib/forms/general` (textos y reglas literales)
 * para mostrar el patrón con la marca v3. No envía nada.
 */
import { formatMXN } from "../simulador.ts";
import { validar, soloDigitos, formatoTelefono } from "../validaciones.ts";
import type { Answers, Step } from "./engine.ts";

export const SI = "SÍ";
export const NO = "NO";
export const SOLO = "Aplico solo";
export const ACOMPANADO = "Aplico con alguien más que aporta ingresos";
export const SITUACION_LABORAL = ["Empleado asalariado", "Independiente que declara renta"];
export const ALCALDIAS = ["Benito Juárez", "Cuauhtémoc", "Miguel Hidalgo", "Coyoacán", "Álvaro Obregón"];
export const CUALQUIERA = "Cualquiera de las anteriores";
export const TIPOS = ["Departamento", "Casa en condominio"];
export const PLAZOS = ["Corto plazo: 0 a 4 meses", "Mediano plazo: 5 a 8 meses", "Largo plazo: 9 a 12 meses"];

export const REGLAS = { ingresoPorPersona: 50_000, valorMin: 2_000_000, valorMax: 6_000_000 };

const monto = (v: string) => Number(soloDigitos(v));
const acompanado = (a: Answers) => a.co_aplicante === ACOMPANADO;
const sinCasa = (a: Answers) => a.casa_vista === NO;
const conCasa = (a: Answers) => !sinCasa(a);
const personas = (a: Answers) => (acompanado(a) ? 2 : 1);

export const GENERAL_PASOS: Step[] = [
  {
    id: "aviso",
    progressLabel: "Inicio",
    intro: true,
    title: "Aplica al Programa Casa 01",
    paragraphs: [
      "Completar este formulario es el primer paso para llegar a tu hogar con Casa 01. Son tres minutos: no pedimos documentos en este paso y no consultamos tu historial crediticio.",
    ],
    fields: [
      {
        name: "acepta_aviso",
        input: "choice",
        label: "¿Aceptas nuestro Aviso de Privacidad?",
        requiredValue: SI,
        requiredValueMessage: "Necesitamos tu autorización para evaluar tu solicitud.",
        options: [SI, NO],
      },
    ],
  },
  {
    id: "nombre",
    progressLabel: "Nombre",
    fields: [
      {
        name: "nombres",
        input: "text",
        label: "¿Cómo es tu nombre?",
        help: "Escríbelo exactamente como aparece en tu INE o pasaporte.",
        placeholder: "Nombre(s)",
        required: true,
        half: true,
        autoComplete: "given-name",
      },
      {
        name: "apellidos",
        input: "text",
        label: "¿Cómo son tus apellidos?",
        placeholder: "Primer y segundo apellido",
        required: true,
        half: true,
        autoComplete: "family-name",
      },
    ],
  },
  {
    id: "email",
    progressLabel: "Correo",
    fields: [
      { name: "email", input: "email", label: "¿Cómo es tu email?", placeholder: "nombre@correo.com", required: true, validate: validar.correo, autoComplete: "email" },
    ],
  },
  {
    id: "telefono",
    progressLabel: "Celular",
    fields: [
      {
        name: "telefono",
        input: "tel",
        label: "¿Cuál es tu número de celular?",
        help: "Te escribimos por WhatsApp con el resultado.",
        placeholder: "55 1234 5678",
        required: true,
        validate: validar.telefono,
        autoComplete: "tel-national",
      },
    ],
  },
  {
    id: "co_aplicante",
    progressLabel: "Co-aplicantes",
    fields: [
      {
        name: "co_aplicante",
        input: "choice",
        label: "¿Aplicas solo o con alguien más que aporte ingresos?",
        help: "Puedes incluir hasta 2 co-aplicantes. Al sumar sus ingresos, aumentan tus posibilidades de calificar al programa.",
        required: true,
        options: [SOLO, ACOMPANADO],
      },
    ],
  },
  {
    id: "ingresos",
    progressLabel: "Ingresos",
    fields: [
      {
        name: "ingresos",
        input: "money",
        label: (a) =>
          acompanado(a) ? "¿Cuál es el ingreso mensual total de todas las personas que están aplicando?" : "¿Cuál es tu ingreso mensual?",
        help: (a) =>
          acompanado(a)
            ? `Ingreso bruto, antes de impuestos. El mínimo es de ${formatMXN(REGLAS.ingresoPorPersona)} por persona.`
            : `Ingreso bruto, antes de impuestos. El mínimo es de ${formatMXN(REGLAS.ingresoPorPersona)} al mes.`,
        placeholder: "Monto en pesos",
        required: true,
        validate: (v, a) => {
          const min = REGLAS.ingresoPorPersona * personas(a);
          if (monto(v) <= 0) return "Escribe un monto en pesos.";
          if (monto(v) < min)
            return acompanado(a)
              ? `Con co-aplicante, el ingreso mínimo es de ${formatMXN(min)} al mes.`
              : `El ingreso mínimo para aplicar es de ${formatMXN(min)} al mes.`;
          return null;
        },
      },
    ],
  },
  {
    id: "situacion_laboral",
    progressLabel: "Situación laboral",
    fields: [
      {
        name: "situacion_laboral",
        input: "choice",
        label: (a) => (acompanado(a) ? "¿Cuál es la situación laboral de quien aporta los mayores ingresos?" : "¿Cuál es tu situación laboral?"),
        required: true,
        options: SITUACION_LABORAL,
      },
    ],
  },
  {
    id: "casa_vista",
    progressLabel: "Vivienda",
    fields: [{ name: "casa_vista", input: "choice", label: "¿Ya tienes vista la vivienda que quieres comprar?", required: true, options: [SI, NO] }],
  },
  {
    id: "alcaldia",
    progressLabel: "Alcaldía",
    when: conCasa,
    fields: [{ name: "alcaldia", input: "select", label: "¿En qué alcaldía quieres comprar?", required: true, options: ALCALDIAS }],
  },
  {
    id: "alcaldia_interes",
    progressLabel: "Alcaldía",
    when: sinCasa,
    fields: [
      { name: "alcaldia_interes", input: "select", label: "¿En qué alcaldía te interesaría comprar?", required: true, options: [...ALCALDIAS, CUALQUIERA] },
    ],
  },
  {
    id: "tipo_inmueble",
    progressLabel: "Tipo de vivienda",
    fields: [
      {
        name: "tipo_inmueble",
        input: "choice",
        label: "Elige el tipo de vivienda que quieres comprar",
        help: "Financiamos viviendas nuevas o usadas ya construidas, o con entrega en máximo 3 meses. Solo aplican inmuebles en régimen de propiedad en condominio.",
        required: true,
        options: TIPOS,
      },
    ],
  },
  {
    id: "anio_construccion",
    progressLabel: "Antigüedad",
    when: conCasa,
    fields: [
      {
        name: "anio_construccion",
        input: "year",
        label: "¿Cuál es el año de construcción de la propiedad?",
        help: "Si no lo sabes con exactitud, escribe el año aproximado.",
        placeholder: "Ej: 2024",
        required: true,
        validate: (v) => {
          if (!/^\d{4}$/.test(v)) return "Escribe el año con 4 dígitos (ej: 2024).";
          const y = Number(v);
          const actual = new Date().getFullYear();
          if (y > actual + 1) return `Revisa el año: no puede ser posterior a ${actual + 1}.`;
          if (y < 1900) return "Revisa el año de construcción.";
          return null;
        },
      },
    ],
  },
  {
    id: "valor_vivienda",
    progressLabel: "Valor",
    fields: [
      {
        name: "valor_vivienda",
        input: "money",
        label: (a) => (sinCasa(a) ? "¿Cuánto es tu presupuesto aproximado para comprar tu vivienda?" : "¿Cuánto cuesta la vivienda que quieres comprar?"),
        help: () => `Consideramos viviendas de ${formatMXN(REGLAS.valorMin)} a ${formatMXN(REGLAS.valorMax)} MXN, sin gastos de escrituración.`,
        placeholder: "Monto en pesos",
        required: true,
        validate: (v) => {
          const m = monto(v);
          if (m <= 0) return "Escribe un monto en pesos.";
          if (m < REGLAS.valorMin) return `El valor mínimo es de ${formatMXN(REGLAS.valorMin)}.`;
          if (m > REGLAS.valorMax) return `El valor máximo es de ${formatMXN(REGLAS.valorMax)}, sin gastos de escrituración.`;
          return null;
        },
      },
    ],
  },
  {
    id: "ahorro",
    progressLabel: "Ahorro",
    fields: [
      {
        name: "ahorro",
        input: "money",
        label: (a) =>
          sinCasa(a)
            ? "¿Cuánto dinero tienes ahorrado actualmente para tu vivienda?"
            : acompanado(a)
              ? "¿Cuánto tienen ahorrado en total para el enganche?"
              : "¿Cuánto tienes ahorrado para el enganche?",
        help: (a) =>
          sinCasa(a)
            ? "No importa si todavía no tienes el enganche completo. Queremos conocer tu punto de partida."
            : "Entre mayor sea tu abono inicial, menor será la duración del programa y la cuota mensual.",
        placeholder: "Monto en pesos",
        required: true,
        validate: (v) => (/\d/.test(v) ? null : "Escribe un monto en pesos (puede ser 0)."),
        indicador: (a) => {
          const valor = monto(a.valor_vivienda ?? "");
          const ah = monto(a.ahorro ?? "");
          if (!valor || !a.ahorro) return null;
          return `Equivale al ${((ah / valor) * 100).toFixed(1)} % del valor de la vivienda.`;
        },
      },
    ],
  },
  {
    id: "plazo_mudanza",
    progressLabel: "Mudanza",
    fields: [
      {
        name: "plazo_mudanza",
        input: "choice",
        label: (a) => (sinCasa(a) ? "¿En cuánto tiempo te gustaría mudarte a tu nueva vivienda?" : "¿Cuándo planeas mudarte?"),
        required: true,
        options: PLAZOS,
      },
    ],
  },
  {
    id: "infonavit",
    progressLabel: "Infonavit",
    fields: [
      {
        name: "precalificacion",
        input: "choice",
        label: (a) =>
          acompanado(a)
            ? "¿Tú o tus co-aplicantes cuentan con precalificación de Infonavit, Cofinavit o FOVISSSTE?"
            : "¿Cuentas con precalificación de crédito de Infonavit, Cofinavit o FOVISSSTE?",
        required: true,
        options: [SI, NO],
      },
    ],
  },
];

/** Resumen para la revisión final. */
export function resumen(a: Answers): [string, string][] {
  const filas: [string, string][] = [];
  if (a.nombres) filas.push(["Nombre", `${a.nombres} ${a.apellidos ?? ""}`.trim()]);
  if (a.telefono) filas.push(["Celular", `+52 ${formatoTelefono(a.telefono)}`]);
  if (a.email) filas.push(["Correo", a.email]);
  if (a.co_aplicante) filas.push(["Aplica", acompanado(a) ? "Con co-aplicante" : "Solo"]);
  if (a.ingresos) filas.push(["Ingreso mensual", formatMXN(monto(a.ingresos))]);
  const alc = a.alcaldia || a.alcaldia_interes;
  if (alc) filas.push(["Alcaldía", alc]);
  if (a.valor_vivienda) filas.push([sinCasa(a) ? "Presupuesto" : "Valor", formatMXN(monto(a.valor_vivienda))]);
  if (a.ahorro) filas.push(["Ahorro", formatMXN(monto(a.ahorro))]);
  return filas;
}
