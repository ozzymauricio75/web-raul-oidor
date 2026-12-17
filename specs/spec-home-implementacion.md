# Spec — Implementación del HOME (Sitio Profesional Raúl Oidor)

**Estado:** Aprobado 
**Versión:** 0.1  
**Fecha:** 17 de diciembre de 2026  
**Proyecto:** web-raul-oidor — Etapa 1 (MVP)  
**Alcance:** Página de inicio (`/es/` y `/en/`) — HOME  
**Autor:** Asistente de implementación (OpenCode)  
**Revisión por:** Raúl Oidor (propietario)

---

## 1. Propósito

Este spec define los requisitos técnicos y de diseño para implementar la página de inicio (HOME) del sitio profesional de Raúl Oidor, reproduciendo fielmente el diseño aprobado en `references/screenshots/Raúl Oidor_ Tecnología que transforma negocios.png`.

Este documento es un **borrador**. No se debe implementar hasta que el propietario lo revise y apruebe explícitamente.

---

## 2. Documentos de referencia (fuente de verdad)

| Documento | Ruta | Rol |
|-----------|------|-----|
| Diseño aprobado (referencia visual) | `references/screenshots/Raúl Oidor_ Tecnología que transforma negocios.png` | Única referencia visual autorizada |
| Fotografía de perfil | `references/screenshots/Raul M Oidor.png` | Foto principal del HOME |
| Especificación de producto | `SPEC.md` | Requisitos funcionales y no funcionales |
| Arquitectura aprobada | `docs/ARQUITECTURA.md` | Decisiones técnicas aprobadas |
| Sistema de diseño | `docs/SISTEMA_DISENO.md` | Tokens, paleta, tipografía, espaciado, radios |
| Modelo de contenido | `docs/MODELO_CONTENIDO.md` | Entidades JSON y validaciones V1–V15 |
| Plan de implementación | `docs/DESCOMPOSICION_IMPLEMENTACION.md` | Bloques B0–B6 y distribución de horas |
| Flujo de Git | `GIT_WORKFLOW.md` | Rama `feature/*`, PR a `develop`, `main` tras aprobación |

---

## 3. Objetivo y alcance

Implementar únicamente el HOME en el proyecto Astro existente, reproduciendo fielmente:

- Composición y distribución visual del diseño aprobado.
- Colores, fondos, tipografía y tamaños del sistema de diseño.
- Espaciados y proporciones.
- Fotografía principal y su ubicación.
- Navegación y logotipo.
- Indicadores de experiencia.
- Trayectoria y tarjetas de proyectos.
- Sección de servicios.
- Banner de contacto.
- Footer y redes sociales.

**Fuera de alcance de este spec:** páginas internas (Sobre mí, Servicios, Casos y proyectos, Contacto), formulario de contacto real, CMS, backend, autenticación, analítica, tercer idioma.

---

## 4. Organización de archivos

### 4.1 Carpetas a crear (si no existen)

```
public/images/          # Recursos gráficos optimizados del sitio
docs/referencias/       # Copia de la referencia visual aprobada
specs/                  # Especificaciones técnicas (este documento)
```

### 4.2 Ubicación de los recursos gráficos

| Recurso | Origen | Destino | Notas |
|---------|--------|---------|-------|
| Referencia visual aprobada | `references/screenshots/Raúl Oidor_ Tecnología que transforma negocios.png` | `docs/referencias/home-aprobado.png` | Copia para comparación visual |
| Fotografía principal (perfil) | `references/screenshots/Raul M Oidor.png` | `public/images/foto-perfil.webp` | Optimizada para Web, WebP |
| Fotografía existente | `public/img/raul-oidor-perfil.png` | `public/images/raul-oidor-perfil.png` | Mantener como recurso adicional |

**Regla:** No utilizar la captura completa del diseño como fondo ni como sustituto de la página. Cada sección usa imágenes individuales.

### 4.3 Estructura de código propuesta (Astro)

