# Descomposición ejecutable — Etapa 1 (MVP) — Sitio Profesional Raúl Oidor

**Estado:** Aprobado  
**Versión:** 1.1 (propuesta de actualización; solo se añade CC-01, la línea base no cambia)  
**Línea base de esfuerzo respetada (sin modificación):** 147 horas + 15 % de reserva (22,05 h) = 169,05 h total  
**Presupuesto máximo:** COP $3.000.000 (objetivo $2.000.000–$3.000.000)  
**Stack aprobado:** Astro (SSG), HTML semántico, CSS puro, JSON por idioma, hosting estático gratuito + CI/CD, sin CMS/backend/CRM/auth/panel administrativo, sin analítica

Este documento descompone la implementación de la Etapa 1 (MVP) en actividades ejecutables por bloque B0–B6, conforme al Plan Técnico SDD (`docs/PLAN_TECNICO_SDD.md`). No duplica el contenido técnico de los documentos fuente; los referencia y organiza su implementación.

---

> **Actualización 2026-12-20 (propuesta v-siguiente):** cambios marcados con «[v+]» o descritos en `CAMBIOS_DOCUMENTACION.md`. Estado de lo nuevo: **propuesto, pendiente de aprobación expresa del propietario**.

## 0. Nota sobre tareas de ClickUp

De la documentación disponible solo se identificaron dos IDs de tareas (referencia/soporte, no se re-ejecutan):

| ID ClickUp | Tarea | Uso en este plan |
|------------|-------|------------------|
| `86bd9azmg` | Diseñar arquitectura de aplicación | Soporte de B0 y base aprobada (`ARQUITECTURA.md` v1.0) |
| `86bd9azmh` | Modelo de contenido | Soporte de B1 (`MODELO_CONTENIDO.md` v1.1) |

**La conciliación completa con el inventario real de ClickUp se mantiene como pendiente.** No se inventan IDs y no se proponen tareas nuevas hasta contrastar el inventario real. La aceptación expresa del propietario en ClickUp (SPEC §13, ítem 16) se trata como un **hito de aprobación**, no como una actividad de implementación con horas asignadas.

---

## B0 — Preparación y validación de base (8 h)

**Entrada:** repositorio existente; documentos fuente revisados.  
**Salida:** rama main estable, develop, sin secretos; catálogo de placeholders.

| ID | Actividad | Horas | Entregable | Dep. interna | Tarea ClickUp relacionada |
|---|-----------|-------|------------|--------------|---------------------------|
| B0.1 | Validar ramas `main` (estable) y `develop` (integración) del repositorio GitHub | 1 h | Repositorio validado | Ninguna | — sin tarea |
| B0.2 | Catalogar placeholders: dominio base, correo de contacto, AutoWorkIA, CV, metaetiquetas | 2 h | Catálogo de placeholders pendientes | Ninguna | — sin tarea |
| B0.3 | Verificar ausencia de secretos comprometidos (historial, `.gitignore`, variables) | 1 h | Revisión de secretos | Ninguna | — sin tarea |
| B0.4 | Revisar alineación de documentos fuente (SPEC, ARQUITECTURA, MODELO_CONTENIDO, SEO, Seguridad, Pruebas, GIT_WORKFLOW, ADR) | 2 h | Documentos fuente revisados | Ninguna | Soporte `86bd9azmg` (arquitectura aprobada, no se re-ejecuta) |
| B0.5 | Confirmar procedimiento de ramas `feature/*` → `develop` → `main` | 1 h | Flujo de ramas confirmado | Ninguna | — sin tarea |
| B0.6 | Documentar resultados de B0 (estado de base y catálogo de placeholders) | 1 h | Informe de estado de base | B0.1–B0.5 | — sin tarea |

**Total B0: 8 h** ✓

---

## B1 — Modelo de contenido y assets (24 h)

**Entrada:** B0 completado; contenido del propietario (o placeholders explícitos, sin inventar información).  
**Salida:** JSON validados V1–V15; PDFs CV y imágenes en `assets/`.

| ID | Actividad | Horas | Entregable | Dep. interna | Tarea ClickUp relacionada |
|---|-----------|-------|------------|--------------|---------------------------|
| B1.1 | Definir esquema de entidades JSON (`siteConfig`, `navigation`, `footerLegal`, `externalReference`) | 3 h | Esquema de entidades JSON | B0 | Soporte `86bd9azmh` (modelo de contenido) |
| B1.2 | Crear JSON en español: `src/content/es/` (`home`, `sobreMi`, `experiencia`, `servicios`, `casosProyectos`, `contacto`) | 6 h | JSON ES | B1.1 | Soporte `86bd9azmh` |
| B1.3 | Crear JSON en inglés: `src/content/en/` (misma estructura, traducción revisada por humano) | 6 h | JSON EN | B1.1, B1.2 | Soporte `86bd9azmh` |
| B1.4 | Registrar CV PDFs en `assets/cv/` (`CV_es.pdf`, `CV_en.pdf`) + metadatos en `siteConfig.cvRoutes` | 3 h | CV PDFs + metadatos | B1.1 | Soporte `86bd9azmh` |
| B1.5 | Colocar imágenes optimizadas en `assets/images/` con atributo `alt` | 4 h | Imágenes optimizadas | B1.1 | — sin tarea |
| B1.6 | Validar JSONs (estructura, paridad ES/EN, sin inventar información) | 2 h | JSONs validados V1–V15 | B1.2, B1.3, B1.4 | — sin tarea |

