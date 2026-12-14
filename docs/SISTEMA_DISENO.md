# SISTEMA_DISENO.md v1.0 — Sitio Profesional Raúl Oidor

**Estado:** Aprobado  
**Versión:** 1.0  
**Etapa:** 1 (MVP)  
**Fecha:** 14 de diciembre de 2026  
**Aplica a:** Implementación en bloques B2 (plantillas, componentes y presentación) y B3 (i18n y SEO técnico) del plan `DESCOMPOSICION_IMPLEMENTACION.md`  
**Tipo de documento:** Especificación de diseño visual (tokens, decisiones, valores, usos y restricciones). No contiene código, ni instrucciones de instalación, ni dependencias.

---

## 1. Propósito y alcance

Este documento registra el sistema de diseño aprobado para el sitio profesional de Raúl Oidor. Define los tokens visuales, la dirección editorial, la paleta cromática, la tipografía, la escala tipográfica, la retícula, el espaciado, los radios, las reglas de componentes, el comportamiento responsive, los criterios de accesibilidad, el tratamiento del movimiento reducido y los principios de composición original.

**Alcance vigente:** respeta la línea base de esfuerzo (147 h + 22,05 h de reserva), el presupuesto máximo y las restricciones del stack aprobado (Astro SSG, HTML semántico, CSS puro, JSON por idioma, sin CMS/backend/auth/panel/analítica). Este documento no crea tareas, no modifica otros documentos, no instala dependencias y no escribe código.

---

## 2. Dirección de diseño: Editorial Premium

La dirección visual aprobada es **Editorial Premium**, caracterizada por:

- Tonos sobrios, contemporáneos y profesionales.
- Jerarquía clara liderada por la tipografía.
- Espacio en blanco intencional como elemento de composición.
- Ausencia de adornos superfluos; cada elemento tiene función comunicativa.
- Equilibrio asimétrico y contenido centrado en la experiencia del visitante (ES/EN).

---

## 3. Paleta cromática aprobada

Se aprueban exactamente cuatro tonos como paleta principal. Queda excluido cualquier tono de verde mineral de la paleta principal.

| Token | Valor | Rol principal | Usos aprobados | Restricciones |
|-------|-------|---------------|----------------|---------------|
| Grafito | `#263746` | Fondo oscuro y texto principal | Encabezados, títulos, texto de cuerpo sobre fondos claros, fondos de pie de página, superficies oscuras, bordes sutiles | — |
| Marfil | `#F4F2ED` | Fondo claro y superficie | Fondo general de página, tarjetas, superficies claras, áreas de lectura extendida | — |
| Azul profundo | `#142B45` | Color primario / de acción | Enlaces, botones primarios, elementos interactivos, acentos fuertes, detalles de marca | — |
| Bronce | `#B18A5B` | Color secundario / de detalle | Detalles decorativos, iconos pequeños, bordes de acento, badges, elementos de llamada de atención | **No se usa para textos pequeños sobre fondos claros** (insuficiente contraste y legibilidad) |

### 3.1 Reglas de uso del bronce

- El bronce se reserva para detalles gráficos y acentos secundarios.
- **Prohibido:** texto pequeño (cuerpo, etiquetas, leyendas, piezas menores) en bronce sobre fondo marfil u otro fondo claro.
- Cuando se use bronce sobre fondo claro, aplicarse solo a elementos gráficos de tamaño suficiente que no requieran lectura como texto.

### 3.2 Decisiones registradas sobre color

- Paleta cerrada de cuatro tonos; no se añaden tonos sin decisión del propietario.
- El mismo sistema de tokens rige en español e inglés (sin variación cromática por idioma).
- No se incluye verde mineral en la paleta principal.

---

## 4. Tipografía

### 4.1 Familias aprobadas

| Familia | Uso | Pesos aprobados | Observación |
|---------|-----|-----------------|-------------|
| Manrope | Encabezados y títulos (display y headings) | 500, 700 | Tipografía de cabecera, jerarquía visual |
| DM Sans | Texto de cuerpo, interfaz y navegación | 400, 500 | Legibilidad en pantalla, menús, etiquetas, formulario |
| Newsreader | Citas, destacados editoriales y texto de largo aliento | 400, itálica | Uso editorial puntual, nunca como cuerpo general |

### 4.2 Escala tipográfica

