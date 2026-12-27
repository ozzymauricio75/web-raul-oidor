# SISTEMA_DISENO.md v1.2 (propuesta) — Sitio Profesional Raúl Oidor

**Estado:** Aprobado  
**Versión:** 1.2 (propuesta de actualización sobre 1.1; pendiente de aprobación)  
**Etapa:** 1 (MVP)  
**Fecha:** 17 de diciembre de 2026  
**Aplica a:** Implementación del HOME en Astro (bloque B2 y B3). Refleja el diseño visual entregado por Claude como fuente de verdad (`references/pantallas/home-raul-oidor/`).  
**Tipo de documento:** Especificación de diseño visual (tokens, decisiones, valores, usos y restricciones). No contiene código, ni instrucciones de instalación, ni dependencias.

---

> **Actualización 2026-12-20 (propuesta v-siguiente):** cambios marcados con «[v+]» o descritos en `CAMBIOS_DOCUMENTACION.md`. Estado de lo nuevo: **propuesto, pendiente de aprobación expresa del propietario**.

## 1. Propósito y alcance

Este documento registra el sistema de diseño aprobado para el sitio profesional de Raúl Oidor, alineado con la implementación de Claude. Define los tokens visuales, la paleta cromática, la tipografía, el sistema de posicionamiento, el espaciado, los radios, las reglas de componentes, el comportamiento responsive, los criterios de accesibilidad y los principios de composición.

**Alcance vigente:** respeta la línea base de esfuerzo (147 h + 22,05 h de reserva), el presupuesto máximo y las restricciones del stack aprobado (Astro SSG, HTML semántico, CSS puro, sin CMS/backend/auth/panel/analítica). Este documento no crea tareas, no modifica otros documentos, no instala dependencias y no escribe código.

---

## 2. Dirección de diseño

La dirección visual aprobada es la entregada por Claude, caracterizada por:

- Diseño basado en posicionamiento absoluto con escala relativa (`--u = min(100vw, 1440px)/1024`), ancho base 1024px.
- Fondo oscuro azulado (`#0a1830`) como color primario de marca.
- Acentos en azules (`#2f7cf6`, `#1d5fc4`, `#0a6cff`).
- Tipografía Inter (Google Fonts) en pesos 400–800.
- Secciones con alturas definidas por variable `--sh` (section height).
- Elementos posicionados con coordenadas `--x/--y/--w/--h` escaladas por `--u`.
- Comportamiento responsive con dos puntos de corte, 900 px y 640 px [v+] (ver §9).

---

## 3. Paleta cromática aprobada

Se aprueban los tonos utilizados en el diseño de Claude:

| Token | Valor | Rol principal | Usos aprobados |
|-------|-------|---------------|----------------|
| Fondo principal | `#0a1830` | Fondo hero, CTA, footer, cuerpo | Hero, sección contacto, footer |
| Fondo secundario oscuro | `#0d1d3c` | Sección stats | Indicadores de experiencia |
| Fondo sección trayectoria | `#f5f7fa` | Sección sobre mí / proyectos | Fondo claro con texto oscuro |
| Fondo sección servicios | `#e6eaf1` | Sección servicios | Servicios con texto oscuro |
| Acento primario | `#2f7cf6` | Enlaces activos, iconos, underline nav | Logo, nav active, iconos |
| Acento secundario | `#1d5fc4` | Kicker, reglas, texto de acento | Kicker, rules, svc |
| Botón primario | `#0a6cff` | Botones de llamada a acción | Botones `.pri` |
| Texto claro | `#ffffff` | Texto sobre fondos oscuros | Hero, CTA, footer |
| Texto oscuro | `#14233f` | Texto sobre fondos claros | Path, servicios |
| Texto secundario oscuro | `#26344f` | Cuerpo de texto en secciones claras | `.body` |
| Texto atenuado | `#aab6cc` | Texto secundario, dim | `.dim` |
| Bordes y líneas | `rgba(255,255,255,.3)` / `#c3ccda` | Líneas divisorias | `.vline`, `.hline`, `.sep` |
| Sombra tarjetas | `rgba(20,40,80,.12)` | Sombra de tarjetas | `.card` |