**Total B1: 24 h** ✓

---

## B2 — Plantillas, componentes y presentación (40 h)

**Entrada:** B1 completado; `ARQUITECTURA.md` aprobada.  
**Salida:** páginas renderizadas en `/es/` y `/en/` para las cinco secciones; componentes reutilizados; CSS puro.

| ID | Actividad | Horas | Entregable | Dep. interna | Tarea ClickUp relacionada |
|---|-----------|-------|------------|--------------|---------------------------|
| B2.1 | Implementar layout base compartido (Astro) | 4 h | Layout base | B1 | — sin tarea |
| B2.2 | Implementar componente encabezado/navegación + selector de idioma | 5 h | Encabezado + selector | B2.1 | — sin tarea |
| B2.3 | Implementar componente pie de página (`footerLegal`, enlaces) | 3 h | Pie de página | B2.1 | — sin tarea |
| B2.4 | Crear página Inicio `/es/` y `/en/` (propuesta de valor, RF-01, RF-02) | 5 h | Página inicio ES/EN | B2.2, B2.3 | — sin tarea |
| B2.5 | Crear página Casos y proyectos `/es/casos-proyectos` y `/en/cases-projects` | 5 h | Página casos ES/EN | B2.2, B2.3 | — sin tarea |
| B2.6 | Crear página Servicios `/es/servicios` y `/en/services` | 4 h | Página servicios ES/EN | B2.2, B2.3 | — sin tarea |
| B2.7 | Crear página Sobre mí `/es/sobre-mi` y `/en/about-me` | 4 h | Página sobre mí ES/EN | B2.2, B2.3 | — sin tarea |
| B2.8 | Crear página Contacto `/es/contacto` y `/en/contact` + enlace externo AutoWorkIA (RF-12, sin desarrollar sus servicios) | 4 h | Página contacto ES/EN | B2.2, B2.3 | — sin tarea |
| B2.9 | CSS puro: diseño profesional, sobrio, contemporáneo, responsive (RF-13) | 4 h | CSS puro responsive | B2.1–B2.8 | — sin tarea |
| B2.10 | Verificar reutilización de componentes (sin duplicación de marcado) | 2 h | Verificación de reutilización | B2.1–B2.9 | — sin tarea |

**Total B2: 40 h** ✓

---

## B3 — i18n y SEO técnico (20 h)

**Entrada:** B2 completado.  
**Salida:** `lang`, `hreflang`, canonical, sitemap único, robots.txt, meta, Schema.org.

| ID | Actividad | Horas | Entregable | Dep. interna | Tarea ClickUp relacionada |
|---|-----------|-------|------------|--------------|---------------------------|
| B3.1 | Atributo `lang` correcto en cada página (`es`/`en`) | 2 h | `lang` en `<html>` | B2 | — sin tarea |
| B3.2 | URLs canónicas autorreferenciales por página | 2 h | Canonical | B2 | — sin tarea |
| B3.3 | Enlaces `hreflang` bidireccionales + `x-default` español | 3 h | `hreflang` bidireccional | B2 | — sin tarea |
| B3.4 | Sitemap XML único consolidado (ambos idiomas, no separados) | 3 h | Sitemap único XML | B2 | — sin tarea |
| B3.5 | `robots.txt` (permite rastreo y declara ubicación del sitemap) | 2 h | `robots.txt` | B2 | — sin tarea |
| B3.6 | Metaetiquetas únicas por página e idioma (títulos/descripciones; contenido concreto pendiente de definición por propietario) | 3 h | Metaetiquetas ES/EN | B2 | — sin tarea |
| B3.7 | JSON-LD Schema.org (`Person`, `WebPage`, `BreadcrumbList`) | 4 h | JSON-LD | B2 | — sin tarea |
| B3.8 | Verificación SEO técnica (`lang`, canonical, `hreflang`, sitemap, robots) | 1 h | Verificación SEO | B3.1–B3.7 | — sin tarea |

**Total B3: 20 h** ✓

---

## B4 — Formulario de contacto (versión condicionada, sin envío real) (18 h)

