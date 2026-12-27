
// Ajusta cada línea al ancho exacto del diseño (compensa diferencias de fuente)
function fit(){
  const mobile = matchMedia('(max-width:900px)').matches;
  const u = Math.min(document.documentElement.clientWidth,1440)/1024;
  document.documentElement.style.setProperty('--u', (mobile?1:u)+'px');
  document.querySelectorAll('[data-w]').forEach(el=>{
    el.style.letterSpacing='';
    if(mobile) return;
    const n = el.textContent.length, w = el.getBoundingClientRect().width;
    el.style.letterSpacing = ((el.dataset.w*u - w)/n)+'px';
  });
}
document.fonts.ready.then(fit);
addEventListener('resize',fit);

(function(){var h=document.querySelector('header'),b=h.querySelector('.burger'),x=h.querySelector('.mclose'),s=h.querySelector('.scrim');function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');document.documentElement.classList.toggle('noscroll',o);setTimeout(function(){(o?x:b).focus()},o?80:0)}b.addEventListener('click',function(){set(!h.classList.contains('open'))});x.addEventListener('click',function(){set(false)});s.addEventListener('click',function(){set(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('open'))set(false)});h.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){set(false)})});matchMedia('(min-width:901px)').addEventListener('change',function(e){if(e.matches&&h.classList.contains('open'))set(false)})})();
