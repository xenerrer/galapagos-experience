(function(){
'use strict';
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
// video band: load source only when provided
$$('video[data-src]').forEach(function(v){var s=v.getAttribute('data-src');if(s){v.src=s;v.addEventListener('canplay',function(){v.play().catch(function(){})},{once:true})}});
if(reduce||!window.gsap||!window.ScrollTrigger){$$('.vframe').forEach(function(f){f.style.clipPath='none'});return}
gsap.registerPlugin(ScrollTrigger);
var lenis=null;
if(window.Lenis){lenis=new Lenis({lerp:0.075,wheelMultiplier:0.95,smoothWheel:true,syncTouch:false,anchors:false});document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href');if(h.length<2)return;var el=document.querySelector(h);if(!el)return;e.preventDefault();lenis.scrollTo(el,{offset:-20,duration:1.6})});
lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
// progress
var bar=$('.prog i');ScrollTrigger.create({start:0,end:'max',onUpdate:function(s){bar.style.transform='scaleX('+s.progress+')'}});
// hero intro
var tl=gsap.timeline({defaults:{ease:'power4.out'}});
tl.from('.logo-hero',{y:-18,autoAlpha:0,duration:1.1})
  .from('.ed',{autoAlpha:0,x:-10,duration:.8},'-=.7')
  .from('.l1',{yPercent:60,autoAlpha:0,duration:1.2,filter:'blur(10px)'},'-=.6')
  .from('.yr',{autoAlpha:0,x:-14,duration:.9},'-=.8')
  .from('.l2',{yPercent:60,autoAlpha:0,duration:1.2,filter:'blur(10px)'},'-=.95')
  .from('.scroll-hint',{autoAlpha:0,duration:.8},'-=.4');
gsap.to('.hero .bg',{yPercent:12,scale:1.08,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
gsap.to('.htitle',{yPercent:-10,autoAlpha:.15,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom 30%',scrub:true}});
// stage background parallax
$$('.stage .bg,.stage .fg').forEach(function(img){if(img.closest('.cloudstage,#road'))return;gsap.fromTo(img,{yPercent:-3.5},{yPercent:3.5,ease:'none',scrollTrigger:{trigger:img.closest('.stage'),start:'top bottom',end:'bottom top',scrub:true}})});
gsap.fromTo('.rockimg',{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:'.rockf',start:'top bottom',end:'bottom top',scrub:true}});
// cutouts drift
$$('[data-speed]').forEach(function(el){var sp=parseFloat(el.dataset.speed)||0;
gsap.fromTo(el,{y:-sp*7},{y:sp*7,ease:'none',scrollTrigger:{trigger:el.closest('section')||el,start:'top bottom',end:'bottom top',scrub:true}})});
// reveals
$$('.rv').forEach(function(el){if(el.parentElement.matches('.pair,.vgrid,.who-cards,.tri'))return;gsap.fromTo(el,{y:34,autoAlpha:0},{y:0,autoAlpha:1,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}})});
$$('.ph.rv,.tent').forEach(function(){});
$$('.split').forEach(function(p){var l=$$('.ln',p);gsap.from(l,{yPercent:40,autoAlpha:0,filter:'blur(8px)',duration:1.1,ease:'power3.out',stagger:.16,scrollTrigger:{trigger:p,start:'top 82%',once:true}})});
['.vale','.stage .cen','.loc','.vz','.al','.zn','.pres','.up','.hund','.d22','.y26','.side','.conx','.topa','.real-h','.why','.transf','.vv'].forEach(function(sel){$$(sel).forEach(function(el){if(el.classList.contains('rv'))return;
 gsap.from(el,{y:50,autoAlpha:0,duration:1.25,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}})})});
$$('.stage .abs.bold,.stage .abs.cr,.stage .abs.wh,.stage .abs.tl,.lab,.ibox').forEach(function(el){
 if(el.matches('.vale,.cen,.loc,.vz,.al,.zn,.pres,.up,.hund,.d22,.y26,.side'))return;
 gsap.from(el,{y:26,autoAlpha:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}})});
// cards stagger
gsap.utils.toArray('.pair,.vgrid,.who-cards,.tri').forEach(function(g){var kids=g.children;
gsap.from(kids,{y:44,autoAlpha:0,scale:.96,duration:1,ease:'power3.out',stagger:.14,scrollTrigger:{trigger:g,start:'top 85%',once:true}})});
$$('.st').forEach(function(el,i){gsap.from(el,{y:30,autoAlpha:0,duration:1,delay:i*.12,ease:'power3.out',scrollTrigger:{trigger:'.stats',start:'top 88%',once:true}})});
// counters
$$('.cnt').forEach(function(el){var to=parseFloat(el.dataset.to);if(isNaN(to))return;var o={v:0},tw=null;
function run(){if(tw)tw.kill();o.v=0;el.textContent='0';tw=gsap.to(o,{v:to,duration:to>200?2.8:2.1,ease:'power3.out',onUpdate:function(){el.textContent=Math.round(o.v)},onComplete:function(){el.textContent=String(to)}})}
function reset(){if(tw)tw.kill();o.v=0;el.textContent='0'}
ScrollTrigger.create({trigger:el,start:'top 82%',end:'bottom 5%',onEnter:run,onEnterBack:run,onLeave:reset,onLeaveBack:reset});
el.textContent='0'});
// (re)conexão
gsap.fromTo('.recon span',{yPercent:42,autoAlpha:0},{yPercent:0,autoAlpha:1,ease:'none',scrollTrigger:{trigger:'.recon',start:'top 105%',end:'top 55%',scrub:true}});
// dashed routes: reveal through mask, plane follows
var NS='http://www.w3.org/2000/svg',mid=0;
function drawable(path){var svg=path.ownerSVGElement,vb=svg.viewBox.baseVal;var defs=svg.querySelector('defs')||svg.insertBefore(document.createElementNS(NS,'defs'),svg.firstChild);
 var id='m'+(mid++),m=document.createElementNS(NS,'mask');m.setAttribute('id',id);m.setAttribute('maskUnits','userSpaceOnUse');
 ['x','y'].forEach(function(a){m.setAttribute(a,-200)});m.setAttribute('width',vb.width+400);m.setAttribute('height',vb.height+400);
 var cl=path.cloneNode();cl.removeAttribute('stroke-dasharray');cl.setAttribute('stroke','#fff');cl.setAttribute('stroke-width',4);cl.setAttribute('pathLength','1');cl.setAttribute('stroke-dasharray','1');cl.setAttribute('stroke-dashoffset','1');cl.removeAttribute('id');
 m.appendChild(cl);defs.appendChild(m);path.setAttribute('mask','url(#'+id+')');return cl}
function route(path,trigger,start,end,onProg){var cl=drawable(path),len=path.getTotalLength(),o={p:0};
 gsap.set(cl,{strokeDashoffset:1});
 gsap.to(o,{p:1,ease:'none',scrollTrigger:{trigger:trigger,start:start,end:end,scrub:.5},onUpdate:function(){cl.style.strokeDashoffset=String(1-o.p);if(onProg)onProg(o.p,len)}});}
window.__ang=function(path,len,L){var s=path.ownerSVGElement,vb=s.viewBox.baseVal,r=s.getBoundingClientRect(),kx=r.width/vb.width,ky=r.height/vb.height,d=Math.max(4,len*.015),a=path.getPointAtLength(Math.max(0,L-d)),b=path.getPointAtLength(Math.min(len,L+d));return Math.atan2((b.y-a.y)*ky,(b.x-a.x)*kx)*180/Math.PI};window.__route=route;window.__drawable=drawable;var pA=$('#pathA'),plane=$('#planeA');
if(pA&&plane){var vb=pA.ownerSVGElement.viewBox.baseVal;
 var place=function(p,len){var L=len*p,pt=pA.getPointAtLength(L),ang=window.__ang(pA,len,L);
  plane.style.left=(pt.x/vb.width*100)+'%';plane.style.top=(pt.y/vb.height*100)+'%';plane.style.transform='translate(-50%,-50%) rotate('+(ang+45)+'deg)'};
 place(0,pA.getTotalLength());
 route(pA,'#cave','top 40%','bottom 30%',place)}
$$('.dsh:not(#pathR):not(#pathZ)').forEach(function(p){route(p,p.closest('.stage')||'#zona','top 70%','center 40%')});$$('.bg2').forEach(function(img){gsap.fromTo(img,{yPercent:1.5},{yPercent:-1.5,ease:'none',scrollTrigger:{trigger:img.closest('.stage'),start:'top bottom',end:'bottom top',scrub:true}})});gsap.fromTo('.rk',{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:'.rkf',start:'top bottom',end:'bottom top',scrub:true}});
var pB=$('#pathB');
if(pB){var items=$$('#quando .dot,#quando .pin,#quando .lab');gsap.set(items,{autoAlpha:0});var seq=[[.0,'.lab:nth-of-type(1)']];
 var dots=$$('#quando .dot'),labs=$$('#quando .lab'),pin=$('#quando .pin'),th=[0.02,0.36,0.62,0.78,0.97],shown=[];
 var els=[[labs[0],dots[0]],[labs[1],dots[1]],[labs[2],dots[2]],[labs[3],dots[3]],[pin]];
 route(pB,'#quando','top 40%','bottom 75%',function(p){els.forEach(function(g,i){var on=p>=th[i];if(shown[i]!==on){shown[i]=on;gsap.to(g.filter(Boolean),{autoAlpha:on?1:0,y:on?0:8,duration:.5,overwrite:true})}})})}
// plane (final) & sq-paths (non-mask ones draw too)
$$('.sq-path:not(.static) path').forEach(function(p){var cl=drawable(p);gsap.to(cl,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:p.ownerSVGElement,start:'top 85%',end:'bottom 45%',scrub:.6}})});
// plane2 gentle float
if($('.plane2'))gsap.to('.plane2',{y:-8,rotate:-18,duration:2.4,ease:'sine.inOut',yoyo:true,repeat:-1});
// hero entrance guard & refresh after images
window.addEventListener('load',function(){ScrollTrigger.refresh()});
$$('img[loading=lazy]').forEach(function(i){i.addEventListener('load',function(){ScrollTrigger.refresh()},{once:true})});
})();

