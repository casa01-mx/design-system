/**
 * Validaciones de formularios de Casa 01 (México). Cada función devuelve `null`
 * si el valor es válido o el mensaje de error, escrito en la voz de la marca:
 * dice qué pasó y cómo resolverlo, sin culpar.
 */

export const soloDigitos = (v: string) => v.replace(/\D/g, "");

export function formatoTelefono(v: string): string {
  const d = soloDigitos(v).slice(0, 10);
  return [d.slice(0, 2), d.slice(2, 6), d.slice(6, 10)].filter(Boolean).join(" ");
}

export function formatoMiles(v: string): string {
  const d = soloDigitos(v);
  return d ? Number(d).toLocaleString("en-US") : "";
}

const CURP = /^[A-Z][AEIOUX][A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[HMX][A-Z]{2}[B-DF-HJ-NP-TV-Z]{3}[A-Z\d]\d$/;
const RFC_PF = /^[A-ZÑ&]{4}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[A-Z\d]{3}$/;
const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const validar = {
  requerido: (v: string, que: string) => (v.trim() ? null : `Escribe ${que}.`),
  elegido: (v: string, que: string) => (v ? null : `Elige ${que}.`),
  correo: (v: string) => (CORREO.test(v.trim()) ? null : "Revisa tu correo: debe verse como nombre@correo.com."),
  telefono: (v: string) =>
    soloDigitos(v).length === 10 ? null : "Tu celular debe tener 10 dígitos, sin el +52.",
  curp: (v: string) => {
    const c = v.trim().toUpperCase();
    if (c.length !== 18) return "La CURP tiene 18 caracteres. Revisa que esté completa.";
    return CURP.test(c) ? null : "Esta CURP no tiene el formato oficial. Cópiala tal cual de tu INE o acta.";
  },
  rfc: (v: string) => {
    const c = v.trim().toUpperCase();
    if (c.length !== 13) return "El RFC de persona física tiene 13 caracteres, con homoclave.";
    return RFC_PF.test(c) ? null : "Este RFC no tiene el formato del SAT. Revísalo en tu constancia fiscal.";
  },
  cp: (v: string) => (/^\d{5}$/.test(v.trim()) ? null : "El código postal tiene 5 dígitos."),
  ingreso: (v: string) => (Number(soloDigitos(v)) > 0 ? null : "Escribe tu ingreso mensual comprobable."),
  mayorDeEdad: (iso: string, hoy = new Date()) => {
    if (!iso) return "Elige tu fecha de nacimiento.";
    const n = new Date(iso);
    if (Number.isNaN(n.getTime())) return "Revisa la fecha de nacimiento.";
    let edad = hoy.getFullYear() - n.getFullYear();
    const m = hoy.getMonth() - n.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < n.getDate())) edad--;
    return edad >= 18 ? null : "Para aplicar necesitas tener 18 años o más.";
  },
  aceptado: (v: boolean, que: string) => (v ? null : `Para continuar, acepta ${que}.`),
};
