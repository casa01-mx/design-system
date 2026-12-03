# Casa 01 · Manual de marca y sistema de diseño

Estrategia, identidad visual, sistema de diseño y recursos de la nueva marca de Casa 01.

**→ https://casa01-design-system.vercel.app**

> **Estado: v3.0.** Nueva identidad completa (logo, color, tipografía y concepto «En ruta»),
> basada en el *Brandbook Casa 01 v1.0* del 3 de diciembre de 2026. Lo que el brandbook no
> define (neutros, estados, componentes de producto, iconografía y movimiento) está
> marcado como **Propuesta** en el sitio y queda pendiente de aprobación.

El sitio está en `noindex` y no se enlaza desde ningún lado: solo llega quien tenga el
enlace. Hoy vive en el team de Vercel de Toperty de forma temporal, hasta que exista el
team de Casa 01.

## Contenido

| Parte | Qué define |
|---|---|
| Portada | Logo, manifiesto, concepto «En ruta», paleta y acceso a las cuatro partes |
| I · Estrategia | Por qué existe, cómo funciona, público y buyer personas, propuesta de valor, arquetipo, manifiesto, voz y tono, lenguaje y datos vigentes |
| II · Identidad visual | Logo y sus usos, isotipo, color, tipografía y letra intervenida, la ruta, fotografía, formatos, aplicaciones y lo que no hacemos |
| III · Sistema de diseño | Principios, tokens, componentes vivos, iconografía, movimiento y un ejemplo en producto con simulador |
| IV · Recursos | Kit de descargas y tokens en CSS, Tailwind v4 y JSON |

## Marca en corto

| | |
|---|---|
| **Verde Profundo** (principal, 55 %) | `#0E4C4B` |
| **Crema** (fondo claro, 30 %) | `#F4F4F4` |
| **Verde Brote** (avance, 8 %) | `#AAC655` |
| **Naranja Señal** (acción, 5 %) | `#E45C10` |
| **Amarillo Sol** (acento puntual) | `#FACD4C` |
| **Títulos** | George Sans Geometric SemiBold Italic |
| **Letra intervenida** | Gatyhare Bold, una sola letra por título |
| **Texto** | Poppins |

## Stack

Next.js 16 (App Router, export estático) · React 19 · Motion (animaciones) · Lenis
(scroll suave) · CSS Modules. Es el mismo stack de toperty.co.

## Estructura del repo

```
app/                 Páginas: portada, estrategia, identidad, sistema, recursos y 404
components/brand/    Logo, isotipo, arco e íconos (SVG inline con currentColor)
components/motion/   Transición de página, títulos, ruta, revelados, índice lateral
components/ui/       Componentes del sistema (botón, campos, tabs, modal, avisos…)
components/sections/ Contenido de cada página
lib/tokens.ts        Fuente única de los tokens
lib/simulador.ts     Lógica del ejemplo en producto (solo datos vigentes del brandbook)
scripts/             Generadores: tokens, activos del kit, web fonts y trazos del logo
public/kit/          Descargas (ZIP por categoría, ZIP completo y PDF del brandbook)
public/tokens/       Tokens generados: casa01.css, casa01.tailwind.css, tokens.json
public/fonts/        Web fonts (WOFF2)
tests/               Contraste WCAG de cada pareja documentada y lógica del simulador
docs/                Spec y plan de esta versión
```

No se versionan `new-brand/`, `Gotham/`, `new-design-system/` ni `casa01-iconos.html`:
son material de trabajo local.

## Ver en local

```bash
npm ci
npm run dev        # http://localhost:3000
npm test           # contraste y simulador
npm run build      # genera tokens y exporta el sitio a out/
```

Requiere Node 22.18 o superior (los scripts importan `lib/tokens.ts` directamente).

## Editar

- **Tokens:** se cambian en `lib/tokens.ts`. `npm run build` regenera `styles/tokens.css`
  y `public/tokens/*`. Si una pareja de color deja de cumplir su nivel WCAG, `npm test`
  falla.
- **Activos del kit:** con la carpeta del brandbook en `new-brand/`, `npm run assets`
  copia las descargas a `public/` y regenera el ZIP completo (sin tipografías y con los
  tokens).
- **Títulos:** el componente `Title` marca la letra en Gatyhare entre corchetes:
  `"Vive hoy en tu ho[g]ar."`. Una sola por título, de trazo redondo y nunca en
  artículos ni preposiciones.

## Publicar cambios

El proyecto de Vercel **no está conectado a GitHub**, así que un `git push` no despliega
solo. Para publicar:

```bash
vercel --prod --scope toperty
```

Vercel compila el sitio en remoto (`npm run build`) y publica la carpeta `out/` como
sitio estático; la configuración está en `vercel.json`. Conectar el repo requeriría
instalar la app de Vercel en la organización `casa01-mx` y darle acceso al team de
Toperty; conviene esperar a que exista el team de Casa 01.

## Pendientes conocidos

- **Aprobación de las propuestas** del sistema: neutros, estados (incluido el naranja de
  error `#B64A0D`), componentes de producto, íconos nuevos y movimiento.
- **Fotografía:** el kit trae solo piezas compuestas (con texto y logo). Hace falta un
  banco de fotos limpias para producto y campañas.
- **Tipografías:** la licencia web de George Sans Geometric y Gatyhare está confirmada.
  Los archivos no se ofrecen como descarga; si se quiere distribuir a proveedores,
  confirmar la licencia de redistribución.
- **Botones naranja en web:** Crema sobre Naranja Señal da 3.3:1 (solo AA para texto
  grande). Usar tamaño grande o preferir Verde Profundo para la acción principal.
- **Historial:** la v2 (Barro y Tinta) está en el commit `78c2582`; la v1, en `6144628`.