| Elemento | Escritorio | Móvil |
|---|---:|---:|
| H1 | 56 px | 38 px |
| H2 | 40 px | 30 px |
| H3 | 26 px | 23 px |
| Texto principal | 18 px | 16 px |
| Texto auxiliar | 14 px | 14 px |

### 4.3 Decisiones registradas sobre tipografía

- Manrope encabeza la jerarquía; DM Sans sustenta cuerpo e interfaz; Newsreader solo en piezas editoriales aisladas.
- La escala se reduce en móvil preservando la jerarquía relativa.
- Los mismos pesos y familias aplican en ES y EN (sin variación tipográfica por idioma).

---

## 5. Espacio, contenedor y retícula

| Token | Valor | Uso |
|-------|-------|-----|
| Contenedor máximo | `1200 px` | Ancho máximo del contenido en desktop |
| Retícula | 12 columnas | Estructura base de alineación en todas las páginas |
| Módulo de espaciado | Múltiplo de 4 px | Todos los márgenes, rellenos y gutters |
| Escala de espaciado sugerida | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 px | Espacios entre componentes y secciones |
| Gutter de columna | Múltiplo de 4 px | Separación entre columnas de la retícula |

### 5.1 Decisiones registradas

- El contenedor se mantiene en 1200 px en desktop; en móvil el contenido es fluido con márgenes laterales reducidos (múltiplo de 4 px).
- La retícula de 12 columnas se adapta al viewport (apilada en móvil, desplegada en desktop/tablet).
- Ningún espaciado se define fuera del módulo de 4 px sin justificación registrada.

---

## 6. Radios y bordes

| Radio | Valor | Uso aprobado |
|-------|-------|--------------|
| Sutil | 2 px | Botones, inputs, elementos de interfaz pequeña |
| Estándar | 4 px | Tarjetas, contenedores generales, secciones |
| Pronunciado | 6 px | Avatares, modales, elementos destacados |

**Rango aprobado:** 2–6 px. Quedan excluidos radios mayores a 6 px y radios completamente circulares salvo decisión explícita del propietario.

---

## 7. Reglas de componentes (sin código)

Cada componente se define por sus estados y su aplicación de tokens; no por marcado ni estilos implementados.

| Componente | Fondo | Texto | Acento / borde | Radio | Estados |
|------------|-------|-------|----------------|-------|---------|
| Botón primario | Azul profundo `#142B45` | Marfil `#F4F2ED` | — | 2–4 px | Por defecto, hover, focus, disabled |
| Botón secundario | Marfil `#F4F2ED` o transparente | Grafito `#263746` | Grafito / bronce (detalle) | 2–4 px | Por defecto, hover, focus, disabled |
| Botón ghost | Transparente | Grafito `#263746` | — | 2–4 px | Por defecto, hover, focus, disabled |
| Tarjeta | Marfil `#F4F2ED` | Grafito `#263746` | Borde sutil en grafito | 4 px | Por defecto, hover |
| Encabezado / navegación | Grafito `#263746` o marfil `#F4F2ED` | Marfil `#F4F2ED` o grafito `#263746` | Azul profundo (activo) | — | Por defecto, scroll, activo |
| Pie de página | Grafito `#263746` | Marfil `#F4F2ED` | Bronce (detalle gráfico solo) | — | Por defecto |
| Campo de formulario | Marfil `#F4F2ED` | Grafito `#263746` | Borde en grafito, focus en azul profundo | 2 px | Por defecto, focus, error, disabled |
| Enlace | Hereda de fondo | Azul profundo `#142B45` | Subrayado opcional en hover | — | Por defecto, hover, focus, visitado |

**Restricción del bronce en componentes:** nunca se aplica bronce como color de texto pequeño sobre fondos claros ni como único portador de información semántica (no usar solo color para indicar estado).

---

## 8. Responsive

| Breakpoint | Rango | Comportamiento |
|------------|-------|----------------|
| Móvil | Hasta 640 px | Contenedor fluido con márgenes laterales (múltiplo de 4 px), retícula apilada en una columna, tipografía escala móvil, navegación condensada |
| Tablet | 641 – 1024 px | Contenedor con márgenes, retícula de 2–4 columnas, tipografía intermedia entre móvil y desktop |
| Desktop | Desde 1025 px | Contenedor 1200 px, retícula de 12 columnas completa, tipografía escala desktop |

