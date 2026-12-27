# F1 — Modelo de Contenido y Datos v1.1

Sitio Profesional Raúl Oidor — Etapa 1 (MVP)
ClickUp: 86bd9azmh
Versión: 1.2 (propuesta de actualización sobre 1.1)
Estado: v1.1 aprobada técnicamente; adiciones de la v1.2 pendientes de aprobación
Stack: Astro, HTML semántico, CSS puro (sin CMS, sin backend, sin dependencias nuevas)
Modo: Plan — sin escritura de código, sin instalación de dependencias, sin modificación de otros documentos

---

> **Actualización 2026-12-20 (propuesta v-siguiente):** cambios marcados con «[v+]» o descritos en `CAMBIOS_DOCUMENTACION.md`. Estado de lo nuevo: **propuesto, pendiente de aprobación expresa del propietario**.

## 1. Objetivo

Definir el modelo de contenido y datos del sitio profesional bilingüe (ES/EN) de Raúl Oidor, como base para la implementación de la Etapa 1. El modelo debe ser estático, mantenible, coherente entre idiomas y respetar el alcance aprobado en ARQUITECTURA.md v1.0 y SPEC.md v1.2.

---

## 2. Alcance y restricciones aplicadas

| Restricción | Aplicación en el modelo |
|-------------|-------------------------|
| No CMS ni backend propio | Todo el contenido vive en archivos estáticos estructurados (JSON) dentro del repositorio. |
| Sin dependencias nuevas | Se usan mecanismos nativos de Astro; no se instala librerías de contenido ni de validación. |
| Contenido separado por idioma | Cada entidad tiene versión en es y en en, con campo lang y slug idéntico entre idiomas. |
| Rutas aprobadas | /es/ y /en/; /es/casos-proyectos y /en/cases-projects; /es/servicios y /en/services; /es/sobre-mi y /en/about-me; /es/contacto y /en/contact. No se usan /es/perfil, /es/casos ni /es/cv. |
| AutoWorkIA solo como enlace externo | Entidad de referencia con nombre y URL; sin datos ni servicios propios. |
| Sin datos confidenciales públicos | No direcciones personales, teléfonos privados, correos personales ni resultados de clientes sin aprobación. |
| No inventar información | Los ejemplos usan placeholders explícitos y datos pendientes de validación del propietario. |
| Política de tratamiento de datos pendiente | El modelo permite referenciarla, pero no asume que existe. El formulario no se activa hasta que la política esté aprobada y el enlace sea válido. |

---

## 3. Entidades y estructuras de contenido

### 3.1 Resumen de entidades

| Entidad | Tipo | Idioma | Descripción |
|---------|------|--------|-------------|
| siteConfig | Singleton | ES/EN | Configuración global del sitio, incluyendo la única fuente de verdad de LinkedIn, rutas del CV y enlaces pendientes. |
| home | Página | ES/EN | Página de inicio con propuesta de valor (RF-01). Rutas /es/ y /en/. |
| sobreMi | Entidad | ES/EN | Perfil profesional (antes "perfil"). Rutas /es/sobre-mi y /en/about-me (RF-03). |
| experiencia | Lista (1:N) | ES/EN | Trayectoria laboral y de consultoría. Incluye BlackSip desde 2021 hasta la actualidad (RF-03, RF-06). |
| servicios | Lista (1:N) | ES/EN | Servicios ofrecidos. Rutas /es/servicios y /en/services (RF-06). |
| casosProyectos | Lista (1:N) | ES/EN | Casos/proyectos publicados. Rutas /es/casos-proyectos y /en/cases-projects (RF-05). |
| cv | Recursos binarios | ES/EN | PDF descargable por idioma. No es una entidad de contenido independiente; se registra en siteConfig (RF-07, RF-08). |
| contacto | Formulario | ES/EN | Campos de contacto, consentimiento y mensajes de resultado. Rutas /es/contacto y /en/contact (RF-10, RF-11). |
| externalReference | Entidad | Común | Referencia externa a AutoWorkIA únicamente (RF-12). |
| navigation | Lista | ES/EN | Seis secciones aprobadas: Inicio, Casos y proyectos, Servicios, Sobre mí, Contacto, AutoWorkIA (externo). |
| footerLegal | Singleton | ES/EN | Derechos, enlace a política de tratamiento de datos (pendiente), redes. |

### 3.2 Detalle por entidad

#### 3.2.1 siteConfig (configuración global por idioma)

Objeto único por idioma. Define valores por defecto heredados por las páginas. Es la única fuente de verdad para la URL de LinkedIn.