(function(){var pR=document.getElementById('pathR'),pl=document.getElementById('planeR');if(!pR||!pl||!window.gsap)return;
var vb=pR.ownerSVGElement.viewBox.baseVal;
function place(p,len){var L=len*p,a=pR.getPointAtLength(L),ang=window.__ang(pR,len,L);
pl.style.left=(a.x/vb.width*100)+'%';pl.style.top=(a.y/vb.height*100)+'%';pl.style.transform='translate(-50%,-50%) rotate('+(ang+45)+'deg)'}
place(0,pR.getTotalLength());window.__route(pR,pR,'top 85%','bottom 35%',place)})();

(function(){var p=document.getElementById('pathT'),pl=document.getElementById('planeT');if(!p||!pl||!window.gsap)return;
var vb=p.ownerSVGElement.viewBox.baseVal;
function place(q,len){var L=len*q,a=p.getPointAtLength(L),ang=window.__ang(p,len,L);
pl.style.left=(a.x/vb.width*100)+'%';pl.style.top=(a.y/vb.height*100)+'%';pl.style.transform='translate(-50%,-50%) rotate('+(ang+45)+'deg)'}
place(0,p.getTotalLength());window.__route(p,'.trw','top 80%','top+=45% 40%',place)})();

(function(){var p1=document.getElementById('pathZ'),p2=document.getElementById('pathZ2');if(!p1||!p2||!window.gsap||!window.__drawable)return;
var ps=[].slice.call(document.querySelectorAll('#zona p.cr'));
var t1=ps.filter(function(e){return /Três dias/.test(e.textContent)})[0],t3=ps.filter(function(e){return /Dormindo/.test(e.textContent)})[0];if(!t1||!t3)return;
var c1=window.__drawable(p1),c2=window.__drawable(p2);gsap.set([c1,c2],{strokeDashoffset:1});
function top(e){return e.getBoundingClientRect().top+window.scrollY}
var tl=gsap.timeline({scrollTrigger:{start:function(){return top(document.getElementById('zona'))-innerHeight*.85},end:function(){return top(t3)-innerHeight*.88},scrub:.6,invalidateOnRefresh:true}});
tl.to(c1,{strokeDashoffset:0,ease:'none',duration:.6}).to(c2,{strokeDashoffset:0,ease:'none',duration:.4});})();

