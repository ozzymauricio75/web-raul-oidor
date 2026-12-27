# F1 — Estrategia SEO y Analítica v1.0

Sitio Profesional Raúl Oidor — Etapa 1 (MVP)
ClickUp: 86bd9azmg
Versión: 1.1 (propuesta de actualización sobre 1.0)
Estado: Propuesta para revisión del propietario
Referencias: SPEC.md v1.2, ARQUITECTURA.md v1.0, MODELO_CONTENIDO.md v1.1
Modo: Plan — sin escritura de código, sin instalación de dependencias, sin contratación de servicios, sin modificación de documentos de referencia

---

> **Actualización 2026-12-20 (propuesta v-siguiente):** cambios marcados con «[v+]» o descritos en `CAMBIOS_DOCUMENTACION.md`. Estado de lo nuevo: **propuesto, pendiente de aprobación expresa del propietario**.

## 1. Propósito y alcance

Este documento define la estrategia de SEO (optimización para motores de búsqueda) y analítica del sitio web profesional bilingüe (español/inglés) de Raúl Oidor, Etapa 1 (MVP). Es el marco que rige la visibilidad orgánica del sitio, el etiquetado de datos estructurados y la medición de audiencia, dentro del alcance aprobado en ARQUITECTURA.md v1.0 y SPEC.md v1.2.

El sitio es de contenido, estático, rápido, seguro, de bajo costo y fácil de mantener. No incorpora CMS, backend propio, CRM, autenticación, panel administrativo ni funcionalidades de AutoWorkIA. La analítica queda excluida del MVP.

Este documento es una estrategia de SEO y analítica; no constituye por sí sola garantía de posicionamiento en motores de búsqueda ni de cumplimiento de ninguna norma aplicable.

---

## 2. Marco normativo y referencias

- SPEC.md v1.2, sección de requisitos no funcionales y requisitos funcionales relacionados con el formulario de contacto.
- ARQUITECTURA.md v1.0, sección de arquitectura y precisión 3 (analítica excluida del MVP).
- MODELO_CONTENIDO.md v1.1, sección de entidad `siteConfig` y supuestos aplicables.
- Ley 1581 de 2012 (Colombia) — Protección de datos personales, en lo aplicable a la analítica y cookies (de existir).

---

## 3. Objetivos de SEO del MVP

- Indexación correcta de todas las páginas públicas en ambos idiomas (`/es/` y `/en/`).
- Canonicalización adecuada para evitar contenido duplicado entre idiomas.
- Relaciones `hreflang` declaradas entre versiones en español e inglés de cada página.
- Datos estructurados Schema.org válidos y coherentes con el contenido publicado.
- Velocidad de carga y Core Web Vitals dentro de rangos razonables para un sitio estático.
- Sitemap XML único y actualizado con todas las URLs públicas.

---

## 4. Estructura de URLs y versionado de idioma

El sitio es bilingüe con rutas explicitamente versionadas por idioma:

- `/es/` — versión en español (idioma por defecto o principal).
- `/en/` — versión en inglés.

Cada página declara su idioma mediante el atributo `lang` en el elemento `<html>`. Las URLs canónicas de cada versión apuntan a sí mismas, y las versiones alternativas se declaran mediante `rel="alternate" hreflang`.

**[v+] Rutas y detalle de proyectos:** se conservan las rutas aprobadas (`/es/casos-proyectos`, `/en/cases-projects`, `/es/sobre-mi`, `/en/about-me`, `/es/servicios`, `/en/services`, `/es/contacto`, `/en/contact`). Cada proyecto tiene su detalle en `/es/casos-proyectos/[slug]` y `/en/cases-projects/[slug]`, con el **mismo slug** en ambos idiomas, `canonical`, `hreflang` y entrada en el sitemap único. La raíz `/` es una página estática mínima que enlaza/lleva a `/es/` (**propuesta**; requiere la aprobación de la regla siguiente).

No se utilizan parámetros de query para cambiar el idioma. No se implementa redirección automática basada en la ubicación del usuario ni en el encabezado `Accept-Language` sin aprobación expresa.

---

## 5. Sitemap XML

### 5.1 Sitemap único y consolidado

Se mantendrá **un único sitemap XML** que contenga todas las URLs públicas de ambos idiomas (`/es/` y `/en/`), incluyendo:

- Páginas de inicio de cada idioma.
- Páginas de servicios, sobre mí, contacto y cualquier otra página pública del sitio.
- Las relaciones `hreflang` entre cada URL y su equivalente en el otro idioma.

No se crearán sitemaps separados por idioma. El sitemap único será el punto de referencia único para los motores de búsqueda.

