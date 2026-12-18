// Ajusta cada línea al ancho exacto del diseño (compensa diferencias de fuente)
function fit(){
  const mobile = matchMedia('(max-width:700px)').matches;
  const u = Math.min(document.documentElement.clientWidth,1440)/1024;
  document.documentElement.style.setProperty('--u', u+'px');
  document.querySelectorAll('[data-w]').forEach(el=>{
    el.style.letterSpacing='';
    if(mobile) return;
    const n = el.textContent.length, w = el.getBoundingClientRect().width;
    el.style.letterSpacing = ((el.dataset.w*u - w)/n)+'px';
  });
}
document.fonts.ready.then(fit);
addEventListener('resize',fit);
