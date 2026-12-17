/* Aplica o conteudo de content.js na pagina. Nao precisa editar este arquivo. */
(function(){
var c=window.GE_CONTEUDO||{},t=c.textos||{},im=c.imagens||{},ln=c.links||{};
var OK={B:1,I:1,EM:1,STRONG:1,BR:1,SPAN:1,U:1,SMALL:1,SUP:1,SUB:1};
function limpa(html){var d=document.createElement('div');d.innerHTML=String(html==null?'':html);
 (function w(n){[].slice.call(n.childNodes).forEach(function(k){if(k.nodeType===3)return;if(k.nodeType!==1){n.removeChild(k);return}w(k);
  if(!OK[k.tagName]){while(k.firstChild)n.insertBefore(k.firstChild,k);n.removeChild(k);return}
  [].slice.call(k.attributes).forEach(function(a){var okc=a.name==='class'&&/^[a-z0-9_ -]{1,40}$/i.test(a.value),okd=a.name==='data-to'&&/^[0-9]{1,7}$/.test(a.value);if(!okc&&!okd)k.removeAttribute(a.name)})})})(d);
 return d.innerHTML}
Object.keys(t).forEach(function(id){var el=document.querySelector('[data-edit="'+id+'"]');if(!el)return;var h=limpa(t[id]);if(el.innerHTML!==h)el.innerHTML=h});
Object.keys(im).forEach(function(id){var u=String(im[id]||'');if(!/^(img\/|https:\/\/)[^"'<>\s]+$/i.test(u))return;
 [].forEach.call(document.querySelectorAll('[data-img="'+id+'"]'),function(el){if(el.getAttribute('src')!==u){el.removeAttribute('srcset');el.setAttribute('src',u)}})});
var u=String(ln.cta||'').trim();
if(/^(https?:\/\/|mailto:|tel:|#)/i.test(u)){[].forEach.call(document.querySelectorAll('[data-link="cta"]'),function(a){a.setAttribute('href',u);if(u.charAt(0)!=='#'){a.setAttribute('target','_blank');a.setAttribute('rel','noopener')}})}
})();
