# Plan de responsividad del Home (/es/ y /en/)

**Estado:** Implementado 
**Aplica a:** Página de inicio en español (`/es/`) e inglés (`/en/`)  
**Archivos implicados:** `public/styles/claude-home.css`, `public/scripts/claude-home.js`, `src/pages/es/index.astro`, `src/pages/en/index.astro`

---

## 1. Objetivo

Llevar el home a un nivel de calidad móvil y tableta acorde a WCAG 2.2 AA y a la paridad ES/EN exigida por el AGENTS.md, antes de considerar el MVP listo en el apartado de calidad.

## 2. Alcance

Ambas versiones (`/es/` y `/en/`) comparten exactamente el mismo CSS y JS (`claude-home.css` + `claude-home.js`), por lo que cualquier corrección aplica automáticamente a ambos idiomas. Solo cambia el texto visible.

## 3. Estado actual (veredicto previo)

El home **es responsive y se ve en móviles** en ambos idiomas. Cumple lo básico:

| Elemento | Estado |
|----------|--------|
| Meta viewport `width=device-width,initial-scale=1` | ✅ Presente en ambos |
| Escalado desktop con `--u = min(100vw,1440px)/1024` | ✅ Funciona |
| Breakpoint móvil `@media (max-width: 700px)` | ✅ Existe |
| Layout móvil (`position:static`, flujo normal, wrap de texto) | ✅ Funciona |
| JS `fit()` ajusta `letter-spacing` solo en desktop | ✅ Solo desktop |
| Paridad ES/EN (mismo CSS/JS/estructura) | ✅ Idéntico |

Sin embargo, tiene limitaciones que conviene pulir antes del MVP:

1. Un solo breakpoint a 700px (tablet y móvil apaisado quedan en layout desktop).
2. No hay menú hamburguesa en móvil (nav con `overflow-x:auto`).
3. Riesgo de solapamiento en orden de fuente móvil (hero, stats, servicios, CTA, footer).
4. Dependencia de la fuente Inter (Google Fonts) sin `font-display:swap`.
5. Sin pruebas automatizadas de responsive.

## 4. Recomendaciones (orden de prioridad)

### 4.1. Breakpoint intermedio (tablet ~768px)

**Qué añadir:** Un media query entre 700px y 1024px que:

- Aumente el tamaño base de texto a ≥16 px (tokens `--fs-body`, `--fs-aux`, etc.).
- Garantice touch targets ≥44 px en botones, enlaces de nav e iconos sociales (WCAG 2.2 AA).
- Ajuste la navegación para que los enlaces no queden tan apretados.

**Archivo afectado:** `public/styles/claude-home.css`

**Prioridad:** Alta | **Esfuerzo:** Bajo | **Impacto:** Alto (iPad, iPad mini, móviles en apaisado, laptops pequeñas)

### 4.2. Menú hamburguesa colapsable (móvil ≤700px)

**Qué añadir:**

- Botón de menú (hamburguesa) visible solo en móvil.
- Estado `open/closed` del `<nav>` gestionado por clase CSS/JS.
- El nav pasaría de fila con `overflow-x:auto` a menú desplegable vertical al pulsar el botón.

**Archivos afectados:**

- `public/styles/claude-home.css` (estilos del botón y nav oculto/mostrado)
- `public/scripts/claude-home.js` (toggle del menú y cierre al hacer clic en un enlace)

**Prioridad:** Alta | **Esfuerzo:** Medio | **Impacto:** Alto (UX y accesibilidad en móvil)

### 4.3. Verificación de solapamientos en orden de fuente móvil

**Qué hacer:** Revisar en DevTools Device Mode (iPhone SE, iPhone 12, Pixel, iPad) que en ≤700px, al pasar de `position:absolute` a flujo estático, no haya solapamientos entre:

- h1 y subtítulos del hero.
- CTAs del hero.
- Stats, servicios, CTA y footer.

Si hay solapamientos, ajustar márgenes/padding o reordenar elementos en el HTML/CSS.

**Archivos afectados:** `public/styles/claude-home.css` (posiblemente `src/pages/es/index.astro` y `src/pages/en/index.astro` si hay que reordenar elementos)

**Prioridad:** Media | **Esfuerzo:** Medio | **Impacto:** Medio-Alto (legibilidad y apariencia en móvil)

### 4.4. Fallback robusto de fuente Inter

**Qué añadir:**

- `font-display:swap` en la importación de Google Fonts.
- Pila de fallback ya presente (`font-family: Inter, system-ui, sans-serif`), asegurar que no haya desbordes en desktop si Inter falla.

**Archivo afectado:** `public/styles/claude-home.css` (línea 1)

**Prioridad:** Media | **Esfuerzo:** Bajo | **Impacto:** Medio (evita desbordes de texto en desktop si falla Google Fonts)

### 4.5. Pruebas visuales de responsive

**Qué hacer:** Renderizar la página en distintos anchos de dispositivo (375px, 390px, 768px, 1024px) y verificar sin desplazamiento horizontal ni solapamientos. Considerar pruebas en dispositivos reales antes del lanzamiento.