**Reglas de uso:**
- No se incluye verde mineral en la paleta principal.
- El mismo sistema de tokens rige en español e inglés (sin variación cromática por idioma).
- Los fondos de sección son: hero (`#0a1830` con gradiente), stats (`#0d1d3c`), path (`#f5f7fa`), servicios (`#e6eaf1`), CTA (`#0a1830`), footer (`#0b1933`).

---

## 4. Tipografía

### 4.1 Familia aprobada

| Familia | Uso | Pesos aprobados | Origen |
|---------|-----|-----------------|--------|
| Inter | Todo el texto (títulos, cuerpo, interfaz, navegación) | 400, 500, 600, 700, 800 | Alojada en el sitio (`public/fonts/`) [v+] |

### 4.2 Escala tipográfica (referencia del diseño de Claude)

| Elemento | Tamaño (desktop) | Línea (desktop) |
|----------|------------------|-----------------|
| Hero H1 | 43.3 px | 48 px |
| Kicker | 12.5 px | 16 px |
| Cuerpo hero | 15 px | 20 px |
| Botones | 14 px | — |
| Sección stats | 15–19 px | 20 px |
| Sección trayectoria | 12.5–29 px | 16–33 px |
| Sección servicios | 12.5–27 px | 16–29.5 px |
| CTA | 14–29 px | 20–34 px |
| Footer | 7–17 px | 11–22 px |

### 4.3 Decisiones registradas sobre tipografía

- Inter es la única familia tipográfica; se sirve desde el propio sitio (archivos woff2 en `public/fonts/`, `font-display: swap`) [v+], sin llamadas a Google Fonts (F1_SEGURIDAD_PRIVACIDAD §13.1).
- Los mismos pesos y familias aplican en ES y EN (sin variación tipográfica por idioma).
- El script `script.js` ajusta dinámicamente el `letter-spacing` de cada línea (`data-w`) para que ocupe el ancho exacto del diseño.
- `white-space: nowrap` en desktop; texto normal en móvil.

---

## 5. Sistema de posicionamiento y escala

El diseño utiliza un sistema de posicionamiento absoluto con escala relativa:

| Token | Valor | Descripción |
|-------|-------|-------------|
| `--u` | `calc(min(100vw, 1440px)/1024)` | Factor de escala relativo a ancho base 1024px |
| Ancho página | `calc(1024 * var(--u))` | Ancho fijo centrado, `margin: 0 auto` |
| `--sh` | Variable por sección | Altura de sección en unidades base |
| `--x, --y` | Coordenadas | Posición izquierda y superior escaladas por `--u` |
| `--w, --h` | Dimensiones | Ancho y alto escalados por `--u` |
| `--fs` | Tamaño fuente | Escalado por `--u` |
| `--lh` | Línea altura | Escalado por `--u` |

**Regras:**
- `.page` tiene ancho `calc(1024 * var(--u))`, centrado, `overflow: hidden`.
- `.s` (sección) tiene `height: calc(var(--sh) * var(--u))`, `position: relative`.
- `.a` (elemento absoluto) se posiciona con `left: calc(var(--x) * var(--u))`, `top: calc(var(--y) * var(--u))`, `width: calc(var(--w) * var(--u))`, `height: calc(var(--h) * var(--u))`.
- En móvil (`max-width: 700px`), `.a` pasa a `position: static` con `width: auto`, `height: auto`.

---

## 6. Espacio y contenedor

| Token | Valor | Uso |
|-------|-------|-----|
| Contenedor | 1024 px | Ancho fijo de página, centrado |
| Espaciado | Escalado por `--u` | Todos los márgenes y rellenos derivados de `--u` |

No hay retícula de columnas fija; el posicionamiento es absoluto por coordenadas.

---

## 7. Radios y bordes

