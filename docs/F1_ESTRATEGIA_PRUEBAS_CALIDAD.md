# F1 — Estrategia de Pruebas y Calidad v1.0

Sitio Profesional Raúl Oidor — Etapa 1 (MVP)
ClickUp: 86bd9azmg
Versión: 1.1 (propuesta de actualización sobre 1.0)
Estado: v1.0 aprobada técnicamente; pruebas P19–P24 pendientes de aprobación
Referencias: SPEC.md v1.2, ARQUITECTURA.md v1.0, MODELO_CONTENIDO.md v1.1, F1_SEGURIDAD_PRIVACIDAD.md, F1_SEO_ANALITICA.md
Modo: Plan — sin escritura de código, sin instalación de dependencias, sin contratación de servicios, sin modificación de documentos de referencia

---

> **Actualización 2026-12-20 (propuesta v-siguiente):** cambios marcados con «[v+]» o descritos en `CAMBIOS_DOCUMENTACION.md`. Estado de lo nuevo: **propuesto, pendiente de aprobación expresa del propietario**.

## 1. Propósito y alcance

Este documento define la estrategia de pruebas y calidad del sitio web profesional bilingüe (español/inglés) de Raúl Oidor, Etapa 1 (MVP). Es el marco que rige la verificación de requisitos funcionales y no funcionales, la garantía de mantenibilidad del proyecto y los procedimientos de recuperación del sitio, dentro del alcance aprobado en ARQUITECTURA.md v1.0 y SPEC.md v1.2.

El sitio es de contenido, estático, rápido, seguro, de bajo costo y fácil de mantener. No incorpora CMS, backend propio, CRM, autenticación, panel administrativo ni funcionalidades de AutoWorkIA. El envío y almacenamiento de datos reales del formulario de contacto quedan fuera del MVP.

Este documento es una estrategia de pruebas y calidad; no constituye por sí sola garantía de ausencia de defectos ni de cumplimiento de ninguna norma aplicable.

---

## 2. Marco normativo y referencias

- SPEC.md v1.2, sección de requisitos funcionales y no funcionales, incluidas validaciones de formulario y comunicación de resultado.
- ARQUITECTURA.md v1.0, sección de arquitectura y restricciones del MVP (sitio estático, Astro, hosting gratuito, analítica excluida).
- MODELO_CONTENIDO.md v1.1, sección de entidad `siteConfig` y supuestos aplicables al contenido del sitio.
- F1_SEGURIDAD_PRIVACIDAD.md, requisitos de privacidad y protección de datos personales (Ley 1581 de 2012, Colombia, en lo aplicable).
- F1_SEO_ANALITICA.md, requisitos de indexación, canonicalización y hreflang que deben ser verificados en pruebas.

---

## 3. Objetivos de calidad del MVP

- Verificar que todas las páginas públicas rendericen correctamente en ambos idiomas (`/es/` y `/en/`).
- Verificar que el formulario de contacto pase validaciones, cumpla accesibilidad básica y muestre mensajes simulados en entorno de prueba, sin envío ni almacenamiento de datos reales.
- Verificar la estructura del proyecto, la reutilización de componentes y la documentación mínima para garantizar mantenibilidad.
- Verificar el estado del repositorio Git, el flujo de ramas aprobado y disponer de un procedimiento documentado de recuperación del sitio.
- Asegurar que cada requisito obligatorio tenga una prueba asociada, y que las pruebas condicionadas a decisiones pendientes queden identificadas expresamente, sin considerarse aprobadas por anticipado.

---

## 4. Estrategia de pruebas por área

### 4.1 Formulario de contacto

Durante el MVP se prueban los siguientes aspectos en entorno de prueba:

- **Validaciones:** campos obligatorios, formato de correo electrónico, longitud de mensajes y reglas de negocio definidas en SPEC.md v1.2.
- **Accesibilidad:** navegación por teclado, etiquetas de campo (`label`), atributos `aria` necesarios y contraste mínimo, según corresponda a un sitio estático.
- **Mensajes simulados:** mensajes de éxito y error mostrados en la interfaz sin realizar envío real ni almacenamiento de datos.
- **Sin envío ni almacenamiento real:** el formulario no envía correos, no escribe en base de datos ni almacena datos personales de usuarios durante el MVP.

