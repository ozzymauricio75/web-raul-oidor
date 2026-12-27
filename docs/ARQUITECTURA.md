# ARQUITECTURA — Sitio Profesional Raúl Oidor (Etapa 1)

**Versión:** 1.1 (propuesta de actualización sobre 1.0)  
**Estado:** v1.0 aprobada; adiciones de la v1.1 pendientes de aprobación  
**Proyecto:** Ecosistema digital – Raúl Oidor y AutoWorkIA  
**Alcance:** Sitio web de marca personal Raúl Oidor — Etapa 1 (MVP)  
**Tarea ClickUp asociada:** Diseñar arquitectura de aplicación — 86bd9azmg  
**Referencia:** SPEC.md (versión 1.2), sección 10 (Stack tecnológico y restricciones)  

---

> **Actualización 2026-12-20 (propuesta v-siguiente):** cambios marcados con «[v+]» o descritos en `CAMBIOS_DOCUMENTACION.md`. Estado de lo nuevo: **propuesto, pendiente de aprobación expresa del propietario**.

## 1. Propósito y alcance

Este documento es la referencia técnica aprobada para las tareas de planificación e implementación de la Etapa 1. Define la arquitectura del sitio web profesional bilingüe (español/inglés) de Raúl Oidor, orientado a oportunidades de liderazgo tecnológico y captación de proyectos de consultoría.

El sitio es de contenido, estático, rápido, seguro, de bajo costo y fácil de mantener. No incorpora CMS, backend propio, CRM, autenticación, panel administrativo ni funcionalidades de AutoWorkIA.

---

## 2. Decisiones de arquitectura aprobadas

| Área | Decisión aprobada | Justificación |
|------|-------------------|---------------|
| **Generador / framework** | Astro | Orientado a sitios de contenido y generación estática; cumple RF-13, RF-14 y los requisitos de rendimiento. |
| **Presentación** | HTML semántico y CSS | Evita dependencias innecesarias y una apariencia genérica de plantilla. Un framework CSS gratuito solo se evaluará si aporta valor justificado. |
| **Contenido bilingüe** | Archivos estructurados separados por idioma (o mecanismo equivalente) | Evita duplicar componentes y lógica de presentación por idioma (SPEC §7). URLs `/es/` y `/en/`. |
| **Formulario de contacto** | Servicio de formularios con nivel gratuito o alternativa estática equivalente | Sujeto a revisión de privacidad, límites y confiabilidad. No autoriza contrataciones ni servicios pagos. |
| **Alojamiento** | Hosting estático gratuito (GitHub Pages, Netlify o Vercel) | Sujeto a comparar dominio personalizado, HTTPS, límites y flujo de despliegue. |
| **Despliegue** | CI/CD conectado al repositorio, si está disponible sin costo adicional | Publicación y recuperación razonables para el MVP. |
| **Control de versiones** | Repositorio GitHub existente; flujo de ramas aprobado | Cumple el requisito de control de versiones del SPEC §8. |
| **Analítica** | Excluida del MVP | Solo se incluirá con aprobación expresa posterior (precisión 3). |


### 2.1 Adiciones propuestas en v1.1 [v+]

| Área | Propuesta | Justificación | Estado |
|------|-----------|---------------|--------|
| **Rutas** | Se mantienen las aprobadas (`/es/casos-proyectos`, `/en/cases-projects`, etc.). Se añade el detalle `/es/casos-proyectos/[slug]` y `/en/cases-projects/[slug]`. La etiqueta visible del menú es «Proyectos». | No romper URLs aprobadas; el cliente pidió la palabra «Proyectos». | Propuesta |
| **Raíz `/`** | Página estática mínima que lleva a `/es/` (sin detección de idioma). | Evitar un 404 en el dominio raíz; el español es el idioma predeterminado. | Propuesta (requiere aprobación, ver F1_SEO §4) |
| **Maquetación** | Un único sistema para Inicio y vistas internas: layout en flujo con escala `--u` en escritorio y unidades reales en ≤900 px (ADR-12). | El Home actual usa posicionamiento absoluto con textos incrustados: no permite editar contenido sin romper el diseño. | Propuesta |
| **Contenido** | Inicio y vistas leen sus textos de `src/content/<idioma>/*.json`; las cifras salen de una sola fuente (`siteConfig.cifras`). | RF-19, ADR-04. | Propuesta |
| **Binarios** | Los CV y las imágenes viven en `public/` (`/cv/…`, `/images/…`) y se versionan en Git. | Astro solo sirve estáticos desde `public/`; con CI/CD, lo ignorado por Git no se publica. | Propuesta (corrige MODELO §6) |
| **Tipografía** | Alojar Inter localmente (archivos woff2 en `public/fonts/`) en lugar de cargarla desde Google Fonts. | Sin llamadas a terceros, mejor rendimiento y privacidad; no añade dependencias npm. | Propuesta |
| **Edición de contenido** | Editor basado en Git (Decap CMS) con flujo de revisión por Pull Request a `develop`. Sin backend propio. | El propietario quiere cambiar textos e imágenes sin depender de un agente de código. | **Propuesta ADR-11; contradice la restricción actual de «sin panel administrativo»: requiere aprobación expresa** |
---