**Archivos afectados:** Ninguno (actividad de QA/verificación)

**Prioridad:** Media | **Esfuerzo:** Medio | **Impacto:** Medio (confianza antes del MVP)

## 5. Orden sugerido de ejecución

1. **Breakpoint tablet** (más rápido, mayor impacto inmediato en legibilidad).
2. **Menú hamburguesa** (requiere JS + CSS, clave para UX móvil).
3. **Verificación de solapamientos** (ajustes finos de CSS).
4. **Fallback de fuente** (ajuste menor de CSS).
5. **Pruebas visuales** (QA final en dispositivos).

## 6. Definition of done (criterios de aceptación)

- [x] El home se renderiza sin desplazamiento horizontal en anchos de 375px, 390px, 768px y 1024px (validado con Playwright).
- [x] En móvil (≤700px) existe un menú colapsable accesible (botón hamburguesa + estado open/closed) (validado con Playwright).
- [x] En tablet (701px–1023px) el texto es legible (16 px) y los touch targets son ≥44 px; en 1024 px se conserva intacta la composición de la imagen de referencia.
- [x] No hay solapamientos visibles entre h1, subtítulos, CTAs y secciones en móvil (validado con Playwright).
- [x] El comportamiento es idéntico en `/es/` y `/en/` (paridad ES/EN) (validado con Playwright).
- [x] La fuente Inter carga con `font-display:swap` y fallback robusto (ya existía).
- [x] Se verificó con Playwright en múltiples anchos de dispositivo (375px, 390px, 768px, 1024px).

## 7. Cambios realizados

| # | Cambio | Archivo | Estado |
|---|--------|---------|--------|
| 4.1 | Breakpoint tablet 701px–1023px: layout en flujo con texto base 16px, touch targets ≥44px, stats en 4 columnas, tarjetas y servicios en 3 columnas | `public/styles/claude-home.css` | ✅ Implementado |
| — | Viewport 1024px intacto: se eliminaron las reglas de tablet que reducían `min-width`/`min-height` de enlaces e iconos y deformaban la navegación y el footer en la imagen de referencia | `public/styles/claude-home.css` | ✅ Implementado |
| — | Áreas táctiles de 44×44 px en escritorio mediante pseudo-elementos, sin alterar dimensiones visibles | `public/styles/claude-home.css` | ✅ Implementado |
| 4.2 | Botón hamburguesa con `aria-label`, `aria-expanded` y área 44×44 px | `src/pages/es/index.astro`, `src/pages/en/index.astro` | ✅ Implementado |
| 4.2 | Botón de cierre (✕) en menú abierto con `aria-label`, fijado en la esquina superior derecha | `src/pages/es/index.astro`, `src/pages/en/index.astro`, `public/styles/claude-home.css` | ✅ Implementado |
| 4.2 | Nav como overlay full-screen: `position:fixed`, `z-index:40`, fondo oscuro, enlaces columna vertical con borde inferior | `public/styles/claude-home.css` | ✅ Implementado |
| 4.2 | Menú móvil según mockup: panel lateral derecho dentro del hero (72 %, esquina inferior izquierda redondeada, alto = hero), fondo oscurecido a la izquierda, cabecera con logo/nombre/cierre ✕, enlaces con chevron, AutoWorkIA como botón pill y selector ES\|EN al pie | `public/styles/claude-home.css`, `src/pages/es/index.astro`, `src/pages/en/index.astro` | ✅ Implementado |
| — | Home móvil (≤700 px) según mockup con escala fluida (clamp/vw): hero con retrato recortado sin fondo (`hero-mobile.png` vía `<picture>`), anillos azules + silueta de ciudad, titular en 6 líneas, subtítulo continuo en un solo bloque (`.hero-sub`), botones pill; cifras en 4 columnas con iconos y sin recortes; trayectoria en 2 columnas con tarjeta CAFAM (imagen 2.05:1) deslizable; servicios sobre `#edf2fe` con tarjetas de iconos; CTA y footer adaptados; hamburguesa dibujada en CSS | `public/styles/claude-home.css`, `public/assets/hero-mobile.png`, `src/pages/es/index.astro`, `src/pages/en/index.astro` | ✅ Implementado |
| 4.2 | Toggle JS del menú: abrir/cerrar con hamburguesa, cerrar con X, cerrar al hacer clic en enlace, cerrar con Escape, `aria-expanded` | `public/scripts/claude-home.js` | ✅ Implementado |
| 4.2 | `fit()` desactivado en ≤1023px (layout en flujo) y activo desde 1024px | `public/scripts/claude-home.js` | ✅ Implementado |
| — | Botones restaurados a las dimensiones de la imagen de referencia (hero fantasma 139 px; CTA 156/136 px) en ES y EN | `src/pages/es/index.astro`, `src/pages/en/index.astro` | ✅ Implementado |
| — | Paridad EN: `data-w` ajustados a los anchos reales del texto en inglés y reglas de sección alineadas para evitar solapamientos y estiramientos | `src/pages/en/index.astro` | ✅ Implementado |
| 4.4 | `font-display:swap` ya presente en importación de Google Fonts | `public/styles/claude-home.css` | ✅ Ya existía |
| — | Meta etiqueta CSP agregada para permitir scripts del mismo origen y estilos inline | `src/pages/es/index.astro`, `src/pages/en/index.astro` | ✅ Implementado |