| Campo | Tipo | Obligatorio | Validaciones / notas |
|-------|------|-------------|----------------------|
| lang | "es" \| "en" | Sí | Debe ser "es" o "en" y coincidir con el directorio padre. |
| siteName | string | Sí | No vacío. |
| defaultTitle | string | Sí | Título por defecto para páginas sin título específico. |
| defaultDescription | string | Sí | Meta descripción por defecto (SEO). |
| defaultLanguage | "es" | Sí | Siempre "es" (RF-17). |
| baseUrl | string (URL) | No | Placeholder hasta definir hosting. |
| linkedInUrl | string (URL) | Sí | Única fuente de verdad. No se duplica en sobreMi. |
| contactEmail | string (email) | No | Placeholder hasta definir correo de contacto. |
| autoworkiaUrl | string (URL) | Sí | Enlace externo a AutoWorkIA (RF-12). Placeholder hasta definir. |
| privacyPolicyUrl | string (URL) \| null | No | Referencia a la política de tratamiento de datos. Puede ser null mientras esté pendiente de elaboración y aprobación. El formulario no se activa hasta que sea válido. |
| cvRoutes | objeto { es: { path, version, updatedAt }, en: { path, version, updatedAt } } | Sí | Rutas y metadatos de los PDF del CV por idioma (versión y fecha de actualización). |
| ogImage | ruta de imagen | No | Opcional hasta que se apruebe Open Graph / Twitter Cards; requiere alt si se usa. |

#### 3.2.2 home (página de inicio)

Una entrada por idioma. Rutas /es/ y /en/. Contenido de la propuesta de valor (RF-01).

| Campo | Tipo | Obligatorio | Validaciones |
|-------|------|-------------|--------------|
| lang | "es" \| "en" | Sí | Coincide con idioma del archivo y directorio. |
| slug | string | Sí | Único por idioma. Ej.: "inicio". |
| title | string | Sí | Título de la página (h1). |
| heroHeading | string | Sí | Titular principal (propuesta de valor). |
| heroSubheading | string | No | Subtítulo de apoyo. |
| heroCtaLabel | string | No | Etiqueta del botón de llamada a la acción. |
| heroCtaUrl | string | No | URL interna o externa del CTA. |
| profileImage | ruta de imagen | No | Requiere alt y formato optimizado. |
| featuredServices | lista de slug de servicios | No | Máximo 3; los slug deben existir en servicios del mismo idioma. |
| metaTitle / metaDescription | string | No | SEO; si faltan, se usan los de siteConfig. |

#### 3.2.3 sobreMi (perfil profesional)

Una entrada por idioma. Rutas /es/sobre-mi y /en/about-me. Fuente de verdad del perfil (RF-03).

| Campo | Tipo | Obligatorio | Validaciones |
|-------|------|-------------|--------------|
| lang | "es" \| "en" | Sí | Coincide con idioma del archivo. |
| slug | string | Sí | Único por idioma. Ej.: "sobre-mi". |
| name | string | Sí | Nombre completo profesional. |
| role | string | Sí | Rol o título profesional. |
| summary | string | Sí | Resumen profesional; no vacío. |
| skills | lista de strings | Sí | Al menos 1 habilidad; sin duplicados. |
| photo | ruta de imagen | No | Requiere alt. |
| languagesSpoken | lista de strings | No | Pendiente de validación del propietario. No asumir idiomas hablados hasta confirmar. |
| availability | string | No | Disponibilidad para proyectos. |
| location | string | No | Solo si se aprueba publicar; evitar datos sensibles. |
| cvLink | ruta relativa | Sí | Debe apuntar al PDF del CV del mismo idioma (cvRoutes.es.path o cvRoutes.en.path). |

Nota: sobreMi no duplica linkedInUrl; esa URL vive únicamente en siteConfig.

#### 3.2.4 experiencia (trayectoria laboral y de consultoría)

Lista de entradas por idioma (RF-03, RF-06). Cada entrada es un puesto o proyecto de consultoría. Una experiencia laboral no se convierte automáticamente en un caso de portafolio.

| Campo | Tipo | Obligatorio | Validaciones |
|-------|------|-------------|--------------|
| lang | "es" \| "en" | Sí | Coincide con idioma. |
| slug | string | Sí | Único dentro del idioma; estable entre ES y EN para la misma entrada. |
| position | string | Sí | Cargo o rol. |
| organization | string | Sí | Organización o cliente. Usar "Confidencial" si aplica, no omitir. |
| startDate | string (YYYY o YYYY-MM) | Sí | Fecha de inicio. |
| endDate | string \| "presente" \| "present" | No | Si se indica, debe ser >= startDate. |
| type | "empleo" \| "consultoria" \| "proyecto" | Sí | Clasifica la entrada. |
| location | string | No | Ubicación del empleo/proyecto (evitar datos sensibles sin aprobación). |
| responsibilities | lista de strings | No | Al menos 1 si se publica la entrada. |
| achievements | lista de strings | No | Logros. No incluir métricas inventadas. |
| technologies | lista de strings | No | Tecnologías/tools usadas. |
| relatedService | slug de servicios | No | Si se indica, debe existir en servicios del mismo idioma. |
| relatedCase | slug de casosProyectos | No | Si se indica, debe existir en casosProyectos del mismo idioma. Nunca se infiere automáticamente. |

Entrada obligatoria de ejemplo (datos pendientes de validación del propietario):
- Organización: BlackSip
- startDate: 2021
- endDate: presente (o "present" en inglés)
- position, responsibilities, achievements, technologies, location: pendientes de validación del propietario; no inventar.

#### 3.2.5 servicios (servicios ofrecidos)

Lista por idioma (RF-06). Rutas /es/servicios y /en/services.

