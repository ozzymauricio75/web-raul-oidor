# Propuesta: Plan Técnico SDD — Sitio Profesional Raúl Oidor, Etapa 1 (MVP)
Estado: Propuesta para revisión (pendiente de aprobación explícita)  
Versión: 1.1 (propuesta de actualización sobre 1.0; línea base sin cambios)  
Línea base de esfuerzo respetada: 147 horas + 15 % de reserva (22,05 h) = 169,05 h total — sin modificación  
Presupuesto máximo: COP $3.000.000 (objetivo $2.000.000–$3.000.000)  
Stack aprobado: Astro (SSG), HTML semántico, CSS puro, JSON por idioma, hosting estático gratuito + CI/CD, sin CMS/backend/CRM/auth/panel administrativo, sin analítica

> **Actualización 2026-12-20 (propuesta v-siguiente):** cambios marcados con «[v+]» o descritos en `CAMBIOS_DOCUMENTACION.md`. Estado de lo nuevo: **propuesto, pendiente de aprobación expresa del propietario**.

## 1. Propósito y alcance del plan

Consolidar en un único plan ejecutable y trazable las decisiones aprobadas en ARQUITECTURA.md v1.0, MODELO_CONTENIDO.md v1.1, F1_SEGURIDAD_PRIVACIDAD.md v1.1, F1_SEO_ANALITICA.md v1.0, F1_ESTRATEGIA_PRUEBAS_CALIDAD.md v1.0, GIT_WORKFLOW.md y SPEC.md v1.2, así como las ADR-01 a ADR-10. Este plan no duplica el contenido técnico de esos documentos; se limita a referenciarlos y organizar su implementación.

Alcance (SPEC §5): Inicio, Casos y proyectos, Servicios, Sobre mí, Contacto, AutoWorkIA (solo enlace externo). CV descargable ES/EN. Selector de idioma. Rutas /es/ y /en/.

Fuera de alcance (SPEC §11): sitio de AutoWorkIA, blog, CRM, login, chatbot, pagos, cursos, SaaS, analítica, tercer idioma.

## 2. Línea base de esfuerzo y presupuesto (sin modificar)

Conforme a SPEC.md §12, la línea base aprobada original es 147 horas con reserva del 15 % (22,05 h), total de referencia 169,05 h. Las cifras de 187 h / 215,05 h aparecen en SPEC §12 como una propuesta no aprobada (pendiente de demostrar trazabilidad de las 147 h originales y justificar las 40 h adicionales). Este plan respeta estrictamente la línea base de 147 h + 22,05 h de reserva.

Distribución del esfuerzo base (147 h):

| Bloque | Nombre | Horas | % |
|--------|--------|-------|----|
| B0 | Preparación y validación de base | 8 h | 5 % |
| B1 | Modelo de contenido y assets (JSON, CV, imágenes) | 24 h | 16 % |
| B2 | Plantillas, componentes y presentación (Astro, HTML/CSS) | 40 h | 27 % |
| B3 | i18n y SEO técnico (lang, hreflang, sitemap único, robots, meta, Schema.org) | 20 h | 14 % |
| B4 | Formulario de contacto (versión condicionada, sin envío real) | 18 h | 12 % |
| B5 | Despliegue, hosting y recuperación (CI/CD, backup independiente, procedimiento) | 15 h | 10 % |
| B6 | Pruebas, verificación y aceptación (17 pruebas ejecutables + 1 prueba condicionada excluida) | 22 h | 15 % |
| **Total base** | | **147 h** | **100 %** |

**Nota de planificación:** Esta distribución por bloques es una **planificación propuesta** y debe conciliarse con las estimaciones de ClickUp antes de considerarse una distribución detallada aprobada. No se cambian las horas ni el presupuesto.

Reserva de contingencia: 22,05 h (15 %). Uso exclusivo para contingencias, requiere justificación, control de cambios y aprobación expresa del propietario. No es trabajo planificado.

Presupuesto: los costos de dominio, hosting, formularios y servicios externos deben mostrarse explícitamente y mantenerse dentro de COP $3.000.000. No se contratan servicios pagos sin aprobación expresa.

