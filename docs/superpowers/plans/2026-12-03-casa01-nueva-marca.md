# Casa 01 · Sitio de marca y sistema de diseño — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sitio estático (Next.js export) que documenta la nueva identidad de Casa 01 —estrategia, identidad visual, sistema de diseño y recursos— con scroll suave (Lenis), animaciones de scroll y transiciones de página (Motion), publicado en el mismo proyecto de Vercel.

**Architecture:** App Router con cinco rutas estáticas. Los tokens viven en `lib/tokens.ts` y un script genera `styles/tokens.css` (consumido por el sitio) y los entregables (`public/tokens/*`). Los primitivos de movimiento (`components/motion/*`) son independientes del contenido; los componentes de UI (`components/ui/*`) son los mismos que el sitio documenta. El contenido de cada página vive en `components/sections/<pagina>/*`.

**Tech Stack:** Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript, Motion 12 (`motion/react`), Lenis 1.3 (`lenis/react`), CSS Modules, `node:test` para tokens y contraste, fontTools para convertir Poppins a WOFF2.

Spec: `docs/superpowers/specs/2026-12-03-casa01-nueva-marca-design.md`

---

## Estructura de archivos

```
app/
  layout.tsx              fuentes locales, metadata (noindex), <Providers>, <Header>, <Footer>
  providers.tsx           SmoothScroll + TransitionProvider + MotionConfig (reducedMotion="user")
  globals.css             reset, base tipográfica, utilidades (.container, .g)
  page.tsx                Portada
  estrategia/page.tsx
  identidad/page.tsx
  sistema/page.tsx
  recursos/page.tsx
  not-found.tsx
  fonts/                  George-SemiboldItalic.woff2, Gatyhare-Bold.woff2, Poppins-{300..700}.woff2
components/
  motion/
    SmoothScroll.tsx      <ReactLenis root> salvo prefers-reduced-motion
    PageTransition.tsx    TransitionProvider, useTransitionRouter(), overlay con isotipo
    TLink.tsx             <a> que dispara la transición (fallback: Link normal)
    Reveal.tsx            aparición en viewport (fade + y), stagger opcional
    Title.tsx             título George con máscara por palabra; sintaxis "ho[g]ar" = letra Gatyhare
    RouteLine.tsx         ruta SVG que se dibuja con scroll (pathLength) + nodos
    ChapterRail.tsx       índice lateral de capítulos con nodos activos
    Horizontal.tsx        sección fija con desplazamiento horizontal
  brand/
    Logo.tsx              SVG inline currentColor, con/sin descriptor
    Isotipo.tsx           SVG inline currentColor
    Arc.tsx               arco de fondo (recurso base)
    icons.ts              paths del set (24px, trazo 1.75)
    Icon.tsx              wrapper (trazo 2 a ≤16px, 1.5 a ≥32px)
  ui/                     Button, Pill, Card, Node, Stepper, Field, Select, Checkbox, Radio,
                          Toggle, Tabs, Accordion, Modal, Toast, Slider (+ .module.css)
  site/
    Header.tsx            barra fija; tema según sección bajo ella (data-theme)
    Footer.tsx
    Chapter.tsx           <section data-theme="light|dark" id=…> con eyebrow numerado
    PartHero.tsx          apertura de cada parte (título XL, arco, ruta I-II-III-IV)
  sections/estrategia/*, sections/identidad/*, sections/sistema/*, sections/recursos/*
lib/
  tokens.ts               fuente de verdad de tokens (color, neutros, estados, tipo, espacio, radios, motion)
  contrast.ts             luminancia y ratio WCAG
  chapters.ts             índice de capítulos por página (id, número, título)
  simulador.ts            cálculo ilustrativo del simulador (renta con opción a compra / financiamiento)
scripts/
  build-tokens.mjs        lib/tokens.ts → styles/tokens.css, public/tokens/{casa01.css,casa01.tailwind.css,tokens.json}
  build-assets.sh         new-brand/ → public/kit/**, public/img/**, regenera ZIP completo (sin fuentes, PDF 3 dic)
  fonts.py                Poppins TTF → WOFF2 en app/fonts
tests/
  contrast.test.mjs       cada pareja documentada cumple el nivel que declara
  simulador.test.mjs      cálculos del simulador
styles/tokens.css         generado
public/kit/**             descargas
public/img/**             fotos y aplicaciones
```

## Tareas

