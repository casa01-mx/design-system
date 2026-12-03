/** Datos ficticios para las apps de ejemplo. Ninguna persona ni vivienda es real. */

export const ETAPAS = [
  "Pre-aprobado",
  "Contactado",
  "Visita",
  "Documentos",
  "Estudio de crédito",
  "Aprobado",
  "Firma",
  "Inmueble entregado",
  "Cliente activo",
] as const;

export interface Lead {
  id: string;
  nombre: string;
  celular: string;
  proyecto: "SLP100" | "General" | "Inmuebles";
  etapa: (typeof ETAPAS)[number] | "Error en número";
  ingreso: number;
  capital: number;
  valor: number;
  canal: "WhatsApp" | "Voz";
  actividad: string;
  alcaldia: string;
  personas: number;
  docs: number;
}

const N = [
  ["Ana Sofía Ramírez", "General", "Contactado", 68000, 380000, 4800000, "WhatsApp", "hace 12 min", "Coyoacán", 1, 0],
  ["Diego Hernández Ruiz", "SLP100", "Pre-aprobado", 92000, 620000, 5200000, "Voz", "hace 40 min", "Benito Juárez", 2, 0],
  ["Mariana López Castro", "Inmuebles", "Visita", 75000, 410000, 4500000, "WhatsApp", "hace 1 h", "Cuauhtémoc", 1, 0],
  ["Jorge Medina Salas", "General", "Documentos", 110000, 900000, 5900000, "WhatsApp", "hace 2 h", "Miguel Hidalgo", 2, 5],
  ["Valeria Ortiz Peña", "SLP100", "Estudio de crédito", 84000, 520000, 5000000, "Voz", "hace 3 h", "Benito Juárez", 1, 9],
  ["Ricardo Flores Nava", "General", "Aprobado", 130000, 1200000, 5800000, "WhatsApp", "ayer", "Álvaro Obregón", 2, 9],
  ["Fernanda Cruz Ibarra", "Inmuebles", "Firma", 96000, 700000, 5400000, "WhatsApp", "ayer", "Coyoacán", 1, 9],
  ["Luis Ángel Torres", "SLP100", "Inmueble entregado", 88000, 480000, 4900000, "Voz", "hace 2 días", "Cuauhtémoc", 1, 9],
  ["Paulina Vega Ríos", "General", "Cliente activo", 120000, 1000000, 5600000, "WhatsApp", "hace 3 días", "Benito Juárez", 2, 9],
  ["Emilio Sánchez Lara", "SLP100", "Pre-aprobado", 56000, 300000, 4300000, "WhatsApp", "hace 5 min", "Miguel Hidalgo", 1, 0],
  ["Regina Morales Gil", "General", "Contactado", 72000, 350000, 4600000, "Voz", "hace 25 min", "Álvaro Obregón", 1, 0],
  ["Andrés Castillo Mora", "Inmuebles", "Documentos", 101000, 820000, 5500000, "WhatsApp", "hace 4 h", "Coyoacán", 2, 3],
  ["Camila Navarro Soto", "SLP100", "Visita", 66000, 290000, 4400000, "WhatsApp", "hace 6 h", "Cuauhtémoc", 1, 0],
  ["Tomás Aguilar Ponce", "General", "Error en número", 58000, 200000, 4200000, "Voz", "hace 1 h", "Benito Juárez", 1, 0],
  ["Sofía Delgado Reyes", "SLP100", "Estudio de crédito", 94000, 640000, 5300000, "WhatsApp", "hace 5 h", "Miguel Hidalgo", 2, 9],
  ["Héctor Ruiz Campos", "Inmuebles", "Pre-aprobado", 61000, 260000, 4100000, "WhatsApp", "hace 8 min", "Coyoacán", 1, 0],
] as const;

export const LEADS: Lead[] = N.map((r, i) => ({
  id: `L-${1040 + i}`,
  nombre: r[0],
  celular: `55 ${String(2000 + i * 137).padStart(4, "0")} ${String(1000 + i * 391).slice(-4)}`,
  proyecto: r[1],
  etapa: r[2],
  ingreso: r[3],
  capital: r[4],
  valor: r[5],
  canal: r[6],
  actividad: r[7],
  alcaldia: r[8],
  personas: r[9],
  docs: r[10],
}));

export const DOCUMENTOS = [
  "INE (ambos lados)",
  "CURP",
  "Constancia de Situación Fiscal",
  "Comprobante de domicilio",
  "Carta laboral",
  "Recibos de nómina (3)",
  "Estados de cuenta (3)",
  "Autorización de Buró",
  "Conexión SAT",
];

export const INVENTARIO = [
  { clave: "INM-0012", titular: "Departamento con balcón en Del Valle", alcaldia: "Benito Juárez", tipo: "Departamento", precio: 4950000, estado: "Disponible", aliado: "Habita Sur", publicado: "12 nov" },
  { clave: "INM-0015", titular: "Casa en condominio en Coyoacán", alcaldia: "Coyoacán", tipo: "Casa en condominio", precio: 5850000, estado: "Apartado", aliado: "Raíz Inmobiliaria", publicado: "18 nov" },
  { clave: "INM-0018", titular: "Loft en la Roma Norte", alcaldia: "Cuauhtémoc", tipo: "Departamento", precio: 4350000, estado: "Disponible", aliado: "Urbano MX", publicado: "21 nov" },
  { clave: "INM-0021", titular: "Departamento en Polanco II", alcaldia: "Miguel Hidalgo", tipo: "Departamento", precio: 5990000, estado: "Vendido", aliado: "Habita Sur", publicado: "2 oct" },
  { clave: "INM-0024", titular: "Departamento en San Ángel", alcaldia: "Álvaro Obregón", tipo: "Departamento", precio: 5250000, estado: "Disponible", aliado: "Raíz Inmobiliaria", publicado: "29 nov" },
];

