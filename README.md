# CASA 01 · Sistema de diseño

Fundamentos visuales, componentes y tokens para construir los productos digitales de
CASA 01. Derivado del Manual de identidad corporativa entregado por IGS.

**→ https://casa01-design-system.vercel.app**

> **Estado: v1.0 — en revisión.** Este documento está publicado para aprobación del
> equipo de CASA 01. Hasta que se apruebe, los valores pueden cambiar; no se
> recomienda consumir los tokens en producción todavía.

El sitio está en `noindex` y no se enlaza desde ningún lado: solo llega quien tenga
el enlace. Hoy vive en el team de Vercel de Toperty de forma temporal, hasta que
exista el team de CASA 01.

## Contenido

El sistema cubre once secciones:

| # | Sección | Qué define |
|---|---|---|
| 01 | Marca | Idea de marca, propósito, valores |
| 02 | Logotipo | Versiones, área de seguridad, tamaño mínimo, usos incorrectos |
| 03 | Color | Paleta primaria, neutrales, semánticos, reglas de contraste |
| 04 | Tipografía | Montserrat (display) + Faustina (texto), escala y presets |
| 05 | Espacio y forma | Escala de espaciado, radios, sombras, contenedores |
| 06 | Recurso gráfico | "El marco", el elemento gráfico derivado del logotipo |
| 07 | Iconografía | Estilo, grosor y set base (lucide) |
| 08 | Componentes | Botones, campos, tarjetas, alertas, badges, tablas |
| 09 | Patrones | Composiciones recurrentes de producto |
| 10 | Tono de voz | Cómo escribe CASA 01 |
| 11 | Tokens para código | Variables CSS `--c01-*` listas para copiar |

## Marca en corto

| | |
|---|---|
| **Arena** (fondo) | `#F2EEEB` |
| **Azul** (tinta / primario) | `#182631` |
| **Naranja** (acento / CTA) | `#C16017` |
| **Display** | Montserrat |
| **Texto** | Faustina |

La paleta completa, los neutrales y los colores semánticos están en la sección 03 y,
como variables CSS, en la sección 11.

## Estructura del repo

```
index.html      Sitio publicado. Página única, sin build ni dependencias.
build.py        Regenera index.html a partir del canvas de diseño.
source/         Canvas de diseño original (.dc.html) y su runtime.
brand/          Manual de identidad corporativa de CASA 01 (PDF, fuente de verdad).
vercel.json     Configuración del despliegue estático.
.vercelignore   Al deploy solo sube index.html; source/ y brand/ se quedan en el repo.
```

## Ver en local

```bash
python3 -m http.server 8787
# abrir http://localhost:8787
```

No hay `npm install` ni build: `index.html` es autocontenido. Solo carga desde CDN
las tipografías (Google Fonts) y los iconos (lucide).

## Editar

La fuente editable es el canvas `source/Casa01 Design System.dc.html`. Después de
modificarlo:

```bash
python3 build.py
```

`build.py` sube el bloque `<helmet>` del canvas al `<head>`, deja el cuerpo intacto y
reemplaza la única lógica del canvas (inicializar los iconos) por un script plano. No
altera ningún estilo ni contenido: lo publicado es idéntico a lo diseñado.

Para cambios menores de copy o color se puede editar `index.html` directamente, pero
entonces conviene reflejarlos también en el canvas para que no se pierdan en la
siguiente regeneración.

## Publicar cambios

El proyecto de Vercel **no está conectado a GitHub**, así que un `git push` no
despliega solo. Para publicar:

```bash
python3 build.py          # si tocaste el canvas
vercel --prod --scope toperty
```

Conectar el repo requeriría instalar la app de Vercel en la organización
`casa01-mx` y darle acceso al team de Toperty. Conviene esperar a que exista el
team de CASA 01 en Vercel y conectarlo ahí.

## Pendientes conocidos

- **Aprobación del equipo de CASA 01** sobre paleta, tipografía y componentes.
- **Extraer los tokens a un paquete consumible** (`tokens.css` / preset de Tailwind v4)
  para que los repos de producto — sitio web, simulador, formularios — lo importen en
  lugar de copiar valores a mano. Hoy las variables `--c01-*` viven dentro de esta
  página.
- **Licencias tipográficas:** Montserrat y Faustina son de Google Fonts (SIL Open Font
  License), sin restricción para uso comercial ni self-hosting.