| Radio | Valor | Uso aprobado |
|-------|-------|--------------|
| Botón | 7 px (7 * var(--u)) | Botones `.btn` |
| Tarjeta | 5 px (5 * var(--u)) | Tarjetas `.card` |

**Rango aprobado:** 5–7 px en el diseño de Claude.

---

## 8. Reglas de componentes

| Componente | Fondo | Texto | Acento / borde | Radio | Estados |
|------------|-------|-------|----------------|-------|---------|
| Botón primario (`.btn.pri`) | `#0a6cff` | `#ffffff` | Sombra `rgba(10,108,255,.35)` | 7 * var(--u) | Por defecto, hover (brightness 1.15, translateY -1px) |
| Botón ghost (`.btn.ghost`) | Transparente | Hereda | Borde `rgba(255,255,255,.8)` | 7 * var(--u) | Por defecto, hover |
| Botón línea (`.btn.line`) | Transparente | Hereda | Borde `#1d5fc4` | 7 * var(--u) | Por defecto, hover |
| Botón dark (`.btn.dark`) | `#0c1a33` | `#ffffff` | — | 7 * var(--u) | Por defecto, hover |
| Tarjeta (`.card`) | `#ffffff` | `#14233f` | Sombra `rgba(20,40,80,.12)` | 5 * var(--u) | Hover: translateY -4px, sombra mayor |
| Logo (`.logo`) | — | `#2f7cf6` fill | — | — | Por defecto |
| Navegación (`.nl`) | — | Hereda | Underline `#2f7cf6` (activo) | — | Activo con subrayado |
| Idioma (`.lang`) | — | Hereda | — | — | Selector ES/EN |

---

## 9. Responsive [v+ v1.2]

| Breakpoint | Rango | Comportamiento |
|------------|-------|----------------|
| Escritorio | Más de 900 px | Escala `--u = min(100vw,1440px)/1024` sobre base 1024 px; navegación completa en línea |
| Tablet | 641–900 px | Unidades reales (1 `--u` = 1 px); menú hamburguesa; fotografía al 40 % del ancho con título y texto limitados al 58 % para no solaparse; tarjetas en 2 columnas |
| Móvil | Hasta 640 px | Una columna; estadísticas en cuadrícula 2×2; proyectos destacados en carrusel de desplazamiento; sin fotografía detrás de los títulos en vistas internas |

### 9.1 Decisiones registradas

- Los puntos de corte reemplazan al único de 700 px de v1.1 (ADR-12). La composición de escritorio y sus proporciones aprobadas no cambian.
- **Menú hamburguesa (RF-18):** botón con `aria-expanded` y `aria-controls`; panel con fondo (scrim); se cierra con Esc, clic fuera o al elegir un enlace; el foco pasa al panel al abrir y vuelve al botón al cerrar; scroll bloqueado mientras está abierto; panel cerrado sin elementos focuseables; objetivos táctiles de al menos 44 px; capa por encima del contenido del hero.
- **Fotografía del titular:** desvanecida en sus cuatro bordes (máscara), nunca recortada con bordes duros. En el Home, `object-position` ajustado para mantener el rostro visible. En vistas internas se oculta en móvil y se reduce en tablet.
- **Iconos de automatización:** 28 px en tablet y móvil (nunca a escala de escritorio).
- **Paridad tipográfica Inicio/vistas internas** (valores sobre lienzo de 1024 px): navegación 12,5; kicker 12,5; h1 43,3; h2 29; subtítulo 15; botones 14; pie 10,5. Las vistas internas no definen una escala propia.
- Las imágenes `hero.jpg` y `ciudad.jpg` se conservan; el texto en móvil no requiere márgenes negativos porque el layout es en flujo.

------------|-------|----------------|
| Desktop | Desde 701 px | Posicionamiento absoluto, `--u` activo, texto nowrap |
| Móvil | Hasta 700 px | `.a` estático, `width: auto`, `height: auto`, texto normal, hero en flex, stats en grid 2 columnas, servicios en grid 2 columnas, tarjetas apiladas |

