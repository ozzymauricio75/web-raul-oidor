# Formulario de contacto → n8n (guía de activación)

Estado: **el sitio sigue con el envío apagado** (`formEnabled:false`). Esta guía deja el flujo listo para importarlo y probarlo; se enciende solo cuando la política de privacidad esté revisada por un abogado.

Archivos: `docs/n8n/flujo-contacto-rmoidor.json` (flujo para importar) y `docs/n8n/validar.js` (el mismo código del nodo de validación, para revisarlo).

## 1. Qué hace el flujo
Webhook (POST) → valida en el servidor → si es válido: guarda en Google Sheets → te avisa por Gmail → responde `{ok:true}`. Si el campo trampa viene lleno responde 200 sin guardar nada (el bot cree que funcionó). Si no es válido responde 400.

Validaciones del servidor (no se confía en el navegador): nombre, correo con formato y mensaje obligatorios; `consentimiento` debe ser exactamente `true`; campo trampa vacío; mínimo 3 s entre cargar y enviar; fecha del envío dentro de ±24 h; límites de 100/254/120/3000 caracteres; se neutralizan celdas que empiecen por `=`, `+`, `-` o `@` (inyección de fórmulas en Sheets).

## 2. Preparar Google Sheets
1. Crea una hoja de cálculo (por ejemplo "Contactos web rmoidor") con una pestaña llamada **Contactos**.
2. En la fila 1 escribe estos encabezados, exactamente así y en minúsculas:
   `fecha | idioma | nombre | correo | empresa | tipo | mensaje | consentimiento | version_politica | origen`
3. Copia el ID de la hoja (el texto largo entre `/d/` y `/edit` en la URL).

## 3. Importar y configurar en n8n
1. n8n → Workflows → ⋯ → **Import from file** → `flujo-contacto-rmoidor.json`.
2. Nodo **Registrar en Google Sheets**: elige tu credencial de Google, pega el ID de la hoja (reemplaza `REEMPLAZAR_POR_EL_ID_DE_LA_HOJA`) y confirma la pestaña "Contactos".
3. Nodo **Aviso por correo**: elige tu credencial de Gmail.
4. Nodo **Webhook contacto**: la ruta ya trae un identificador aleatorio (`contacto-68631e8c987f83c6ab2c0a81`). Ahí también está la lista de orígenes permitidos (CORS): `https://rmoidor.com` y la dirección temporal de Netlify. Quita la temporal al terminar.
5. Prueba con "Listen for test event" y la URL de prueba, y luego **activa** el flujo (interruptor Active). La URL de producción será:
   `https://n8n-n8n.sxubas.easypanel.host/webhook/contacto-68631e8c987f83c6ab2c0a81`

Prueba rápida desde terminal (debe responder `{"ok":true}` y aparecer una fila nueva en la hoja y un correo):
```bash
curl -s -X POST "https://n8n-n8n.sxubas.easypanel.host/webhook/contacto-68631e8c987f83c6ab2c0a81" \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Prueba","correo":"prueba@ejemplo.co","empresa":"","tipo":"Otro","mensaje":"Mensaje de prueba","consentimiento":true,"idioma":"es","sitio_web":"","ts":1,"enviado":1}'
```
Con `ts` y `enviado` en 1 el servidor lo rechaza (fecha fuera de rango): es una buena prueba de que la validación funciona. Para una prueba válida usa la fecha actual en milisegundos en ambos campos con 5 s de diferencia.

## 4. Encender el formulario en el sitio (hecho en la v11, 2026-12-28)
1. `src/data/site.json`: `"formEndpoint": "https://n8n-n8n.sxubas.easypanel.host/webhook/contacto-68631e8c987f83c6ab2c0a81"` y `"formEnabled": true`.
2. `public/_headers`: en la línea del CSP agrega `https://n8n-n8n.sxubas.easypanel.host` a `connect-src` (sin esto el navegador bloquea el envío).
3. Commit → push → Netlify despliega. Prueba un envío real en `/es/contacto/` y en `/en/contact/`.

## 5. Notas de seguridad y datos personales
- La dirección del webhook es visible en el navegador (es inevitable); por eso la validación vive en n8n y la ruta es aleatoria. Si recibes spam, cámbiala (nueva ruta + `site.json`).
- Exige HTTPS en tu n8n (EasyPanel ya lo sirve así). No pegues credenciales ni el ID de la hoja en el repositorio.
- La hoja contiene datos personales: compártela solo contigo, y define con el abogado cuánto tiempo se conservan y cómo se atienden solicitudes de eliminación. `version_politica` queda en cada fila como evidencia del texto aceptado; actualízalo en el nodo de validación cuando el abogado apruebe la política.
- El límite de 3 envíos por hora del sitio es solo comodidad; para un límite real usa una regla en n8n o Cloudflare si hace falta.

## Nota (corrección del nodo de Sheets)
La primera versión del flujo usaba mapeo automático y n8n respondía "At least one value has to be added under 'Values to Send'". Ahora el nodo trae cada columna mapeada de forma explícita (`Map Each Column Manually`). Si ya importaste la versión anterior, borra ese flujo e importa el archivo nuevo, o abre el nodo "Registrar en Google Sheets" y mapea las 10 columnas a mano.
