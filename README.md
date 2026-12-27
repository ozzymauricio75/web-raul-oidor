# web-raul-oidor

Sitio web profesional de Raúl Oidor — Etapa 1 (MVP).

## Stack

- Astro (SSG), HTML semántico y CSS puro.
- Contenido estructurado en JSON por idioma bajo `src/content/<es|en>/`.
- Sin CMS, sin backend, sin dependencias innecesarias.

## Idiomas y rutas

- Español: `/es/` (predeterminado)
- Inglés: `/en/`

## Scripts (pnpm)

```bash
pnpm install       # instalar dependencias
pnpm run dev       # servidor de desarrollo en http://localhost:4321
pnpm run build     # build estático en dist/
pnpm run preview   # preview local del build
```

## Estructura de contenido (JSON)

Cada entidad tiene versión en `es` y en `en` con el mismo `slug`:

- `siteConfig.json` — configuración global (LinkedIn, rutas del CV, AutoWorkIA, etc.)
- `home.json` — contenido de la página de inicio
- `navigation.json` — menú principal
- `footerLegal.json` — pie de página y legal
- `experiencia.json` — trayectoria profesional
- `servicios.json` — servicios profesionales
- `casosProyectos.json` — casos y proyectos
- `contacto.json` — formulario de contacto

## Pendientes (requieren información real del propietario)

1. Fotografía profesional: `src/assets/images/profile/foto-perfil.webp`
2. PDFs del CV: `src/assets/cv/CV_es.pdf` y `CV_en.pdf`
3. Datos de BlackSip (cargo, responsabilidades, logros, tecnologías)
4. LinkedIn, correo de contacto, URL de AutoWorkIA, dominio base
5. Política de tratamiento de datos (`privacyPolicyUrl`)

Estos elementos quedan identificados con marcadores `[pendiente de validación]` y no se inventa información.

## Documentación aprobada

- `docs/SPEC.md`, `docs/ARQUITECTURA.md`, `docs/MODELO_CONTENIDO.md`, `docs/SISTEMA_DISENO.md`, `docs/DESCOMPOSICION_IMPLEMENTACION.md`.

## Estado (2026-12-20)
Sitio completo implementado (Inicio, Proyectos, detalle, Servicios, Sobre mí, Contacto en ES/EN). Ver `docs/IMPLEMENTACION.md` y `docs/CAMBIOS_DOCUMENTACION.md`.