```
src/
  content/
    es/
      siteConfig.json
      home.json
      navigation.json
      footerLegal.json
    en/
      siteConfig.json
      home.json
      navigation.json
      footerLegal.json
  components/
    Header.astro
    Footer.astro
  layouts/
    BaseLayout.astro
  pages/
    es/
      index.astro          # HOME en español
    en/
      index.astro          # HOME en inglés
  styles/
    global.css             # Tokens de diseño y estilos base
    home.css               # Estilos específicos del HOME
astro.config.mjs           # Configuración de Astro (i18n por rutas /es/ y /en/)
```

---

## 5. Contenido (JSON por idioma)

El contenido vive en JSON estáticos bajo `src/content/<es|en>/`. Cada entrada lleva `lang` y `slug` idénticos en ambos idiomas.

### 5.1 siteConfig.json (por idioma)

```json
{
  "lang": "es",
  "siteName": "Raúl Oidor — Liderazgo Tecnológico y Consultoría",
  "defaultTitle": "Raúl Oidor | Líder de Tecnología y Consultor",
  "defaultDescription": "Perfil profesional, servicios de consultoría y casos de liderazgo tecnológico.",
  "defaultLanguage": "es",
  "baseUrl": "[pendiente de validación]",
  "linkedInUrl": "[pendiente de validación]",
  "contactEmail": "[pendiente de validación]",
  "autoworkiaUrl": "[pendiente de validación]",
  "privacyPolicyUrl": null,
  "cvRoutes": {
    "es": { "path": "/assets/cv/CV_es.pdf", "version": "1.0", "updatedAt": "2026-12-14" },
    "en": { "path": "/assets/cv/CV_en.pdf", "version": "1.0", "updatedAt": "2026-12-14" }
  },
  "ogImage": "/public/images/foto-perfil.webp"
}
```

**Nota:** `linkedInUrl` vive solo en `siteConfig`; no se duplica en `sobreMi`. `privacyPolicyUrl` es `null` hasta aprobación de la política de tratamiento de datos.

### 5.2 home.json (por idioma)

Campos obligatorios según `MODELO_CONTENIDO.md`:

| Campo | Tipo | Obligatorio | Notas |
|-------|------|-------------|-------|
| lang | "es"\|"en" | Sí | Coincide con directorio padre |
| slug | string | Sí | Ej. "inicio" |
| title | string | Sí | Título de página (h1) |
| heroHeading | string | Sí | Titular principal |
| heroSubheading | string | No | Subtítulo de apoyo |
| heroCtaLabel | string | No | Etiqueta del CTA primario |
| heroCtaUrl | string | No | URL del CTA |
| profileImage | ruta | No | Ruta a la foto principal |
| featuredServices | lista | No | Máximo 3 slugs de servicios |
| metaTitle / metaDescription | string | No | SEO; si faltan, se usan los de siteConfig |

### 5.3 navigation.json (por idioma)

Seis ítems aprobados:

| Orden | Etiqueta (ES) | Etiqueta (EN) | URL (ES) | URL (EN) |
|-------|---------------|---------------|----------|----------|
| 1 | Inicio | Home | /es/ | /en/ |
| 2 | Casos y proyectos | Cases and projects | /es/casos-proyectos | /en/cases-projects |
| 3 | Servicios | Services | /es/servicios | /en/services |
| 4 | Sobre mí | About me | /es/sobre-mi | /en/about-me |
| 5 | Contacto | Contact | /es/contacto | /en/contact |
| 6 | AutoWorkIA | AutoWorkIA | [URL externa] | [URL externa] |

### 5.4 footerLegal.json (por idioma)

| Campo | Tipo | Notas |
|-------|------|-------|
| copyright | string | "© [Año] Raúl Oidor" |
| privacyPolicyUrl | string\|null | Coincide con siteConfig; puede ser null |
| socialLinks | objeto | LinkedIn (referencia a siteConfig.linkedInUrl) |

---

## 6. Sistema de diseño (tokens a respetar)

Según `docs/SISTEMA_DISENO.md` v1.0.

