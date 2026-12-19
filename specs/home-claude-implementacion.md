# Spec — Implementación del Home de Claude en Astro

**Proyecto:** Sitio web profesional Raúl Oidor (Etapa 1, MVP)  
**Rama de trabajo:** `feature/home-claude`  
**Estado:** Implementado
**Fecha:** 17 de diciembre de 2026  
**Versión:** 1.0 (aprobado)

---

## 1. Objetivo

Integrar en el proyecto Astro el HOME desarrollado por Claude, utilizando sus archivos HTML, CSS, imágenes y script como fuente de implementación. El resultado debe conservar fielmente el diseño visual entregado por Claude.

**NO crear un diseño nuevo. NO reinterpretar el diseño. NO sustituir componentes por alternativas propias.**

La fidelidad visual respecto a la implementación de Claude es el criterio principal de aceptación.

---

## 2. Fuente de verdad

Ubicación de los archivos de Claude:

- `references/pantallas/home-raul-oidor/index.html` — HTML completo del home (hero, stats, sobre mí/proyectos, servicios, contacto/CTA, footer).
- `references/pantallas/home-raul-oidor/styles.css` — CSS con sistema de posicionamiento absoluto basado en variable `--u` (escala `min(100vw, 1440px)/1024`), fuente Inter de Google Fonts.
- `references/pantallas/home-raul-oidor/script.js` — Ajuste dinámico de `letter-spacing` por línea de texto (`document.fonts.ready` + `resize`).
- `references/pantallas/home-raul-oidor/assets/` — 5 imágenes: `hero.jpg`, `ciudad.jpg`, `cafam.jpg`, `omega.jpg`, `herpo.jpg`.
- `docs/referencias/home-aprobado.png` — Imagen de referencia aprobada del home.

Antes de implementar:

1. Inspeccionar el repositorio y su estructura.
2. Localizar y catalogar todos los archivos de Claude (HTML, CSS, JS, imágenes).
3. Identificar dependencias y referencias a imágenes, fuentes e iconos.
4. Identificar secciones, componentes, estilos y comportamientos del HOME.
5. Revisar la arquitectura Astro existente y los documentos técnicos aprobados.

---

## 3. Reglas obligatorias de implementación

- Conservar exactamente la estructura visual del HTML de Claude.
- Mantener tipografías, tamaños, pesos, colores y fondos (Inter, colores azules de Claude: `#0a1830`, `#2f7cf6`, `#1d5fc4`, etc.).
- Mantener dimensiones, proporciones, márgenes, espaciados y alineaciones.
- Mantener la composición del Hero.
- Mantener la fotografía de Raúl y su fondo original.
- Mantener las imágenes y recursos gráficos.
- Mantener tarjetas, botones, iconos, navegación y footer.
- Mantener efectos visuales, degradados, sombras y animaciones.
- Mantener el comportamiento responsive definido en el código original (media query `@media (max-width:700px)`).
- No reemplazar imágenes por placeholders.
- No utilizar capturas de pantalla como fondo de la página.
- No introducir librerías o dependencias innecesarias.
- No eliminar funcionalidades existentes sin justificación.
- No modificar el contenido textual aprobado ni inventar información.

---

## 4. Integración con Astro

### 4.1 Scaffold del proyecto (no existe aún)

El repositorio está en etapa de planificación: no hay `package.json`, ni `src/`, ni proyecto de Astro. Se debe scafflear:

- Crear `package.json` con Astro (SSG), gestor de paquetes pnpm.
- Estructura de directorios:
  - `src/pages/es/index.astro` → ruta `/es/`
  - `src/pages/en/index.astro` → ruta `/en/`
  - `public/assets/` para imágenes de Claude
- Crear rama `feature/home-claude` (desde `develop`; nunca trabajar ni commitear directamente sobre `main` ni `develop`).

### 4.2 Recursos estáticos

- Copiar `references/pantallas/home-raul-oidor/assets/*` → `public/assets/` manteniendo nombres exactos (sin renombrar).
- Copiar `styles.css` y `script.js` al proyecto, ajustando rutas de imágenes de `assets/` a `/assets/`.
- No commitear placeholders binarios (per `.gitignore` ya excluye `assets/images/profile/*` y `assets/cv/*.pdf`; las imágenes de Claude sí se versionan).

### 4.3 Páginas home (ES y EN)

- `src/pages/es/index.astro`: HTML de Claude con `<html lang="es">`, CSS y JS vinculados, imágenes en `/assets/`, metaetiquetas SEO.
- `src/pages/en/index.astro`: mismo diseño visual, mismo slug, texto en inglés (pendiente de revisión humana del propietario; no traducción automática publicada).
- Aislar estilos para que los estilos globales de Astro no alteren la apariencia del HOME.
- Selector de idioma ES ↔ EN funcionando (enlace `/en/` desde ES y viceversa).

### 4.4 i18n y SEO técnico

