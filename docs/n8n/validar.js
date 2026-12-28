// Validación del servidor para el formulario de contacto de rmoidor.com
// Contrato del sitio: nombre, correo, empresa, tipo, mensaje, consentimiento(true),
// idioma, sitio_web (debe venir vacío), ts (carga del formulario), enviado (envío)
const input = $input.first().json;
const b = (input.body && typeof input.body === 'object') ? input.body : {};
const s = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const nombre = s(b.nombre, 100);
const correo = s(b.correo, 254).toLowerCase();
const empresa = s(b.empresa, 120);
const tipo = s(b.tipo, 120);
const mensaje = s(b.mensaje, 3000);
const idioma = s(b.idioma, 5).toLowerCase().startsWith('en') ? 'en' : 'es';
const origen = s((input.headers || {}).origin, 100);

// Campo trampa: si trae contenido es un bot. Se responde 200 sin guardar nada.
if (typeof b.sitio_web === 'string' && b.sitio_web.trim() !== '') {
  return [{ json: { status: 'spam' } }];
}

const ahora = Date.now();
const ts = Number(b.ts), enviado = Number(b.enviado);
const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo);
const tiemposOk = Number.isFinite(ts) && Number.isFinite(enviado)
  && (enviado - ts) >= 3000                 // mínimo 3 s desde que cargó el formulario
  && Math.abs(ahora - enviado) < 24 * 3600 * 1000; // el envío no puede ser de otro día
const valido = nombre !== '' && emailOk && mensaje !== '' && b.consentimiento === true && tiemposOk;
if (!valido) {
  return [{ json: { status: 'invalid' } }];
}

// Evita inyección de fórmulas en Google Sheets (=, +, -, @ al inicio de la celda)
const safe = (v) => (/^[=+\-@\t\r]/.test(v) ? "'" + v : v);
const fecha = new Date(ahora).toLocaleString('sv-SE', { timeZone: 'America/Bogota' });
const linea = (v) => v.replace(/[\r\n]+/g, ' ');

return [{ json: {
  status: 'ok',
  // Columnas de la hoja (los encabezados deben llamarse exactamente así)
  fecha: fecha,
  idioma: idioma,
  nombre: safe(nombre),
  correo: safe(correo),
  empresa: safe(empresa),
  tipo: safe(tipo),
  mensaje: safe(mensaje),
  consentimiento: 'Sí',
  version_politica: 'borrador-2026-12',
  origen: safe(origen),
  // Datos para el correo de aviso (no son columnas de la hoja)
  _asunto: 'Nuevo contacto web: ' + linea(nombre).slice(0, 60),
  _cuerpo: 'Nuevo mensaje desde rmoidor.com\n\n'
    + 'Fecha: ' + fecha + ' (Bogotá)\n'
    + 'Idioma: ' + idioma + '\n'
    + 'Nombre: ' + linea(nombre) + '\n'
    + 'Correo: ' + correo + '\n'
    + 'Empresa: ' + linea(empresa) + '\n'
    + 'Tipo de consulta: ' + linea(tipo) + '\n\n'
    + 'Mensaje:\n' + mensaje + '\n\n'
    + 'Consentimiento de privacidad: Sí'
} }];
