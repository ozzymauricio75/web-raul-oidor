# F1 — Estrategia de Seguridad y Privacidad v1.1

Sitio Profesional Raúl Oidor — Etapa 1 (MVP)
ClickUp: 86bd9azmg
Versión: 1.2 (propuesta de actualización sobre 1.1)
Estado: Propuesta para revisión del propietario
Referencias: SPEC.md v1.2, ARQUITECTURA.md v1.0, MODELO_CONTENIDO.md v1.1
Modo: Plan — sin escritura de código, sin instalación de dependencias, sin contratación de servicios, sin modificación de documentos de referencia

---

> **Actualización 2026-12-20 (propuesta v-siguiente):** cambios marcados con «[v+]» o descritos en `CAMBIOS_DOCUMENTACION.md`. Estado de lo nuevo: **propuesto, pendiente de aprobación expresa del propietario**.

## 1. Propósito y alcance

Este documento define la estrategia de seguridad y privacidad del sitio web profesional bilingüe (español/inglés) de Raúl Oidor, Etapa 1 (MVP). Es el marco que rige el tratamiento de datos personales generado por el formulario de contacto y los recursos publicados en el sitio, dentro del alcance aprobado en ARQUITECTURA.md v1.0 y SPEC.md v1.2.

El sitio es de contenido, estático, rápido, seguro, de bajo costo y fácil de mantener. No incorpora CMS, backend propio, CRM, autenticación, panel administrativo ni funcionalidades de AutoWorkIA. La analítica queda excluida del MVP.

Este documento es una estrategia de seguridad y privacidad; no constituye por sí sola garantía de cumplimiento de la Ley 1581 de 2012 ni de ninguna otra norma aplicable (ver sección 12).

---

## 2. Marco normativo y referencias

- Ley 1581 de 2012 (Colombia) — Protección de datos personales y su decreto reglamentario 1377 de 2013, en lo aplicable.
- Constitución Política de Colombia, artículo 15 (habeas datos).
- SPEC.md v1.2, sección 8 (requisitos no funcionales: seguridad y privacidad).
- ARQUITECTURA.md v1.0, sección 4 (seguridad y privacidad) y precisiones 1, 2 y 3.
- MODELO_CONTENIDO.md v1.1, sección 3.2.8 (contacto) y sección 10 (supuestos).

---

## 3. Roles en el tratamiento de datos (responsable y encargado)

Corrección incorporada (ítem 1): se diferencian los roles y no se afirma la ausencia de terceros cuando intervienen proveedores en el tratamiento.

### 3.1 Responsable del tratamiento

Raúl Oidor es el responsable del tratamiento de los datos personales recopilados a través del sitio, en particular mediante el formulario de contacto. Como responsable, define los fines del tratamiento, decide qué datos se recopilan, cómo se usan, cuánto se conservan y responde ante los titulares y la autoridad de protección de datos.

### 3.2 Encargado del tratamiento (posible)

Si se selecciona un proveedor externo para el formulario de contacto, el correo o cualquier otro servicio que intervenga en la recepción, transmisión o almacenamiento de los mensajes, dicho proveedor actúa como encargado del tratamiento (o subencargado, según el caso). No se afirmará que no hay terceros intervenientes cuando exista un proveedor en la cadena de tratamiento.

Antes de activar el formulario, se identificará formalmente:

- Qué proveedores intervienen en el tratamiento.
- Qué datos les son comunicados o están a su disposición.
- Bajo qué instrucciones del responsable operan.

### 3.3 Ausencia de encargados (caso base)

Si el diseño final evita proveedores que traten datos personales (por ejemplo, envío directo a una casilla de correo del responsable sin intermediario que almacene o procese los datos fuera del control del responsable), se documentará esa circunstancia y se revisará periódicamente si cambia el esquema.

---

## 4. Ámbito del tratamiento y datos recopilados

Se recopilarán únicamente los datos necesarios para dar respuesta a las solicitudes de contacto (precisión 1 de ARQUITECTURA.md). El formulario del MVP contendrá como máximo: nombre, correo electrónico, asunto y mensaje, más la casilla de consentimiento vinculada a la política de tratamiento de datos.

No se publicarán ni recopilarán:

- Direcciones personales, teléfonos privados ni correos personales del titular sin aprobación explícita.
- Datos sensibles (salud, biometría, etc.).
- Datos de terceros sin su autorización.
- Datos de navegación con fines de analítica (excluida del MVP).
- **[v+]** Números de teléfono ni enlace de WhatsApp mientras `siteConfig.whatsapp` sea null (requiere aprobación expresa del propietario).
- **[v+]** Nombres, logos o datos identificables de empresas cliente (ADR-13).

Cada página declara su idioma mediante el atributo `lang`, y el formulario se presenta en el idioma seleccionado (`/es/` y `/en/`), sin textos residuales del otro idioma.

---

## 5. Consentimiento y evidencia de la autorización del titular

Corrección incorporada (ítem 2): se define cómo se conserva la evidencia de la autorización, sin recopilar datos adicionales innecesarios.

### 5.1 Consentimiento previo, informado y expreso

El titular debe marcar explícitamente la casilla de consentimiento antes de enviar el formulario. La casilla estará vinculada a la política de tratamiento de datos previamente revisada y aprobada (precisión 1 de ARQUITECTURA.md). El formulario informará el propósito del tratamiento y enlazará la política de privacidad correspondiente, conforme a la normativa colombiana aplicable, incluida la Ley 1581 de 2012.

La casilla de consentimiento no se utilizará como medida de protección antispam (ver sección 8).

### 5.2 Evidencia de la autorización

Para cada envío válido del formulario, se conservará como evidencia de la autorización, al menos:

- Fecha y hora del envío.
- Los datos mínimos enviados por el titular (nombre, correo, asunto, mensaje).
- Constancia de que la casilla de consentimiento estaba marcada al momento del envío.

No se recopilarán datos adicionales solo para generar evidencia (por ejemplo, direcciones IP, agentes de usuario, huellas del dispositivo) salvo que el proveedor seleccionado los incorpore obligatoriamente y su tratamiento esté justificado, documentado y aprobado. Si el proveedor los registra automáticamente, se evaluará su necesidad y se documentará su destino y retención.

La evidencia se conservará de forma vinculada al mensaje correspondiente, durante el plazo de retención definido (sección 7), y se eliminará o anonimizará al vencimiento de ese plazo.

---

## 6. Proveedores externos, evaluación previa y transferencias internacionales

Corrección incorporada (ítem 3): se incluye evaluación previa del proveedor antes de activar el formulario.

### 6.1 Evaluación previa obligatoria

Antes de seleccionar y activar cualquier proveedor externo que intervenga en el tratamiento (servicio de formularios, correo, hosting con acceso a mensajes, etc.), se evaluará y documentará al menos:

1. **Condiciones de privacidad:** políticas de privacidad del proveedor, cómo trata los datos, para qué fines y con quién los comparte.
2. **Ubicación del tratamiento:** país o países donde se almacenan y procesan los datos.
3. **Retención y eliminación:** plazos de conservación del proveedor y mecanismos para solicitar eliminación de los datos.
4. **Seguridad:** medidas técnicas y organizativas del proveedor (cifrado en tránsito y en reposo, control de acceso, notificación de incidentes).
5. **Transferencias internacionales:** si el tratamiento ocurre fuera de Colombia, se identificará la transferencia internacional de datos y se evaluará si requiere mecanismos de protección o autorización de la autoridad de protección de datos colombiana, conforme a la Ley 1581 de 2012.

### 6.2 Criterio de selección

El proveedor debe contar con nivel gratuito o alternativa estática equivalente compatible con el presupuesto máximo de la etapa (COP $3.000.000) y con las restricciones de ARQUITECTURA.md (no servicios pagos sin aprobación expresa). No se contratarán suscripciones, licencias o servicios pagos sin aprobación expresa del propietario.

### 6.3 Cláusulas e instrucciones

Cuando exista un encargado, se dejará constancia por escrito (o se conservará evidencia de los términos aceptados) de las instrucciones del responsable, el alcance del tratamiento por parte del encargado y las obligaciones de seguridad, confidencialidad, retención y eliminación.

---

## 7. Retención y eliminación de los datos del formulario

Corrección incorporada (ítem 4): el plazo de conservación debe definirse y documentarse antes de activar el formulario.

### 7.1 Plazo definido antes de activar

