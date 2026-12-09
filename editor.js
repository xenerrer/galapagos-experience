/* Galapagos Experience - editor (pagina /editar) */
(function(){
var SB='https://tgfblejuizlvyyhozjkx.supabase.co',FN=SB+'/functions/v1/publish',K='sb_publishable_FNnmNqiN7x6U2p_QAiRe9Q_d9T7vMr9';
var pw=sessionStorage.getItem('gx-pw')||'',content={texts:{},images:{},links:{}},dirty=false,started=false;
function $(s,r){return(r||document).querySelector(s)}
function call(action,extra){
  return fetch(FN,{method:'POST',headers:{'content-type':'application/json',apikey:K,authorization:'Bearer '+K},
    body:JSON.stringify(Object.assign({action:action,password:pw},extra||{}))})
  .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||'erro');return j})});
}
function toast(msg,ms){var t=$('#gx-toast');t.innerHTML=msg;t.classList.add('show');clearTimeout(toast._t);if(ms!==0)toast._t=setTimeout(function(){t.classList.remove('show')},ms||3500)}
function el(tag,attrs,html){var e=document.createElement(tag);for(var k in attrs||{})e.setAttribute(k,attrs[k]);if(html!=null)e.innerHTML=html;return e}

/* ----- interface ----- */
document.body.classList.add('edit-mode');
var gate=el('div',{id:'gx-gate'},'<form><h1>Editar a página</h1><p>Digite a senha de edição para alterar textos, imagens, logos e o link do botão.</p><input type="password" id="gx-pw" placeholder="Senha" autocomplete="current-password"><div class="gx-err"></div><button class="gx-btn gx-pub" type="submit">Entrar</button></form>');
var bar=el('div',{id:'gx-bar'},'<div class="gx-t"><b>Modo edição</b><small>Clique em qualquer texto para editar · Ctrl+B deixa em negrito</small></div><button class="gx-btn" data-a="img">Imagens e logos</button><button class="gx-btn" data-a="link">Link do botão</button><button class="gx-btn" data-a="discard">Descartar</button><button class="gx-btn gx-pub" data-a="pub">Publicar</button>');
var panel=el('div',{id:'gx-panel'});
var toastEl=el('div',{id:'gx-toast'});
var file=el('input',{type:'file',accept:'image/png,image/jpeg,image/webp,image/svg+xml',style:'display:none'});
document.body.append(gate,bar,panel,toastEl,file);

gate.querySelector('form').addEventListener('submit',function(e){
  e.preventDefault();var v=$('#gx-pw').value.trim(),err=$('.gx-err',gate),b=$('button',gate);
  err.textContent='';b.disabled=true;b.textContent='Verificando…';pw=v;
  call('verify').then(function(){sessionStorage.setItem('gx-pw',pw);start()}).catch(function(x){err.textContent=x.message==='senha incorreta'?'Senha incorreta.':'Não foi possível entrar. Tente de novo.';b.disabled=false;b.textContent='Entrar'});
});
if(pw){call('verify').then(start).catch(function(){sessionStorage.removeItem('gx-pw');pw=''})}

/* ----- inicio ----- */
function start(){
  if(started)return;started=true;
  gate.remove();document.body.classList.add('gx-on');
  (window.GX&&GX.ready?GX.ready:Promise.resolve({})).then(function(c){
    content={texts:Object.assign({},c.texts),images:Object.assign({},c.images),links:Object.assign({},c.links)};
    setup();
  });
}
function setup(){
  document.querySelectorAll('[data-edit]').forEach(function(n){
    if(n.__orig===undefined)n.__orig=n.innerHTML;
    n.classList.add('gx-ed');n.setAttribute('contenteditable','true');n.setAttribute('spellcheck','false');
    n.addEventListener('input',function(){dirty=true});
    n.addEventListener('paste',function(e){e.preventDefault();var t=(e.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,t)});
    n.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();document.execCommand('insertLineBreak')}});
  });
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a&&!e.target.closest('#gx-bar,#gx-panel,#gx-toast'))e.preventDefault()},true);
  document.querySelectorAll('img[data-img]').forEach(function(im){im.addEventListener('dblclick',function(){pickImage(im.getAttribute('data-img'))})});
  bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a');
    if(a==='img')openImages();else if(a==='link')openLink();else if(a==='discard')discard();else if(a==='pub')publish(b)});
  window.addEventListener('beforeunload',function(e){if(dirty){e.preventDefault();e.returnValue=''}});
}

