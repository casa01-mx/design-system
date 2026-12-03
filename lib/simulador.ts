/**
 * Lógica del ejemplo «en producto». Solo usa datos vigentes del brandbook
 * (pág. 13): no calcula rentas, tasas ni mensualidades, porque cada caso se evalúa.
 */
export const DATOS = {
  ingresoMinimo: 50_000,
  maxParticipantes: 2,
  precio: { min: 4_000_000, max: 6_000_000 },
  enganchePct: 0.1,
  anticipoRentas: 2,
  alcaldias: ["Benito Juárez", "Cuauhtémoc", "Miguel Hidalgo", "Coyoacán", "Álvaro Obregón"],
  notaLegal:
    "Información ilustrativa. Sujeta a aprobación de crédito, a la evaluación de tu perfil y a las condiciones de tu contrato.",
};

export type Camino = "renta" | "financiamiento";

export function ingresoTotal(ingresos: number[]): number {
  return ingresos
    .slice(0, DATOS.maxParticipantes)
    .filter((n) => Number.isFinite(n) && n > 0)
    .reduce((a, b) => a + b, 0);
}

export const cumpleIngreso = (total: number) => total >= DATOS.ingresoMinimo;

export const enganche = (precio: number) => Math.round(precio * DATOS.enganchePct);

export const precioEnRango = (precio: number) => precio >= DATOS.precio.min && precio <= DATOS.precio.max;

export function formatMXN(n: number): string {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export interface Resultado {
  cumple: boolean;
  total: number;
  paraEntrar: string;
  detalle: string;
}

export function evaluar({ camino, precio, ingresos }: { camino: Camino; precio: number; ingresos: number[] }): Resultado {
  const total = ingresoTotal(ingresos);
  const cumple = cumpleIngreso(total);
  if (camino === "financiamiento") {
    return {
      cumple,
      total,
      paraEntrar: formatMXN(enganche(precio)),
      detalle: "10 % de enganche; la vivienda se escritura a tu nombre.",
    };
  }
  return {
    cumple,
    total,
    paraEntrar: DATOS.anticipoRentas + " rentas",
    detalle: "Anticipo equivalente a 2 rentas. Cada mes: renta + prima de opción + abono al precio.",
  };
}
