/* Galapagos Experience - carrega o conteudo editado (textos, imagens, link do botao) */
(function(){
var SB='https://tgfblejuizlvyyhozjkx.supabase.co',K='sb_publishable_FNnmNqiN7x6U2p_QAiRe9Q_d9T7vMr9';
var OK_TAGS={B:1,I:1,EM:1,STRONG:1,BR:1,SPAN:1,U:1,SMALL:1,SUP:1,SUB:1};
function clean(html){
  var d=document.createElement('div');d.innerHTML=String(html==null?'':html);
  (function walk(n){
    Array.prototype.slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3)return;
      if(c.nodeType!==1){n.removeChild(c);return}
      walk(c);
      if(!OK_TAGS[c.tagName]){
        while(c.firstChild)n.insertBefore(c.firstChild,c);
        n.removeChild(c);return;
      }
      Array.prototype.slice.call(c.attributes).forEach(function(a){
        var okc=a.name==='class'&&/^[a-z0-9_ -]{1,40}$/i.test(a.value);var okd=a.name==='data-to'&&c.tagName==='SPAN'&&/^[0-9]{1,7}$/.test(a.value);if(!okc&&!okd)c.removeAttribute(a.name);
      });
    });
  })(d);
  return d.innerHTML;
}
function safeUrl(u){u=String(u||'').trim();return(/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(u))?u:''}
function safeImg(u){u=String(u||'');return /^https:\/\/[a-z0-9.-]+\.supabase\.co\/storage\/v1\/object\/public\/site-media\//i.test(u)?u:''}
function apply(c){
  if(!c)return;
  var t=c.texts||{},im=c.images||{},ln=c.links||{};
  Object.keys(t).forEach(function(id){
    var el=document.querySelector('[data-edit="'+id+'"]');if(!el)return;
    if(el.__orig===undefined)el.__orig=el.innerHTML;
    var h=clean(t[id]);if(el.innerHTML!==h)el.innerHTML=h;
  });
  Object.keys(im).forEach(function(id){
    var u=safeImg(im[id]);if(!u)return;
    document.querySelectorAll('[data-img="'+id+'"]').forEach(function(el){
      if(el.__origSrc===undefined)el.__origSrc=el.getAttribute('src');
      if(el.getAttribute('src')!==u){el.removeAttribute('srcset');el.setAttribute('src',u)}
    });
  });
  document.querySelectorAll('[data-edit]').forEach(function(el){if(el.__orig!==undefined&&!(el.getAttribute('data-edit') in t)){el.innerHTML=el.__orig}});
  document.querySelectorAll('[data-img]').forEach(function(el){if(el.__origSrc!==undefined&&!(el.getAttribute('data-img') in im)){el.setAttribute('src',el.__origSrc)}});
  if(ln.cta){
    var u2=safeUrl(ln.cta);
    document.querySelectorAll('[data-link="cta"]').forEach(function(a){
      if(a.__origHref===undefined)a.__origHref=a.getAttribute('href');
      if(!u2){if(a.__origHref!==undefined){a.setAttribute('href',a.__origHref);a.removeAttribute('target')}return}
      a.setAttribute('href',u2);
      if(u2.charAt(0)!=='#'){a.setAttribute('target','_blank');a.setAttribute('rel','noopener')}
    });
  }
}
var cached=null;
try{cached=JSON.parse(localStorage.getItem('gx-content')||'null')}catch(e){}
if(cached)apply(cached);
var GX=window.GX={clean:clean,apply:apply,safeUrl:safeUrl,content:cached||{}};
GX.ready=fetch(SB+'/rest/v1/site_content?key=eq.main&select=value',{headers:{apikey:K}})
  .then(function(r){return r.json()})
  .then(function(rows){
    var c=(rows&&rows[0]&&rows[0].value)||{};
    GX.content=c;
    var s=JSON.stringify(c);
    if(s!==JSON.stringify(cached)){apply(c)}
    try{localStorage.setItem('gx-content',s)}catch(e){}
    return c;
  }).catch(function(){return GX.content});
})();