| Campo | Tipo | Obligatorio | Validaciones |
|-------|------|-------------|--------------|
| lang | "es" \| "en" | Sí | Coincide con idioma. |
| slug | string | Sí | Único por idioma. |
| title | string | Sí | Nombre del servicio. |
| description | string | Sí | Descripción del servicio. |
| deliverables | lista de strings | No | Entregables del servicio. |
| targetAudience | string | No | Público objetivo. |
| ctaLabel | string | No | Etiqueta del botón/CTA del servicio. |
| ctaUrl | string | No | URL del CTA (interna o externa). |
| relatedCases | lista de slug de casosProyectos | No | Los slug deben existir en casosProyectos del mismo idioma. |
| featured | booleano | No | Si true, puede mostrarse en inicio (featuredServices de home). |

#### 3.2.6 casosProyectos (casos / proyectos publicados)

Lista por idioma (RF-05). Rutas /es/casos-proyectos y /en/cases-projects. Entidad separada de experiencia.

| Campo | Tipo | Obligatorio | Validaciones |
|-------|------|-------------|--------------|
| lang | "es" \| "en" | Sí | Coincide con idioma. |
| slug | string | Sí | Único por idioma. |
| title | string | Sí | Título del caso. |
| summary | string | Sí | Resumen breve del caso. |
| client | string | No | Nombre del cliente o "Confidencial"; no dejar vacío sin justificación. |
| sector | string | No | Sector industrial. |
| challenge | string | No | Problema o desafío abordado. |
| approach | string | No | Enfoque o metodología aplicada. |
| results | string | No | Resultados obtenidos. Debe basarse en información real proporcionada por el propietario; no inventar métricas. |
| period | string | No | Período del proyecto (ej. "2023-2024"). |
| technologies | lista de strings | No | Tecnologías usadas. |
| relatedServices | lista de slug de servicios | No | Deben existir en servicios del mismo idioma. |
| image | ruta de imagen | No | Requiere alt y optimización. |
| externalLink | string (URL) | No | Repositorio, demo o referencia pública (opcional). |

#### 3.2.7 cv (currículum descargable)

No es una entidad de contenido independiente. Se trata de dos recursos binarios (PDF), uno por idioma, registrados en siteConfig.cvRoutes con metadatos de versión y fecha de actualización (RF-07, RF-08).

| Recurso | Ruta sugerida | Obligatorio | Metadatos en siteConfig.cvRoutes |
|---------|---------------|-------------|----------------------------------|
| CV en español | public/cv/CV_es.pdf | Sí | { path, version, updatedAt } |
| CV en inglés | public/cv/CV_en.pdf | Sí | { path, version, updatedAt } |

Ejemplo de metadatos (placeholders hasta definir versión real):
```json
"cvRoutes": {
  "es": { "path": "/cv/CV_es.pdf", "version": "1.0", "updatedAt": "2026-12-14" },
  "en": { "path": "/cv/CV_en.pdf", "version": "1.0", "updatedAt": "2026-12-14" }
}
```
El enlace de descarga desde sobreMi.cvLink debe apuntar a la ruta del mismo idioma.

#### 3.2.8 contacto (formulario de contacto)

Configuración del formulario por idioma (RF-10, RF-11). Rutas /es/contacto y /en/contact.

| Campo | Tipo | Obligatorio | Validaciones |
|-------|------|-------------|--------------|
| lang | "es" \| "en" | Sí | Coincide con idioma. |
| title | string | Sí | Título de la sección de contacto. |
| introduction | string | No | Texto introductorio al formulario. |
| fields | lista de definiciones de campo | Sí | Ver tabla de campos abajo. |
| consentLabel | string | Sí | Texto de la casilla de consentimiento. |
| privacyPolicyUrl | string (URL) \| null | Sí | Debe coincidir con siteConfig.privacyPolicyUrl. Puede ser null mientras la política esté pendiente. |
| successMessage | string | Sí | Mensaje tras envío exitoso. |
| errorMessage | string | Sí | Mensaje de error de envío. |

Campos del formulario (configuración estática):

| Campo | Tipo | Obligatorio | Validación |
|-------|------|-------------|------------|
| name | texto | Sí | Mínimo 2 caracteres. |
| email | email | Sí | Formato de correo válido. |
| subject | texto | Sí | No vacío. |
| message | área de texto | Sí | Mínimo 10 caracteres. |
| consent | checkbox | Sí | Debe estar marcado; vinculado a privacyPolicyUrl. |

Regla de activación: el formulario no podrá activarse hasta que la política de tratamiento de datos esté elaborada, revisada y aprobada, y privacyPolicyUrl apunte a un enlace válido (precisión 1 de ARQUITECTURA.md).

#### 3.2.9 externalReference (AutoWorkIA)

Entidad única, idioma independiente (RF-12). Solo referencia y enlace externo.

| Campo | Tipo | Obligatorio | Notas |
|-------|------|-------------|-------|
| name | string | Sí | "AutoWorkIA". |
| url | string (URL) | Sí | Enlace externo. Placeholder hasta definir. |
| description | string | No | Breve descripción sin desarrollar servicios de AutoWorkIA. |

#### 3.2.10 navigation (menú)

Lista de ítems por idioma. Seis secciones aprobadas en el sitemap; el CV no es una sección adicional.