(function(){var p=document.getElementById('pathF'),pl=document.getElementById('planeF');if(!p||!pl||!window.gsap)return;
function place(q,len){var L=len*q,a=p.getPointAtLength(L),ang=window.__ang(p,len,L);
pl.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+(ang+45)+')')}
var bub=document.getElementById('bubF');place(0,p.getTotalLength());window.__route(p,p.ownerSVGElement,'top 85%','bottom 45%',function(q,len){place(q,len);if(bub)bub.classList.toggle('on',q>0.985)})})();

(function(){if(!window.gsap||!window.ScrollTrigger)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('.duo .ph').forEach(function(im,i){
 gsap.set(im,{opacity:0,filter:'blur(18px)'});
 var tl=gsap.timeline({scrollTrigger:{trigger:im,start:'top 98%',end:'bottom 2%',scrub:.5}});
 tl.to(im,{opacity:1,filter:'blur(0px)',ease:'none',duration:.28})
   .to(im,{opacity:1,filter:'blur(0px)',duration:.44})
   .to(im,{opacity:0,filter:'blur(18px)',ease:'none',duration:.28});
});})();

(function(){if(!window.gsap)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
document.querySelectorAll('.tc').forEach(function(c){
 var base=null;
 c.addEventListener('mouseenter',function(){
  if(base===null)base=gsap.getProperty(c,'rotation');
  gsap.killTweensOf(c,'y,scale,rotation');gsap.to(c,{autoAlpha:1,duration:.3,overwrite:false});
  var tl=gsap.timeline();
  tl.to(c,{y:-16,scale:1.07,duration:.45,ease:'back.out(2.6)'},0)
    .to(c,{rotation:base-4,duration:.12,ease:'power1.out'},0)
    .to(c,{rotation:base+3.5,duration:.14,ease:'power1.inOut'})
    .to(c,{rotation:base-1.5,duration:.12,ease:'power1.inOut'})
    .to(c,{rotation:base,duration:.16,ease:'power1.out'});
  c.style.zIndex=6;c.classList.add('pop');
 });
 c.addEventListener('mouseleave',function(){
  if(base===null)return;
  gsap.killTweensOf(c,'y,scale,rotation');
  gsap.to(c,{y:0,scale:1,rotation:base,duration:.55,ease:'elastic.out(1,.55)',onComplete:function(){c.style.zIndex='';}});
  c.classList.remove('pop');
 });
});})();
