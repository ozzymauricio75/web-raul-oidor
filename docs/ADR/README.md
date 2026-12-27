# ADR — Documentos de Decisiones Arquitectónicas

Sitio profesional Raúl Oidor — Etapa 1 (MVP)

**Directorio:** docs/ADR/  
**Propósito:** Registrar las decisiones arquitectónicas del sitio, su estado, el contexto que las motivó, las alternativas consideradas y sus consecuencias.  
**Estándar:** Formato ligero de Architectural Decision Record (ADR): identificador, título, estado, contexto, decisión, alternativas consideradas, consecuencias.

---

## 1. Cómo leer este documento

| Estado | Significado |
|--------|-------------|
| **aceptada** | Decisión aprobada en ARQUITECTURA.md v1.0 (estado: Aprobada) o en documentos de referencia con estado equivalente. |
| **propuesta** | Decisión documentada en un documento cuyo estado es "propuesta para revisión del propietario" (pendiente de validación final por Raúl Oidor). |
| **pendiente** | Decisión condicionada a una aprobación previa (p. ej., privacidad, selección de proveedor) que aún no se ha concedido. |

Cada ADR incluye un bloque **Trazabilidad** que indica de qué documento proviene y qué requisitos del SPEC.md soporta. Este documento **no duplica** el contenido técnico de SPEC.md, ARQUITECTURA.md, MODELO_CONTENIDO.md, F1_SEGURIDAD_PRIVACIDAD.md ni F1_SEO_ANALITICA.md; se limita a referenciarlos.

---

## 2. Referencias de los documentos de origen

| Documento | Versión | Estado | Rol en esta propuesta |
|-----------|---------|--------|-----------------------|
| SPEC.md | 1.2 | Base consolidada | Especificación de producto, requisitos funcionales y no funcionales, presupuesto, restricciones. |
| docs/ARQUITECTURA.md | 1.0 | **Aprobada** | Referencia técnica aprobada; contiene la tabla de decisiones de arquitectura aprobadas. |
| docs/MODELO_CONTENIDO.md | 1.1 | Aprobada técnicamente | Modelo de contenido y datos (entidades JSON por idioma). |
| docs/F1_SEGURIDAD_PRIVACIDAD.md | 1.1 | Propuesta para revisión del propietario | Estrategia de seguridad y privacidad (Ley 1581 de 2012). |
| docs/F1_SEO_ANALITICA.md | 1.0 | Propuesta para revisión del propietario | Estrategia SEO y analítica (sitemap único, hreflang, analítica excluida). |
| docs/F1_ESTRATEGIA_PRUEBAS_CALIDAD.md | 1.0 | Aprobada técnicamente con ajustes | Estrategia de pruebas y criterios de aceptación. |
| GIT_WORKFLOW.md | — | Vigente | Flujo de ramas y control de versiones en GitHub. |

**Nota sobre el "Plan Técnico de Implementación aprobado":** no existe en el repositorio un documento separado con ese nombre. SPEC.md (§4) indica el plan de ejecución como "pendiente de aprobación final del plan de ejecución". Por tanto, las decisiones aquí registradas se basan en ARQUITECTURA.md v1.0 (aprobada) y en los documentos listados arriba; no se inventa un plan técnico separado.

---

## 3. Resumen de decisiones