### 6.1 Paleta cromática

| Token | Valor | Rol |
|-------|-------|-----|
| Grafito | `#263746` | Fondo oscuro, texto principal, encabezados |
| Marfil | `#F4F2ED` | Fondo claro, superficie, tarjetas |
| Azul profundo | `#142B45` | Primario / acción, enlaces, botones primarios |
| Bronce | `#B18A5B` | Secundario / detalle, iconos pequeños, bordes de acento |

**Restricción bronce:** No usar para texto pequeño sobre fondos claros.

### 6.2 Tipografía

| Familia | Uso | Pesos |
|---------|-----|-------|
| Manrope | Encabezados y títulos | 500, 700 |
| DM Sans | Cuerpo, interfaz, navegación | 400, 500 |
| Newsreader | Citas, destacados editoriales | 400, itálica |

### 6.3 Escala tipográfica

| Elemento | Escritorio | Móvil |
|----------|------------|-------|
| H1 | 56 px | 38 px |
| H2 | 40 px | 30 px |
| H3 | 26 px | 23 px |
| Texto principal | 18 px | 16 px |
| Texto auxiliar | 14 px | 14 px |

### 6.4 Espaciado y contenedor

| Token | Valor |
|-------|-------|
| Contenedor máximo | 1200 px |
| Retícula | 12 columnas |
| Módulo de espaciado | Múltiplo de 4 px |
| Escala sugerida | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 px |

### 6.5 Radios

| Radio | Valor | Uso |
|-------|-------|-----|
| Sutil | 2 px | Botones, inputs, interfaz pequeña |
| Estándar | 4 px | Tarjetas, contenedores, secciones |
| Pronunciado | 6 px | Avatares, elementos destacados |

**Rango aprobado:** 2–6 px. Radios > 6 px o completamente circulares solo con aprobación explícita.

---

## 7. Secciones del HOME (composición)

Cada sección se implementa con imágenes individuales, sin usar la captura completa como fondo.

### 7.1 Header / Navegación

- **Logo:** "Raúl Oidor" (marca + texto)
- **Menú:** Inicio, Proyectos, Servicios, Sobre mí, Contacto, AutoWorkIA (externo)
- **Selector de idioma:** ES | EN
- **Estado activo:** subrayado o indicador en azul profundo
- **Fondo:** Grafito `#263746` o Marfil `#F4F2ED` (según diseño aprobado)
- **Texto:** Marfil sobre grafito, o Grafito sobre marfil
- **Responsive:** menú condensado en móvil (hamburguesa o equivalente)

### 7.2 Hero

- **Etiqueta superior:** "LIDERAZGO TECNOLÓGICO" (texto auxiliar, mayúsculas)
- **Título (H1):** "Conecto tecnología, personas y estrategia para transformar negocios."
  - "tecnología, personas y estrategia" en color base
  - "transformar negocios" en azul profundo `#142B45`
- **Subtítulo:** "Más de 10 años liderando proyectos de transformación digital, automatización y productividad en empresas de Latinoamérica."
- **CTA 1 (primario):** "Perfil ejecutivo →" — fondo azul profundo, texto marfil
- **CTA 2 (secundario):** "Consultoría →" — fondo transparente o marfil, borde azul profundo, texto grafito
- **Fotografía principal:** a la derecha del texto, imagen individual de `Raul M Oidor.png`, optimizada WebP
- **Layout:** texto a la izquierda, foto a la derecha en desktop; apilado en móvil

### 7.3 Indicadores de experiencia

Cuatro indicadores con iconos:

| Indicador | Valor | Icono |
|-----------|-------|-------|
| Años de experiencia | +10 años | Trofeo |
| Personas en equipos | Hasta 15 personas | Grupo de usuarios |
| Valor en proyectos | COP 500M – 2.500M | Capas / apilamiento |
| Enfoque | Transformación digital | Cohete |

- Fondo: oscuro (grafito o variante)
- Texto: marfil
- Espaciado: múltiplo de 4px entre indicadores

