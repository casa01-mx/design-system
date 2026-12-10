# Casa 01 · Reglas para diseñar con este sistema

Guía corta para crear piezas de Casa 01 (con Claude o a mano). Lo completo está en el
sitio (https://casa01-design-system.vercel.app) y en el brandbook
(`public/kit/casa01-brandbook.pdf`). Los valores exactos viven en `lib/tokens.ts` y
`public/tokens/` (`casa01.css`, `casa01.tailwind.css`, `tokens.json`).

**v3.1 (10 dic 2026):** ajustes que vienen de la landing aprobada por la gerencia
(github.com/casa01-mx/landing-prototipos). Lo principal: la acción pasa a Amarillo Sol.

## Marca en una línea

Casa 01 acorta la distancia hacia tu hogar. Concepto: **«En ruta»**, el camino a la
propiedad como una ruta con estaciones claras. Cierre: «Casa 01, tu nueva dirección.»

## Color

| Nombre | HEX | Uso | Proporción |
|---|---|---|---|
| Verde Profundo | `#0E4C4B` | Principal y dominante | 55 % |
| Crema | `#F4F4F4` | Fondo claro, aire | 30 % |
| Verde Brote | `#AAC655` | Avance; acento sobre Verde Profundo | 8 % |
| Naranja Señal | `#E45C10` | Señal: antetítulos, chips de valor, cifras y la ruta sobre claro | 5 % |
| Amarillo Sol | `#FACD4C` | Acción: botones de llamado a la acción; resalta sobre Verde Profundo | 2 % |

- Cada pieza parte de un fondo: Verde Profundo, Crema, blanco o fotografía.
- **La acción principal va en Amarillo Sol con texto Verde Profundo, sobre cualquier fondo** (6.4:1).
- Acentos por fondo: sobre claro, Naranja Señal; sobre Verde Profundo, Verde Brote para la ruta y el
  avance, y Amarillo Sol para resaltar (cifras, nodos, «disponibles»); sobre foto con velo, Amarillo Sol.
- Máximo dos acentos por pieza, contando el amarillo de la acción.
- Chips con texto chico: el naranja de interacción `#C04D0D` con texto blanco (4.9:1). Naranja Señal
  con texto claro da 3.3–3.6:1 y solo sirve para texto grande.
- Nunca azules, rojos ni morados. Nunca degradados. Sin sombras en componentes (ver «Texto sobre foto»).
- Única excepción de color: el verde de WhatsApp (`#25D366`), solo en el botón y el ícono de WhatsApp.

## Botones

| Tipo | Cómo va | Ejemplo |
|---|---|---|
| Principal | Amarillo Sol, texto Verde Profundo, flecha | «Aplica ahora» |
| Secundario sobre claro | Verde Profundo, texto Crema | «Simula tu cuota» |
| Secundario sobre foto | Blanco, texto Verde Profundo | «Simula tu cuota» en el hero |
| Secundario sobre oscuro | Contorno Crema | «Escríbenos» |
| Terciario | Enlace subrayado (2 px, color del acento del fondo) | «Simula tu cuota» en tarjetas |

- Poppins Bold +200 en mayúsculas; +130 y menos relleno por debajo de 400 px para que nada se corte.
- Uno principal por vista. Verde Brote y Naranja Señal ya no son fondo de botón.
- Producto (formularios, portales y apps internas) mantiene la acción en Verde Profundo.

## Tipografía

- **Títulos:** George Sans Geometric SemiBold Italic, tracking −50, en minúsculas salvo nombres propios.
- **Letra intervenida:** una sola letra por título en **Gatyhare Bold**, en la palabra emocional
  («hogar», «propio», «tuya») y de trazo redondo: r, a, o, e, d, p. Nunca en artículos ni
  preposiciones. En código: `Title text="Tu hogar p[r]opio."`.
- **Todo lo demás:** Poppins. Antetítulos SemiBold +200 en mayúsculas (+140 y 11.5 px en
  celular), píldoras Medium (chips de valor SemiBold), apoyo Regular, botones Bold +200 en mayúsculas.
- La letra en Gatyhare entra con su palabra; no lleva animación aparte.
- Tamaños web: título 64, destacado 40, antetítulo 16, cuerpo 16, botón 16 (px).

## La ruta

Línea continua de grosor constante (1 % del lado corto; 4 px en web) con nodos redondos en
contorno de 6 veces el grosor, con número o flecha. Curvas suaves, nunca ángulos rectos.
Máximo cinco nodos. Verde Brote sobre Verde Profundo; Naranja Señal sobre claro; Amarillo Sol
sobre foto con velo.

- **Movimiento:** al entrar en pantalla, la línea se dibuja completa de un nodo al siguiente
  (1.6 s, curva de ruta) y cada nodo se enciende cuando la línea llega a él. Nunca se queda a
  medio camino ligada al scroll; solo una sección fija que narra con el scroll (como «En ruta»)
  la liga al scroll.
- **Listas como ruta:** la línea une el centro del primer nodo con el del último (medidos), aunque
  un texto ocupe dos líneas.
- **Nodos junto a títulos:** el número va en George, al mismo tamaño que el título de la estación;
  el círculo mide 1.75 veces ese tamaño.
- Un nodo con flecha que es botón se pinta sólido (fondo del acento, flecha blanca) y tapa el
  final de la línea.

## Texto sobre foto

- Con mucho texto (listas, párrafos): velo plano de Verde Profundo encima de la foto, del 44 al
  60 %. Nunca degradado.
- Solo título y botones (hero): la foto en su color original y una sombra de texto suave en
  título y subtítulo. Es la única sombra que permite el sistema.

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

## Patrones de landing (casa01.mx)

- **Navegación:** barra blanca, logo y enlaces en Verde Profundo, «Aplica ahora» en amarillo. Se ve
  al cargar, se oculta al bajar y vuelve al subir. En celular, menú a pantalla completa en blanco.
- **Hero:** foto a todo el ancho en su color original, título, subtítulo y dos acciones:
  «Aplica ahora» (página externa de aplicación) y «Simula tu cuota» (lleva al simulador).
- **Programas:** una tarjeta por programa, lado a lado y con la misma estructura (para quién es,
  cifra de entrada, tres características, nota y acciones). Una tarjeta clara y otra en Verde
  Profundo para distinguirlas.
- **Tarjetas sobre Verde Profundo:** fondo blanco para que resalten; al pasar el cursor, borde
  Amarillo Sol.
- **WhatsApp:** botón flotante verde WhatsApp con pulso suave y etiqueta «Escríbenos por WhatsApp»;
  en el pie, el número escrito como WhatsApp.
- **CSS Grid en celular:** columnas `minmax(0, 1fr)` e inputs al 100 %. En Safari los `<input>` y
  los SVG tienen un ancho intrínseco que ensancha las columnas `1fr`.

## Apps y portales

Tema sobrio: solo Poppins (sin George ni Gatyhare), barra lateral Verde Profundo, acción principal
Verde Profundo, botones con mayúscula inicial y radio 10, mínimo 12 px, tablas en 13 px con
números a la derecha. Estados con el mapa único `estados` / `tonos` de `lib/tokens.ts`.
Ejemplos navegables en `/apps/crm/`, `/apps/portal/` y `/apps/admin/`.

## Lo que no hacemos

Degradados, sombras en componentes, 3D o collage · más de dos acentos · emojis en el diseño ·
cifras gigantes como protagonista · «casa» fuera del logo · azules, rojos o morados · deformar o
recolorear el logo · más de una letra en Gatyhare por título · botones de acción que no sean
Amarillo Sol · líneas de la ruta que se quedan a medio dibujar.