| ID | Título | Estado | Origen principal |
|----|--------|--------|------------------|
| ADR-01 | Astro como generador de sitio estático | aceptada | ARQUITECTURA.md §2 |
| ADR-02 | HTML semántico y CSS puro | aceptada | ARQUITECTURA.md §2 |
| ADR-03 | Sitio bilingüe español/inglés con rutas /es/ y /en/ | aceptada | ARQUITECTURA.md §2 y §3; SPEC §7 |
| ADR-04 | Contenidos JSON separados por idioma | aceptada | ARQUITECTURA.md §2; MODELO_CONTENIDO.md |
| ADR-05 | Arquitectura sin CMS ni backend propio | aceptada | ARQUITECTURA.md; SPEC §10.3 y §11 |
| ADR-06 | Hosting estático y despliegue automatizado | aceptada** | ARQUITECTURA.md §2 y precisión 2 |
| ADR-07 | Formulario mediante proveedor externo, condicionado a aprobación de privacidad | pendiente | ARQUITECTURA.md §2 y precisión 2; F1_SEGURIDAD_PRIVACIDAD.md |
| ADR-08 | Seguridad y protección de datos | aceptada*** | ARQUITECTURA.md §4 y precisión 1; F1_SEGURIDAD_PRIVACIDAD.md |
| ADR-09 | SEO técnico y sitemap único bilingüe | propuesta | F1_SEO_ANALITICA.md |
| ADR-10 | Analítica excluida del MVP | aceptada | ARQUITECTURA.md precisión 3; F1_SEO_ANALITICA.md §8 |
| ADR-11 [v+] | Edición de contenido sin código mediante editor basado en Git (Decap CMS) | **propuesta — contradice ADR-05, requiere aprobación** | Solicitud del propietario, 2026-12-20 |
| ADR-12 [v+] | Un solo sistema de maquetación y contenido 100 % desde JSON para Inicio y vistas internas | propuesta | Revisión del repositorio, 2026-12-20 |
| ADR-13 [v+] | Confidencialidad de clientes en el sitio público | propuesta | Instrucción del propietario |

\*\* La decisión de usar hosting estático + CI/CD está aprobada; la selección del proveedor concreto (GitHub Pages / Netlify / Vercel) está pendiente.  
\*\*** Las medidas base de seguridad están aprobadas; el plazo de retención, eliminación, respaldo de mensajes y cabeceras de seguridad quedan pendientes de definición.

---

## 4. Detalle de las decisiones

---

### ADR-01 — Astro como generador de sitio estático

- **Identificador:** ADR-01  
- **Título:** Astro como generador de sitio estático  
- **Estado:** aceptada  
- **Origen:** SPEC.md §10.2 (candidato técnico); docs/ARQUITECTURA.md v1.0 §2 (decisión aprobada: Generador/framework = Astro)  

**Contexto:** El sitio es de contenido, profesional, bilingüe, rápido, de bajo costo y fácil de mantener. Debe cumplir RF-13 (responsive en móvil, tableta y escritorio), los requisitos de rendimiento y Core Web Vitals. SPEC.md presentó inicialmente a Astro como candidato a validar en la planificación técnica; ARQUITECTURA.md v1.0 lo formalizó como decisión de arquitectura aprobada.

**Decisión:** Usar Astro como generador de sitio estático para la Etapa 1 (MVP).

**Alternativas consideradas:** No se documentan generadores de sitio estáticos alternativos específicos en SPEC.md ni en ARQUITECTURA.md. La restricción de SPEC.md §10.3 ("No construir una SPA pesada si una arquitectura estática satisface los requisitos") descarta implícitamente arquitecturas de cliente pesado.

**Consecuencias:**
- Positivas: generación estática orientada a sitios de contenido; cumple RF-13/RF-14 y requisitos de rendimiento; sin CMS ni backend.
- Negativas / riesgos: la selección de hosting y despliegue asociada queda pendiente (ver ADR-06 y precisión 2 de ARQUITECTURA.md).

**Trazabilidad:** Soporta RF-13, RF-14 y requisitos no funcionales de rendimiento (SPEC.md §8). Referencia: ARQUITECTURA.md §2.

---

### ADR-02 — HTML semántico y CSS puro

- **Identificador:** ADR-02  
- **Título:** HTML semántico y CSS puro  
- **Estado:** aceptada  
- **Origen:** docs/ARQUITECTURA.md v1.0 §2; SPEC.md §10.2  

**Contexto:** La dirección visual debe ser profesional, sobria, contemporánea y orientada a liderazgo tecnológico, evitando una apariencia genérica de plantilla o portafolio de programador. Se busca evitar dependencias innecesarias.