El plazo de conservación de los mensajes del formulario (y de la evidencia de consentimiento asociada) se definirá y documentará por escrito **antes de activar el formulario de contacto**. No se dejará únicamente a una revisión periódica de la bandeja de correo.

### 7.2 Eliminación o anonimización

Al vencer el plazo de retención, los mensajes se eliminarán o anonimizarán. El titular podrá ejercer sus derechos de consulta, corrección, supresión y revocación de la autorización conforme a la Ley 1581 de 2012, mediante el canal de contacto publicado.

### 7.3 Registro del plazo

Se registrará en este documento o en la tarea de ClickUp asociada:

- Plazo de retención (días/meses).
- Mecanismo de eliminación.
- Responsable de ejecutar la eliminación.
- Fecha de próxima revisión del plazo.

---

## 8. Protección antispam

Corrección incorporada (ítem 5): se retira la casilla de consentimiento como medida antispam.

### 8.1 Medidas no basadas en el consentimiento

La casilla de consentimiento tiene un único propósito: registrar la autorización del titular para el tratamiento de sus datos. No se utilizará como filtro antispam ni como requisito distinto al consentimiento informado.

### 8.2 Controles a evaluar

Se evaluarán, sin asumir servicios pagos:

- **Honeypot:** campo oculto del formulario que los usuarios humanos no completan pero los bots sí; si se rellena, el envío se descarta.
- **Controles del proveedor de formularios:** capacidades nativas de filtrado de spam incluidas en el nivel gratuito o alternativa estática.
- **Validación de entradas:** campos requeridos, formato de correo, longitud mínima/máxima (RF-11).

Si un control antispam requiere servicio pago o datos adicionales innecesarios, se descartará o se buscará una alternativa gratuita compatible con el alcance aprobado.

---

## 9. Secretos, variables de entorno y código de frontend

Corrección incorporada (ítem 6): se aclara la naturaleza pública del código entregado al navegador y las condiciones para el uso de secretos.

### 9.1 Código público

Cualquier variable, valor o configuración incorporada al código JavaScript o HTML generado para el navegador es pública y puede ser inspeccionada por cualquier usuario. No se incluirán claves privadas, secretos, tokens de acceso ni credenciales en el frontend del sitio estático.

### 9.2 Uso de secretos por parte del proveedor

Si el proveedor de formularios o cualquier servicio externo exige un secreto (clave API, token, etc.) para funcionar:

- El secreto no residirá en el código JavaScript ni en el HTML entregado al navegador.
- Deberá existir un mecanismo seguro compatible con la arquitectura aprobada (sitio estático, sin backend propio) para manejar dicho secreto.
- Si no existe un mecanismo seguro compatible, se descartará esa integración y se buscará una alternativa que no requiera exponer secretos en el frontend.

### 9.3 Variables de entorno

Las variables de entorno se reservarán para entornos de construcción y despliegue controlados, nunca para valores entregados al navegador sin revisión de exposición.

---

## 10. Cabeceras de seguridad

Corrección incorporada (ítem 7): definición y prueba diferidas hasta seleccionar hosting y servicios externos.

La Política de Seguridad de Contenido (CSP) y las demás cabeceras de seguridad (por ejemplo, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) se definirán y probarán **después de seleccionar el hosting estático y los servicios externos**, una vez conocidos sus requisitos y capacidades. No se configurarán cabeceras de forma prematura ni se asumirá compatibilidad con proveedores no seleccionados.

---

## 11. Copias de seguridad y respaldo

Corrección incorporada (ítem 8): se diferencia el historial Git de una copia independiente del repositorio, y se documenta la política propia para los mensajes del formulario.

### 11.1 Código y contenido del sitio

El historial de Git del repositorio no es, por sí mismo, una copia de seguridad independiente del repositorio. Se mantendrá al menos una copia independiente (respaldo) del repositorio fuera de la rama principal de trabajo, conforme al flujo de ramas aprobado y al control de versiones en GitHub.

### 11.2 Mensajes del formulario

Los mensajes recibidos a través del formulario de contacto requieren una política de respaldo y retención propia, distinta de la del código:

