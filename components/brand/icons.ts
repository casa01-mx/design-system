/**
 * Iconos de interfaz de Casa 01 · retícula 24 × 24, trazo 1.75, remates redondos,
 * sin rellenos, currentColor. Mismo ritmo geométrico que Lucide: lo que no esté
 * aquí sale de Lucide con trazo 1.75.
 *
 * `origen: "v2"` = set de 14 íconos de la marca anterior, conservado.
 * `origen: "nuevo"` = dibujado para la nueva marca (modelo y producto).
 */
export interface IconDef {
  label: string;
  group: "Navegación" | "Modelo" | "Vivienda" | "Amenidades" | "Personas" | "Estado" | "Contacto" | "Producto";
  origen: "v2" | "nuevo";
  svg: string;
}

export const icons = {
  // Navegación
  "flecha-derecha": { label: "Flecha derecha", group: "Navegación", origen: "v2", svg: '<path d="M4.5 12h13.5"/><path d="m12.75 6.75 5.25 5.25-5.25 5.25"/>' },
  "flecha-diagonal": { label: "Enlace externo", group: "Navegación", origen: "nuevo", svg: '<path d="M7 17 17 7"/><path d="M8.5 7H17v8.5"/>' },
  "chevron-abajo": { label: "Desplegar", group: "Navegación", origen: "nuevo", svg: '<path d="m6 9.5 6 6 6-6"/>' },
  menu: { label: "Menú", group: "Navegación", origen: "nuevo", svg: '<path d="M4 9h16"/><path d="M4 15h16"/>' },
  cerrar: { label: "Cerrar", group: "Navegación", origen: "nuevo", svg: '<path d="m6 6 12 12"/><path d="M18 6 6 18"/>' },
  mas: { label: "Más", group: "Navegación", origen: "nuevo", svg: '<path d="M12 5v14"/><path d="M5 12h14"/>' },
  menos: { label: "Menos", group: "Navegación", origen: "nuevo", svg: '<path d="M5 12h14"/>' },
  buscar: { label: "Buscar", group: "Navegación", origen: "nuevo", svg: '<circle cx="10.75" cy="10.75" r="6.5"/><path d="m20.25 20.25-4.75-4.75"/>' },
  descarga: { label: "Descargar", group: "Navegación", origen: "nuevo", svg: '<path d="M12 3.75v11"/><path d="m7 10 5 5 5-5"/><path d="M4.75 19.5h14.5"/>' },
  copiar: { label: "Copiar", group: "Navegación", origen: "nuevo", svg: '<rect x="8.25" y="8.25" width="12" height="12" rx="2"/><path d="M15.75 8.25v-2.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2.5"/>' },

  // Modelo (la ruta a la propiedad)
  hogar: { label: "Hogar", group: "Modelo", origen: "nuevo", svg: '<path d="M4 10.25 12 4l8 6.25V19.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5Z"/><path d="M16 7.1V4.25h2.5v4.8"/><path d="M9.75 21v-5a2.25 2.25 0 0 1 4.5 0v5"/>' },
  ruta: { label: "Ruta", group: "Modelo", origen: "nuevo", svg: '<circle cx="5.25" cy="18.25" r="2.25"/><circle cx="18.75" cy="5.75" r="2.25"/><path d="M7.1 16.9c2.4-1.7 2.1-4.4 4.9-4.9 2.8-.5 4.6-1.6 5.3-4.4"/>' },
  anticipo: { label: "Anticipo", group: "Modelo", origen: "nuevo", svg: '<rect x="3" y="6.5" width="18" height="11" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 12h.01"/><path d="M17.5 12h.01"/>' },
  patrimonio: { label: "Patrimonio", group: "Modelo", origen: "nuevo", svg: '<path d="m3.75 17.25 5.25-5.25 3.5 3.5 7.75-7.75"/><path d="M15 7.75h5.25V13"/>' },
  historial: { label: "Historial crediticio", group: "Modelo", origen: "nuevo", svg: '<path d="M4 20h16"/><path d="M7 16.5v-4"/><path d="M12 16.5v-8"/><path d="M17 16.5V6"/>' },
  banco: { label: "Banco", group: "Modelo", origen: "nuevo", svg: '<path d="M3.5 9.25 12 4.5l8.5 4.75"/><path d="M5 9.25h14"/><path d="M6.5 9.25v7.5"/><path d="M10 9.25v7.5"/><path d="M14 9.25v7.5"/><path d="M17.5 9.25v7.5"/><path d="M4 20h16"/>' },
  escritura: { label: "Escritura", group: "Modelo", origen: "nuevo", svg: '<path d="M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7l-4-4Z"/><path d="M14 3v4h4"/><path d="M9 16.5c1-1.5 1.75-1.5 2.25 0s1.25 1.5 2.25 0 1.5-.75 2.25 0"/>' },
  mudanza: { label: "Mudanza", group: "Modelo", origen: "nuevo", svg: '<path d="M3.75 8 12 3.75 20.25 8v8L12 20.25 3.75 16Z"/><path d="M3.75 8 12 12.25 20.25 8"/><path d="M12 12.25v8"/>' },
  calendario: { label: "Calendario", group: "Modelo", origen: "nuevo", svg: '<rect x="3.75" y="5" width="16.5" height="15.25" rx="2"/><path d="M3.75 9.75h16.5"/><path d="M8 3v4"/><path d="M16 3v4"/>' },
  simulador: { label: "Simulador", group: "Modelo", origen: "nuevo", svg: '<rect x="5" y="3" width="14" height="18" rx="2"/><rect x="8" y="6" width="8" height="3.5" rx=".75"/><path d="M8.5 13.5h.01"/><path d="M12 13.5h.01"/><path d="M15.5 13.5h.01"/><path d="M8.5 17h.01"/><path d="M12 17h.01"/><path d="M15.5 17h.01"/>' },
  documento: { label: "Documento", group: "Modelo", origen: "v2", svg: '<path d="M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7l-4-4Z"/><path d="M14 3v4h4"/><path d="M9.25 12.5h5.5"/><path d="M9.25 16h5.5"/>' },
  reloj: { label: "Tiempo", group: "Modelo", origen: "v2", svg: '<circle cx="12" cy="12" r="8.25"/><path d="M12 7.25V12l3 1.75"/>' },

  // Vivienda
  ubicacion: { label: "Ubicación", group: "Vivienda", origen: "v2", svg: '<path d="M12 21.5s7-5.9 7-11.1a7 7 0 1 0-14 0c0 5.2 7 11.1 7 11.1Z"/><circle cx="12" cy="10.3" r="2.6"/>' },
  recamara: { label: "Recámara", group: "Vivienda", origen: "v2", svg: '<path d="M3 19.75V7.5"/><path d="M3 12.5h13.5A4.5 4.5 0 0 1 21 17v2.75"/><path d="M3 19.75h18"/><path d="M6.5 12.5v-1.75a1.25 1.25 0 0 1 1.25-1.25h3.5a1.25 1.25 0 0 1 1.25 1.25v1.75"/>' },
  bano: { label: "Baño", group: "Vivienda", origen: "v2", svg: '<path d="M3.5 12.5h17V15a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 15v-2.5Z"/><path d="M6.75 12.5V6.25a2.25 2.25 0 0 1 4.5 0"/><path d="m6.75 19.5-1.25 2"/><path d="m17.25 19.5 1.25 2"/>' },
  superficie: { label: "Superficie", group: "Vivienda", origen: "v2", svg: '<rect x="3.75" y="3.75" width="16.5" height="16.5" rx="2"/><path d="m8.5 15.5 7-7"/><path d="M15.5 12V8.5H12"/><path d="M8.5 12v3.5H12"/>' },

  // Amenidades
  elevador: { label: "Elevador", group: "Amenidades", origen: "v2", svg: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18"/><path d="m6.5 11 1.5-1.75L9.5 11"/><path d="m14.5 13 1.5 1.75L17.5 13"/>' },
  roof: { label: "Roof garden", group: "Amenidades", origen: "v2", svg: '<path d="m3 11.5 9-7.5 9 7.5"/><path d="M12 21v-4.75"/><path d="M12 16.25c0-1.8 1.45-3.25 3.25-3.25 0 1.8-1.45 3.25-3.25 3.25Z"/><path d="M12 18.5c0-1.5-1.2-2.7-2.7-2.7 0 1.5 1.2 2.7 2.7 2.7Z"/><path d="M5 21h14"/>' },
  gimnasio: { label: "Gimnasio", group: "Amenidades", origen: "v2", svg: '<path d="M6.5 7v10"/><path d="M4 9.5v5"/><path d="M17.5 7v10"/><path d="M20 9.5v5"/><path d="M6.5 12h11"/>' },
  bici: { label: "Biciestacionamiento", group: "Amenidades", origen: "v2", svg: '<circle cx="5.5" cy="17.25" r="3.5"/><circle cx="18.5" cy="17.25" r="3.5"/><path d="M12 17.25V14l-3-3 4-3 2 3h2"/><circle cx="15.75" cy="5.5" r="1.25"/>' },
  vigilancia: { label: "Vigilancia", group: "Amenidades", origen: "v2", svg: '<path d="M12 2.75 4.75 5.5v5.75c0 4.4 3 8.4 7.25 9.75 4.25-1.35 7.25-5.35 7.25-9.75V5.5L12 2.75Z"/><path d="m9 11.75 2.25 2.25L15.25 10"/>' },

  // Personas
  usuario: { label: "Persona", group: "Personas", origen: "nuevo", svg: '<circle cx="12" cy="8" r="3.75"/><path d="M4.75 20.25a7.25 7.25 0 0 1 14.5 0"/>' },
  pareja: { label: "Pareja", group: "Personas", origen: "nuevo", svg: '<circle cx="9" cy="8.5" r="3"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M15 14.6a4.5 4.5 0 0 1 5.5 4.4"/>' },
  familia: { label: "Familia", group: "Personas", origen: "nuevo", svg: '<circle cx="7.5" cy="7" r="2.25"/><circle cx="16.5" cy="7" r="2.25"/><circle cx="12" cy="13" r="1.75"/><path d="M3.5 18.5v-2.25a4 4 0 0 1 4-4h.5"/><path d="M20.5 18.5v-2.25a4 4 0 0 0-4-4H16"/><path d="M9 20.25v-.5a3 3 0 0 1 6 0v.5"/>' },

  // Estado
  check: { label: "Listo", group: "Estado", origen: "v2", svg: '<path d="m4.75 12.5 5 5L19.25 8"/>' },
  info: { label: "Información", group: "Estado", origen: "nuevo", svg: '<circle cx="12" cy="12" r="8.25"/><path d="M12 11v5.25"/><path d="M12 7.75h.01"/>' },
  alerta: { label: "Alerta", group: "Estado", origen: "nuevo", svg: '<path d="M10.4 4.6 3.2 17.2A1.85 1.85 0 0 0 4.8 20h14.4a1.85 1.85 0 0 0 1.6-2.8L13.6 4.6a1.85 1.85 0 0 0-3.2 0Z"/><path d="M12 9.5v4"/><path d="M12 16.75h.01"/>' },

  // Contacto
  whatsapp: { label: "WhatsApp", group: "Contacto", origen: "v2", svg: '<path d="M3.25 20.75 4.6 16.55a8.6 8.6 0 1 1 3.3 3.05l-4.65 1.15Z"/><path d="M9.5 8.35h.7l1.2 1.9-1 1.3a6.2 6.2 0 0 0 2.3 2.3l1.3-1 1.9 1.2v1.5a.95.95 0 0 1-.95.75 7.2 7.2 0 0 1-6.2-6.2.95.95 0 0 1 .75-.95Z"/>' },
  correo: { label: "Correo", group: "Contacto", origen: "nuevo", svg: '<rect x="3.25" y="5.25" width="17.5" height="13.5" rx="2"/><path d="m4 7.5 8 5.5 8-5.5"/>' },
  telefono: { label: "Teléfono", group: "Contacto", origen: "nuevo", svg: '<path d="M8.1 3.75H5.5a1.75 1.75 0 0 0-1.75 1.9 16.6 16.6 0 0 0 14.6 14.6 1.75 1.75 0 0 0 1.9-1.75v-2.6a1.5 1.5 0 0 0-1.2-1.47l-2.9-.6a1.5 1.5 0 0 0-1.4.42l-1.1 1.1a12.5 12.5 0 0 1-4.6-4.6l1.1-1.1a1.5 1.5 0 0 0 .42-1.4l-.6-2.9A1.5 1.5 0 0 0 8.1 3.75Z"/>' },

  // Producto (apps internas y portales)
  campana: { label: "Notificaciones", group: "Producto", origen: "nuevo", svg: '<path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15L6 16.5Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>' },
  engrane: { label: "Configuración", group: "Producto", origen: "nuevo", svg: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>' },
  tablero: { label: "Tablero", group: "Producto", origen: "nuevo", svg: '<rect x="3.75" y="4.5" width="4.5" height="15" rx="1.25"/><rect x="9.75" y="4.5" width="4.5" height="10" rx="1.25"/><rect x="15.75" y="4.5" width="4.5" height="12.5" rx="1.25"/>' },
  grafica: { label: "Analítica", group: "Producto", origen: "nuevo", svg: '<path d="M4 4v16h16"/><path d="m7.5 14.5 3.5-4 3 2.5 4.5-6"/>' },
  edificio: { label: "Inventario", group: "Producto", origen: "nuevo", svg: '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M9 7.5h2M13 7.5h2M9 11h2M13 11h2M9 14.5h2M13 14.5h2M10.5 20.5v-2.5h3v2.5"/>' },
  actividad: { label: "Actividad", group: "Producto", origen: "nuevo", svg: '<path d="M3.5 12h3.5l2.5-6 5 12 2.5-6h3.5"/>' },
  tarjeta: { label: "Pagos", group: "Producto", origen: "nuevo", svg: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M7 14.5h3"/>' },
  carpeta: { label: "Documentos", group: "Producto", origen: "nuevo", svg: '<path d="M3.75 7.5A1.75 1.75 0 0 1 5.5 5.75h4l2 2.25h7A1.75 1.75 0 0 1 20.25 9.75v8.5A1.75 1.75 0 0 1 18.5 20h-13a1.75 1.75 0 0 1-1.75-1.75Z"/>' },
  pausa: { label: "Pausar", group: "Producto", origen: "nuevo", svg: '<circle cx="12" cy="12" r="8.25"/><path d="M10 9v6M14 9v6"/>' },
  chat: { label: "Conversación", group: "Producto", origen: "nuevo", svg: '<path d="M4.5 18.5V7A2.25 2.25 0 0 1 6.75 4.75h10.5A2.25 2.25 0 0 1 19.5 7v7a2.25 2.25 0 0 1-2.25 2.25H8.5Z"/><path d="M8.5 9.5h7M8.5 12.5h4.5"/>' },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof icons;