- Atributo `lang` correcto en cada `<html>` (`es` / `en`).
- Enlaces `rel="alternate" hreflang` bidireccionales ES↔EN, con `x-default` apuntando a español.
- Canonical autorreferencial por página.
- Sitemap XML único consolidado (es + en, no uno por idioma).
- `robots.txt` que permita rastreo y declare la ubicación del sitemap.
- Schema.org: `Person`, `WebPage`, `BreadcrumbList` (según aplicable al home).

---

## 5. Imágenes y recursos

Todas las imágenes deben quedar correctamente vinculadas y cargarse desde el proyecto:

| Imagen | Origen | Destino | Uso |
|--------|--------|---------|-----|
| `hero.jpg` | `references/.../assets/hero.jpg` | `public/assets/hero.jpg` | Fotografía de Raúl en el Hero |
| `ciudad.jpg` | `references/.../assets/ciudad.jpg` | `public/assets/ciudad.jpg` | Fondo de la sección contacto/CTA |
| `cafam.jpg` | `references/.../assets/cafam.jpg` | `public/assets/cafam.jpg` | Tarjeta de proyecto CAFAM |
| `omega.jpg` | `references/.../assets/omega.jpg` | `public/assets/omega.jpg` | Tarjeta de proyecto Omega Suite CRM |
| `herpo.jpg` | `references/.../assets/herpo.jpg` | `public/assets/herpo.jpg` | Tarjeta de proyecto HERPO ERP |

- No cambiar nombres de archivos sin actualizar todas sus referencias.
- No utilizar URLs externas si los recursos originales están disponibles localmente.
- **Nota del propietario:** las imágenes se consideran temporales/pixeladas y se reemplazarán en el futuro por versiones de mayor calidad.

---

## 6. Ajuste de documentación

- Actualizar `docs/SISTEMA_DISEÑO.md` para reflejar el diseño real del home (Inter, paleta de azules de Claude, layout absoluto con `--u`, radios 5–7px, etc.), eliminando la contradicción con el sistema editorial premium previo.
- **No modificar:** `SPEC.md`, `ARQUITECTURA.md`, `MODELO_CONTENIDO.md`, `GIT_WORKFLOW.md` ni otros documentos aprobados.

---

## 7. Validación obligatoria

Una vez implementado (solo tras aprobación de este spec):

1. Ejecutar `pnpm install` → `pnpm run dev` (http://localhost:4321).
2. Abrir el HOME en el navegador.
3. Comparar visualmente el resultado con el HTML original de Claude y con `docs/referencias/home-aprobado.png`.
4. Verificar escritorio, tableta y móvil.
5. Revisar que todas las imágenes carguen (hero, ciudad, cafam, omega, herpo).
6. Revisar navegación y botones.
7. Verificar que no existan errores de consola ni de compilación.
8. Si existen diferencias visuales, corregirlas tomando como referencia el código de Claude, no decisiones de diseño propias.

La comparación visual debe comprobar especialmente el Hero, la fotografía y su fondo, las proporciones de las secciones y el footer.

---

## 8. Restricciones de trabajo

- No modificar documentos de especificación aprobados (excepto `SISTEMA_DISEÑO.md` para ajustarlo al diseño de Claude).
- No generar nuevos documentos de planificación além de este spec.
- No reconstruir el proyecto.
- No cambiar la arquitectura ni las rutas aprobadas.
- No modificar otras páginas.
- **No realizar commit.**
- **No hacer push a GitHub.**
- No eliminar ni reemplazar los archivos originales de Claude.

---

## 9. Entregables (al finalizar, tras aprobación)

| Entregable | Descripción |
|------------|-------------|
| Archivos creados | `package.json`, `astro.config.*`, `src/pages/es/index.astro`, `src/pages/en/index.astro`, `public/assets/*` (imágenes de Claude), CSS/JS adaptados |
| Archivos modificados | `docs/SISTEMA_DISEÑO.md` (ajuste al diseño de Claude) |
| Ubicación definitiva de imágenes | `public/assets/hero.jpg`, `ciudad.jpg`, `cafam.jpg`, `omega.jpg`, `herpo.jpg` |
| Integración en Astro | Páginas `/es/` y `/en/` con HTML/CSS/JS de Claude, i18n, SEO, sitemap único |
| Resultado de pruebas | Build sin errores, visual fiel a Claude en escritorio/móvil, sin errores de consola |
| Diferencias visuales detectadas y corregidas | Registro de ajustes realizados para igualar el diseño de Claude |

---

## 10. Criterio de aceptación

El HOME implementado en Astro debe conservar la apariencia del HTML/CSS original de Claude. La tarea no se considera terminada simplemente porque la página compile o cargue. La fidelidad visual respecto a la implementación de Claude es el criterio principal de aceptación.

---

## 11. Estado y aprobación

**Estado actual:** IMPLEMENTADO.

**Implementación:** completada. Ver resultados en la sección de entregables.

---

**Fin del spec.**