La activación real del envío y almacenamiento queda **condicionada a**:
1. Aprobación expresa de privacidad (conforme a Ley 1581 de 2012, en lo aplicable).
2. Aprobación del proveedor de envío de correos o formulario.

### 4.2 Mantenibilidad

Se incorpora una prueba concreta de los siguientes aspectos:

- **Estructura del proyecto:** verificación de que la organización de directorios, archivos de configuración y páginas siga la convención definida en ARQUITECTURA.md v1.0 y MODELO_CONTENIDO.md v1.1.
- **Reutilización de componentes:** verificación de que los componentes compartidos (por ejemplo, encabezado, pie de página, navegación) estén definidos una sola vez y reutilizados en todas las páginas, sin duplicación de marcado.
- **Documentación mínima:** verificación de que exista un README o archivo equivalente que describa cómo construir, desplegar y recuperar el sitio, así como la lista de páginas públicas y sus URLs.

### 4.3 Git y recuperación del sitio

Se incorporan verificaciones de los siguientes aspectos:

- **Verificaciones del repositorio:** estado limpio de la rama principal, historial de commits coherente, ausencia de archivos sensibles o secretos comprometidos, y archivos de ignorado (`gitignore`) adecuados.
- **Flujo de ramas aprobado:** uso de una rama principal estable (`main` o `master`) y ramas de funcionalidad o corrección fusionadas mediante pull request o revisión equivalente, sin commits directos sin revisión en la rama principal.
- **Procedimiento documentado de recuperación del sitio:** pasos escritos para restaurar el sitio a partir del repositorio (clonar, instalar dependencias solo si el despliegue lo requiere, construir, desplegar y verificar), incluyendo ubicación del respaldo del sitio estático y tiempos estimados de recuperación.

### 4.5 Responsive y navegación móvil [v+]

Se verifican las vistas a los anchos listados en P20, el menú hamburguesa (P19), la ausencia de solapamientos entre texto e imágenes, objetivos táctiles de al menos 44 px y tamaños de texto de cuerpo de al menos 15 px (copyright puede ser menor).

### 4.4 Rendimiento y accesibilidad general

Como sitio estático, se verifican:

- Tiempos de carga razonables en las páginas públicas.
- Ausencia de recursos bloqueantes críticos (CSS y JS mínimos).
- Imágenes optimizadas y en formatos modernos, cuando correspondan.
- Atributo `lang` correcto en cada página (`lang="es"` o `lang="en"`).

No se asumen herramientas de monitoreo de rendimiento pagas sin aprobación expresa.

---

## 5. Matriz de criterios de aceptación y pruebas asociadas

Cada requisito obligatorio del MVP tiene al menos una prueba asociada. Las pruebas condicionadas a decisiones pendientes quedan identificadas expresamente con la etiqueta `[CONDICIONADA]` y no se consideran aprobadas por anticipado.