| Campo | Tipo | Obligatorio | Validaciones |
|-------|------|-------------|--------------|
| lang | "es" \| "en" | Sí | Coincide con idioma. |
| items | lista | Sí | Exactamente los seis ítems aprobados. |
| items[].label | string | Sí | Texto del menú. |
| items[].url | string | Sí | Ruta interna aprobada o URL externa. |
| items[].order | número | Sí | Orden de aparición. |

Ítems aprobados (por idioma):
1. Inicio → /es/ o /en/
2. Proyectos (etiqueta; en EN «Projects») → /es/casos-proyectos o /en/cases-projects
3. Servicios → /es/servicios o /en/services
4. Sobre mí → /es/sobre-mi o /en/about-me
5. Contacto → /es/contacto o /en/contact
6. AutoWorkIA → URL externa (placeholder)

#### 3.2.11 footerLegal (pie de página y legal)

| Campo | Tipo | Obligatorio | Notas |
|-------|------|-------------|-------|
| lang | "es" \| "en" | Sí | Coincide con idioma. |
| copyright | string | Sí | Ej. "© [Año] Raúl Oidor". |
| privacyPolicyUrl | string (URL) \| null | Sí | Coincide con siteConfig.privacyPolicyUrl; puede ser null hasta aprobación. |
| socialLinks | objeto | No | LinkedIn (referencia a siteConfig.linkedInUrl), etc. |

#### 3.2.12 Campos y entidades añadidos en v1.2 [v+]

**siteConfig (campos nuevos)**

| Campo | Tipo | Obligatorio | Notas |
|-------|------|-------------|-------|
| cifras | objeto | Sí | **Única fuente** de datos numéricos publicados: `aniosExperiencia` ("+10"), `personasEquipos` ("+20"), `valorProyectos` ("USD 200K – 1M"), `colaboradores` ("3.700"), `tiendas` ("40"), `modulos` (8), `sectores` (10). Las páginas las referencian; no se reescriben a mano (RF-19). |
| credencial | string | Sí | «Maestría en Gerencia de Proyectos (en curso)» / EN «Master's in Project Management (in progress)». |
| bookingUrl | string (URL) \| null | No | Agenda de diagnóstico. Si es null, «Agenda un diagnóstico» enlaza a Contacto. |
| whatsapp | string \| null | No | **null hasta aprobación expresa** (no se publican teléfonos sin aprobación; F1_SEGURIDAD §4). |
| formEnabled | boolean | Sí | `false` mientras no existan política, proveedor y aprobación (§3.2.8). |

**home (campos nuevos)**

| Campo | Tipo | Notas |
|-------|------|-------|
| heroKicker | string | «PROJECT MANAGER · TECH MANAGER · AUTOMATIZACIÓN». |
| heroCtaUrl | string | Descarga del CV del idioma (`siteConfig.cvRoutes`); si el PDF aún no existe, lleva a Sobre mí. |
| heroCtaSecondaryLabel / Url | string | «Agenda un diagnóstico» → `bookingUrl` o Contacto. |
| stats | lista de 4 | `{ valor, etiqueta, icono }`; los valores se toman de `siteConfig.cifras`. |
| featuredProjects | lista de slug | Máximo 3, deben existir en `casosProyectos`. |
| services | lista de slug | Orden de la sección Servicios del Inicio (6). |
| automatizaciones | lista de 4 | `{ slug, icono, titulo, descripcion, casoSlug \| null }`. La 4.ª puede estar «por definir». |
| ctaTitle / ctaText | string | Sección «¿Hablamos?». |

**casosProyectos (campos nuevos)** — la entidad conserva los de §3.2.6 y añade:

| Campo | Tipo | Obligatorio | Notas |
|-------|------|-------------|-------|
| categoria | "erp-crm" \| "automatizacion" \| "ecommerce" \| "apps-web" | Sí | Alimenta los filtros. |
| destacado | boolean | No | Aparece en Inicio. |
| ancho | boolean | No | La primera tarjeta de la lista, en tamaño ancho. |
| modulos | lista de {titulo, descripcion} | No | Detalle del proyecto. |
| integraciones | string | No | Detalle. |
| rol | string | No | Detalle. |
| resultados | lista de strings | No | Solo hechos validados (V13). |
| metrica | string \| null | No | Si es null **no se renderiza** el recuadro «Dato por completar». |
| imagen / imagenAlt | ruta / string | No | Imagen de ejemplo hasta tener la real. Sin logos de clientes. |
| client | string | Sí | **Siempre** una descripción por sector o «Confidencial» (§2). |

**Entidades ampliadas**

- `sobreMi`: `principios` (lista, 3), `sectores` (lista, 10: Retail, Distribución, Logística, Servicios empresariales, Seguridad privada, Energía, Consumo masivo, Salud y farmacia, E-commerce, Alimentos), `credencial`.
- `servicios`: `nivel` ("principal" \| "complementario"), `bullets` (lista). Entidades nuevas: `ofertaDestacada` (título, descripción, bullets, nota de alcance, CTA), `pasos` (4) y `herramientas` (lista de chips).
- `contacto`: `faqs` (lista de {pregunta, respuesta}, 5) y `canales` (correo, LinkedIn, agenda, WhatsApp solo si `whatsapp` no es null).
- `navigation`: la etiqueta de la sección 2 es «Proyectos». Se añade `menuMovil` (etiquetas accesibles: abrir, cerrar, principal, saltar al contenido).

