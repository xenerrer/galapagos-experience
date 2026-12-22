(function(){
  var o=document.createElement('div');o.style.cssText='position:fixed;left:6px;bottom:6px;z-index:99999;background:rgba(0,0,0,.82);color:#fff;font:11px/1.35 monospace;padding:6px 8px;border-radius:8px;pointer-events:none;white-space:pre;max-width:96vw';o.textContent='toque: avanca';document.documentElement.appendChild(o);
  var b=document.createElement('div');b.textContent='AUTO';b.style.cssText='position:fixed;right:6px;bottom:6px;z-index:99999;background:#e00;color:#fff;font:bold 15px sans-serif;padding:14px 16px;border-radius:10px';document.documentElement.appendChild(b);
  var auto=false,H=function(){return innerHeight},er=[];addEventListener('error',function(e){er.push((e.message||'img')+'')});
  document.addEventListener('click',function(e){ if(e.target===b){e.stopPropagation();rodar();return;} e.preventDefault();e.stopPropagation(); scrollTo(0,scrollY+H()*.86); o.textContent=(scrollY/H()).toFixed(1)+'/'+(document.documentElement.scrollHeight/H()).toFixed(1); },true);
  function secao(){var s='';document.querySelectorAll('header[id],section[id]').forEach(function(x){if(x.getBoundingClientRect().top<H()*.5)s=x.id});return s}
  function rodar(){ if(auto)return;auto=true;scrollTo(0,0);b.style.display='none';
    setTimeout(function(){var y=0,l=performance.now(),m={},n=0,t0=l,pior=[];
      (function f(a){var d=a-l;l=a;if(d>0&&n>2){var s=secao();m[s]=m[s]||{n:0,t:0,p:0,l:0};m[s].n++;m[s].t+=d;m[s].p=Math.max(m[s].p,d);if(d>50)m[s].l++;}
        n++;y+=Math.min(d,100)/1000*H()*1.15;scrollTo(0,y);if(n%20===0)o.textContent=(y/H()).toFixed(1)+' '+secao();
        if(y<document.documentElement.scrollHeight-H())requestAnimationFrame(f);
        else o.textContent=innerWidth+'x'+H()+' dpr'+devicePixelRatio+' erros:'+er.length+'\nsecao fps pior(ms) >50ms\n'+Object.keys(m).map(function(k){var v=m[k];return (k+'            ').slice(0,12)+' '+Math.round(v.n/v.t*1000)+' '+Math.round(v.p)+' '+v.l}).join('\n')+(er.length?'\n'+er.slice(0,3).join('\n'):'');
      })(performance.now());
    },1500); }
})();