| # | Requisito obligatorio | Prueba asociada | Estado de la prueba | Condicionada a |
|---|----------------------|-----------------|---------------------|----------------|
| 1 | Páginas públicas renderizan en `/es/` y `/en/` | Prueba de renderizado por idioma | Pendiente de ejecución | Ninguna |
| 2 | Atributo `lang` correcto en `<html>` | Inspección de código fuente por página | Pendiente de ejecución | Ninguna |
| 3 | URLs canónicas autorreferenciales | Verificación de `<link rel="canonical">` | Pendiente de ejecución | Ninguna |
| 4 | Enlaces `hreflang` bidireccionales | Verificación de `rel="alternate" hreflang` en HTML y sitemap | Pendiente de ejecución | Ninguna |
| 5 | Sitemap XML único con todas las URLs públicas | Validación XML y comparación contra lista de páginas | Pendiente de ejecución | Ninguna |
| 6 | `robots.txt` permite rastreo y declara sitemap | Inspección de archivo raíz | Pendiente de ejecución | Ninguna |
| 7 | Datos estructurados Schema.org válidos (Person, WebPage, BreadcrumbList) | Validación JSON-LD y Rich Results Test | Pendiente de ejecución | Ninguna |
| 8 | Formulario: validaciones de campos | Prueba de validación en entorno de prueba | Pendiente de ejecución | Ninguna |
| 9 | Formulario: accesibilidad básica | Prueba de teclado, etiquetas y contraste | Pendiente de ejecución | Ninguna |
| 10 | Formulario: mensajes simulados sin envío real | Prueba de interfaz en entorno de prueba | Pendiente de ejecución | Ninguna |
| 11 | Formulario: activación real de envío y almacenamiento | `[CONDICIONADA]` — no se ejecuta en MVP | Bloqueada | Aprobación de privacidad y proveedor |
| 12 | Estructura del proyecto según convención | Revisión de directorios y archivos | Pendiente de ejecución | Ninguna |
| 13 | Reutilización de componentes compartidos | Revisión de componentes sin duplicación | Pendiente de ejecución | Ninguna |
| 14 | Documentación mínima (construcción, despliegue, recuperación) | Revisión de README o archivo equivalente | Pendiente de ejecución | Ninguna |
| 15 | Repositorio Git: estado limpio y sin secretos | Verificación de `git status` y `gitignore` | Pendiente de ejecución | Ninguna |
| 16 | Flujo de ramas aprobado (rama principal estable) | Revisión de historial y política de ramas | Pendiente de ejecución | Ninguna |
| 17 | Procedimiento documentado de recuperación del sitio | Revisión de pasos escritos y verificación de ejecución | Pendiente de ejecución | Ninguna |
| 18 | Rendimiento y Core Web Vitals dentro de rangos razonables | Prueba de carga estática | Pendiente de ejecución | Ninguna |

**Regla de aceptación:** un requisito se considera cumplido solo cuando su prueba asociada ha sido ejecutada y aprobada. Las pruebas marcadas `[CONDICIONADA]` no se ejecutan ni se aprueban hasta que se resuelvan las decisiones pendientes indicadas.

### 5.1 Pruebas propuestas en v1.1 [v+]

Las 18 pruebas de la matriz anterior **no cambian**. Se proponen las siguientes, que cubren decisiones nuevas; no se consideran aprobadas ni se suman a la línea base hasta su aprobación (control de cambios CC-01).

| # | Requisito | Prueba asociada | Condicionada a |
|---|-----------|-----------------|----------------|
| P19 | Menú móvil accesible (RF-18) | Con teclado y lector de pantalla en ≤900 px: abrir, foco al botón de cerrar, Esc y clic fuera cierran, el foco vuelve al botón, scroll bloqueado, `aria-expanded` correcto, panel cerrado no focuseable, en ES y EN | Aprobación de RF-18 |
| P20 | Sin desbordes horizontales | Anchos 360, 390, 430, 600, 768, 820, 900, 901, 1024 y 1280 px en todas las páginas y ambos idiomas | Ninguna |
| P21 | Cifras y credenciales consistentes (RF-19, V17) | Comparar automáticamente cada cifra publicada con `siteConfig.cifras` en todas las páginas e idiomas | Aprobación de RF-19 |
| P22 | Confidencialidad de clientes (V16) | Búsqueda en `src/`, `public/` y en el HTML generado (texto, `alt`, nombres de archivo, metadatos) de la lista de nombres de clientes mantenida por el propietario fuera del repositorio | Aprobación de ADR-13 |
| P23 | Escala tipográfica uniforme | Comparar tamaño calculado de menú, kicker, título, texto y botones entre Inicio y vistas internas a 1024 y 1280 px | Aprobación de ADR-12 |
| P24 | Contenido solo desde JSON | Revisión de que no existan textos visibles incrustados en `.astro`; paridad ES/EN de claves y slugs | Aprobación de ADR-12 |

Criterio visual adicional: las imágenes de referencia entregadas (`docs/referencias/`) son el contraste de fidelidad; las diferencias se documentan en el informe de B6.

---

## 6. Entorno de prueba y datos