---

## 4. Relaciones entre perfil, experiencia, servicios y casos

```
sobreMi ─────────────┐
                     │ descarga (por idioma)
cv (recurso binario) ┘

experiencia ─────────┼── N:M (opcional, por slug) ── servicios
                     │           ▲
                     │           │ N:M (opcional, por slug)
casosProyectos ──────┴───────────┘

home ──► featuredServices (subconjunto de servicios destacados en inicio)
navigation ──► Inicio, Casos y proyectos, Servicios, Sobre mí, Contacto, AutoWorkIA (externo)
sobreMi ──► cvLink (ruta al PDF del mismo idioma)
```

Reglas de integridad relacional:
1. Sobre mí → CV: sobreMi.cvLink apunta al PDF del mismo idioma definido en siteConfig.cvRoutes.
2. Experiencia → Servicios/Casos: una entrada de experiencia puede opcionalmente referenciar un servicio y/o un casoProyecto relacionados mediante slug. Nunca se infiere automáticamente que una experiencia es un caso.
3. Servicios ↔ Casos: un casoProyecto puede referenciar uno o más servicios; un servicio puede listar relatedCases. Los slug referenciados deben existir en el mismo idioma.
4. Home → Servicios: featuredServices de home solo puede contener slug de servicios vigentes en ese idioma (máximo 3).
5. Paridad ES/EN: para cada entidad publicada en español debe existir su equivalente en inglés con el mismo slug (RF-14, RF-15, RF-16), salvo excepciones documentadas.

---

## 5. Estructura de contenidos ES/EN

### 5.1 Modelo de paridad por idioma

- Cada entidad tiene una versión en es y una en en.
- Los archivos residen en directorios separados por idioma bajo src/content/.
- Cada entrada lleva un campo lang ("es" o "en").
- El identificador lógico (slug) de una misma entidad es idéntico en ambos idiomas, lo que permite el cambio de idioma conservando la sección equivalente (RF-15).

### 5.2 Atributos de idioma y SEO

- Cada página declara lang en el elemento <html>.
- Referencias hreflang alternantes entre /es/ y /en/.
- Sitemap XML único consolidado con todas las URLs públicas de ambos idiomas (/es/ y /en/), con relaciones hreflang declaradas por entrada.
- Títulos y meta descripciones específicos por idioma.
- Traducciones revisadas por humanos; no se publica traducción automática sin revisión (ARQUITECTURA §3).

---

## 6. Organización de archivos y recursos

### 6.1 Estructura de directorios propuesta

```
src/
  content/
    es/
      siteConfig.json
      home.json
      sobreMi.json
      experiencia.json      # lista de entradas (incluye BlackSip 2021-presente)
      servicios.json        # lista de entradas
      casosProyectos.json   # lista de entradas
      contacto.json
      navigation.json
      footerLegal.json
    en/
      siteConfig.json
      home.json
      sobreMi.json
      experiencia.json
      servicios.json
      casosProyectos.json
      contacto.json
      navigation.json
      footerLegal.json
  assets/
    images/
      profile/
        foto-perfil.(webp|jpg)
      casos/
        caso-1.(webp|jpg)
    cv/
      CV_es.pdf
      CV_en.pdf
```

### 6.2 Convenciones

- Archivos de contenido: JSON (estructurado, fácil de validar y consumir en Astro sin dependencias externas).
- Nombres de slug: minúsculas, sin espacios, con guiones; ej. sobre-mi, casos-proyectos, servicios.
- Imágenes: formatos optimizados (WebP/JPG), nombres descriptivos, atributo alt obligatorio en cada uso.
- CV: PDFs nombrados CV_es.pdf y CV_en.pdf, con versión y fecha de actualización registradas en siteConfig.cvRoutes.

### 6.3 Binarios: corrección v1.2 [v+]

Astro solo publica archivos estáticos desde `public/`. Rutas efectivas: CV en `public/cv/CV_es.pdf` y `public/cv/CV_en.pdf` (URL `/cv/CV_es.pdf`), imágenes en `public/images/` (URL `/images/…`). Las rutas `assets/…` del §6.1 quedan sustituidas por estas. Los PDF **se versionan en Git** (la regla de `.gitignore` que los excluye debe retirarse cuando existan los PDF aprobados), porque con CI/CD lo ignorado no se despliega.

---

## 7. Validaciones (completitud y consistencia)

Se proponen validaciones editoriales y, cuando sea posible, en tiempo de build (sin dependencias nuevas):