**Entrada:** B2 completado; `privacyPolicyUrl` de `siteConfig` (puede ser `null`).  
**Salida:** formulario UI ES/EN con validaciones y mensajes simulados, sin envío ni almacenamiento real.

| ID | Actividad | Horas | Entregable | Dep. interna | Tarea ClickUp relacionada |
|---|-----------|-------|------------|--------------|---------------------------|
| B4.1 | UI del formulario en español (nombre, email, asunto, mensaje, casilla consentimiento) | 4 h | Formulario ES | B2 | — sin tarea |
| B4.2 | UI del formulario en inglés | 3 h | Formulario EN | B4.1 | — sin tarea |
| B4.3 | Validaciones (campos obligatorios, formato email, longitudes mín./máx.) | 3 h | Validaciones | B4.1, B4.2 | — sin tarea |
| B4.4 | Casilla de consentimiento vinculada a `privacyPolicyUrl` (puede ser `null`) | 2 h | Casilla de consentimiento | B4.1, B4.2 | — sin tarea |
| B4.5 | Mensajes de éxito y error simulados (sin envío real ni almacenamiento) | 3 h | Mensajes simulados | B4.3 | — sin tarea |
| B4.6 | Verificación accesibilidad básica del formulario (teclado, etiquetas, contraste) | 2 h | Accesibilidad formulario | B4.5 | — sin tarea |
| B4.7 | Documentar que no hay envío ni almacenamiento real (condicionado a ADR-07/08) | 1 h | Documentación condicionada | B4.5 | — sin tarea |

**Total B4: 18 h** ✓