**Decisión:** Presentación basada en HTML semántico y CSS puro. Un framework CSS gratuito solo se evaluará si aporta valor y se justifica.

**Alternativas consideradas:** Framework CSS gratuito (alternativa condicional, no adoptada; solo se evalúa si aporta valor justificado, per ARQUITECTURA.md §2 y SPEC.md §10.2).

**Consecuencias:**
- Positivas: sin dependencias innecesarias; apariencia no genérica; control total del estilo.
- Negativas / riesgos: requiere escribir CSS manualmente; mayor esfuerzo de estilo que con un framework de componentes.

**Trazabilidad:** Soporta la dirección visual y criterios de experiencia (SPEC.md §9) y el requisito de mantenibilidad (SPEC.md §8). Referencia: ARQUITECTURA.md §2.

---

### ADR-03 — Sitio bilingüe español/inglés con rutas /es/ y /en/

- **Identificador:** ADR-03  
- **Título:** Sitio bilingüe español/inglés con rutas /es/ y /en/  
- **Estado:** aceptada  
- **Origen:** docs/ARQUITECTURA.md v1.0 §2 y §3; SPEC.md §7, RF-14 a RF-17  

**Contexto:** El sitio debe ofrecer dos rutas igualmente claras (oportunidades profesionales y consultoría) en español e inglés. El español es el idioma predeterminado y las URLs deben identificar claramente el idioma (RF-17).

**Decisión:** Sitio bilingüe español/inglés con rutas diferenciadas /es/ y /en/, idioma predeterminado español, cada página declara su idioma mediante el atributo lang.

**Alternativas consideradas:**
- Tercer idioma distinto de español e inglés: rechazado (fuera de alcance del MVP, SPEC.md §10.3 y §11).
- Parámetros de query para cambiar el idioma: rechazados (F1_SEO_ANALITICA.md §4 y ARQUITECTURA.md §3).
- Redirección automática basada en ubicación o encabezado Accept-Language: rechazada sin aprobación expresa (F1_SEO_ANALITICA.md §4).

**Consecuencias:**
- Positivas: dos rutas claramente identificadas por idioma; permite hreflang y metadatos SEO por idioma; cumple RF-14 a RF-17; el cambio de idioma conserva la sección equivalente cuando exista (RF-15).
- Negativas / riesgos: requiere paridad ES/EN para cada entidad publicada y revisión humana de las traducciones (no se acepta traducción automática publicada sin revisión).

**Trazabilidad:** Soporta RF-14, RF-15, RF-16, RF-17 (SPEC.md §7). Referencia: ARQUITECTURA.md §2 y §3.

---

### ADR-04 — Contenidos JSON separados por idioma

- **Identificador:** ADR-04  
- **Título:** Contenidos JSON separados por idioma  
- **Estado:** aceptada  
- **Origen:** docs/ARQUITECTURA.md v1.0 §2; docs/MODELO_CONTENIDO.md v1.1 §2, §5, §6, §10  

**Contexto:** Se requiere contenido estructurado, estático, mantenible y coherente entre idiomas, evitando duplicar componentes y lógica de presentación por idioma (SPEC.md §7).

**Decisión:** Archivos JSON estructurados separados por idioma bajo src/content/<idioma>/, con campo lang obligatorio ("es" / "en") y slug estable e idéntico en ambos idiomas para la misma entidad, lo que permite el cambio de idioma conservando la sección equivalente.

**Alternativas consideradas:**
- Duplicar componentes y lógica de presentación por idioma: rechazado (SPEC.md §7 y ARQUITECTURA.md §2).
- CMS: rechazado (ver ADR-05).

**Consecuencias:**
- Positivas: un único conjunto de componentes reutilizados por idioma; paridad ES/EN garantizada por el slug idéntico; sin dependencias de contenido nuevas; consumo nativo en Astro sin librerías externas.
- Negativas / riesgos: requiere validaciones editoriales V1–V15 y revisión humana de las traducciones al inglés; el contenido real debe ser proporcionado y revisado por el propietario antes de publicar.