| # | Regla | Alcance |
|---|-------|---------|
| V1 | Todo campo obligatorio presente y no vacío. | Todas las entidades. |
| V2 | lang es "es" o "en" y coincide con el directorio padre. | Todas las entradas. |
| V3 | slug único dentro de cada idioma. | home, sobreMi, servicios, casosProyectos, navigation. |
| V4 | Paridad ES/EN: mismo slug existe en ambos idiomas para entidades publicadas. | Todas las entidades de contenido. |
| V5 | endDate >= startDate cuando ambos están presentes. | experiencia. |
| V6 | relatedService, relatedCase, relatedCases apuntan a slug existentes en el mismo idioma. | experiencia, servicios, casosProyectos, home. |
| V7 | linkedInUrl definido únicamente en siteConfig; no duplicado en sobreMi. | siteConfig, sobreMi. |
| V8 | privacyPolicyUrl definido y válido antes de activar el formulario de contacto. | contacto, footerLegal, siteConfig. |
| V9 | Casilla de consentimiento presente y vinculada a privacyPolicyUrl. | contacto. |
| V10 | Al menos un canal de contacto y enlace a LinkedIn presentes. | siteConfig, contacto. |
| V11 | Imágenes con alt y ruta válida dentro de assets/. | home, sobreMi, casosProyectos. |
| V12 | Ningún campo contiene datos personales confidenciales sin aprobación explícita. | Todas las entidades. |
| V13 | results en casosProyectos no contiene métricas inventadas; si no hay dato aprobado, usar placeholder de revisión. | casosProyectos. |
| V14 | Entrada de BlackSip en experiencia con startDate 2021 y endDate "presente" (o "present" en EN); responsabilidades, logros y tecnologías pendientes de validación del propietario, sin inventar. | experiencia. |
| V15 | El CV se maneja como recurso binario, no como sección de navegación adicional. | navigation, siteConfig.cvRoutes. |
| V16 [v+] | Ningún texto, imagen, `alt`, URL ni nombre de archivo públicos contiene nombres de empresas cliente. | Todas las entidades y `public/`. |
| V17 [v+] | Toda cifra publicada coincide con `siteConfig.cifras` en todas las páginas e idiomas (RF-19). | home, sobreMi, casosProyectos, servicios. |
| V18 [v+] | El contenido no contiene «Latinoamérica» / «Latin America» salvo aprobación expresa. | Todas las entidades. |
| V19 [v+] | `metrica` null no genera recuadro visible en el detalle. | casosProyectos. |
| V20 [v+] | `whatsapp` null no genera ningún teléfono ni enlace de WhatsApp en el sitio. | siteConfig, contacto, footerLegal. |

---

## 8. Ejemplos de estructuras de contenido

Importante: todos los ejemplos son ilustrativos y usan placeholders explícitos. No contienen información real de proyectos ni resultados inventados. Deben ser reemplazados por los datos reales revisados y aprobados por el propietario antes de publicar.

### 8.1 siteConfig.es.json (extracto)

```json
{
  "lang": "es",
  "siteName": "Raúl Oidor — Liderazgo Tecnológico y Consultoría",
  "defaultTitle": "Raúl Oidor | Líder de Tecnología y Consultor",
  "defaultDescription": "Perfil profesional, servicios de consultoría y casos de liderazgo tecnológico.",
  "defaultLanguage": "es",
  "baseUrl": "https://[dominio-por-definir].com",
  "linkedInUrl": "https://www.linkedin.com/in/rauloidor",
  "contactEmail": "correo-contacto@[dominio-por-definir].com",
  "autoworkiaUrl": "https://[sitio-autoworkia-por-validar].com",
  "privacyPolicyUrl": null,
  "cvRoutes": {
    "es": { "path": "/cv/CV_es.pdf", "version": "1.0", "updatedAt": "2026-12-14" },
    "en": { "path": "/cv/CV_en.pdf", "version": "1.0", "updatedAt": "2026-12-14" }
  },
  "ogImage": "/assets/images/profile/foto-perfil.webp"
}
```

### 8.2 siteConfig.en.json (extracto)

```json
{
  "lang": "en",
  "siteName": "Raúl Oidor — Technology Leadership and Consulting",
  "defaultTitle": "Raúl Oidor | Technology Leader and Consultant",
  "defaultDescription": "Professional profile, consulting services and technology leadership cases.",
  "defaultLanguage": "es",
  "baseUrl": "https://[dominio-por-definir].com",
  "linkedInUrl": "https://www.linkedin.com/in/rauloidor",
  "contactEmail": "correo-contacto@[dominio-por-definir].com",
  "autoworkiaUrl": "https://[sitio-autoworkia-por-validar].com",
  "privacyPolicyUrl": null,
  "cvRoutes": {
    "es": { "path": "/cv/CV_es.pdf", "version": "1.0", "updatedAt": "2026-12-14" },
    "en": { "path": "/cv/CV_en.pdf", "version": "1.0", "updatedAt": "2026-12-14" }
  },
  "ogImage": "/assets/images/profile/foto-perfil.webp"
}
```

### 8.3 sobreMi.es.json (extracto)

```json
{
  "lang": "es",
  "slug": "sobre-mi",
  "name": "Raúl Oidor",
  "role": "Líder de Tecnología y Consultor",
  "summary": "Resumen profesional del perfil...",
  "skills": ["Estrategia tecnológica", "Liderazgo de equipos", "Consultoría"],
  "photo": "/assets/images/profile/foto-perfil.webp",
  "languagesSpoken": [],
  "availability": "[Disponibilidad — por validar]",
  "location": "[Ubicación — por validar, opcional]",
  "cvLink": "/cv/CV_es.pdf"
}
```

Nota: languagesSpoken queda vacío hasta que el propietario valide qué idiomas habla. No se asume el inglés ni ningún otro idioma. linkedInUrl no se duplica aquí; se consulta desde siteConfig.

### 8.4 experiencia.es.json (entrada BlackSip, datos pendientes)