### 7.4 Mi trayectoria

- **Sección:** "MI TRAJECTORIA" (etiqueta superior)
- **Título (H2):** "Experiencia que genera resultados"
- **Texto:** "He liderado iniciativas estratégicas en tecnología, automatización y gestión de proyectos en sectores como retail, distribución, logística y servicios empresariales."
- **CTA:** "Conoce más sobre mi experiencia →" (botón ghost o secundario)
- **Layout:** texto a la izquierda, espacio para contenido a la derecha

### 7.5 Proyectos destacados

- **Etiqueta superior:** "PROYECTOS DESTACADOS"
- **Título (H2):** implícito o sección con las tres tarjetas
- **Tres tarjetas:**

| Tarjeta | Cliente | Título | Descripción | Imagen |
|---------|---------|--------|-------------|--------|
| 1 | CAFAM | CAFAM | Transformación digital y automatización | Imagen individual de CAFAM |
| 2 | Omega Suite CRM | Omega Suite CRM | Optimización de procesos y productividad | Imagen individual de Omega Suite |
| 3 | HERPO ERP | HERPO ERP | Integración y eficiencia operativa | Imagen individual de HERPO |

- Cada tarjeta: imagen superior, título, descripción, enlace "Ver caso →"
- Fondo de tarjeta: marfil `#F4F2ED`, radio estándar 4px
- **Nota:** Las imágenes de los proyectos son individuales y pendientes de validación del propietario (no inventar).

### 7.6 Nuestros servicios

- **Etiqueta superior:** "NUESTROS SERVICIOS"
- **Título (H2):** "Soluciones estratégicas para el crecimiento sostenible"
- **Subtítulo:** "Acompaño a las organizaciones en su camino hacia la innovación y la transformación digital."
- **Seis servicios** (dos filas de tres, o rejilla adaptativa):

| Servicio | Ícono |
|----------|-------|
| Consultoría estratégica | Ícono de consulta/asesoría |
| Dirección de proyectos | Ícono de gestión |
| Transformación digital | Ícono de transformación |
| Automatización de procesos | Ícono de automatización |
| Liderazgo y gestión de equipos | Ícono de personas |
| IA e innovación | Ícono de IA/estrella |

- **CTA:** "Ver todos los servicios →" (botón secundario)
- Fondo: marfil claro o variante

### 7.7 Banner de contacto

- **Título (H2):** "¿Hablamos?"
- **Subtítulo:** "Estoy disponible para impulsar tus ideas y proyectos."
- **CTA 1:** "Perfil ejecutivo →" (azul profundo)
- **CTA 2:** "Consultoría →" (secundario)
- **Fondo:** Imagen de ciudad (skyline urbano al atardecer/noche) — imagen individual, optimizada
- **Layout:** texto a la izquierda, imagen de fondo o a la derecha

### 7.8 Footer

- **Logo:** "Raúl Oidor"
- **Menú:** mismo que el header
- **Redes sociales:** LinkedIn, YouTube, Instagram, X (iconos)
- **Copyright:** "© 2006 Raúl Oidor. Todos los derechos reservados." (año a validar)
- **Fondo:** Grafito `#263746`
- **Texto:** Marfil `#F4F2ED`
- **Detalle:** Bronce solo como elemento gráfico, nunca texto pequeño

---

## 8. Comportamiento responsive

Según `SISTEMA_DISENO.md` §8:

| Breakpoint | Rango | Comportamiento |
|------------|-------|----------------|
| Móvil | Hasta 640 px | Contenedor fluido con márgenes laterales, retícula apilada en una columna, tipografía escala móvil, navegación condensada |
| Tablet | 641 – 1024 px | Contenedor con márgenes, retícula de 2–4 columnas, tipografía intermedia |
| Desktop | Desde 1025 px | Contenedor 1200 px, retícula de 12 columnas completa, tipografía escala desktop |