### 5.2 Relaciones hreflang

Cada entrada del sitemap declarará:

- La URL canónica de la página en su idioma.
- La URL alternativa en el otro idioma mediante `hreflang` (por ejemplo, `es` y `en`).
- Una entrada `x-default` opcional si corresponde, apuntando a la versión por defecto.

Las relaciones `hreflang` serán bidireccionales: si la página `/es/servicios/` declara a `/en/services/` como alternativa, la página `/en/services/` declarará a `/es/servicios/` como alternativa en español.

### 5.3 Actualización del sitemap

El sitemap se regenerará cada vez que se agregue, modifique o elimine una página pública. No se incluirán URLs privadas, de administración, de plantillas internas ni URLs que no estén destinadas a ser indexadas.

---

## 6. Datos estructurados Schema.org

### 6.1 Tipos de esquema a utilizar en el MVP

Se implementarán los siguientes tipos de Schema.org, según corresponda a cada página:

| Tipo de esquema | Uso en el MVP | Aplicación |
|-----------------|---------------|------------|
| **Person** | Obligatorio | Página de inicio y página "Sobre mí" / perfil profesional de Raúl Oidor. |
| **WebPage** | Obligatorio | Todas las páginas públicas del sitio en ambos idiomas. |
| **BreadcrumbList** | Obligatorio | Páginas con jerarquía de navegación (servicios, contacto, etc.), cuando exista estructura de breadcrumbs. |
| **ProfessionalService** | Opcional, fuera del MVP | No se implementará en la Etapa 1. Podría considerarse en etapas posteriores tras aprobación expresa. |

### 6.2 Person

Se utilizará para describir al profesional (Raúl Oidor) en las páginas de perfil e inicio. Incluirá, como mínimo: nombre, rol profesional, URL del sitio, URL de la imagen de perfil (si existe) y enlaces a redes sociales profesionales (por ejemplo, LinkedIn mediante `sameAs`).

### 6.3 WebPage

Se utilizará en todas las páginas públicas para indicar el nombre de la página, la URL canónica, el idioma y la relación con el sitio principal.

### 6.4 BreadcrumbList

Se utilizará en páginas con nivel de navegación profundo para indicar la jerarquía de navegación al motor de búsqueda. Solo se implementará si el diseño del sitio incluye breadcrumbs visibles.

### 6.5 ProfessionalService

Queda explícitamente fuera del alcance del MVP. No se generará marcado `ProfessionalService` en esta etapa. Su inclusión requerirá una nueva evaluación y aprobación expresa del propietario, sin modificar alcance, presupuesto ni estimaciones aprobadas.

### 6.6 Validación

Los datos estructurados se validarán antes del despliegue mediante herramientas de prueba de resultados enriquecidos (por ejemplo, Rich Results Test de Google) y validadores de JSON-LD, sin asumir costos asociados.

---

## 7. Etiquetado de idioma y canonicalización

### 7.1 Atributo lang

Cada página declara su idioma mediante el atributo `lang` en el elemento `<html>` (`lang="es"` o `lang="en"`). No se dejarán páginas sin declaración de idioma.

### 7.2 URLs canónicas

Cada página define su URL canónica autorreferencial. Las versiones en español y en inglés son tratadas como páginas distintas y equivalentes, no como duplicados.

### 7.3 hreflang en el HTML

Además del sitemap, cada página incluirá en su `<head>` los enlaces `rel="alternate" hreflang` apuntando a su equivalente en el otro idioma, y `hreflang="x-default"` cuando corresponda a la versión por defecto.

---

## 8. Analítica (excluida del MVP)

Conforme a la precisión 3 de ARQUITECTURA.md, la analítica queda **excluida del MVP**. No se instalará Google Analytics, Matomo, Plausible ni ninguna herramienta de medición de audiencia en la Etapa 1.

Si en una etapa posterior se desea incluir analítica, requerirá:

1. Aprobación expresa del propietario.
2. Evaluación de impacto en privacidad (conforme a Ley 1581 de 2012, en lo aplicable).
3. Evaluación de cookies y consentimiento del titular, si corresponde.
4. Documentación de la herramienta seleccionada, su alcance y su retención de datos.

---

## 9. Metaetiquetas y contenido para motores de búsqueda

Cada página pública incluirá, como mínimo:

