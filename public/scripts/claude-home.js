// Ajusta cada línea al ancho exacto del diseño (compensa diferencias de fuente)
function fit(){
  const mobile = matchMedia('(max-width:1023px)').matches;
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

// Menú hamburguesa móvil
(function(){
  const btn = document.querySelector('.mobile-menu-btn');
  const closeBtn = document.querySelector('.mobile-menu-close');
  const nav = document.querySelector('.hero nav');
  if(!btn || !nav) return;
  function closeMenu(){
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded','false');
    document.body.classList.remove('menu-open');
  }
  function openMenu(){
    nav.classList.add('open');
    btn.setAttribute('aria-expanded','true');
    document.body.classList.add('menu-open');
  }
  btn.addEventListener('click',()=>{
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if(isOpen){
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  });
  closeBtn.addEventListener('click',closeMenu);
  nav.querySelectorAll('a').forEach(link=>{
    link.addEventListener('click',closeMenu);
  });
  // Cerrar al tocar fuera del panel (fondo oscurecido o resto de la página)
  document.addEventListener('click',(e)=>{
    if(!nav.classList.contains('open')) return;
    if(nav.contains(e.target) || btn.contains(e.target)) return;
    closeMenu();
  });
  document.addEventListener('keydown',(e)=>{
    if(e.key === 'Escape' && nav.classList.contains('open')){
      closeMenu();
      btn.focus({preventScroll:true});
    }
  });
})();