## 8. QA / verificación visual (validado con Playwright)

| # | Tarea | Estado |
|---|-------|--------|
| 4.3 | Verificar solapamientos en orden de fuente móvil | ✅ Validado con Playwright |
| 4.5 | Pruebas en 375px, 390px, 768px, 1023px, 1024px, 1280px y 1440px; sin desplazamiento horizontal | ✅ Validado con Playwright |
| — | Fidelidad 1024px: geometría de hero, nav, botones, secciones, footer e iconos sociales idéntica a la referencia | ✅ Validado con Playwright |
| — | Menú hamburguesa abre/cierra con botón X en móvil y tablet | ✅ Validado con Playwright |
| — | Botón de cierre (X) en esquina superior derecha y panel lateral derecho | ✅ Validado con Playwright |
| — | Botón hamburguesa oculto en desktop (≥1024px) y visible en ≤1023px | ✅ Validado con Playwright |
| — | Touch targets ≥44px en botones, nav, footer, iconos sociales y enlaces "Ver caso" en móvil/tablet | ✅ Validado con Playwright |
| — | Botones hero (161/139) y CTA (156/136) con las proporciones de la imagen de referencia en ES y EN | ✅ Validado con Playwright |
| — | Paridad ES/EN: ambos idiomas sin solapamientos ni desbordes; textos EN con anchos naturales | ✅ Validado con Playwright |
| — | Móvil fiel al mockup en 320–700 px con escala fluida (sin texto diminuto ni huecos): hero, cifras con iconos, trayectoria + tarjeta CAFAM, servicios, CTA y footer; sin desplazamiento horizontal en 320/340/360/375/390/393/414/430/480/540/600/640/700 px | ✅ Validado con Playwright |
| — | Menú móvil abierto tipo panel lateral con chevrons, pill AutoWorkIA y ES\|EN; cierra con ✕ (alineada con la hamburguesa), Escape, enlace y toque fuera del panel (fondo oscurecido o resto de la página); bloquea clics de fondo; touch targets ≥44 px; encaja sin solapes desde 320 px | ✅ Validado con Playwright |

## 9. Notas sobre errores reportados

- **"A form field element should have an id or name attribute"**: No hay formularios en el home (ni en `src/` ni en `dist/`). Este error no proviene de nuestro código. Puede venir de una extensión del navegador, de una herramienta de auditoría (Lighthouse/axe) o de una página diferente.
- **"Content Security Policy of your site blocks the use of eval in JavaScript"**: No hay `eval()` en ningún archivo JS del proyecto, ni configuración CSP previa. Se agregó una meta etiqueta CSP en ambas páginas para permitir scripts del mismo origen y estilos inline (necesarios para el diseño). Si el error persiste, puede venir de una extensión del navegador o del entorno de hosting.

## 9b. Actualización propuesta (2026-12-20) [v+]

> Propuesta pendiente de aprobación; ver SISTEMA_DISENO v1.2 y ADR-12.

- Estado real: el Home ya tiene botón hamburguesa (`.mobile-menu-btn`) en `claude-home.js`; falta verificar los criterios de accesibilidad de SISTEMA_DISENO §9.1 (foco, Esc, scrim, `aria-controls`, scroll bloqueado) y extenderlo a las vistas internas.
- Puntos de corte: pasar de uno (700 px) a dos (900/640 px).
- Fotografía en tablet y móvil: máscara en los cuatro bordes, rostro visible; ajustar `object-position`.
- Iconos de la sección de automatización: 28 px en ≤900 px.
- Criterio de aceptación adicional: sin desbordes horizontales a 360, 390, 430, 600, 768, 820, 900, 901, 1024 y 1280 px (prueba P20).

## 10. Notas generales

- El archivo `src/styles/home.css` y `src/layouts/BaseLayout.astro` usan un sistema de CSS distinto (media queries en `home.css`) pero **no se aplican al home** actual; el home usa `public/styles/claude-home.css`. No tocar `home.css` ni `BaseLayout.astro` salvo que se decida migrar el home a ese sistema en el futuro.
- No se inventan datos reales ni se activa envío real del formulario (exclusiones del MVP según AGENTS.md).
- Los nombres de archivos de spec deben ir en minúsculas (ej. `plan-responsividad-home.md`).

---

*Plan implementado y validado con Playwright. Todas las pruebas pasaron: fidelidad geométrica total con la imagen de referencia en 1024 px, menú hamburguesa como panel lateral derecho (z-index:40) con cierre (✕) en la esquina superior derecha, enlaces táctiles (≥44 px), botón hamburguesa oculto en desktop y visible en ≤1023 px, botones con las dimensiones de la imagen (161/139 y 156/136), sin desplazamiento horizontal en 320–1440 px y paridad ES/EN sin solapamientos.*