- Las pruebas se ejecutan en un entorno de prueba local o de staging, no en producción.
- No se utilizan datos reales de usuarios ni datos personales en las pruebas del formulario.
- Los mensajes de éxito y error son simulados y no implican envío de correo ni almacenamiento.
- No se instala software de monitoreo ni analítica de audiencia (excluida del MVP conforme a ARQUITECTURA.md v1.0, precisión 3).

---

## 7. Alcance legal y limitaciones

Este documento es una estrategia de pruebas y calidad para el MVP. No garantiza, por sí sola, ausencia de defectos ni cumplimiento de ninguna norma aplicable.

El formulario de contacto y sus requisitos de privacidad quedan sujetos a lo definido en F1_SEGURIDAD_PRIVACIDAD.md y en MODELO_CONTENIDO.md. Cualquier activación de envío real de datos requiere las aprobaciones indicadas en la sección 4.1.

**No se modifican SPEC.md, ARQUITECTURA.md, MODELO_CONTENIDO.md, F1_SEGURIDAD_PRIVACIDAD.md ni F1_SEO_ANALITICA.md con este documento.** Cualquier cambio en esos documentos requerirá su propia evaluación y aprobación.

---

## 8. Trazabilidad con SPEC.md, ARQUITECTURA.md y MODELO_CONTENIDO.md

| Documento | Versión | Qué aporta a esta estrategia |
|-----------|---------|------------------------------|
| SPEC.md | 1.2 | Requisitos funcionales y no funcionales, incluidas validaciones de formulario y comunicación de resultado. |
| ARQUITECTURA.md | 1.0 | Arquitectura aprobada: sitio estático, Astro, hosting gratuito, analítica excluida (precisión 3), restricciones del MVP. |
| MODELO_CONTENIDO.md | 1.1 | Entidad `siteConfig` (`privacyPolicyUrl`, `linkedInUrl`), supuestos aplicables al contenido del sitio. |
| F1_SEGURIDAD_PRIVACIDAD.md | — | Requisitos de privacidad y protección de datos que condicionan el formulario. |
| F1_SEO_ANALITICA.md | 1.0 | Requisitos de indexación, canonicalización, hreflang y sitemap verificados en pruebas. |

---

## 9. Decisiones pendientes y aprobaciones requeridas

Las siguientes decisiones quedan pendiente de sus respectivas actividades de evaluación y aprobación, y no están autorizadas por este documento:

1. Selección definitiva del dominio y hosting estático.
2. Definición de la estructura final de URLs y jerarquía de navegación.
3. Definición del contenido de metaetiquetas (títulos y descripciones) por página e idioma.
4. Inclusión de Open Graph y Twitter Cards (opcional).
5. Activación real de envío y almacenamiento del formulario de contacto (requiere aprobación de privacidad y proveedor).
6. Inclusión de analítica en etapas posteriores (requiere aprobación expresa).
7. Inclusión de `ProfessionalService` en etapas posteriores (requiere aprobación expresa).
8. Contratación de cualquier servicio pago, suscripción o licencia relacionada con pruebas, calidad o SEO.

Cada una deberá documentarse y aprobarse antes de implementarse, sin modificar alcance, presupuesto ni estimaciones aprobadas.

---

## 10. Resumen de la operación

| Concepto | Valor |
|----------|-------|
| Tarea | F1 — Estrategia de Pruebas y Calidad |
| ClickUp | 86bd9azmg (arquitectura) / alineada con 86bd9azmh (modelo de contenido) |
| Versión del documento | 1.0 |
| Ruta objetivo | /Users/mauriciooidor/Documents/web-raul-oidor/docs/F1_ESTRATEGIA_PRUEBAS_CALIDAD.md |
| Código escrito | Ninguno |
| Dependencias instaladas | Ninguna |
| Servicios contratados | Ninguno |
| Otros documentos modificados | Ninguno (SPEC.md, ARQUITECTURA.md, MODELO_CONTENIDO.md y demás se conservan sin cambios) |
| Estado | Documento completo v1.0 aprobado técnicamente con ajustes; permanece en Plan mode, sin iniciar implementación |

---

**Fin de F1 — Estrategia de Pruebas y Calidad v1.0**