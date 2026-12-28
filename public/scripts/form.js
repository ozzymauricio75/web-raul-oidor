(function(){
  var f=document.querySelector('form.cform'); if(!f) return;
  var B=document.body, M={}; try{M=JSON.parse(document.getElementById('form-msg').textContent)||{}}catch(e){}
  var m=document.createElement('p'); m.setAttribute('role','status'); m.setAttribute('aria-live','polite'); m.className='note'; m.style.fontWeight='600'; f.appendChild(m);
  var t0=Date.now(), KEY='cf_sent', MAX=3, WIN=3600000;
  var okc=f.querySelector('#ok'), sb=f.querySelector('button[type=submit]');
  var req=[].slice.call(f.querySelectorAll('[required]:not(#ok)'));
  var hint=document.createElement('p'); hint.id='sbhint'; hint.className='sbhint'; hint.textContent=M.hint_incomplete||''; sb.insertAdjacentElement('afterend',hint); sb.setAttribute('aria-describedby','sbhint');
  req.forEach(function(i){var l=f.querySelector('label[for="'+i.id+'"]'); if(l) l.classList.add('req')});
  function fieldOk(i){var v=i.value.trim(); return !!v&&(i.type!=='email'||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))}
  function allOk(){return req.every(fieldOk)&&okc.checked}
  var was=null;
  function sync(){
    var ok=allOk(); sb.disabled=!ok; sb.setAttribute('aria-disabled',String(!ok)); hint.hidden=ok;
    if(was===false&&ok){sb.classList.remove('pop'); void sb.offsetWidth; sb.classList.add('pop')}
    was=ok;
  }
  req.forEach(function(i){
    i.addEventListener('input',sync);
    i.addEventListener('blur',function(){ if(i.value.trim()) i.setAttribute('aria-invalid',String(!fieldOk(i))) });
    i.addEventListener('input',function(){ if(i.getAttribute('aria-invalid')==='true'&&fieldOk(i)) i.removeAttribute('aria-invalid') });
  });
  okc.addEventListener('change',sync); sync();
  var ts=f.querySelector('#ts'); if(ts) ts.value=String(t0);
  function recent(){try{var a=JSON.parse(localStorage.getItem(KEY)||'[]');return a.filter(function(x){return Date.now()-x<WIN})}catch(e){return[]}}
  function mark(){try{var a=recent();a.push(Date.now());localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
  function say(k){m.textContent=M[k]||k}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(f.querySelector('#web').value){say('ok');return}                 // honeypot: fingir éxito, no enviar
    var bad=[].filter.call(f.querySelectorAll('[required]:not(#ok)'),function(i){return !i.value.trim()||(i.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value))});
    if(bad.length){bad[0].focus();say('err_required');return}
    var ok=f.querySelector('#ok'); if(!ok.checked){ok.focus();say('err_consent');return}
    if(Date.now()-t0<3000){say('err_fast');return}
    if(recent().length>=MAX){say('err_rate');return}
    var ep=B.dataset.formEndpoint;
    if(B.dataset.formEnabled!=='true'||!ep){say('err_disabled');return}
    var btn=sb; btn.disabled=true;
    var d={nombre:f.querySelector('#n').value.trim(),correo:f.querySelector('#e').value.trim(),empresa:f.querySelector('#c').value.trim(),tipo:f.querySelector('#t').value,mensaje:f.querySelector('#m').value.trim(),consentimiento:true,idioma:document.documentElement.lang,sitio_web:'',ts:Number(f.ts.value),enviado:Date.now()};
    var c=new AbortController(), to=setTimeout(function(){c.abort()},15000);
    fetch(ep,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),signal:c.signal})
      .then(function(r){if(!r.ok)throw 0;mark();f.reset();f.ts.value=String(Date.now());t0=Date.now();sync();say('ok')})
      .catch(function(){say('err_send')})
      .finally(function(){clearTimeout(to);sync()});
  });
})();
