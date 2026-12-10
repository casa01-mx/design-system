# Casa 01 · Manual de marca y sistema de diseño

Estrategia, identidad visual, sistema de diseño y recursos de la nueva marca de Casa 01.

**→ https://casa01-design-system.vercel.app**

**¿Vas a diseñar piezas con Claude?** Conecta este repo y pide que siga
[`DESIGN.md`](DESIGN.md): ahí están las reglas de color, tipografía, la ruta, formatos y voz.
Los valores exactos están en `public/tokens/`.

> **Estado: v3.1.** Nueva identidad completa (logo, color, tipografía y concepto «En ruta»),
> basada en el *Brandbook Casa 01 v1.0* del 3 de diciembre de 2026. Lo que el brandbook no
> define (neutros, estados, componentes de producto, iconografía y movimiento) está
> marcado como **Propuesta** en el sitio y queda pendiente de aprobación.
>
> **v3.1 (10 dic 2026)** alinea el sistema con la landing aprobada por la gerencia
> ([landing-prototipos](https://github.com/casa01-mx/landing-prototipos)): la acción principal
> pasa a Amarillo Sol sobre cualquier fondo; Naranja Señal queda como señal (antetítulos, chips,
> la ruta sobre claro); chips con texto chico sobre `#C04D0D`; antetítulos a +200; la ruta se
> dibuja completa de nodo a nodo al entrar en pantalla; la letra en Gatyhare entra con su
> palabra; velo plano o sombra de texto suave para texto sobre foto; patrones de landing
> (navegación, hero, tarjetas de programa, WhatsApp). Detalle en [`DESIGN.md`](DESIGN.md).

El sitio está en `noindex` y no se enlaza desde ningún lado: solo llega quien tenga el
enlace. Hoy vive en el team de Vercel de Toperty de forma temporal, hasta que exista el
team de Casa 01.

## Contenido

| Parte | Qué define |
|---|---|
| Portada | Logo, manifiesto, concepto «En ruta», paleta y acceso a las cuatro partes |
| I · Estrategia | Por qué existe, cómo funciona, público y buyer personas, propuesta de valor, arquetipo, manifiesto, voz y tono, lenguaje y datos vigentes |
| II · Identidad visual | Logo y sus usos, isotipo, color, tipografía y letra intervenida, la ruta, fotografía, formatos, aplicaciones y lo que no hacemos |
| III · Sistema de diseño | Principios, tokens, componentes vivos, **formularios** (réplica funcional del formulario General de `application-form-casa01`), iconografía, movimiento y un ejemplo en producto con simulador |
| IV · Producto | Tema sobrio para apps internas y portales (solo Poppins, color de marca en la estructura), mapa único de estados, gráficas y lo que mejoramos respecto a Toperty |
| V · Recursos | Kit de descargas y tokens en CSS, Tailwind v4 y JSON |

### Apps de ejemplo

Navegables, con datos ficticios y sin guardar nada. Cada vista tiene su URL (`#vista`).

| Ruta | Qué replica |
|---|---|
| `/apps/crm/` | El CRM de Casa 01 (`casa01-lead-outbound-system`): pipeline de 9 etapas, detalle del lead con la actividad de los agentes, dashboard, inventario de aliados, entregas y crons, equipo |
| `/apps/portal/` | Portal de clientes, a partir de `toperty-platform`: inicio con la ruta, mi vivienda y plan de pagos, pagos por SPEI y pendientes, documentos, configuración |
| `/apps/admin/` | Portal administrativo, a partir de `toperty-platform`: viviendas y acta de cierre, seguimiento, pagos, contratos y firma, notificaciones |

## Marca en corto

| | |
|---|---|
| **Verde Profundo** (principal, 55 %) | `#0E4C4B` |
| **Crema** (fondo claro, 30 %) | `#F4F4F4` |
| **Verde Brote** (avance, 8 %) | `#AAC655` |
| **Naranja Señal** (señal, 5 %) | `#E45C10` |
| **Amarillo Sol** (acción: botones, 2 %) | `#FACD4C` |
| **Títulos** | George Sans Geometric SemiBold Italic |
| **Letra intervenida** | Gatyhare Bold, una sola letra por título |
| **Texto** | Poppins |

## Stack

Next.js 16 (App Router, export estático) · React 19 · Motion (animaciones) · Lenis
(scroll suave) · CSS Modules. Es el mismo stack de toperty.co.

## Estructura del repo

```
app/(site)/          Sitio de marca: portada, estrategia, identidad, sistema, producto, recursos
app/(apps)/apps/     Apps de ejemplo: crm, portal, admin (layout de aplicación, sin scroll suave)
components/brand/    Logo, isotipo, arco e íconos (SVG inline con currentColor)
components/motion/   Transición de página, títulos, ruta, revelados, índice lateral
components/ui/       Componentes del sistema (botón, campos, carga de archivos, tabs, modal, avisos…)
components/forms/    Formulario de una pregunta por pantalla (Wizard)
components/apps/     Kit de producto (marco, tabla, insignias, KPI, gráficas) y las tres apps
lib/forms/           Motor de formularios y el formulario General (réplica de application-form-casa01)
lib/validaciones.ts  CURP, RFC, celular, CP, correo y mayoría de edad para México
lib/demo.ts          Datos ficticios de las apps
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

- **Datos que no coinciden entre el brandbook y producción** (el sitio de marca usa los del
  brandbook; el formulario de ejemplo, los de producción):
  - Programa: «Renta con opción a compra» (brandbook) vs. «Renta para Comprar» (formularios y landing).
  - Ingreso mínimo: $50,000 sumados entre hasta 2 personas vs. $50,000 **por persona**, hasta 3.
  - Valor de la vivienda: $4M a $6M vs. $2M a $6M.
- **Migrar los formularios y el CRM de Casa 01 a la v3:** hoy usan los tokens de la v2
  (Papel, Tinta, Barro, Bricolage).
- **Aprobación de las propuestas** del sistema: neutros, estados (incluido el naranja de
  error `#B64A0D`), componentes de producto, íconos nuevos y movimiento.
- **Fotografía:** el kit trae solo piezas compuestas (con texto y logo). Hace falta un
  banco de fotos limpias para producto y campañas.
- **Tipografías:** la licencia web de George Sans Geometric y Gatyhare está confirmada.
  Los archivos no se ofrecen como descarga; si se quiere distribuir a proveedores,
  confirmar la licencia de redistribución.
- **Contenido de la landing contra la guía de voz** (textos finales de Quiiven aprobados; no se
  tocaron): el antetítulo «Tu casa con renta con opción a compra» usa «casa» fuera del logo, y la
  etiqueta «Si todavía no tienes enganche» roza «sin enganche» a secas. Además el paso «Hazla
  tuya» dice «70 cuotas» y la base de conocimiento habla de hasta 60 meses.
- **Formularios y portales** mantienen la acción en Verde Profundo (tema de producto). Si la
  gerencia quiere el amarillo también en el formulario de aplicación, hay que cambiarlo en
  `application-form-casa01`.
- **Historial:** la v3.0 está en el commit `231c38a`; la v2 (Barro y Tinta), en `78c2582`; la v1, en `6144628`.

## Derechos

La marca Casa 01, su logo, sus activos y el brandbook son de Casa 01. Este repositorio es
público como referencia de trabajo para el equipo y sus proveedores; no concede licencia para
usar la marca. George Sans Geometric y Gatyhare tienen licencia de uso web para Casa 01: no se
redistribuyen ni se instalan fuera de ese uso. Poppins es de Google Fonts (SIL Open Font License).