- Se definirá dónde se almacenan los mensajes (bandeja de correo, servicio de formularios, ambos).
- Se definirá si se realizan copias de seguridad de los mensajes y con qué frecuencia.
- Se definirá el plazo de retención (sección 7) y el mecanismo de eliminación.
- El propietario será responsable de revisar y aprobar esta política antes de activar el formulario.

---

## 12. Alcance legal y limitaciones

Corrección incorporada (ítem 9): no se afirma que esta propuesta garantice por sí sola el cumplimiento de la Ley 1581 de 2012.

Este documento es una estrategia de seguridad y privacidad para el MVP. No garantiza, por sí sola, el cumplimiento de la Ley 1581 de 2012 ni de ninguna otra norma aplicable. La política de tratamiento de datos deberá elaborarse, revisarse y aprobarse por separado, y deberá revisarse frente a la operación real del sitio y los proveedores finalmente seleccionados.

El formulario de contacto no se activará hasta que:

1. Exista una política de tratamiento de datos revisada y aprobada.
2. Exista un enlace válido a dicha política (`privacyPolicyUrl` en `siteConfig`).
3. Se haya definido y documentado el plazo de retención (sección 7).
4. Se haya evaluado el proveedor externo, si lo hay (sección 6).
5. El propietario otorgue aprobación expresa para activar el formulario.

---

## 13. Seguridad del sitio estático (medidas base)

Dentro del alcance aprobado, se aplicarán las siguientes medidas razonables:

- **HTTPS:** en el entorno de alojamiento seleccionado (GitHub Pages, Netlify o Vercel, según se apruebe).
- **Validación de entradas:** en el formulario de contacto (campos requeridos, formato de correo, longitudes mínimas/máximas), conforme a RF-11.
- **Protección razonable contra spam:** conforme a la sección 8, sin servicios pagos asumidos.
- **Exposición mínima de datos personales:** solo los datos necesarios, sin datos sensibles ni confidenciales.
- **No secretos en el frontend:** conforme a la sección 9.
- **Sin analítica:** excluida del MVP (precisión 3 de ARQUITECTURA.md).


### 13.1 Medidas añadidas en v1.2 [v+]

- **Fuentes y recursos de terceros:** alojar Inter en el propio sitio. Cargarla desde Google Fonts envía la IP del visitante a un tercero y añade una dependencia de red; el propio Home actual la declara en su CSP.
- **CSP incrustada en `<meta>`:** el Home actual incluye una `Content-Security-Policy` en el HTML. Es válida como medida provisional, pero §10 establece que las cabeceras se definen tras elegir hosting; al hacerlo se unificará (una sola política, sin `unsafe-inline` si es posible) y se probará con el formulario activo.
- **Estado del formulario en producción:** mientras `formEnabled` sea false, el sitio publicado **no muestra mensajes de éxito simulados** a los visitantes (inducirían a creer que el mensaje se envió). Se muestran los canales directos aprobados (correo, LinkedIn, agenda). Los mensajes simulados se usan solo en entorno de pruebas (F1_ESTRATEGIA_PRUEBAS §4.1).
- **Editor de contenido (ADR-11), si se aprueba:** `/admin/` fuera del sitemap y con `noindex`; acceso solo con cuenta del propietario y verificación en dos pasos; sin secretos en el repositorio.
- **Imágenes:** quitar metadatos EXIF (ubicación) de la foto de perfil antes de publicar.

---

## 14. Trazabilidad con SPEC.md, ARQUITECTURA.md y MODELO_CONTENIDO.md

Corrección incorporada (ítem 10): se conservan las referencias sin modificar los documentos de referencia.

Este documento se apoya en, y es coherente con:

| Documento | Versión | Qué aporta a esta estrategia |
|-----------|---------|------------------------------|
| SPEC.md | 1.2 | Requisitos RF-10, RF-11 (formulario con validación y comunicación de resultado), requisitos no funcionales de seguridad y privacidad, presupuesto máximo de la etapa, restricciones del MVP. |
| ARQUITECTURA.md | 1.0 | Arquitectura aprobada: sitio estático, Astro, hosting gratuito, formulario con nivel gratuito, precisión 1 (consentimiento vinculado a política de tratamiento), precisión 2 (hosting y proveedor de formularios pendientes), precisión 3 (analítica excluida), restricciones (no CMS, backend, CRM, auth, panel admin, servicios pagos sin aprobación). |
| MODELO_CONTENIDO.md | 1.1 | Entidad `contacto` (campos, consentimiento, `privacyPolicyUrl`), regla de activación del formulario, entidad `siteConfig` (`privacyPolicyUrl`, `linkedInUrl`), validación V8 (`privacyPolicyUrl` válido antes de activar), válida V9 (casilla de consentimiento vinculada), supuestos 3 y 4 (política pendiente, proveedores pendientes). |