export const VIVIENDAS = [
  { clave: "C01-1001", nombre: "Depto 302 · Del Valle", alcaldia: "Benito Juárez", cliente: "Paulina Vega Ríos", programa: "Renta con opción a compra", acta: 100, cartera: "Al día", renta: 31500, valor: 5600000, avance: 18.4 },
  { clave: "C01-1002", nombre: "Depto 504 · Narvarte", alcaldia: "Benito Juárez", cliente: "Luis Ángel Torres", programa: "Renta con opción a compra", acta: 84, cartera: "Por vencer", renta: 27800, valor: 4900000, avance: 9.6 },
  { clave: "C01-1003", nombre: "Casa 7 · Santa Úrsula", alcaldia: "Coyoacán", cliente: "Fernanda Cruz Ibarra", programa: "Financiamiento", acta: 60, cartera: "Sin fecha", renta: 0, valor: 5400000, avance: 10 },
  { clave: "C01-1004", nombre: "Depto 101 · Escandón", alcaldia: "Miguel Hidalgo", cliente: "Ricardo Flores Nava", programa: "Financiamiento", acta: 40, cartera: "Sin fecha", renta: 0, valor: 5800000, avance: 20.7 },
  { clave: "C01-1005", nombre: "Depto 801 · Roma Sur", alcaldia: "Cuauhtémoc", cliente: "Julia Paredes Rangel", programa: "Renta con opción a compra", acta: 100, cartera: "Vencida", renta: 26400, valor: 4600000, avance: 14.2 },
  { clave: "C01-1006", nombre: "Depto 203 · Mixcoac", alcaldia: "Álvaro Obregón", cliente: "Óscar Bautista León", programa: "Renta con opción a compra", acta: 100, cartera: "Al día", renta: 29100, valor: 5100000, avance: 22.9 },
];

export const PAGOS = [
  { id: "P-8821", mes: "Dic 2026", cliente: "Paulina Vega Ríos", vivienda: "C01-1001", tipo: "Renta del mes", monto: 31500, estado: "Pagado", fecha: "1 dic" },
  { id: "P-8822", mes: "Dic 2026", cliente: "Óscar Bautista León", vivienda: "C01-1006", tipo: "Renta del mes", monto: 29100, estado: "Pagado", fecha: "2 dic" },
  { id: "P-8823", mes: "Dic 2026", cliente: "Luis Ángel Torres", vivienda: "C01-1002", tipo: "Renta del mes", monto: 27800, estado: "Pendiente", fecha: "3 dic" },
  { id: "P-8824", mes: "Nov 2026", cliente: "Julia Paredes Rangel", vivienda: "C01-1005", tipo: "Renta del mes", monto: 26400, estado: "Fallido", fecha: "28 nov" },
  { id: "P-8825", mes: "Nov 2026", cliente: "Paulina Vega Ríos", vivienda: "C01-1001", tipo: "Abono extraordinario", monto: 50000, estado: "Pagado", fecha: "20 nov" },
  { id: "P-8826", mes: "Nov 2026", cliente: "Fernanda Cruz Ibarra", vivienda: "C01-1003", tipo: "Anticipo", monto: 63000, estado: "Expirado", fecha: "15 nov" },
];

export const ACTA = [
  { etapa: "Registro de la vivienda", items: ["Ficha técnica", "Avalúo", "Fotografías"] },
  { etapa: "Debida diligencia", items: ["Certificado de libertad de gravamen", "Predial al corriente", "No adeudo de mantenimiento", "Agua al corriente"] },
  { etapa: "Escrituración", items: ["Cita con notaría", "Firma de escritura", "Inscripción en el Registro Público"] },
  { etapa: "Entrega del propietario anterior", items: ["Llaves", "Acta de entrega", "Lectura de servicios"] },
  { etapa: "Entrega al cliente", items: ["Contrato firmado", "Anticipo recibido", "Entrega de llaves"] },
];

export const CONTRATOS = [
  { vivienda: "C01-1001", nombre: "Contrato de arrendamiento con opción a compra", titular: "Paulina Vega Ríos", estado: "Firmado", fecha: "3 sep 2026" },
  { vivienda: "C01-1001", nombre: "Promesa de compraventa", titular: "Paulina Vega Ríos", estado: "Firmado", fecha: "3 sep 2026" },
  { vivienda: "C01-1003", nombre: "Contrato de crédito", titular: "Fernanda Cruz Ibarra", estado: "Pendiente de firma", fecha: "28 nov 2026" },
  { vivienda: "C01-1004", nombre: "Contrato de crédito", titular: "Ricardo Flores Nava", estado: "Falta firma Casa 01", fecha: "1 dic 2026" },
  { vivienda: "C01-1002", nombre: "Contrato de arrendamiento con opción a compra", titular: "Luis Ángel Torres", estado: "Firmado", fecha: "14 oct 2026" },
];