- Título único y descriptivo (`<title>`).
- Meta descripción única (`<meta name="description">`).
- Atributo `lang` en `<html>`.
- URL canónica (`<link rel="canonical">`).
- Enlaces `rel="alternate" hreflang` para el otro idioma.
- Open Graph y Twitter Cards (opcional, según se apruebe en diseño).
- **[v+]** Los títulos y descripciones no usan «Latinoamérica»/«Latin America» ni nombres de clientes (SPEC §2, ADR-13). El `Person.jobTitle` y `knowsAbout` deben reflejar el posicionamiento vigente (Project Manager, Tech Manager y automatización) y estar en el idioma de cada página.
- **[v+]** `alt` descriptivo en todas las imágenes; la foto de perfil usa el nombre del titular, no el de un cliente.

Los títulos y descripciones se redactarán en el idioma de cada página, sin textos residuales del otro idioma.

---

## 10. Archivos robots.txt

Se mantendrá un archivo `robots.txt` en la raíz del sitio que:

- Permita el rastreo de todas las URLs públicas.
- Declaré la ubicación del sitemap XML único (`Sitemap: https://dominio.com/sitemap.xml`).
- No bloquee recursos críticos para el renderizado (CSS, JS, imágenes necesarias).

No se usarán reglas de `robots.txt` para ocultar contenido público que se desee indexar.

---

## 11. Rendimiento y Core Web Vitals

Como sitio estático, se buscará:

- Tiempos de carga rápidos mediante entrega estática optimizada.
- Imágenes optimizadas y en formatos modernos, cuando correspondan.
- CSS y JavaScript mínimos y sin bloqueo de renderizado crítico.

No se asumirán herramientas de monitoreo de rendimiento pagas sin aprobación expresa.

---

## 12. Alcance legal y limitaciones

Este documento es una estrategia de SEO y analítica para el MVP. No garantiza, por sí sola, posicionamiento en motores de búsqueda ni cumplimiento de ninguna norma aplicable. La inclusión de analítica o de tipos de esquema adicionales requerirá evaluación y aprobación separadas.

El formulario de contacto y sus requisitos de SEO (si los hubiera) quedan sujetos a lo definido en F1_SEGURIDAD_PRIVACIDAD.md y en MODELO_CONTENIDO.md.

---

## 13. Trazabilidad con SPEC.md, ARQUITECTURA.md y MODELO_CONTENIDO.md

| Documento | Versión | Qué aporta a esta estrategia |
|-----------|---------|------------------------------|
| SPEC.md | 1.2 | Requisitos funcionales y no funcionales del sitio, incluidas validaciones de formulario y comunicación de resultado. |
| ARQUITECTURA.md | 1.0 | Arquitectura aprobada: sitio estático, Astro, hosting gratuito, analítica excluida (precisión 3), restricciones del MVP. |
| MODELO_CONTENIDO.md | 1.1 | Entidad `siteConfig` (`privacyPolicyUrl`, `linkedInUrl`), supuestos aplicables al contenido del sitio. |

**No se modifican SPEC.md, ARQUITECTURA.md ni MODELO_CONTENIDO.md con este documento.** Cualquier cambio en esos documentos requerirá su propia evaluación y aprobación.

---

## 14. Decisiones pendientes y aprobaciones requeridas

Las siguientes decisiones quedan pendiente de sus respectivas actividades de evaluación y aprobación, y no están autorizadas por este documento:

1. Selección definitiva del dominio y hosting estático.
2. Definición de la estructura final de URLs y jerarquía de navegación.
3. Definición del contenido de metaetiquetas (títulos y descripciones) por página e idioma.
4. Inclusión de Open Graph y Twitter Cards (opcional).
5. Inclusión de analítica en etapas posteriores (requiere aprobación expresa).
6. Inclusión de `ProfessionalService` en etapas posteriores (requiere aprobación expresa).
7. Contratación de cualquier servicio pago, suscripción o licencia relacionada con SEO.

Cada una deberá documentarse y aprobarse antes de implementarse, sin modificar alcance, presupuesto ni estimaciones aprobadas.

---

## 15. Resumen de la operación

| Concepto | Valor |
|----------|-------|
| Tarea | F1 — Estrategia SEO y Analítica |
| ClickUp | 86bd9azmg (arquitectura) / alineada con 86bd9azmh (modelo de contenido) |
| Versión del documento | 1.0 |
| Ruta objetivo | /Users/mauriciooidor/Documents/web-raul-oidor/docs/F1_SEO_ANALITICA.md |
| Código escrito | Ninguno |
| Dependencias instaladas | Ninguna |
| Servicios contratados | Ninguno |
| Otros documentos modificados | Ninguno (SPEC.md, ARQUITECTURA.md, MODELO_CONTENIDO.md se conservan sin cambios) |
| Estado | Documento completo v1.0 listo para revisión del propietario; permanece en Plan mode, sin iniciar implementación |

---

**Fin de F1 — Estrategia SEO y Analítica v1.0**