**Trazabilidad:** Soporta RF-14, RF-15, RF-16, RF-17 (SPEC.md §7) y el modelo de entidades (MODELO_CONTENIDO.md §3). Referencia: ARQUITECTURA.md §2; MODELO_CONTENIDO.md §5.1.

---

### ADR-05 — Arquitectura sin CMS ni backend propio

- **Identificador:** ADR-05  
- **Título:** Arquitectura sin CMS ni backend propio  
- **Estado:** aceptada  
- **Origen:** docs/ARQUITECTURA.md v1.0 (§Propósito, §2, §7 restricciones); SPEC.md §10.3 y §11  

**Contexto:** Sitio de contenido estático, rápido, seguro, de bajo costo y fácil de mantener. SPEC.md restringe expresamente no incorporar CMS, backend propio, CRM, autenticación ni panel administrativo para este MVP, y excluye funcionalidades de AutoWorkIA.

**Decisión:** Arquitectura estática sin CMS, sin backend propio, sin CRM, sin autenticación y sin panel administrativo. Todo el contenido vive en archivos JSON estáticos dentro del repositorio.

**Alternativas consideradas:**
- CMS: rechazado por restricción (SPEC.md §10.3).
- Backend propio: rechazado (SPEC.md §10.3 y §11).
- CRM: rechazado (SPEC.md §10.3 y §11).
- Autenticación / panel administrativo: rechazado (SPEC.md §10.3 y §11).
- SPA pesada: rechazada si la arquitectura estática satisface los requisitos (SPEC.md §10.3).

**Consecuencias:**
- Positivas: bajo costo, fácil de mantener, superficie de ataque reducida (sin backend ni base de datos); cumple las restricciones del MVP.
- Negativas / riesgos: sin panel de edición de contenido; los cambios requieren editar los archivos JSON y desplegar; AutoWorkIA aparece únicamente como referencia y enlace externo (RF-12).

**Trazabilidad:** Soporta las restricciones del MVP (SPEC.md §10.3 y §11) y el propósito de arquitectura (ARQUITECTURA.md §1).

---

### ADR-06 — Hosting estático y despliegue automatizado

- **Identificador:** ADR-06  
- **Título:** Hosting estático y despliegue automatizado  
- **Estado:** aceptada\*\*  
- **Origen:** docs/ARQUITECTURA.md v1.0 §2 y precisión 2; SPEC.md §10.2; GIT_WORKFLOW.md  

\*\* La decisión de usar hosting estático + CI/CD está aprobada; la selección del proveedor concreto está pendiente.

**Contexto:** Se requiere una solución de alojamiento estático con mecanismos de publicación y recuperación razonables para el MVP, dentro del presupuesto máximo de la etapa (COP $3.000.000), sin servicios pagos sin aprobación expresa.

**Decisión:** Hosting estático gratuito (candidatos: GitHub Pages, Netlify o Vercel) con CI/CD conectado al repositorio, si está disponible sin costo adicional. La selección definitiva del proveedor de hosting queda pendiente de su respectiva actividad de evaluación y aprobación por el propietario.

**Alternativas consideradas:**
- GitHub Pages, Netlify, Vercel (ninguno seleccionado definitivamente; pendiente de comparar dominio personalizado, HTTPS, límites y flujo de despliegue, per ARQUITECTURA.md §2 y precisión 2).