**No se modifican SPEC.md, ARQUITECTURA.md ni MODELO_CONTENIDO.md con este documento.** Cualquier cambio en esos documentos requerirá su propia evaluación y aprobación.

---

## 15. Decisiones pendientes y aprobaciones requeridas

Las siguientes decisiones quedan pendiente de sus respectivas actividades de evaluación y aprobación, y no están autorizadas por este documento:

1. Selección definitiva del proveedor de hosting estático.
2. Selección definitiva del proveedor de formularios (y evaluación previa de privacidad, sección 6).
3. Definición y documentación del plazo de retención de los mensajes del formulario (sección 7).
4. Elaboración, revisión y aprobación de la política de tratamiento de datos y su enlace (`privacyPolicyUrl`).
5. Definición de la política de respaldo de los mensajes del formulario (sección 11.2).
6. Definición y prueba de las cabeceras de seguridad tras seleccionar hosting y servicios (sección 10).
7. Contratación de cualquier servicio pago, suscripción o licencia.
8. Inclusión de analítica (requiere aprobación expresa posterior).

Cada una deberá documentarse y aprobarse antes de implementarse, sin modificar alcance, presupuesto ni estimaciones aprobadas.

---

## 16. Resumen de correcciones incorporadas (v1.0 → v1.1)

| # | Corrección | Sección donde se aplica |
|---|------------|-------------------------|
| 1 | Diferenciar responsable (Raúl Oidor) de encargado externo; no afirmar ausencia de terceros si intervienen proveedores. | 3 |
| 2 | Definir conservación de evidencia de consentimiento sin datos adicionales innecesarios. | 5.2 |
| 3 | Evaluación previa de proveedor externo: privacidad, ubicación, retención, eliminación, seguridad, transferencias internacionales. | 6 |
| 4 | Plazo de retención definido y documentado antes de activar el formulario; no solo revisión de bandeja de correo. | 7 |
| 5 | Retirar casilla de consentimiento como medida antispam; evaluar honeypot y controles del proveedor sin asumir pagos. | 8 |
| 6 | Variables en JS/HTML son públicas; no secretos en frontend; si el proveedor exige secreto, mecanismo seguro compatible o se descarta la integración. | 9 |
| 7 | CSP y cabeceras de seguridad se definen y prueban tras seleccionar hosting y servicios externos. | 10 |
| 8 | Diferenciar historial Git de copia independiente del repositorio; mensajes del formulario requieren política de respaldo y retención propia. | 11 |
| 9 | No afirmar que esta propuesta garantiza por sí sola el cumplimiento de la Ley 1581 de 2012; revisar política frente a operación real y proveedores seleccionados. | 12 |
| 10 | Conservar referencias a SPEC.md, ARQUITECTURA.md y MODELO_CONTENIDO.md sin modificarlos. | 14 |

---

## Resumen de la operación

| Concepto | Valor |
|----------|-------|
| Tarea | F1 — Estrategia de Seguridad y Privacidad |
| ClickUp | 86bd9azmg (arquitectura) / alineada con 86bd9azmh (modelo de contenido) |
| Versión del documento | 1.1 |
| Ruta objetivo | /Users/mauriciooidor/Documents/web-raul-oidor/docs/F1_SEGURIDAD_PRIVACIDAD.md |
| Código escrito | Ninguno |
| Dependencias instaladas | Ninguna |
| Servicios contratados | Ninguno |
| Otros documentos modificados | Ninguno (SPEC.md, ARQUITECTURA.md, MODELO_CONTENIDO.md se conservan sin cambios) |
| Estado | Documento completo v1.1 listo para revisión del propietario; permanece en Plan mode, sin iniciar implementación |

---

**Fin de F1 — Estrategia de Seguridad y Privacidad v1.1**