### Task 1: Limpieza del repo y andamiaje
- [ ] `git rm` de `index.html`, `build.py`, `source/`, `brand/`.
- [ ] `.gitignore`: `node_modules/ .next/ out/ .DS_Store .vercel Gotham/ new-design-system/ new-brand/ casa01-iconos.html`.
- [ ] `package.json` (scripts `dev`, `build` = `node scripts/build-tokens.mjs && next build`, `test` = `node --test tests/`), `tsconfig.json`, `next.config.ts` (`output:'export'`, `trailingSlash:true`, `images.unoptimized:true`).
- [ ] `npm i next react react-dom motion lenis` y `npm i -D typescript @types/react @types/node`.
- [ ] Verificar: `npx next build` compila una página vacía. Commit.

### Task 2: Activos y fuentes
- [ ] `scripts/fonts.py` convierte Poppins 300–700 a WOFF2; copiar George y Gatyhare WOFF2 de los ZIP a `app/fonts/`.
- [ ] `scripts/build-assets.sh` copia logo, monocromáticos, isotipo (+ favicons), aplicaciones de color, ruta/nodos/arcos, plantillas, paleta, fotos y el PDF del 3 dic a `public/kit/`; regenera `casa01-brandbook-kit-completo.zip` sin tipografías e incluyendo tokens.
- [ ] Favicon: isotipo Verde Brote sobre Verde Profundo (`.ico` del kit) en `app/icon.ico`. Commit.

### Task 3: Tokens + contraste (TDD)
- [ ] `tests/contrast.test.mjs`: para cada pareja de `lib/tokens.ts → pairs` el ratio real ≥ al nivel declarado (AA = 4.5, AA grande = 3). Falla primero.
- [ ] `lib/contrast.ts` + `lib/tokens.ts` (paleta, neutros derivados de Verde Profundo, estados con error naranja oscuro AA sobre Crema y blanco, tipografía web 64/40/16, espacio 8·16·24·32·48·64·96·128, radios 16/24/40/999, motion).
- [ ] `scripts/build-tokens.mjs` genera CSS (`--c01-*`), preset Tailwind v4 (`@theme`) y JSON. Tests pasan. Commit.

### Task 4: Primitivos de marca y movimiento
- [ ] `Logo`, `Isotipo`, `Arc`, `Icon` + `icons.ts` (14 íconos del set anterior + íconos del modelo).
- [ ] `SmoothScroll`, `TransitionProvider`/`TLink` (cubrir → `router.push` → scroll 0 inmediato → descubrir; intro con logo en primera carga), `Reveal`, `Title`, `RouteLine`, `ChapterRail`, `Horizontal`.
- [ ] `Header` (tema por sección con IntersectionObserver), `Footer`, `Chapter`, `PartHero`.
- [ ] Verificar en navegador con una página de prueba. Commit.

### Task 5: Componentes UI
- [ ] Button (verde-brote, verde-profundo, naranja, amarillo, contorno; tamaños; estados hover/focus/disabled; texto en mayúsculas Poppins Bold +200), Pill, Card (radio 24, sin sombra), Node, Stepper (ruta), Field, Select, Checkbox, Radio, Toggle, Tabs, Accordion, Modal, Toast, Slider.
- [ ] `lib/simulador.ts` + `tests/simulador.test.mjs` (TDD). Commit.

### Task 6: Portada `/`
- [ ] Hero: logo revelado + «Tu nueva dirección», ruta de cuatro nodos (Estrategia, Identidad, Sistema, Recursos) que se dibuja con scroll, manifiesto corto, paleta en bloques, CTA a cada parte. Commit.

### Task 7: `/estrategia`
- [ ] Capítulos 01–07 con el contenido literal del brandbook (págs. 4–13). Commit.

### Task 8: `/identidad`
- [ ] Capítulos 08–17 (págs. 15–30): logo y aplicaciones con los SVG reales, usos incorrectos recreados con CSS sobre el SVG, color con barra de proporción animada y tabla de contraste calculada, tipografía con jerarquía y letra intervenida interactiva, la ruta animada, fotografía (3 tratamientos), diagramación, aplicaciones en carrusel horizontal, lo que no hacemos. Commit.

### Task 9: `/sistema`
- [ ] Tokens (tablas generadas desde `lib/tokens.ts`), componentes vivos con estados, iconografía con tamaños y reglas, motion (curvas demostrables), patrón: landing con simulador funcional. Commit.

### Task 10: `/recursos`
- [ ] Tarjetas de descarga por categoría con formatos y peso, ZIP completo, bloque de tokens con «copiar». Commit.

### Task 11: Publicación
- [ ] `vercel.json` (framework nextjs, header `X-Robots-Tag: noindex, nofollow`), `.vercelignore` (excluye material de trabajo), README v3.
- [ ] `npm test && npm run build`; revisión visual de las 5 rutas a 1440 y 390 px y con reduced motion.
- [ ] Commit, `git push origin main`, `vercel --prod --scope toperty`; verificar 200 en rutas y descargas.