> **Nota:** La activación real del envío y almacenamiento (prueba #11) queda excluida del MVP y bloqueada hasta aprobación de privacidad y proveedor (PLAN §10, ítems 2, 3, 12).

---

## B5 — Despliegue, hosting y recuperación (15 h)

**Entrada:** B3/B4 completados; aprobación del proveedor de hosting (pendiente del propietario).  
**Salida:** CI/CD activo; sitio en staging; copia independiente; procedimiento de recuperación documentado.

| ID | Actividad | Horas | Entregable | Dep. interna | Tarea ClickUp relacionada |
|---|-----------|-------|------------|--------------|---------------------------|
| B5.1 | Evaluar y recomendar proveedor de hosting estático gratuito (GitHub Pages / Netlify / Vercel) | 3 h | Recomendación de proveedor | B3, B4 | — sin tarea (pendiente aprobación propietario) |
| B5.2 | Configurar CI/CD conectado al repositorio (sin costo adicional) | 4 h | CI/CD activo | B5.1 | — sin tarea |
| B5.3 | Crear copia independiente del repositorio fuera de la rama principal | 2 h | Copia independiente | B5.2 | — sin tarea |
| B5.4 | Desplegar en entorno de pruebas (staging) | 2 h | Sitio en staging | B5.2 | — sin tarea |
| B5.5 | Documentar procedimiento de recuperación del sitio (clonar, construir, desplegar, verificar) | 2 h | Procedimiento de recuperación | B5.4 | — sin tarea |
| B5.6 | Diferenciar despliegue de pruebas vs. publicación en producción (documentar criterio) | 2 h | Criterio pruebas/producción | B5.4 | — sin tarea |

**Total B5: 15 h** ✓

> **Nota:** La publicación en producción solo tras pruebas satisfactorias en staging y aprobación expresa del propietario (PLAN §3, B5).

---

## B6 — Pruebas, verificación y aceptación (22 h)

**Entrada:** B0–B5 completados.  
**Salida:** 17 pruebas ejecutables ejecutadas (excluida #11); informe de hallazgos; aceptación del propietario en ClickUp (hito de aprobación, sin horas asignadas).

| ID | Actividad | Horas | Entregable | Dep. interna | Tarea ClickUp relacionada |
|---|-----------|-------|------------|--------------|---------------------------|
| B6.1 | Ejecutar pruebas #1–#10, #12–#18 (17 pruebas ejecutables; excluir #11) | 11 h | Pruebas ejecutadas | B0–B5 | — sin tarea |
| B6.2 | Verificación funcional, técnica, rendimiento, accesibilidad (WCAG 2.2 AA referencia), SEO | 6 h | Verificaciones | B6.1 | — sin tarea |
| B6.3 | Documentar hallazgos relevantes y evidencias verificables | 5 h | Informe de hallazgos | B6.1, B6.2 | — sin tarea |
| B6.4 | **Eliminada.** Aceptación expresa del propietario en ClickUp (SPEC §13, ítem 16) | 0 h | Hito de aprobación (no actividad) | B6.3 | Hito de aprobación, no tarea de implementación |

**Total B6: 22 h** ✓ (11 + 6 + 5 = 22)

> **Nota:** B6.4 ya no consume horas. La aceptación en ClickUp es un hito de aprobación del propietario, no una actividad de implementación.

---

## Resumen de distribución de horas (respeta la línea base)

| Bloque | Nombre | Horas | % |
|--------|--------|-------|---|
| B0 | Preparación y validación de base | 8 h | 5 % |
| B1 | Modelo de contenido y assets | 24 h | 16 % |
| B2 | Plantillas, componentes y presentación | 40 h | 27 % |
| B3 | i18n y SEO técnico | 20 h | 14 % |
| B4 | Formulario de contacto (condicionado) | 18 h | 12 % |
| B5 | Despliegue, hosting y recuperación | 15 h | 10 % |
| B6 | Pruebas, verificación y aceptación | 22 h | 15 % |
| **Total base** | | **147 h** | **100 %** |

**Reserva de contingencia:** 22,05 h (15 %) — **no incluida** en las actividades arriba; solo se consume con justificación, control de cambios y aprobación expresa del propietario. No es trabajo planificado.

**Total de referencia:** 169,05 h.

---

## Dependencias y orden de ejecución

**Entre bloques (según PLAN §5):**
```
B0 → B1 → B2 → B3
           ↘   ↘
            B4 → B6
             ↘
              B5 → B6
```

- **B0** no tiene dependencias (punto de entrada).
- **B1** depende de B0 y del contenido del propietario (o placeholders explícitos).
- **B2** depende de B1.
- **B3** depende de B2.
- **B4** depende de B2; `privacyPolicyUrl` puede ser `null` (formulario no activo).
- **B5** depende de B3/B4 y de la aprobación del proveedor de hosting (pendiente del propietario).
- **B6** depende de B0–B5.

**Flujo de ramas (GIT_WORKFLOW):** cada actividad se ejecuta en rama `feature/*`, se integra en `develop` mediante PR, y se promueve a `main` solo tras revisión y aprobación del propietario.

**Dependencias internas clave:** dentro de cada bloque, las actividades secuenciales indicadas en la columna "Dep. interna" (por ejemplo, en B1: `B1.1` → `B1.2`/`B1.3` → `B1.6`; en B2: `B2.1` → `B2.2`/`B2.3` → páginas → `B2.10`; en B6: `B6.1` → `B6.2` → `B6.3`).

---

## Actividades sin tarea de ClickUp asociada

Con base en la documentación disponible, **todas las actividades de B0, B2, B3, B4, B5 y B6 no cuentan con una tarea de ClickUp identificada**, salvo:
- **B1**, que cuenta con soporte de `86bd9azmh` (modelo de contenido).
- **B0.4**, que referencia `86bd9azmg` (arquitectura aprobada) como línea base, pero no como tarea ejecutora de B0.

La conciliación completa con el inventario real de ClickUp se mantiene **pendiente**. No se inventan IDs y no se proponen tareas nuevas hasta contrastar el inventario real.

---

## Puntos que requieren decisión del propietario (bloqueantes)

Estos no son actividades de implementación, pero condicionan el plan (PLAN §10):

1. Selección definitiva de proveedor de hosting estático — **bloquea B5** y la definición de `baseUrl`.
2. Selección definitiva de proveedor de formularios + evaluación de privacidad — **bloquea activación real del formulario** (prueba #11).
3. Elaboración y aprobación de la política de tratamiento de datos y su `privacyPolicyUrl` (actualmente `null`).
4. Definición de plazo de retención, mecanismo de eliminación y política de respaldo de mensajes del formulario.
5. Definición y prueba de cabeceras de seguridad tras seleccionar hosting/servicios.
6. Revisión final por el propietario de `F1_SEGURIDAD_PRIVACIDAD.md v1.1` y `F1_SEO_ANALITICA.md v1.0` (ambos en estado "propuesta para revisión").
7. Definición del contenido concreto de metaetiquetas por página e idioma.
8. Reemplazo de placeholders: dominio base, correo de contacto, URL de AutoWorkIA, CV PDFs reales, datos de BlackSip/experiencia/servicios/casos (sin inventar información).
9. Aprobación expresa para activar envío y almacenamiento real del formulario (prueba #11 condicionada).

---

## Restricciones respetadas

- ✅ No se crean tareas en ClickUp.
- ✅ No se modifican documentos existentes.
- ✅ No se escribe código ni se inicia implementación.
- ✅ No se cambia alcance, presupuesto ni línea base (147 h + 22,05 h reserva).
- ✅ No se duplican tareas existentes (`86bd9azmg`, `86bd9azmh` se reutilizan como referencia/soporte).
- ✅ B6.4 eliminada; sus 3 horas redistribuidas a B6.1, B6.2 y B6.3 (1 h cada una).
- ✅ Conciliación con ClickUp mantenida como pendiente.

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

---

**Fin del documento.**