### 9.1 Decisiones registradas

- Breakpoint único en `700px`.
- En móvil, `.hero` usa `display: flex` con `flex-wrap`, `.photo` ocupa ancho completo con `object-position: 62% top`.
- `.fade`, `.rule`, `.vline`, `.hline`, `.sep` se ocultan en móvil.
- Las imágenes `hero.jpg` y `ciudad.jpg` se muestran con márgenes negativos en móvil para cubrir ancho completo.

---

## 10. Accesibilidad

- Cada página declara `lang="es"` o `lang="en"` en `<html>`.
- Enlaces `hreflang` bidireccionales ES↔EN, con `x-default` apuntando a español.
- Navegación con `aria-label` y enlaces semánticos.
- Imágenes con atributo `alt`.
- Contraste mínimo WCAG 2.2 AA en pares fondo/texto aprobados.
- Iconos decorativos con `aria-hidden="true"`.

---

## 11. Movimiento y animación

- Transiciones sutiles: `filter` y `transform` con duración 0.2s en botones y tarjetas.
- `scroll-behavior: smooth` en `html`.
- Se respeta `prefers-reduced-motion` (definido en `global.css` del proyecto).

---

## 12. Principios de composición

1. **Posicionamiento absoluto controlado:** cada elemento tiene coordenadas `--x/--y/--w/--h` escaladas por `--u`.
2. **Una altura de sección por bloque:** `--sh` define la altura de cada sección (518, 107, 320, 268, 203, 120).
3. **Hero como punto focal:** fotografía de Raúl a la derecha, contenido textual a la izquierda, fondo degradado.
4. **Consistencia ES/EN:** mismo diseño visual, mismo slug, solo varía el contenido textual.
5. **No hay elementos decorativos superfluos:** cada elemento tiene función comunicativa.

---

## 13. Decisiones registradas (resumen)

1. Tipografía: Inter (Google Fonts), pesos 400–800.
2. Paleta: fondos azules oscuros (`#0a1830`, `#0d1d3c`, `#0b1933`), fondos claros (`#f5f7fa`, `#e6eaf1`), acentos `#2f7cf6`, `#1d5fc4`, `#0a6cff`.
3. Sistema de posicionamiento absoluto con `--u = min(100vw, 1440px)/1024`, ancho base 1024px.
4. Alturas de sección definidas por `--sh`.
5. Radios: 7px botones, 5px tarjetas.
6. Puntos de corte responsive en 900 px y 640 px [v+].
7. Script de ajuste dinámico de `letter-spacing` por línea de texto.
8. Accesibilidad WCAG 2.2 AA como referencia.
9. Un sistema de diseño único para ES y EN.
10. Imágenes locales en `public/` (hero.jpg, ciudad.jpg y foto de perfil). [v+] Las imágenes con nombres de clientes (cafam, omega, herpo) se retiran y se sustituyen por visuales sectoriales o neutros (ADR-13).

---

## 14. Restricciones vigentes

- No se añade verde mineral a la paleta principal.
- No se introducen librerías o frameworks CSS innecesarios.
- No se sustituyen componentes por alternativas propias.
- No se eliminan funcionalidades existentes sin justificación.
- Este documento no contiene código, no instala dependencias y no modifica el alcance, el presupuesto ni la línea base de horas vigentes.

---

## 15. Mantenimiento y versión

- **Versión aprobada:** 1.1. **Versión propuesta:** 1.2 (puntos de corte 900/640, menú móvil, reglas de foto, fuente local, imágenes sectoriales).
- Cualquier cambio a tokens, paleta, tipografía, escala, radios o principios requiere revisión y aprobación del propietario y se registra como nueva versión de este documento.
- Este documento es referencia para la implementación del HOME; no sustituye a `SPEC.md`, `ARQUITECTURA.md`, `MODELO_CONTENIDO.md` ni a `DESCOMPOSICION_IMPLEMENTACION.md`.

---

**Fin del documento.**