## 3. Estructura de rutas y estrategia i18n

- Idioma predeterminado: español.
- URLs diferenciadas por idioma, por ejemplo `/es/` y `/en/`.
- Cada página declara correctamente su idioma mediante el atributo `lang`.
- Referencias `hreflang` y metadatos SEO específicos por idioma.
- Sitemap XML único consolidado con todas las URLs públicas de ambos idiomas (/es/ y /en/).
- El cambio de idioma conserva la sección equivalente cuando exista (RF-15).
- Contenido, navegación, formulario, CV y metadatos disponibles y correctamente identificados en ambos idiomas (RF-16).
- No se acepta traducción automática publicada sin revisión humana.

---

## 4. Seguridad y privacidad

- HTTPS en el entorno de alojamiento.
- Validación de entradas en el formulario de contacto.
- Protección razonable contra spam.
- Exposición mínima de datos personales.
- La casilla de consentimiento del formulario estará vinculada a una política de tratamiento de datos previamente revisada y aprobada (precisión 1).
- Se recopilarán únicamente los datos necesarios (precisión 1).
- El formulario informará el propósito del tratamiento y enlazará la política de privacidad correspondiente, conforme a la normativa colombiana aplicable, incluida la Ley 1581 de 2012.

---

## 5. Requisitos no funcionales

- **Rendimiento:** imágenes optimizadas y buenas prácticas para Core Web Vitals.
- **Responsive:** experiencia usable en móvil, tableta y escritorio (RF-13).
- **Compatibilidad:** navegadores modernos de uso común.
- **Accesibilidad:** WCAG 2.2 AA como referencia de diseño y verificación.
- **SEO:** títulos, descripciones, jerarquía semántica, sitemap, URLs por idioma y referencias `hreflang`.
- **Mantenibilidad:** estructura clara, componentes reutilizables y documentación mínima para operar el sitio.
- **Verificación:** pruebas y evidencias antes de solicitar aceptación (funcionales, técnicas, rendimiento, accesibilidad, SEO).

---

## 6. Precisiones de la aprobación

1. La casilla de consentimiento del formulario deberá estar vinculada a una política de tratamiento de datos previamente revisada y aprobada. Se recopilarán únicamente los datos necesarios.
2. La selección del hosting y del proveedor de formularios queda pendiente para sus respectivas actividades de evaluación y aprobación. Esta aprobación de arquitectura no autoriza contrataciones ni servicios pagos.
3. La analítica permanece excluida del MVP, salvo aprobación expresa posterior.
4. La arquitectura aprobada será la referencia técnica para las siguientes tareas de planificación e implementación.

---

## 7. Restricciones

- No introducir suscripciones, licencias o servicios pagos sin aprobación expresa.
- No incorporar CMS, backend propio, CRM, autenticación ni panel administrativo para este MVP.
- No construir una SPA pesada si una arquitectura estática satisface los requisitos.
- No añadir dependencias innecesarias.
- No incluir funcionalidades de AutoWorkIA dentro del sitio personal.
- AutoWorkIA aparecerá únicamente como referencia y enlace externo (RF-12).

---

## 8. Trazabilidad con SPEC.md

La arquitectura da soporte a los siguientes requisitos funcionales del SPEC:

- RF-01: propuesta de valor en la página de inicio.
- RF-02: rutas visibles para oportunidades laborales y consultoría.
- RF-03 al RF-06: perfil, trayectoria, casos y servicios publicados.
- RF-07 y RF-08: CV descargable en español e inglés.
- RF-09: enlace a LinkedIn.
- RF-10 y RF-11: medios de contacto y formulario con validación y comunicación de resultado.
- RF-12: referencia y enlace externo a AutoWorkIA sin desarrollar sus servicios.
- RF-13: sitio responsive (móvil, tableta, escritorio).
- RF-14 y RF-15: cambio de idioma español/inglés manteniendo la sección equivalente.
- RF-16: contenido, navegación, formulario, CV y metadatos en ambos idiomas.
- RF-17: idioma predeterminado español y URLs que identifican el idioma.

---

## 9. Pendientes de evaluación y aprobación (fuera de esta aprobación)

Las siguientes decisiones quedan pendiente de sus respectivas actividades de evaluación y aprobación por el propietario, y no están autorizadas por este documento:

- Selección definitiva del proveedor de hosting estático.
- Selección definitiva del proveedor de formularios.
- Contratación de cualquier servicio pago, suscripción o licencia.
- Inclusión de analítica (requiere aprobación expresa posterior).

Cada una de estas decisiones deberá documentarse y aprobarse antes de implementarse, sin modificar alcance, presupuesto ni estimaciones aprobadas.

---

## 10. Referencias

- SPEC.md — Sitio profesional Raúl Oidor, versión 1.2.
- Tarea ClickUp: Diseñar arquitectura de aplicación — 86bd9azmg.
