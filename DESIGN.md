# Casa 01 · Reglas para diseñar con este sistema

Guía corta para crear piezas de Casa 01 (con Claude o a mano). Lo completo está en el
sitio (https://casa01-design-system.vercel.app) y en el brandbook
(`public/kit/casa01-brandbook.pdf`). Los valores exactos viven en `lib/tokens.ts` y
`public/tokens/` (`casa01.css`, `casa01.tailwind.css`, `tokens.json`).

## Marca en una línea

Casa 01 acorta la distancia hacia tu hogar. Concepto: **«En ruta»**, el camino a la
propiedad como una ruta con estaciones claras. Cierre: «Casa 01, tu nueva dirección.»

## Color

| Nombre | HEX | Uso | Proporción |
|---|---|---|---|
| Verde Profundo | `#0E4C4B` | Principal y dominante | 55 % |
| Crema | `#F4F4F4` | Fondo claro, aire | 30 % |
| Verde Brote | `#AAC655` | Avance; acento sobre Verde Profundo | 8 % |
| Naranja Señal | `#E45C10` | Acción; acento sobre fondo claro o foto | 5 % |
| Amarillo Sol | `#FACD4C` | Acento cálido puntual | 2 % |

- Cada pieza parte de un fondo: Verde Profundo, Crema o fotografía.
- Máximo dos acentos por pieza. Sobre Verde Profundo, Verde Brote; sobre claro o foto, Naranja Señal.
- Botones: Verde Brote, Verde Profundo, Naranja Señal o Amarillo Sol.
- Nunca azules, rojos ni morados. Nunca degradados ni sombras.

## Tipografía

- **Títulos:** George Sans Geometric SemiBold Italic, tracking −50, en minúsculas salvo nombres propios.
- **Letra intervenida:** una sola letra por título en **Gatyhare Bold**, en la palabra emocional
  («hogar», «propio», «tuya») y de trazo redondo: r, a, o, e, d, p. Nunca en artículos ni
  preposiciones. En código: `Title text="Tu hogar p[r]opio."`.
- **Todo lo demás:** Poppins. Antetítulos SemiBold +250 en mayúsculas, píldoras Medium, apoyo
  Regular, botones Bold +200 en mayúsculas.
- Tamaños web: título 64, destacado 40, antetítulo 16, cuerpo 16, botón 16 (px).

## La ruta

Línea continua de grosor constante (1 % del lado corto; 4 px en web) con nodos redondos en
contorno de 6 veces el grosor, con número o flecha. Curvas suaves, nunca ángulos rectos.
Máximo cinco nodos. Verde Brote sobre Verde Profundo; Naranja Señal sobre claro o foto.

## Formatos (piezas sociales)

| Formato | Tamaño | Márgenes |
|---|---|---|
| Story / reel | 1080 × 1920 | 108 laterales · 270 arriba · 400 abajo |
| Carrusel | 1080 × 1350 | 108 en los cuatro lados |
| Cuadrado | 1080 × 1080 | 108 en los cuatro lados |
| Horizontal | 1920 × 1080 | 150 laterales · 105 arriba y abajo |
| Enlace | 1200 × 628 | 60 en los cuatro lados |

Retícula de 6 columnas (medianil 24) en 1080; 12 columnas (medianil 32) en horizontal.
Espaciado en múltiplos de 8. Radios: tile 16 · tarjeta 24 · foto 40 · píldora completa.
Logo centrado arriba: 40–45 % del ancho en story, 22 % en horizontal.

## Logo

Archivos en `public/kit/` (ZIP por categoría) y como componente en `components/brand/Logo.tsx`.
Área de protección: la altura de la casa, en los cuatro lados. Mínimo: logo 120 px / 30 mm,
isotipo 40 px / 10 mm. No deformar, rotar, recolorear, encerrar ni ponerle efectos.

## Voz

Cercana, clara, confiable y optimista. Habla de tú, en presente y en positivo.

- Decimos **hogar** o **vivienda**; «casa» solo vive en el logo.
- Decimos «anticipo de 2 rentas», «evaluamos tu caso», «historial crediticio», «acompañamiento».
- Evitamos «sin enganche» a secas, «aprobado», «garantizado», «score malo», «trámite».
- Sin emojis dentro del diseño. Sin cifras gigantes como protagonista.
- Casa 01 no tiene asesores humanos: el contacto es por WhatsApp con agentes.
- Nota legal para pauta: «Información ilustrativa. Sujeta a aprobación de crédito, a la
  evaluación de tu perfil y a las condiciones de tu contrato.»

## Datos vigentes (brandbook)

Ingresos desde $50,000 MXN mensuales (una persona o sumados entre hasta 2). Viviendas de $4M a
$6M MXN, entrega inmediata o en buen estado. Alcaldías: Benito Juárez, Cuauhtémoc, Miguel
Hidalgo, Coyoacán y Álvaro Obregón. Ver en el README las diferencias con los formularios en
producción.

## Apps y portales

Tema sobrio: solo Poppins (sin George ni Gatyhare), barra lateral Verde Profundo, acción principal
Verde Profundo, botones con mayúscula inicial y radio 10, mínimo 12 px, tablas en 13 px con
números a la derecha. Estados con el mapa único `estados` / `tonos` de `lib/tokens.ts`.
Ejemplos navegables en `/apps/crm/`, `/apps/portal/` y `/apps/admin/`.

## Lo que no hacemos

Degradados, sombras, 3D o collage · más de dos acentos · emojis en el diseño · cifras gigantes
como protagonista · «casa» fuera del logo · azules, rojos o morados · deformar o recolorear el
logo · más de una letra en Gatyhare por título.
