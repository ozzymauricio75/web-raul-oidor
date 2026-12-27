# AGENTS.md — Sitio web profesional Raúl Oidor (Etapa 1, MVP)

## Estado del repositorio
Repositorio en etapa de implementación. El proyecto Astro está **scaffoldado** y funcional:
- `package.json`, `astro.config.mjs`, `pnpm-lock.yaml` existen.
- Código fuente bajo `src/`: páginas (`src/pages/es/`, `src/pages/en/`), estilos (`src/styles/`, `public/styles/`), scripts (`public/scripts/`), layouts (`src/layouts/`).
- Build estático en `dist/` (salida de `pnpm run build`).
- Comandos: `pnpm install` → `pnpm run dev` (http://localhost:4321) → `pnpm run build` → `pnpm run preview`.

## Stack aprobado (no cambiar sin aprobación del propietario)
- Astro (generador de sitio estático, SSG), HTML semántico y CSS puro. Sin CMS, sin backend, sin dependencias innecesarias.
- Gestor de paquetes: pnpm (entorno: Node v24.18.0, pnpm v10.33.0).
- Comandos: `pnpm install` → `pnpm run dev` (http://localhost:4321) → `pnpm run build` (salida en `dist/`) → `pnpm run preview`.

## Internacionalización (es / en)
- Idioma predeterminado: español. Rutas `/es/` y `/en/`.
- Cada página declara `lang="es"` o `lang="en"` en `<html>`.
- hreflang bidireccional entre versiones; `x-default` apunta a español. **Un solo `sitemap.xml` consolidado** con ambas lenguas (no uno por idioma). No hay redirección automática por idioma ni parámetros de query sin aprobación expresa.
- Paridad ES/EN: cada entidad publicada en español debe tener equivalente en inglés con el **mismo slug** (permite cambiar de idioma conservando la sección).
- No se publica traducción automática sin revisión humana.

## Modelo de contenido
- Todo el contenido vive en JSON estáticos bajo `src/content/<es|en>/`: `siteConfig.json`, `home.json`, `sobreMi.json`, `experiencia.json`, `servicios.json`, `casosProyectos.json`, `contacto.json`, `navigation.json`, `footerLegal.json`.
- Cada entrada lleva `lang` ("es"|"en") que debe coincidir con el directorio padre, y `slug` estable e idéntico en ambos idiomas.
- `linkedInUrl` vive solo en `siteConfig`; no se duplica en `sobreMi`.
- `siteConfig.privacyPolicyUrl` es `null` mientras la política de tratamiento de datos no esté aprobada.
- Rutas aprobadas: `/es/`, `/en/`, `/es/sobre-mi` (`/en/about-me`), `/es/servicios` (`/en/services`), `/es/casos-proyectos` (`/en/cases-projects`), `/es/contacto` (`/en/contact`).
- No inventar información: cargos, responsabilidades, logros, métricas, dominio, correo, URL de AutoWorkIA y CV reales están marcados como placeholders pendientes de validación del propietario (`[pendiente de validación]`).

## Reglas de revisión de documentación 2026-12-20 (propuestas; aplican al aprobarse) [v+]
- Rutas: usar las de ARQUITECTURA/SPEC (`/es/casos-proyectos`, `/es/servicios`, `/es/sobre-mi`, `/es/contacto` y equivalentes en `/en/`). Etiqueta del menú: «Proyectos». Detalle: `/es/casos-proyectos/[slug]` con el mismo slug en EN.
- Confidencialidad: no nombrar clientes (texto, `alt`, nombres de archivo, imágenes). Describirlos por sector. Retirar `cafam`, `omega` y `herpo`.
- Contenido: todo texto visible sale de `src/content/<idioma>/*.json`; cifras desde `siteConfig.cifras`. No dejar textos en archivos `.astro`.
- Formulario: simulado; `formEnabled=false`; sin variable `PUBLIC_FORM_ACTION` ni `mailto:`. Sin teléfono/WhatsApp (`whatsapp: null`) hasta aprobación.
- Fuentes: Inter local, sin Google Fonts.
- Si este archivo y `docs/` discrepan, prevalece `docs/` aprobada; no ampliar alcance sin CC-01 aprobado.

## Recursos binarios (versión propuesta: sí versionados en `public/`) [v+]
- Propuesta: foto de perfil en `public/images/` y CV en `public/cv/CV_es.pdf`, `public/cv/CV_en.pdf`, versionados en Git; de lo contrario no se despliegan. Por tratarse de datos personales, repositorio privado y sin metadatos EXIF.
- Vigente hasta aprobar lo anterior: ver siguiente sección.

## Recursos binarios (no versionados; vigente hasta aprobar el cambio)
- `.gitignore` excluye `assets/images/profile/*.{jpg,jpeg,png,webp}` y `assets/cv/*.pdf`. La foto de perfil y los PDF del CV (`CV_es.pdf`, `CV_en.pdf`) **no están en el repositorio**: se obtienen del propietario y se colocan en esas rutas sin commitear placeholders binarios.
- El CV se registra en `siteConfig.cvRoutes` con `path`, `version` y `updatedAt`; no es sección de navegación.

## Formulario de contacto (versión condicionada del MVP)
- Solo interfaz, validaciones y mensajes de éxito/error simulados. **No hay envío real ni almacenamiento de datos** en esta etapa.
- Campos: nombre, email, asunto, mensaje, casilla de consentimiento vinculada a `privacyPolicyUrl`.
- La casilla de consentimiento NO es medida antispam.
- El formulario no se activa hasta que exista política de tratamiento de datos aprobada y `privacyPolicyUrl` válido (Ley 1581 de 2012, Colombia).

## Exclusiones del MVP (no implementar)
- CMS, backend propio, CRM, autenticación, panel administrativo, blog, chatbot, pagos, cursos, analítica, tercer idioma.
- Funcionalidades de AutoWorkIA dentro del sitio personal: solo aparece como referencia y enlace externo (RF-12).
- Servicios de pago, suscripciones o licencias sin aprobación expresa del propietario. Presupuesto máximo etapa 1: COP $3.000.000.

## Flujo de Git (repositorio privado SIN reglas automáticas de protección de ramas)
Las reglas de `GIT_WORKFLOW.md` son el procedimiento operativo obligatorio; GitHub no las impone técnicamente.
- Nunca trabajar ni commitear directamente sobre `main` ni `develop`.
- Rama `feature/*` o `fix/*` por actividad; integración en `develop` mediante Pull Request; `develop` → `main` solo tras revisión y aprobación de Raúl Oidor.
- Commits estilo Conventional Commits: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`.
- No ejecutar comandos destructivos de Git ni sobrescribir/descartar trabajo ajeno sin autorización.
- Mantener el repositorio sincronizado con GitHub; nunca subir secretos, tokens ni claves API (`.env` fuera del repo).

## Verificación y aceptación
- Estrategia de pruebas: `docs/F1_ESTRATEGIA_PRUEBAS_CALIDAD.md`. 17 pruebas ejecutables; la prueba #11 (envío y almacenamiento real del formulario) está excluida y bloqueada hasta aprobación de privacidad y proveedor.
- Referencia de accesibilidad: WCAG 2.2 AA. SEO: `lang`, canonical, hreflang, sitemap único, robots.txt, Schema.org (Person, WebPage, BreadcrumbList).
- Aceptación del propietario en ClickUp (SPEC §13, ítem 16) antes de considerar el MVP listo.

## Documentos de referencia (fuente de verdad)
- `SPEC.md` v1.2 — especificación de producto, requisitos y aceptación.
- `docs/ARQUITECTURA.md` v1.0 — arquitectura aprobada (referencia técnica).
- `docs/MODELO_CONTENIDO.md` v1.1 — entidades JSON y validaciones V1–V15.
- `docs/GIT_WORKFLOW.md` — flujo de ramas y convenciones de commit.
- `docs/ADR/README.md` — ADR-01 a ADR-10 (decisiones arquitectónicas; algunas pendientes/propuestas).
- `docs/PLAN_TECNICO_SDD.md` y `docs/DESCOMPOSICION_IMPLEMENTACION.md` — plan de implementación por bloques B0–B6 (línea base 147 h + 22,05 h de reserva).
- `specs/plan-responsividad-home.md` — plan y estado de implementación de responsividad del home (/es/ y /en/).

## Qué no hacer (evita errores comunes)
- No instalar librerías de contenido, validación ni frameworks CSS sin justificación y aprobación.
- No generar ni inventar datos reales (BlackSip, CV, métricas de casos, dominio, correo).
- No activar el envío real del formulario ni incluir analítica.
- No commitear en `main` ni `develop` directamente; no usar comandos destructivos de Git.
- No modificar `src/styles/home.css` ni `src/layouts/BaseLayout.astro` para el home: el home usa `public/styles/claude-home.css` y `public/scripts/claude-home.js`.
- Los nombres de archivos en `specs/` deben ir en minúsculas (ej. `plan-responsividad-home.md`).