## 3. Secuencia de implementación por bloques

El orden sigue el flujo aprobado de SPEC §14: Specify → Plan → Tasks → Implement → Verify → Approve, y el flujo de ramas de GIT_WORKFLOW.md (main / develop / feature/*).

**B0 — Preparación y validación de base**
- Validar estado del repositorio GitHub (ozzymauricio75/web-raul-oidor), rama main estable y develop de integración.
- Identificar y catalogar todos los placeholders de dominio, correo, AutoWorkIA, CV y metaetiquetas pendientes de reemplazo.
- Confirmar que no existen secretos comprometidos en el repositorio (conforme GIT_WORKFLOW §6).
- Dependencia: ninguno (inicio).

**B1 — Modelo de contenido y assets**
- Crear archivos JSON bajo src/content/es/ y src/content/en/ conforme a MODELO_CONTENIDO.md §6.1 (siteConfig, home, sobreMi, experiencia, servicios, casosProyectos, contacto, navigation, footerLegal, externalReference).
- Registrar CV como recursos binarios (assets/cv/CV_es.pdf, assets/cv/CV_en.pdf) con metadatos en siteConfig.cvRoutes.
- Colocar imágenes optimizadas en assets/images/ con atributo alt.
- Dependencia: B0; contenido real del propietario (pendiente de validación; si no hay, se usan placeholders explícitos sin inventar información).

**B2 — Plantillas, componentes y presentación**
- Implementar layouts y componentes compartidos (encabezado, pie de página, navegación, selector de idioma) una sola vez, reutilizados en todas las páginas (sin duplicación de marcado).
- Crear páginas para las **cinco secciones aprobadas en cada idioma** (Inicio, Casos y proyectos, Servicios, Sobre mí, Contacto): /es/, /en/, /es/casos-proyectos, /en/cases-projects, /es/servicios, /en/services, /es/sobre-mi, /en/about-me, /es/contacto, /en/contact.
- Enlace externo a AutoWorkIA (RF-12) **sin desarrollar sus servicios y sin contarlo como página o sección propia**.
- HTML semántico y CSS puro (ADR-02); diseño profesional, sobrio, contemporáneo (SPEC §9).
- Dependencia: B1 (modelo de contenido); ARQUITECTURA.md aprobada.

**B3 — i18n y SEO técnico**
- Atributo lang correcto en cada página (lang="es" / lang="en").
- URLs canónicas autorreferenciales por página.
- Enlaces rel="alternate" hreflang bidireccionales entre /es/ y /en/, con x-default al español.
- Sitemap XML único consolidado con todas las URLs públicas de ambos idiomas (no sitemaps separados).
- robots.txt que permita rastreo y declare la ubicación del sitemap único.
- Metaetiquetas (título y descripción) únicas y por idioma.
- Datos estructurados Schema.org: Person, WebPage, BreadcrumbList obligatorios; ProfessionalService fuera del MVP.
- Open Graph / Twitter Cards: opcional, pendiente de aprobación en diseño.
- Dependencia: B2.

**B4 — Formulario de contacto (versión condicionada)**
- Implementar UI del formulario en ambos idiomas con campos: nombre, email, asunto, mensaje, casilla de consentimiento (RF-10, RF-11).
- Validaciones: campos obligatorios, formato email, longitudes mínimas/máximas (MODELO §3.2.8, V8, V9).
- Casilla de consentimiento vinculada a privacyPolicyUrl (puede ser null mientras la política esté pendiente).
- Mensajes de éxito y error simulados sin envío real ni almacenamiento de datos (F1_ESTRATEGIA_PRUEBAS §4.1).
- **El formulario del MVP solo tendrá interfaz, validaciones y mensajes simulados. No habrá envío ni almacenamiento real de mensajes.** No activar envío/almacenamiento real hasta aprobación de privacidad y proveedor (ADR-07, ADR-08).
- Dependencia: B2; privacyPolicyUrl de siteConfig (puede ser null en esta etapa).

**B5 — Despliegue, hosting y selección de proveedor**
- Configurar CI/CD conectado al repositorio (si disponible sin costo adicional, ADR-06).
- Seleccionar proveedor de hosting estático gratuito (GitHub Pages / Netlify / Vercel) — pendiente de aprobación del propietario.
- Mantener copia independiente del repositorio fuera de la rama principal de trabajo (F1_SEGURIDAD §11, diferida del historial Git).
- Documentar procedimiento de recuperación del sitio (clonar, construir, desplegar, verificar).
- **Diferencia despliegue de pruebas (staging) de publicación en producción:** el despliegue de pruebas es el entorno para validar la build y ejecutar las pruebas antes de publicar; la publicación en producción solo se realiza después de pruebas satisfactorias en staging y aprobación expresa del propietario.
- Dependencia: B3/B4; aprobación del proveedor de hosting (pendiente).

**B6 — Pruebas, verificación y aceptación**
- Ejecutar las **17 pruebas ejecutables** del MVP de F1_ESTRATEGIA_PRUEBAS_CALIDAD §5 (matriz de criterios de aceptación), excluyendo la prueba #11.
- Verificación funcional, técnica, rendimiento, accesibilidad (WCAG 2.2 AA referencia) y SEO.
- Documentar hallazgos relevantes y evidencias verificables.
- Solicitar aceptación expresa del propietario en ClickUp (SPEC §13, ítem 16).
- Dependencia: B0–B5.

## 4. Entregables técnicos por bloque

| Bloque | Entregables técnicos |
|--------|----------------------|
| B0 | Repositorio validado (rama main estable, develop, sin secretos); catálogo de placeholders pendientes. |
| B1 | Archivos JSON en src/content/es/ y src/content/en/ (todas las entidades); PDFs del CV en assets/cv/; imágenes en assets/images/. |
| B2 | Plantillas Astro y componentes reutilizables; páginas renderizadas en /es/ y /en/ para las cinco secciones; CSS puro sin dependencias innecesarias. |
| B3 | lang, canonical, hreflang bidireccional, sitemap XML único, robots.txt, metaetiquetas por idioma, JSON-LD (Person, WebPage, BreadcrumbList). |
| B4 | Formulario UI ES/EN con validaciones, casilla de consentimiento vinculada a privacyPolicyUrl, mensajes simulados sin envío real. |
| B5 | CI/CD configurado; proveedor de hosting seleccionado (pendiente aprobación); copia independiente del repositorio; procedimiento de recuperación documentado. |
| B6 | Ejecución de 17 pruebas ejecutables (prueba #11 excluida); informe de hallazgos; evidencias de verificación; aceptación expresa del propietario en ClickUp. |

## 5. Dependencias y orden de ejecución

B0 → B1 → B2 → B3  
           ↘   ↘  
            B4 → B6  
             ↘  
              B5 → B6  

- B0 no tiene dependencias (punto de entrada).
- B1 depende de B0 y del contenido real del propietario.
- B2 depende de B1.
- B3 depende de B2.
- B4 depende de B2; el privacyPolicyUrl puede ser null (formulario no activo).
- B5 depende de B3/B4 y de la aprobación del proveedor de hosting (pendiente).
- B6 depende de B0–B5 (ejecución final de pruebas).

El flujo de ramas obliga a usar feature/* para cada actividad, integración en develop mediante PR, y promoción a main solo tras revisión y aprobación del propietario (GIT_WORKFLOW §2–§5).

## 6. Matriz de trazabilidad: requisitos → entregables

| Requisito | Tipo | Soporte en documento fuente | Entregable / Bloque |
|-----------|------|----------------------------|---------------------|
| RF-01 | Funcional | SPEC §6; ARQUITECTURA §8 | Página de inicio con propuesta de valor — B2 |
| RF-02 | Funcional | SPEC §6; ARQUITECTURA §8 | Rutas visibles a servicios y contacto — B2 |
| RF-03 a RF-06 | Funcional | SPEC §6; ARQUITECTURA §8 | sobreMi, experiencia, servicios, casosProyectos — B1, B2 |
| RF-07, RF-08 | Funcional | SPEC §6; MODELO §3.2.7 | CV descargable ES/EN en assets/cv/ — B1 |
| RF-09 | Funcional | SPEC §6; MODELO §3.2.1 | siteConfig.linkedInUrl (única fuente de verdad) — B1 |
| RF-10, RF-11 | Funcional | SPEC §6; ARQUITECTURA §8 | Formulario con validación y comunicación de resultado — B4 |
| RF-12 | Funcional | SPEC §6; ARQUITECTURA §7 | Enlace externo a AutoWorkIA sin desarrollar servicios — B2 |
| RF-13 | Funcional | SPEC §6; ARQUITECTURA §5 | Diseño responsive (móvil, tableta, escritorio) — B2 |
| RF-14 a RF-17 | Funcional | SPEC §7; ARQUITECTURA §3 | Bilingüismo ES/EN, rutas /es///en/, lang, paridad, cambio de idioma conservando sección — B1, B2, B3 |
| Seguridad | No funcional | SPEC §8; ARQUITECTURA §4 | HTTPS, validación de entradas, antispam sin casilla de consentimiento, exposición mínima, no secretos en frontend — B3, B4, B5 |
| Privacidad | No funcional | SPEC §8; F1_SEGURIDAD | Consentimiento vinculado a política, privacyPolicyUrl, datos mínimos, propósito informado — B1, B4 |
| Rendimiento | No funcional | SPEC §8; ARQUITECTURA §5 | Imágenes optimizadas, Core Web Vitals — B1, B3 |
| Accesibilidad | No funcional | SPEC §8; ARQUITECTURA §5 | WCAG 2.2 AA referencia, lang, contraste, navegación teclado — B2, B6 |
| SEO | No funcional | SPEC §8; F1_SEO | Títulos, descripciones, hreflang, sitemap único, canonical, robots.txt, Schema.org — B3 |
| Mantenibilidad | No funcional | SPEC §8; ARQUITECTURA §5 | Componentes reutilizados, JSON por idioma, documentación mínima — B1, B2, B6 |
| Control de versiones | No funcional | SPEC §8; GIT_WORKFLOW | Repositorio GitHub, flujo main/develop/feature/* — B0, B5 |
| Disponibilidad y respaldo | No funcional | SPEC §8; F1_SEGURIDAD §11 | Hosting estático, copia independiente del repositorio — B5 |
| Analítica | Excluida | ARQUITECTURA prec. 3; ADR-10 | Ninguna herramienta de medición en MVP — N/A |

## 7. Estrategia de pruebas y criterios de aceptación

Se aplica la estrategia de F1_ESTRATEGIA_PRUEBAS_CALIDAD.md v1.0 (aprobada técnicamente con ajustes). Las pruebas se ejecutan en entorno local/staging, sin datos reales de usuarios, sin envío real de correo, sin analítica.

Matriz de los 18 casos de prueba (conforme F1_ESTRATEGIA_PRUEBAS §5):

| # | Requisito | Prueba asociada | Estado | Condicionada a |
|---|-----------|-----------------|--------|----------------|
| 1 | Páginas públicas renderizan en /es/ y /en/ | Renderizado por idioma | Pendiente | Ninguna |
| 2 | Atributo lang correcto en `<html>` | Inspección de código fuente | Pendiente | Ninguna |
| 3 | URLs canónicas autorreferenciales | `<link rel="canonical">` | Pendiente | Ninguna |
| 4 | Enlaces hreflang bidireccionales | HTML y sitemap | Pendiente | Ninguna |
| 5 | Sitemap XML único con todas las URLs públicas | Validación XML vs lista de páginas | Pendiente | Ninguna |
| 6 | robots.txt permite rastreo y declara sitemap | Inspección de archivo raíz | Pendiente | Ninguna |
| 7 | Datos estructurados Schema.org válidos (Person, WebPage, BreadcrumbList) | JSON-LD y Rich Results Test | Pendiente | Ninguna |
| 8 | Formulario: validaciones de campos | Entorno de prueba | Pendiente | Ninguna |
| 9 | Formulario: accesibilidad básica | Teclado, etiquetas, contraste | Pendiente | Ninguna |
| 10 | Formulario: mensajes simulados sin envío real | Interfaz de prueba | Pendiente | Ninguna |
| 11 | Formulario: activación real de envío y almacenamiento | [EXCLUIDA DEL MVP] — no se ejecuta en esta etapa | Bloqueada / condicionada | Aprobación de privacidad y proveedor; su bloqueo **no impide** aprobar la etapa |
| 12 | Estructura del proyecto según convención | Revisión de directorios y archivos | Pendiente | Ninguna |
| 13 | Reutilización de componentes compartidos | Sin duplicación de marcado | Pendiente | Ninguna |
| 14 | Documentación mínima (construcción, despliegue, recuperación) | README o equivalente | Pendiente | Ninguna |
| 15 | Repositorio Git: estado limpio y sin secretos | git status, gitignore | Pendiente | Ninguna |
| 16 | Flujo de ramas aprobado (rama principal estable) | Historial y política de ramas | Pendiente | Ninguna |
| 17 | Procedimiento documentado de recuperación del sitio | Pasos escritos y verificación | Pendiente | Ninguna |
| 18 | Rendimiento y Core Web Vitals en rangos razonables | Prueba de carga estática | Pendiente | Ninguna |

Regla de aceptación (F1_ESTRATEGIA_PRUEBAS §5.1): un requisito se considera cumplido solo cuando su prueba asociada ha sido ejecutada y aprobada. **El MVP contempla 17 pruebas ejecutables y una prueba condicionada excluida (#11, envío y almacenamiento real del formulario). La prueba #11 no se ejecuta ni se aprueba hasta resolverse las decisiones pendientes de privacidad y proveedor, y su bloqueo no impide aprobar esta etapa.**

Criterios de aceptación del MVP (SPEC §13): los 16 ítems de SPEC §13 deben demostrarse, incluido que el propietario revise evidencias y otorgue aceptación expresa en ClickUp (ítem 16).

## 8. Controles de seguridad, privacidad, SEO y accesibilidad

### Seguridad y privacidad (F1_SEGURIDAD_PRIVACIDAD v1.1, ADR-07, ADR-08)

- HTTPS en el entorno de alojamiento (pendiente selección de proveedor).
- Validación de entradas en el formulario (campos requeridos, formato email, longitudes).
- Protección razonable contra spam: honeypot, controles del proveedor de formularios, validación de entradas. La casilla de consentimiento no se usa como medida antispam.
- Exposición mínima de datos personales: solo nombre, email, asunto, mensaje y consentimiento. Sin datos sensibles, direcciones personales, teléfonos privados ni correos personales sin aprobación explícita.
- Consentimiento previo, informado y expreso vinculado a política de tratamiento de datos aprobada; privacyPolicyUrl válido antes de activar el formulario.
- Raúl Oidor como responsable del tratamiento; posible proveedor externo como encargado (no se afirma ausencia de terceros si intervienen proveedores).
- No secretos en el frontend (código público inspeccionable).
- Sin analítica (ADR-10).
- Pendientes de definición tras selección de hosting/servicios: plazo de retención, mecanismo de eliminación, política de respaldo de mensajes, cabeceras de seguridad (CSP, X-Content-Type-Options, etc.).

### SEO (F1_SEO_ANALITICA v1.0, ADR-09)

- Sitemap XML único consolidado (rechazados sitemaps separados por idioma). Está decidido y aprobado; prevalecen ADR-09 y F1_SEO_ANALITICA.md. No existe contradicción al respecto.
- hreflang bidireccional ES/EN con x-default al español.
- URLs canónicas autorreferenciales; lang en cada página.
- Metaetiquetas únicas por página e idioma (contenido concreto pendiente de definición).
- Schema.org: Person, WebPage, BreadcrumbList obligatorios; ProfessionalService fuera del MVP.
- robots.txt permite rastreo y declara sitemap.
- Open Graph / Twitter Cards opcionales, pendiente de aprobación en diseño.
- No garantiza posicionamiento (estado propuesta v1.0 pendiente de revisión del propietario).

### Accesibilidad (SPEC §8, ARQUITECTURA §5, F1_ESTRATEGIA_PRUEBAS)

- WCAG 2.2 AA como referencia de diseño y verificación.
- Atributo lang correcto, navegación por teclado, etiquetas de campo, contraste mínimo.

## 9. Condiciones de entrada y salida de cada bloque

| Bloque | Condiciones de entrada | Condiciones de salida |
|--------|------------------------|-----------------------|
| B0 | Repositorio existente; documentos fuente revisados | Rama main estable, develop, sin secretos; catálogo de placeholders |
| B1 | B0 completado; contenido del propietario (o placeholders explícitos) | JSON validados V1–V15; PDFs CV y imágenes en assets/ |
| B2 | B1 completado; ARQUITECTURA.md aprobada | Páginas renderizadas en /es/ y /en/ para las cinco secciones; componentes reutilizados |
| B3 | B2 completado | lang, hreflang, canonical, sitemap único, robots.txt, meta, Schema.org |
| B4 | B2 completado; privacyPolicyUrl (puede ser null) | Formulario UI con validaciones y mensajes simulados (sin envío real) |
| B5 | B3/B4 completados; aprobación de proveedor de hosting (pendiente) | CI/CD activo; sitio desplegado en staging; copia independiente; procedimiento de recuperación |
| B6 | B0–B5 completados | 17 pruebas ejecutables ejecutadas (prueba #11 excluida); informe de hallazgos; aceptación del propietario en ClickUp |

## 10. Puntos que requieren decisión o aprobación del propietario

Conforme a ADR §5, F1_SEGURIDAD §15, F1_SEO §14 y F1_ESTRATEGIA_PRUEBAS §9:

1. Selección definitiva del proveedor de hosting estático (GitHub Pages / Netlify / Vercel) — bloquea B5 y la definición de baseUrl.
2. Selección definitiva del proveedor de formularios y su evaluación previa de privacidad (ubicación, retención, eliminación, seguridad, transferencias internacionales) — bloquea la activación real del formulario.
3. Elaboración, revisión y aprobación de la política de tratamiento de datos y su enlace privacyPolicyUrl (actualmente null en siteConfig).
4. Definición y documentación del plazo de retención de mensajes del formulario.
5. Definición de la política de respaldo de los mensajes del formulario.
6. Definición y prueba de cabeceras de seguridad tras seleccionar hosting y servicios externos.
7. Revisión final por el propietario de F1_SEGURIDAD_PRIVACIDAD.md v1.1 y F1_SEO_ANALITICA.md v1.0 (ambos en estado "propuesta para revisión").
8. Definición del contenido concreto de metaetiquetas (títulos y descripciones) por página e idioma.
9. Reemplazo de placeholders: dominio base, correo de contacto, URL de AutoWorkIA, CV PDFs reales, datos de BlackSip/experiencia/servicios/casos (sin inventar información).
10. Inclusión de analítica en etapas posteriores (requiere aprobación expresa separada).
11. Inclusión de Open Graph / Twitter Cards (opcional, pendiente de aprobación en diseño).
12. Aprobación expresa para activar el envío y almacenamiento real del formulario (prueba #11 condicionada).
13. [v+] Aprobación de CC-01 (alcance adicional), ADR-11, ADR-12 y ADR-13; teléfono/WhatsApp públicos; redirección de `/` a `/es/`.

Cada una deberá documentarse y aprobarse antes de implementarse, sin modificar alcance, presupuesto ni estimaciones aprobadas (SPEC §12, §14).

## 11. Contradicciones e información faltante identificadas (sin resolver por suposición)

Se identifican claramente; no se resuelven por suposición:

1. **Sitemap único:** ya está decidido y aprobado en ADR-09 y F1_SEO_ANALITICA.md. No existe contradicción; prevalece el sitemap único XML bilingüe consolidado (no sitemaps separados por idioma).
2. Línea base de esfuerzo no consolidada: SPEC.md §12 presenta dos cifras en conflicto: 147 h + 22,05 h (línea base original aprobada) y 187 h + 28,05 h (propuesta no aprobada por bilingüismo). Este plan respeta la primera (147 h + 15 %), pero las 40 h adicionales por bilingüismo no están justificadas ni aprobadas.
3. Proveedor de hosting no seleccionado: ADR-06 (precisión 2 de ARQUITECTURA). baseUrl en siteConfig es placeholder; no se puede definir hasta elegir proveedor.
4. Proveedor de formularios no seleccionado: ADR-07 pendiente; el formulario no se activa hasta evaluación de privacidad y aprobación del propietario.
5. privacyPolicyUrl es null: MODELO_CONTENIDO §3.2.1 y §3.2.8; la política de tratamiento de datos no está elaborada ni aprobada, condicionando la activación del formulario (ADR-07, ADR-08, prueba #11).
6. Contenido real no proporcionado: BlackSip (cargo, responsabilidades, logros, tecnologías pendientes), servicios, casos, CV PDFs reales, correo de contacto, URL de AutoWorkIA — todos placeholders pendiente de validación del propietario (MODELO_CONTENIDO §11 supuestos, §12 pendientes).
7. Metaetiquetas por página e idioma no definidas: ADR-09 y F1_SEO §14 ítem 3 las marcan como pendiente.
8. Ítems de seguridad pendientes: plazo de retención, mecanismo de eliminación, respaldo de mensajes, cabeceras de seguridad (F1_SEGURIDAD §7, §10, §11; ADR-08 ***).
9. Estados de documentos fuente: F1_SEGURIDAD_PRIVACIDAD.md v1.1 y F1_SEO_ANALITICA.md v1.0 están en estado "propuesta para revisión del propietario" (no aprobados definitivamente); MODELO_CONTENIDO.md v1.1 ya está creado y está "aprobada técnicamente" (pendiente solo de revisión final por el propietario, no de guardado).
10. GIT_WORKFLOW.md: el repositorio es privado y no tiene reglas automáticas de protección de ramas; las reglas del documento son el procedimiento operativo obligatorio (no son bloques técnicos de GitHub).

### Próximo paso

Esta es la propuesta completa del Plan Técnico SDD con las dos correcciones aplicadas. Quedo a la espera de tu revisión y aprobación explícita antes de guardarla como archivo en el repositorio. Si deseas ajustar algo antes de aprobar, indícamelo y lo revisamos.

**¿Apruebas esta propuesta final para proceder a guardarla?**

---

## Control de cambios CC-01 — alcance adicional propuesto [v+]

**Estado:** propuesta; no aprobada. **La línea base (147 h + 22,05 h de reserva = 169,05 h; COP 3.000.000) no se modifica.** Las horas de cada punto quedan **«a estimar»** por el responsable técnico y se aprueban (o se rechazan) una a una por el propietario (SPEC §14).

| # | Cambio propuesto | Bloque afectado | Horas |
|---|------------------|-----------------|-------|
| 1 | Vista de detalle de proyecto (`/es/casos-proyectos/[slug]`, `/en/cases-projects/[slug]`) | B2, B3 | a estimar |
| 2 | Sección «Automatizaciones» (4 tarjetas iguales como estructura inicial) | B1, B2 | a estimar |
| 3 | Menú hamburguesa accesible en todas las vistas (RF-18) | B2, B6 | a estimar |
| 4 | Dos puntos de corte (900/640 px) y fotografía adaptable (ADR-12) | B2 | a estimar |
| 5 | Refactor del Home actual a contenido 100 % JSON y layout en flujo (ADR-12) | B1, B2 | a estimar |
| 6 | Sustitución de imágenes/alt de clientes por contenido sectorial (ADR-13) | B1 | a estimar |
| 7 | Alojar la fuente Inter localmente | B2 | a estimar |
| 8 | Pruebas P19–P24 | B6 | a estimar |
| 9 | Editor de contenido Decap (ADR-11), solo si se aprueba | B5 | a estimar |

Mientras CC-01 no se apruebe, la planificación vigente permanece sin cambios.