```json
[
  {
    "lang": "es",
    "slug": "blacksip",
    "position": "[Cargo en BlackSip — por validar con el propietario]",
    "organization": "BlackSip",
    "startDate": "2021",
    "endDate": "presente",
    "type": "empleo",
    "location": "[Ubicación — por validar]",
    "responsibilities": [],
    "achievements": [],
    "technologies": [],
    "relatedService": null,
    "relatedCase": null
  }
]
```

Notas:
- responsibilities, achievements y technologies están vacíos porque requieren validación del propietario. No se inventan funciones, responsabilidades, logros ni métricas.
- relatedCase es null: una experiencia laboral no se convierte automáticamente en un caso de portafolio.

### 8.5 servicios.es.json (una entrada, ilustrativa)

```json
[
  {
    "lang": "es",
    "slug": "liderazgo-tecnologico",
    "title": "Liderazgo tecnológico",
    "description": "Descripción del servicio...",
    "deliverables": ["[Entregable 1 — por validar]", "[Entregable 2 — por validar]"],
    "targetAudience": "[Público objetivo — por validar]",
    "ctaLabel": "[Etiqueta CTA — por validar]",
    "ctaUrl": null,
    "relatedCases": [],
    "featured": true
  }
]
```

### 8.6 casosProyectos.es.json (una entrada, sin métricas inventadas)

```json
[
  {
    "lang": "es",
    "slug": "[slug-caso-por-validar]",
    "title": "[Título del caso real — por validar]",
    "summary": "Resumen breve del caso...",
    "client": "[Cliente real o 'Confidencial']",
    "sector": "[Sector — por validar]",
    "challenge": "[Desafío — por validar]",
    "approach": "[Enfoque — por validar]",
    "results": "[Resultados reales — pendiente de revisión con el propietario]",
    "period": "[Período — por validar]",
    "technologies": ["[Tecnología 1 — por validar]"],
    "relatedServices": ["liderazgo-tecnologico"],
    "image": "/assets/images/cases/[imagen-por-validar].webp",
    "externalLink": null
  }
]
```

### 8.7 contacto.es.json (extracto)

```json
{
  "lang": "es",
  "title": "Contacto",
  "introduction": "¿Tienes un proyecto o necesitas consultoría tecnológica?",
  "fields": [
    { "name": "name", "type": "text", "required": true, "minLength": 2 },
    { "name": "email", "type": "email", "required": true },
    { "name": "subject", "type": "text", "required": true },
    { "name": "message", "type": "textarea", "required": true, "minLength": 10 },
    { "name": "consent", "type": "checkbox", "required": true }
  ],
  "consentLabel": "Autorizo el tratamiento de mis datos conforme a la política de tratamiento de datos (pendiente de aprobación).",
  "privacyPolicyUrl": null,
  "successMessage": "Mensaje enviado correctamente.",
  "errorMessage": "Hubo un error al enviar el mensaje. Inténtalo de nuevo."
}
```

### 8.8 navigation.es.json

```json
{
  "lang": "es",
  "items": [
    { "label": "Inicio", "url": "/es/", "order": 1 },
    { "label": "Proyectos", "url": "/es/casos-proyectos", "order": 2 },
    { "label": "Servicios", "url": "/es/servicios", "order": 3 },
    { "label": "Sobre mí", "url": "/es/sobre-mi", "order": 4 },
    { "label": "Contacto", "url": "/es/contacto", "order": 5 },
    { "label": "AutoWorkIA", "url": "https://[sitio-autoworkia-por-validar].com", "order": 6 }
  ]
}
```

Nota: no hay ítem para CV; es un recurso descargable desde "Sobre mí".

### 8.9 footerLegal.es.json (extracto)

```json
{
  "lang": "es",
  "copyright": "© [Año] Raúl Oidor",
  "privacyPolicyUrl": null,
  "socialLinks": { "linkedIn": "https://www.linkedin.com/in/rauloidor" }
}
```

---

## 9. Recomendaciones para mantenimiento y futuras ampliaciones

1. Única fuente de verdad por idioma: editar solo los archivos JSON de src/content/<idioma>/; evitar duplicar contenido en componentes.
2. Glosario ES/EN: mantener una lista de términos clave traducidos (servicios, cargos, tecnologías) para garantizar consistencia entre idiomas.
3. Checklist de publicación: antes de subir, verificar V1–V20, hreflang, lang, sitemap y que exista paridad ES/EN.
4. Versionado del CV: actualizar PDFs y metadatos de siteConfig.cvRoutes (versión y updatedAt) cada vez que se revise el currículum.
5. Imágenes: optimizar antes de subir (WebP, compresión, dimensiones razonables) para Core Web Vitals.
6. Ampliación futura: el modelo soporta agregar entidades (ej. testimonials, publications) sin cambiar el stack, siempre que respeten el patrón lang + slug y las relaciones declaradas.
7. Datos sensibles: nunca incluir direcciones personales, números de teléfono privados ni resultados de clientes sin autorización explícita y revisión de privacidad.
8. Política de tratamiento de datos: mantener privacyPolicyUrl en null hasta que el documento esté elaborado, revisado y aprobado; solo entonces activar el formulario de contacto.

---

## 10. Decisiones propuestas (resumen)

