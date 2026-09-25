# CASA 01 · Sistema de diseño

Manual de marca y sistema de diseño de CASA 01: fundamentos visuales, componentes,
tokens y una aplicación completa en producto.

**→ https://casa01-design-system.vercel.app**

> **Estado: v2.0 — propuesta.** Rebrand más playful de la v1: mismo logotipo, nueva
> actitud, pensada para una startup que quiere cambiar cómo México y Latinoamérica
> llegan a su primera vivienda. Hasta que se apruebe, los valores pueden cambiar; no
> se recomienda consumir los tokens en producción todavía.

El sitio está en `noindex` y no se enlaza desde ningún lado: solo llega quien tenga
el enlace. Hoy vive en el team de Vercel de Toperty de forma temporal, hasta que
exista el team de CASA 01.

## Contenido

| Sección | Qué define |
|---|---|
| Manifiesto | Por qué existe CASA 01 y cómo habla |
| Logotipo | Qué se mantiene de la v1 y sobre qué fondos va cada versión |
| Color | Barro y Tinta como base; Cielo, Jacaranda, Nopal y Sol como acentos |
| Tipografía | Bricolage Grotesque (display), Instrument Serif (acento), Geist (UI) |
| Trazos | Recursos gráficos en trazo tinta de 1.5 px o color plano |
| Imagen | Ilustración (el sueño) y fotografía (la prueba) |
| Componentes | Botones, campos, tarjetas, stickers |
| Aplicaciones | Landing de casa01.mx con simulador y solicitud interactivos |
| Para el equipo de producto | Variables CSS `--c01-*` listas para copiar |

## Marca en corto

| | |
|---|---|
| **Papel** (fondo) | `#F6F0E6` |
| **Tinta** (texto / base) | `#182631` |
| **Barro** (acento / CTA) | `#E4661F` |
| **Naranja logotipo** (solo logo) | `#C16017` |
| **Display** | Bricolage Grotesque |
| **Acento** | Instrument Serif (itálica, 1–4 palabras) |
| **UI** | Geist |

La paleta completa y los tokens de forma están, como variables CSS, en la última
sección del sitio.

## Estructura del repo

```
index.html      Sitio publicado. HTML autocontenido exportado del canvas de diseño.
brand/          Manual de identidad corporativa de la v1 (PDF de IGS).
vercel.json     Configuración del despliegue estático.
.vercelignore   Lista blanca: al deploy solo suben index.html y vercel.json.
build.py        Generador de la v1. No usar: sobrescribe index.html con la v1.
source/         Canvas de la v1 que usa build.py.
```

La v1 (Montserrat + Faustina) sigue en el historial de git, en el commit `6144628`.

## Ver en local

```bash
python3 -m http.server 8787
# abrir http://localhost:8787
```

También funciona abriendo `index.html` directo en el navegador. No hay
`npm install` ni build: tipografías, imágenes y scripts van embebidos en el HTML y
se desempacan en el navegador al cargar.

## Editar

`index.html` es un bundle exportado, no se edita a mano. Los cambios se hacen en el
canvas de diseño; después se exporta de nuevo como HTML autocontenido y se
reemplaza `index.html` con ese archivo tal cual.

## Publicar cambios

El proyecto de Vercel **no está conectado a GitHub**, así que un `git push` no
despliega solo. Para publicar:

```bash
vercel --prod --scope toperty
```

Conectar el repo requeriría instalar la app de Vercel en la organización
`casa01-mx` y darle acceso al team de Toperty. Conviene esperar a que exista el
team de CASA 01 en Vercel y conectarlo ahí.

## Pendientes conocidos

- **Aprobación del equipo de CASA 01** sobre la propuesta v2.
- **Extraer los tokens a un paquete consumible** (`tokens.css` / preset de Tailwind v4)
  para que los repos de producto — sitio web, simulador, formularios — lo importen en
  lugar de copiar valores a mano. Hoy las variables `--c01-*` viven dentro de esta
  página.
- **Licencias tipográficas:** Bricolage Grotesque, Instrument Serif y Geist son de
  Google Fonts (SIL Open Font License), sin restricción para uso comercial ni
  self-hosting. Gotham se retira de la comunicación digital.