### 8.1 Decisiones registradas

- Los mismos tokens de color, tipografía y espaciado aplican en todos los breakpoints; solo varían tamaños de fuente, disposición de columnas y márgenes.
- No se oculta contenido por breakpoint sin justificación de usabilidad registrada.

---

## 9. Accesibilidad

- Contraste mínimo WCAG 2.2 AA: 4,5:1 para texto normal, 3:1 para texto grande (18 pt o 14 pt negrita).
- El bronce **no** se usa para texto pequeño sobre fondos claros (cumple y refuerza la regla de color).
- Indicador de enfoque visible en todos los elementos interactivos (teclado).
- Tareas touch con área mínima acorde a mejores prácticas de accesibilidad.
- Atributo `lang` correcto por página (`es` / `en`) y enlaces `hreflang` bidireccionales (definidos en B3; consistentes con este sistema).
- Los mensajes del formulario no dependen solo del color (íconos o texto acompañan estados de error/éxito simulados).

---

## 10. Movimiento y animación

- Se respeta `prefers-reduced-motion`: si el usuario indica movimiento reducido, no se aplican transiciones ni animaciones.
- Cuando el movimiento esté permitido, solo transiciones sutiles de opacidad y transform, con duración máxima sugerida de 200–300 ms.
- Quedan excluidos: parpadeo, desplazamiento automático, carruseles animados y animaciones que interfieran con la lectura.

---

## 11. Principios de composición original

1. **Jerarquía tipográfica como columna vertebral:** Manrope ordena la información; el lector identifica niveles de importancia sin apoyarse en color.
2. **Espacio en blanco intencional:** los márgenes y rellenos (múltiplo de 4 px) dan respiro a cada sección; no se satura la pantalla.
3. **Alineación a retícula:** todos los componentes se alinean a la retícula de 12 columnas y al contenedor de 1200 px.
4. **Un punto focal por sección:** cada página o bloque tiene un único elemento primario de atención (título, llamada a acción o caso destacado).
5. **Equilibrio asimétrico sobrio:** la composición evita la simetría rígida; el peso visual se distribuye con intención editorial.
6. **Consistencia ES/EN:** los mismos tokens, radios, espacios y principios rigen en ambos idiomas; solo varía el contenido textual.

---

## 12. Decisiones registradas (resumen)

1. Paleta principal cerrada en cuatro tonos: grafito `#263746`, marfil `#F4F2ED`, azul profundo `#142B45`, bronce `#B18A5B`.
2. Queda excluido el verde mineral de la paleta principal.
3. El bronce no se usa para textos pequeños sobre fondos claros.
4. Tipografías: Manrope (encabezados), DM Sans (cuerpo e interfaz), Newsreader (editorial puntual).
5. Escala tipográfica diferenciada escritorio/móvil: H1 56/38 px, H2 40/30 px, H3 26/23 px, Texto principal 18/16 px, Texto auxiliar 14/14 px.
6. Contenedor 1200 px, retícula 12 columnas, espaciado múltiplo de 4 px.
7. Radios aprobados en el rango 2–6 px (sutil 2, estándar 4, pronunciado 6).
8. Accesibilidad WCAG 2.2 AA como piso de contraste y enfoque visible.
9. Movimiento reducido respetado; animaciones excluidas por defecto.
10. Un sistema de tokens único para ES y EN.

---

## 13. Restricciones vigentes

- No se añade verde mineral a la paleta principal.
- No se usa bronce como texto pequeño sobre fondos claros.
- No se usa el color como único medio para transmitir información o estado.
- Contraste mínimo WCAG 2.2 AA en todos los pares fondo/texto aprobados.
- Movimiento reducido respetado; sin animaciones por defecto.
- Este documento no contiene código, no instala dependencias y no modifica el alcance, el presupuesto ni la línea base de horas vigentes.

---

## 14. Mantenimiento y versión

- **Versión actual:** 1.0 (aprobada).
- Cualquier cambio a tokens, paleta, tipografía, escala, retícula o radios requiere revisión y aprobación del propietario y se registra como nueva versión de este documento.
- Este documento es referencia para la implementación en B2 y B3; no sustituye a `ARQUITECTURA.md`, `MODELO_CONTENIDO.md` ni a `DESCOMPOSICION_IMPLEMENTACION.md`.

---

**Fin del documento.**