/* ----- imagens e logos ----- */
function ids(){var seen={},list=[];document.querySelectorAll('img[data-img]').forEach(function(im){var id=im.getAttribute('data-img');if(seen[id])return;seen[id]=1;list.push({id:id,src:im.getAttribute('src'),label:im.getAttribute('data-label')||id.replace(/^i-/,'')})});return list}
function openImages(){
  var list=ids();
  panel.innerHTML='<h3>Imagens e logos</h3><p class="gx-sub">Clique numa miniatura para trocar. Também dá para dar duplo clique direto na imagem da página. Fotos grandes são otimizadas automaticamente.</p><div class="gx-grid"></div>';
  var g=$('.gx-grid',panel);
  list.forEach(function(it){
    var b=el('button',{class:'gx-it',type:'button'},'<div class="gx-th" style="background-image:url(\''+it.src.replace(/'/g,'')+'\')"></div><span>'+it.label+'</span>'+(content.images[it.id]?'<span class="gx-rs" data-rs="'+it.id+'">Restaurar original</span>':''));
    b.addEventListener('click',function(e){if(e.target.getAttribute('data-rs')){e.stopPropagation();restoreImage(it.id);return}pickImage(it.id)});
    g.appendChild(b);
  });
  panel.classList.add('open');
}
function openLink(){
  var a=$('[data-link="cta"]'),cur=content.links.cta||(a&&(a.__origHref||a.getAttribute('href')))||'';
  panel.innerHTML='<h3>Link do botão</h3><p class="gx-sub">Para onde o botão "Clique para confirmar sua presença" leva. Use o endereço completo, por exemplo https://wa.me/55… ou https://forms.gle/…</p><div class="gx-link"><input id="gx-url" type="url" placeholder="https://" value="'+(cur==='#confirmar'?'':cur).replace(/"/g,'')+'"></div><p class="gx-sub" style="margin-top:12px">Deixe em branco para voltar ao padrão.</p>';
  var inp=$('#gx-url');
  inp.addEventListener('input',function(){
    var v=inp.value.trim();dirty=true;
    if(!v){delete content.links.cta;if(a){a.setAttribute('href',a.__origHref||'#confirmar')}return}
    var u=GX.safeUrl(v);if(!u){return}
    content.links.cta=u;if(a){if(a.__origHref===undefined)a.__origHref=a.getAttribute('href');a.setAttribute('href',u)}
  });
  panel.classList.add('open');setTimeout(function(){inp.focus()},200);
}
document.addEventListener('click',function(e){if(panel.classList.contains('open')&&!e.target.closest('#gx-panel,#gx-bar')&&!e.target.closest('input'))panel.classList.remove('open')});

function setImg(id,url){document.querySelectorAll('img[data-img="'+id+'"]').forEach(function(im){if(im.__origSrc===undefined)im.__origSrc=im.getAttribute('src');im.removeAttribute('srcset');im.setAttribute('src',url)})}
function restoreImage(id){document.querySelectorAll('img[data-img="'+id+'"]').forEach(function(im){if(im.__origSrc!==undefined)im.setAttribute('src',im.__origSrc)});delete content.images[id];dirty=true;openImages()}
function pickImage(id){file.value='';file.onchange=function(){var f=file.files[0];if(f)uploadImage(id,f)};file.click()}
function toB64(blob){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1])};r.onerror=rej;r.readAsDataURL(blob)})}
function shrink(f){
  if(f.type==='image/svg+xml')return Promise.resolve(f);
  return new Promise(function(res,rej){
    var img=new Image(),u=URL.createObjectURL(f);
    img.onload=function(){
      var max=2000,w=img.naturalWidth,h=img.naturalHeight,s=Math.min(1,max/Math.max(w,h));
      var c=document.createElement('canvas');c.width=Math.round(w*s);c.height=Math.round(h*s);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);
      var q=.88,type='image/webp';
      (function tryit(){c.toBlob(function(b){
        if(!b)return rej(new Error('falha ao processar a imagem'));
        if(b.size>5000000&&q>.5){q-=.15;return tryit()}
        res(b)},type,q)})();
    };
    img.onerror=function(){rej(new Error('imagem inválida'))};img.src=u;
  });
}
function uploadImage(id,f){
  toast('Enviando imagem…',0);
  shrink(f).then(function(b){return toB64(b).then(function(d){return call('upload',{mime:b.type||'image/webp',data:d})})})
  .then(function(r){setImg(id,r.url);content.images[id]=r.url;dirty=true;toast('Imagem trocada. Lembre de clicar em Publicar.');if(panel.classList.contains('open'))openImages()})
  .catch(function(e){toast('Não consegui enviar: '+e.message)});
}

/* ----- publicar / descartar ----- */
function collect(){
  var texts={};
  document.querySelectorAll('[data-edit]').forEach(function(n){
    var h=GX.clean(n.innerHTML);
    var o=GX.clean(n.__orig!==undefined?n.__orig:n.innerHTML);
    if(h!==o)texts[n.getAttribute('data-edit')]=h;
  });
  return{v:Date.now(),texts:texts,images:content.images,links:content.links};
}
function publish(btn){
  var c=collect();btn.disabled=true;btn.textContent='Publicando…';
  call('save',{content:c}).then(function(){
    dirty=false;try{localStorage.setItem('gx-content',JSON.stringify(c))}catch(e){}
    btn.disabled=false;btn.textContent='Publicar';
    toast('Publicado! A página principal já está atualizada. <a href="/" target="_blank">Ver página</a>',9000);
  }).catch(function(e){btn.disabled=false;btn.textContent='Publicar';toast('Não foi possível publicar: '+e.message)});
}
function discard(){if(!dirty||confirm('Descartar as alterações que ainda não foram publicadas?')){dirty=false;location.reload()}}
})();