| Área | Decisión propuesta |
|------|-------------------|
| Formato de contenido | JSON por idioma, sin dependencias nuevas. |
| Ubicación | src/content/<idioma>/<entidad>.json. |
| Identificador | slug estable e idéntico en ES y EN para la misma entidad. |
| Idioma por entrada | Campo lang obligatorio ("es" / "en"). |
| Rutas | /es/ y /en/; /es/casos-proyectos y /en/cases-projects; /es/servicios y /en/services; /es/sobre-mi y /en/about-me; /es/contacto y /en/contact. |
| Recursos binarios | CV en assets/cv/, imágenes en assets/images/. |
| LinkedIn | Única fuente de verdad en siteConfig.linkedInUrl; no se duplica. |
| CV | Recursos binarios por idioma con metadatos (versión, fecha) en siteConfig.cvRoutes; no entidad independiente ni sección de navegación. |
| Relaciones | Referencias por slug dentro del mismo idioma; experiencia y casos independientes. |
| Formulario | Campos mínimos; consentimiento obligatorio vinculado a política de tratamiento de datos pendiente. |
| AutoWorkIA | Entidad de referencia con solo nombre y URL externa. |

---

## 11. Supuestos

1. El contenido real (textos, fechas, cargos, servicios, casos) será proporcionado y revisado por Raúl Oidor antes de publicar.
2. No se publicarán datos confidenciales ni métricas de clientes sin autorización.
3. La política de tratamiento de datos será elaborada, revisada y aprobada por separado (precisión 1 de ARQUITECTURA).
4. El hosting estático y el proveedor de formularios se definirán en actividades posteriores (pendientes de aprobación per ARQUITECTURA §9).
5. Las traducciones al inglés serán revisadas por humanos; no se usará traducción automática publicada.
6. Los placeholders de dominio, correo y AutoWorkIA serán reemplazados una vez definidos y aprobados.

---

## 12. Pendientes de validación y aprobación

1. Revisión y aprobación de este modelo de contenido v1.1 por el propietario.
2. Definición y aprobación de los datos reales que poblarán cada entidad (incluidos BlackSip, servicios y casos), sin inventar información.
3. Aprobación de la política de tratamiento de datos y su enlace en el formulario y el footer.
4. Selección del proveedor de hosting estático y del servicio de formularios (pendiente per ARQUITECTURA §9).
5. Definición del dominio base, correo de contacto y URL de AutoWorkIA (reemplazar placeholders).
6. Revisión humana de la versión en inglés de todo el contenido.
7. Confirmación de las rutas base una vez definido el hosting.

---

## 13. Trazabilidad con SPEC.md y ARQUITECTURA.md

| Requisito | Soporte en el modelo |
|-----------|----------------------|
| RF-01 | home.heroHeading / heroSubheading. |
| RF-02 | navigation con rutas a servicios y contacto. |
| RF-03 al RF-06 | sobreMi, experiencia, servicios, casosProyectos. |
| RF-07 y RF-08 | cv como recursos binarios por idioma en siteConfig.cvRoutes (PDF ES y EN). |
| RF-09 | siteConfig.linkedInUrl (única fuente de verdad). |
| RF-10 y RF-11 | contacto con campos de validación y mensajes de resultado. |
| RF-12 | externalReference AutoWorkIA (solo enlace externo). |
| RF-13 | A nivel de presentación (CSS/HTML), no del modelo de datos. |
| RF-14 y RF-15 | Paridad ES/EN, slug idéntico, cambio de idioma conservando sección. |
| RF-16 | lang en todas las entidades, metadatos por idioma. |
| RF-17 | siteConfig.defaultLanguage = "es", URLs /es/ y /en/. |

Precisión 1 (ARQUITECTURA): casilla de consentimiento vinculada a política de tratamiento de datos previamente revisada y aprobada; solo datos necesarios.
Precisión 2 (ARQUITECTURA): hosting y proveedor de formularios pendientes de evaluación y aprobación.
Precisión 3 (ARQUITECTURA): analítica excluida del MVP.

---

## 14. Próximos pasos (tras aprobación)

1. Guardar este documento en el repositorio (por ejemplo, docs/MODELO_CONTENIDO.md).
2. Poblar los archivos JSON con los datos reales revisados por el propietario.
3. Implementar las plantillas Astro y el CSS que consuman este modelo.
4. Ejecutar las validaciones V1–V20 antes de solicitar aceptación.

---

### Resumen de la operación

| Concepto | Valor |
|----------|-------|
| Tarea | F1 — Definir modelo de contenido y datos |
| ClickUp | 86bd9azmh |
| Versión del documento | 1.1 |
| Ruta objetivo | /Users/mauriciooidor/Documents/web-raul-oidor/docs/MODELO_CONTENIDO.md |
| Archivos JSON creados | Ninguno (pendiente) |
| Código escrito | Ninguno |
| Dependencias instaladas | Ninguna |
| Otros documentos modificados | Ninguno |
| Estado | Documento listo como propuesta v1.1; queda a espera de que se guarde en el repositorio o se cambie de agente para implementar |

Quedo a la espera de tu revisión. Cuando decidas guardar el documento o pasar a implementar, indícamelo y procederemos en el modo correspondiente.