**Consecuencias:**
- Positivas: alojamiento estático gratuito, HTTPS en el entorno de alojamiento, despliegue desde el repositorio, flujo de ramas aprobado (main / develop / feature/*).
- Negativas / riesgos: proveedor concreto no definido (precisión 2 de ARQUITECTURA.md); no autoriza contrataciones ni servicios pagos; la copia independiente del repositorio (respaldo) se gestiona aparte del historial Git (F1_SEGURIDAD_PRIVACIDAD.md §11).

**Trazabilidad:** Soporta disponibilidad y respaldo (SPEC.md §8) y control de versiones (SPEC.md §8, GIT_WORKFLOW.md). Referencia: ARQUITECTURA.md §2 y precisión 2.

---

### ADR-07 — Formulario mediante proveedor externo, condicionado a aprobación de privacidad

- **Identificador:** ADR-07  
- **Título:** Formulario mediante proveedor externo, condicionado a aprobación de privacidad  
- **Estado:** pendiente  
- **Origen:** docs/ARQUITECTURA.md v1.0 §2 y precisión 2; SPEC.md RF-10, RF-11; docs/MODELO_CONTENIDO.md §3.2.8; docs/F1_SEGURIDAD_PRIVACIDAD.md v1.1  

**Contexto:** El formulario de contacto (RF-10, RF-11) requiere envío de mensajes. Puede usar un servicio de formularios con nivel gratuito o una alternativa estática equivalente, sujeto a revisión de privacidad, límites y confiabilidad. No autoriza contrataciones ni servicios pagos. El formulario no se activa hasta que exista una política de tratamiento de datos revisada y aprobada y un enlace válido (privacyPolicyUrl).

**Decisión:** Formulario de contacto mediante proveedor externo (nivel gratuito o alternativa estática equivalente), condicionado a: (1) política de tratamiento de datos elaborada, revisada y aprobada; (2) privacyPolicyUrl válido en siteConfig; (3) evaluación previa del proveedor externo (privacidad, ubicación del tratamiento, retención, eliminación, seguridad, transferencias internacionales); (4) aprobación expresa del propietario para activar el envío y almacenamiento real.

**Alternativas consideradas:**
- Servicio de formularios con nivel gratuito.
- Alternativa estática equivalente.
- Envío directo a una casilla de correo del responsable sin intermediario que almacene o procese datos fuera de su control (caso base de ausencia de encargados, F1_SEGURIDAD_PRIVACIDAD.md §3.3).  
Ninguna alternativa está seleccionada definitivamente; todas quedan pendientes de evaluación y aprobación.

**Consecuencias:**
- Positivas: cumple RF-10 y RF-11 (validación de campos y comunicación de resultado del envío); el formulario informa el propósito del tratamiento y enlaza la política de privacidad conforme a la Ley 1581 de 2012.
- Negativas / riesgos: el formulario no se activa hasta aprobar privacidad y proveedor; la prueba de activación real de envío y almacenamiento queda [CONDICIONADA] y no se ejecuta en el MVP (F1_ESTRATEGIA_PRUEBAS_CALIDAD.md §4.1, pruebas del formulario, y §5, matriz de criterios de aceptación y pruebas asociadas).

**Trazabilidad:** Soporta RF-10, RF-11 (SPEC.md §6) y precisión 1 de ARQUITECTURA.md. Referencia: MODELO_CONTENIDO.md §3.2.8; F1_SEGURIDAD_PRIVACIDAD.md §3, §5, §6, §12.

---

### ADR-08 — Seguridad y protección de datos

- **Identificador:** ADR-08  
- **Título:** Seguridad y protección de datos  
- **Estado:** aceptada\*\*\*  
- **Origen:** docs/ARQUITECTURA.md v1.0 §4 y precisión 1; SPEC.md §8; docs/F1_SEGURIDAD_PRIVACIDAD.md v1.1; Ley 1581 de 2012 (Colombia)  

\*\*\* Las medidas base de seguridad están aprobadas; el plazo de retención, eliminación, respaldo de mensajes y cabeceras de seguridad quedan pendientes de definición y aprobación.

**Contexto:** El formulario de contacto genera tratamiento de datos personales. Raúl Oidor es el responsable del tratamiento; un proveedor externo de formularios actuaría como encargado si se selecciona uno. Se rige por la Ley 1581 de 2012 y el artículo 15 de la Constitución Colombiana (habeas datos).

**Decisión:** Aplicar medidas base de seguridad y privacidad: HTTPS en el entorno de alojamiento; validación de entradas en el formulario; protección razonable contra spam (sin usar la casilla de consentimiento como medida antispam); exposición mínima de datos personales; consentimiento previo, informado y expreso vinculado a una política de tratamiento de datos aprobada; recopilación únicamente de los datos necesarios; informar el propósito del tratamiento y enlazar la política de privacidad; no incluir secretos en el frontend; sin analítica (ver ADR-10).

**Alternativas consideradas:** No se documentan alternativas formales de seguridad en los documentos de referencia. Los controles antispam a evaluar son: honeypot, controles del proveedor de formularios y validación de entradas (F1_SEGURIDAD_PRIVACIDAD.md §8, pendiente).

**Consecuencias:**
- Positivas: cumple los requisitos no funcionales de seguridad y privacidad (SPEC.md §8); diferencia responsable (Raúl Oidor) de posible encargado externo; evita datos sensibles y confidenciales.
- Negativas / riesgos: el plazo de retención, el mecanismo de eliminación, el respaldo de los mensajes del formulario y las cabeceras de seguridad (CSP, X-Content-Type-Options, etc.) quedan pendientes de definición y aprobación tras seleccionar hosting y servicios (F1_SEGURIDAD_PRIVACIDAD.md §7, §10, §11). Este documento no garantiza por sí sola el cumplimiento de la Ley 1581 de 2012 (F1_SEGURIDAD_PRIVACIDAD.md §12).

**Trazabilidad:** Soporta requisitos no funcionales de seguridad y privacidad (SPEC.md §8) y precisión 1 de ARQUITECTURA.md. Referencia: F1_SEGURIDAD_PRIVACIDAD.md §4, §5, §6, §8, §13.

---

### ADR-09 — SEO técnico y sitemap único bilingüe

- **Identificador:** ADR-09  
- **Título:** SEO técnico y sitemap único bilingüe  
- **Estado:** propuesta  
- **Origen:** docs/F1_SEO_ANALITICA.md v1.0 (propuesta para revisión del propietario); docs/ARQUITECTURA.md v1.0 (SEO como requisito no funcional); SPEC.md §8  

**Contexto:** Se requiere indexación correcta de todas las páginas públicas en ambos idiomas (/es/ y /en/), canonicalización adecuada para evitar contenido duplicado, relaciones hreflang, sitemap XML, datos estructurados y robots.txt.

**Decisión:** SEO técnico con: URLs canónicas autorreferenciales por página; relaciones hreflang bidireccionales entre versiones en español e inglés, con x-default apuntando a la versión por defecto (español); un único sitemap XML consolidado con todas las URLs públicas de ambos idiomas (no sitemaps separados por idioma); atributo lang en cada página; metaetiquetas (título y descripción) únicas y por idioma; datos estructurados Schema.org (Person, WebPage, BreadcrumbList obligatorios; ProfessionalService fuera del MVP); robots.txt que permita el rastreo de URLs públicas y declare la ubicación del sitemap único.

**Alternativas consideradas:**
- Sitemaps separados por idioma: rechazados (F1_SEO_ANALITICA.md §5.1; el sitemap único es el punto de referencia único).
- ProfessionalService: diferido, fuera del MVP; requiere aprobación expresa del propietario (F1_SEO_ANALITICA.md §6.5).
- Redirección automática por ubicación o Accept-Language: rechazada sin aprobación expresa (F1_SEO_ANALITICA.md §4).

**Consecuencias:**
- Positivas: indexación correcta en ambos idiomas, canonicalización adecuada, hreflang bidireccional, sitemap único como referencia única para motores de búsqueda.
- Negativas / riesgos: la estrategia SEO es una propuesta v1.0 pendiente de revisión del propietario y no garantiza posicionamiento; el contenido concreto de metaetiquetas por página e idioma aún está por definir (pendiente); Open Graph y Twitter Cards son opcionales y pendientes de aprobación en diseño.

**Trazabilidad:** Soporta el requisito no funcional de SEO (SPEC.md §8) y RF-16 (metadatos en ambos idiomas). Referencia: F1_SEO_ANALITICA.md §3 al §11.

---

### ADR-10 — Analítica excluida del MVP

- **Identificador:** ADR-10  
- **Título:** Analítica excluida del MVP  
- **Estado:** aceptada  
- **Origen:** docs/ARQUITECTURA.md v1.0 §2 (tabla de decisiones y precisión 3); docs/F1_SEO_ANALITICA.md §8; docs/F1_SEGURIDAD_PRIVACIDAD.md precisión 3 y §13  

**Contexto:** Sitio de bajo costo, sin dependencias innecesarias y con foco en privacidad. La analítica de audiencia requiere aprobación expresa posterior y evaluación de impacto en privacidad.

**Decisión:** Excluir analítica del MVP. No se instalará Google Analytics, Matomo, Plausible ni ninguna herramienta de medición de audiencia en la Etapa 1.

**Alternativas consideradas:**
- Incluir analítica: rechazada para el MVP; su inclusión futura requiere aprobación expresa del propietario, evaluación de impacto en privacidad (Ley 1581 de 2012, en lo aplicable), evaluación de cookies y consentimiento del titular, y documentación de la herramienta, alcance y retención de datos (F1_SEO_ANALITICA.md §8).

**Consecuencias:**
- Positivas: sin herramientas de medición de audiencia, sin cookies de analítica, menor superficie de tratamiento de datos y menor superficie de privacidad; cumple la precisión 3 de ARQUITECTURA.md.
- Negativas / riesgos: no hay medición de audiencia en el MVP; su inclusión en etapas posteriores requiere nueva evaluación y aprobación separada, sin modificar alcance, presupuesto ni estimaciones aprobadas.

**Trazabilidad:** Soporta precisión 3 de ARQUITECTURA.md y restricciones del MVP (SPEC.md §10.3). Referencia: F1_SEO_ANALITICA.md §8.

---

### ADR-11 — Edición de contenido sin código mediante editor basado en Git [v+]

- **Estado:** propuesta. **Contradice ADR-05** (sin CMS ni panel administrativo) y SPEC §10.3; no se implementa sin aprobación expresa.
- **Contexto:** el propietario quiere cambiar textos e imágenes sin depender de un agente de código. El contenido ya vive en JSON dentro del repositorio.
- **Decisión propuesta:** añadir **Decap CMS** como interfaz de edición del propio repositorio: un archivo `public/admin/index.html` y un `config.yml` que mapea los JSON de `src/content/` y las carpetas de imágenes. **No agrega dependencias npm ni backend propio**; no hay base de datos. Se configura `publish_mode: editorial_workflow` y `branch: develop`, de modo que cada edición genera un Pull Request hacia `develop` y la publicación a `main` sigue requiriendo aprobación del propietario (GIT_WORKFLOW §3).
- **Alternativas:** (a) editar JSON a mano o desde la web de GitHub (sin cambios al alcance, sin interfaz amigable); (b) Keystatic (también gratuito, mejor integración con Astro, requiere más configuración); (c) CMS de pago (descartado por presupuesto).
- **Condiciones:** hosting y método de autenticación con GitHub definidos (ADR-06); la ruta `/admin/` no debe indexarse (`robots.txt`); la cuenta del propietario con verificación en dos pasos; revisión de seguridad antes de activar. Los textos y campos deben estar en JSON (ADR-12) para que el editor tenga algo que editar.
- **Consecuencias:** + autonomía del propietario y trazabilidad por PR; − se amplía la superficie de seguridad y la restricción del MVP debe modificarse formalmente.

### ADR-12 — Un solo sistema de maquetación y contenido desde JSON [v+]

- **Estado:** propuesta.
- **Contexto:** el Home implementado usa posicionamiento absoluto con coordenadas por elemento y textos escritos dentro de `index.astro`. Eso impide editar contenido sin romper la composición, duplica el contenido entre `/es/` y `/en/`, viola ADR-04 y hace costosa la paridad ES/EN. Las vistas internas se diseñaron con un layout en flujo que reutiliza la misma escala tipográfica (`--u`).
- **Decisión propuesta:** Inicio y vistas internas comparten layout, componentes y CSS. Escritorio (>900 px): escala `--u` sobre base 1024 px, idéntica a la aprobada. Móvil y tablet (≤900 px): unidades reales, con un segundo punto de corte en 640 px. Todo texto visible sale de JSON (SPEC §7).
- **Consecuencias:** + una sola base de estilos y contenido editable; + paridad automática; − reescribir el Home (la fidelidad visual aprobada en SISTEMA_DISENO §3–§8 se conserva y se verifica contra `docs/referencias/home-aprobado.png`).

### ADR-13 — Confidencialidad de clientes en el sitio público [v+]

- **Estado:** propuesta.
- **Decisión:** no se publican nombres ni logos de clientes; se describen por sector. Aplica a texto, imágenes, `alt`, URL, nombres de archivo y metadatos (incluidos `public/assets/`). Los empleadores sí figuran en el CV descargable.
- **Consecuencias:** el repositorio actual incluye `public/assets/cafam.jpg`, `omega.jpg` y `herpo.jpg` y tarjetas con esos nombres: deben sustituirse (ver CAMBIOS_DOCUMENTACION.md, hallazgo H-02).

---

## 5. Decisiones pendientes (próximas aprobaciones requeridas)

Las siguientes decisiones quedan pendiente de sus respectivas actividades de evaluación y aprobación por el propietario, y no están autorizadas por este registro:

1. Selección definitiva del proveedor de hosting estático (GitHub Pages, Netlify o Vercel) — ADR-06.
2. Selección definitiva del proveedor de formularios y su evaluación previa de privacidad — ADR-07.
3. Elaboración, revisión y aprobación de la política de tratamiento de datos y su enlace (privacyPolicyUrl) — ADR-07, ADR-08.
4. Definición y documentación del plazo de retención de los mensajes del formulario — ADR-08.
5. Definición de la política de respaldo de los mensajes del formulario — ADR-08.
6. Definición y prueba de las cabeceras de seguridad tras seleccionar hosting y servicios externos — ADR-08.
7. Revisión final por el propietario de F1_SEGURIDAD_PRIVACIDAD.md v1.1 y F1_SEO_ANALITICA.md v1.0 — ADR-08, ADR-09.
8. Definición del contenido concreto de metaetiquetas (títulos y descripciones) por página e idioma — ADR-09.
9. Inclusión de analítica en etapas posteriores (requiere aprobación expresa) — ADR-10.
10. [v+] Aprobación o rechazo de ADR-11 (editor de contenido basado en Git).
11. [v+] Aprobación de ADR-12 (rehacer el Home con el sistema único de maquetación) y de ADR-13 (confidencialidad de clientes).
12. [v+] Aprobación de la redirección fija de `/` a `/es/`.

Cada una deberá documentarse y aprobarse antes de implementarse, sin modificar alcance, presupuesto ni estimaciones aprobadas (SPEC.md §12, §14).

---

## 6. Reglas de gobierno

- No implementar funcionalidades que no estén descritas en la especificación y en el plan aprobado (SPEC.md §14).
- No modificar alcance, presupuesto, stack aprobado ni arquitectura sin evaluación y aprobación del propietario.
- El propietario aprueba alcance, presupuesto, arquitectura, seguridad, dependencias nuevas, cambios importantes y publicación.
- Cada entregable debe incluir evidencias verificables y someterse a aceptación en ClickUp.
- No crear documentos redundantes: actualizar SPEC.md cuando exista un cambio aprobado y mantener los detalles operativos en las tareas de ClickUp (SPEC.md §14).

---

**Fin de la propuesta docs/ADR/README.md**