**Reglas:**
- Los mismos tokens de color, tipografía y espaciado aplican en todos los breakpoints.
- No se oculta contenido por breakpoint sin justificación de usabilidad.
- Un punto focal por sección.

---

## 9. SEO y accesibilidad

### 9.1 SEO técnico

- Atributo `lang="es"` o `lang="en"` en `<html>`
- URLs canónicas autorreferenciales por página
- Enlaces `hreflang` bidireccionales ES/EN, con `x-default` apuntando a español
- Sitemap XML único consolidado (ambos idiomas, no separados)
- `robots.txt` que permita rastreo y declare ubicación del sitemap
- Metaetiquetas únicas por página e idioma (título y descripción)
- JSON-LD Schema.org: `Person`, `WebPage`, `BreadcrumbList`

### 9.2 Accesibilidad (WCAG 2.2 AA referencia)

- Contraste mínimo 4.5:1 para texto normal, 3:1 para texto grande
- Bronce no usado para texto pequeño sobre fondos claros
- Indicador de enfoque visible en elementos interactivos (teclado)
- Áreas touch mínimas adecuadas
- `lang` correcto por página
- Mensajes del formulario no dependen solo del color (íconos o texto acompañan)

---

## 10. Restricciones del MVP (no implementar)

- No rediseñar el diseño aprobado.
- No cambiar los textos aprobados.
- No inventar contenido ni indicadores.
- No modificar la arquitectura aprobada.
- No introducir dependencias innecesarias.
- No crear documentos de planificación adicionales.
- No alterar otras páginas fuera del alcance.
- No activar envío real del formulario ni almacenamiento de datos.
- No incluir analítica.
- No commitear en `main` ni `develop` directamente; usar rama `feature/*`.

---

## 11. Pendientes de validación del propietario

Los siguientes elementos están marcados como `[pendiente de validación]` y **no se inventan**:

1. Dominio base (`baseUrl`)
2. Correo de contacto (`contactEmail`)
3. URL de LinkedIn (`linkedInUrl`)
4. URL de AutoWorkIA (`autoworkiaUrl`)
5. PDFs del CV reales (`CV_es.pdf`, `CV_en.pdf`)
6. Datos de BlackSip (cargo, responsabilidades, logros, tecnologías)
7. Imágenes de los proyectos destacados (CAFAM, Omega Suite, HERPO)
8. Imagen de fondo del banner de contacto (skyline urbano)
9. Política de tratamiento de datos (`privacyPolicyUrl`) — actualmente `null`
10. Año del copyright en el footer

---

## 12. Validación y entrega (checklist)

Antes de dar por terminado el HOME:

1. [ ] Ejecutar el proyecto Astro (`pnpm run dev`) sin errores.
2. [ ] Capturar el HOME implementado.
3. [ ] Comparar con `docs/referencias/home-aprobado.png`.
4. [ ] Corregir diferencias visuales (colores, tipografía, espaciado, composición).
5. [ ] Verificar navegación, enlaces e imágenes en ambos idiomas.
6. [ ] Verificar comportamiento responsive (móvil, tablet, desktop).
7. [ ] Verificar `lang`, `hreflang`, `canonical`, sitemap, robots.txt.
8. [ ] Entregar resumen de archivos modificados y pruebas realizadas.

**Criterio de aceptación:** el HOME implementado debe reproducir fielmente el diseño aprobado. Que la página cargue sin errores no significa que esté terminada.

---

## 13. Flujo de ramas y commits

- Crear rama `feature/home-implementacion` a partir de `develop`.
- Implementar en la rama feature.
- Crear Pull Request para integrar en `develop`.
- `develop` → `main` solo tras revisión y aprobación de Raúl Oidor.
- Commits estilo Conventional Commits: `feat:`, `fix:`, `docs:`, etc.

---

## 14. Estado actual

Este spec está en **estado borrador**. El propietario debe revisarlo y aprobarlo antes de cualquier implementación. Una vez aprobado, se procederá con la implementación siguiendo los pasos de la sección 12.

---

**Fin del spec — Borrador v0.1**