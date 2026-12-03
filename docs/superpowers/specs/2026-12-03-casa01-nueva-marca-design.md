# Casa 01 · Sitio de marca y sistema de diseño (nueva identidad)

Fecha: 2026-12-03 · Estado: aprobado por Nicolás en conversación

## Objetivo

Reemplazar el sitio v2 (Barro/Tinta, Bricolage) por un sitio nuevo que documente la
nueva identidad de Casa 01 como manual de marca y sistema de diseño completo. Debe
sentirse hecho por una agencia UX/UI de primer nivel de Nueva York para un scale-up
muy financiado: tipografía, espacio y movimiento, no efectos.

## Fuente de verdad

`new-brand/casa01-brandbook.pdf` (33 págs., 3 dic 2026). Prevalece sobre el PDF del
kit (1 dic). Activos en `new-brand/Brandbook-Casa01-HTML/assets/`.

- Paleta: Verde Profundo `#0E4C4B`, Verde Brote `#AAC655`, Naranja Señal `#E45C10`,
  Amarillo Sol `#FACD4C`, Crema `#F4F4F4`. Proporción 55 / 30 / 8 / 5.
- Tipografía: George Sans Geometric SemiBold Italic (títulos, tracking −50,
  minúsculas salvo nombres propios); Gatyhare Bold (una sola letra por título, en la
  palabra emocional, de trazo redondo: r a o e d p); Poppins (todo lo demás).
- Concepto «En ruta»: línea continua de grosor constante, nodos redondos en contorno
  (6× el grosor), máximo cinco nodos, curvas suaves, nunca ángulos rectos.
- Prohibido: degradados, sombras, 3D, collage, emojis, cifras gigantes como
  protagonista, azules/rojos/morados, la palabra «casa» fuera del logo, más de dos
  acentos por pieza, más de una letra en Gatyhare por título.
- Licencias de George Sans Geometric y Gatyhare: confirmadas por Casa 01 para web.
  Las fuentes NO se ofrecen como descarga (la licencia de distribución no está
  confirmada); solo se sirven como web fonts.

## Stack

Next.js (App Router, `output: 'export'`) + Lenis (scroll suave) + Motion
(`motion/react`). Es el stack de toperty.co. CSS Modules + variables CSS globales
(los tokens son la fuente). TypeScript.

## Mapa del sitio

| Ruta | Contenido |
|---|---|
| `/` | Portada: revelado del logo, «Tu nueva dirección», ruta con las cuatro partes. |
| `/estrategia` | 01 Por qué existe · Cómo funciona · 02 A quién le hablamos · Buyer personas · 03 Propuesta de valor · 04 Arquetipo y personalidad · 05 En ruta · Manifiesto · 06 Voz y tono · 07 Lenguaje y datos vigentes |
| `/identidad` | 08 Logo (aplicaciones de color, monocromáticos, área de protección, usos incorrectos) · 09 Isotipo · 10 Color (paleta, proporción, combinaciones y contraste) · 11 Tipografía (jerarquía, letra intervenida) · 12 La ruta · 13 Fotografía · 14 Diagramación · 16 Aplicaciones · 17 Lo que no hacemos |
| `/sistema` | Tokens (color + neutros + estados, tipografía web, espacio, radios, movimiento) · Componentes · Iconografía · Patrón aplicado: landing con simulador |
| `/recursos` | Kit de descargas por categoría + ZIP completo + tokens (`casa01.css`, preset Tailwind v4, `tokens.json`) |

Navegación global: barra superior mínima con logo y las cuatro partes; índice lateral
de capítulos por página (la ruta con nodos).

## Movimiento

- Lenis global (lerp ≈ 0.1), sincronizado con Motion. Se apaga con
  `prefers-reduced-motion` (y todas las animaciones quedan en su estado final).
- Ruta de progreso: SVG lateral que se dibuja con `useScroll` (pathLength) y enciende
  un nodo por capítulo; es clicable (scroll al capítulo).
- Títulos: revelado por línea con máscara (y 110% → 0). La letra Gatyhare entra
  después con un pequeño giro y escala: es el gesto firma.
- Transición entre páginas: panel Verde Profundo con isotipo cubre la pantalla, se
  navega, el panel se retira. Implementada con contexto en el layout y un `Link`
  propio (funciona con export estático).
- Fondos que cambian entre Crema y Verde Profundo por sección; barra de proporción
  que se llena a 55/30/8/5; carrusel horizontal fijo para aplicaciones.
- Tokens de movimiento: `--c01-ease-out: cubic-bezier(.22,1,.36,1)`,
  `--c01-ease-ruta: cubic-bezier(.65,0,.35,1)`; duraciones 160 / 240 / 400 / 700 / 1200 ms.

## Extensiones del sistema (marcadas «Propuesta» en el sitio)

- Neutros: escala derivada de Verde Profundo hacia Crema (`--c01-neutral-50…900`)
  + blanco `#FFFFFF` para tarjetas sobre Crema.
- Estados: éxito = Verde Brote (texto Verde Profundo); aviso = Amarillo Sol (texto
  Verde Profundo); error = naranja oscuro derivado de Naranja Señal con contraste AA
  sobre Crema y blanco, siempre con ícono + texto; info = Verde Profundo.
- Componentes de producto: botón (4 colores del manual + secundario de contorno),
  etiqueta/píldora, tarjeta, ruta/stepper, campo de texto, select, checkbox, radio,
  toggle, tabs, acordeón, modal, toast, slider (simulador).
- Iconografía: los 14 íconos del set anterior (24 px, trazo 1.75, remates redondos,
  `currentColor`, compatible con Lucide) redibujados/ajustados a la nueva marca y
  ampliados con íconos del modelo (anticipo, abono, historial, banco, escritura,
  mudanza, calendario, simulador, usuario, pareja, familia, info, alerta, cerrar,
  menú, descarga, correo, teléfono). Lucide cubre el resto.

## Activos y repo

- `public/` recibe logos, isotipos, aplicaciones de color, ruta/nodos/arcos,
  plantillas, fotos, paleta y el PDF del 3 dic. El ZIP completo se regenera sin
  tipografías y con el PDF vigente + tokens.
- Fotografía: las 6 imágenes disponibles; componentes de foto (completa, contenedor,
  silueta del isotipo) preparados para sustituirlas.
- Se retiran del repo: `index.html` (v2), `build.py`, `source/`, `brand/` (siguen en
  el historial). No se versionan: `Gotham/`, `new-design-system/`,
  `casa01-iconos.html`, `new-brand/` (material de trabajo; lo necesario se copia a
  `public/`).
- Repo privado `casa01-mx/design-system`, rama `main`.

## Despliegue

Mismo proyecto Vercel `casa01-design-system` (team Toperty), misma URL
`https://casa01-design-system.vercel.app`. `vercel --prod --scope toperty` desde
local (el proyecto no está conectado a GitHub). `noindex, nofollow` por header en
`vercel.json` y `<meta name="robots">`.

## Verificación

`next build` sin errores ni warnings de tipos; revisión en navegador de las cinco
rutas a 1440 px y 390 px; prueba de `prefers-reduced-motion`; contraste AA de cada
pareja de color documentada; descargas responden 200 en producción.
