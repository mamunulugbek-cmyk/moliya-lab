/* Faqat ko'rinish effektlari (GSAP + Lenis). Savol, ball va server mantig'iga tegmaydi.
   GSAP yuklanmasa yoki telefonda "harakatni kamaytirish" yoqilgan bo'lsa, hech narsa qilmaydi.
   Vaqtli nazorat oynasida effekt yo'q. */
(function(){
"use strict";
var G=window.gsap,app=document.getElementById("app");
if(!G||!app||!window.MutationObserver||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var first=null,seen={};
function all(s,r){return Array.prototype.slice.call((r||app).querySelectorAll(s))}
function near(e){return e.getBoundingClientRect().top<innerHeight*1.15}

// Matndagi birinchi sonni `from` dan sanab chiqaradi; oxirida asl matn aynan qaytadi.
function count(node,from,delay,done){
 var text=node&&node.nodeType===3?node.nodeValue:"",m=/\d+/.exec(text);if(!m)return;
 var to=+m[0],o={v:from||0};if(o.v===to)return;
 function put(v){node.nodeValue=text.slice(0,m.index)+Math.round(v)+text.slice(m.index+m[0].length)}
 put(o.v);G.to(o,{v:to,duration:.9,delay:delay||0,ease:"power2.out",onUpdate:function(){put(o.v)},onComplete:function(){node.nodeValue=text;if(done&&node.isConnected)done()}})}

// Sarlavha so'zma-so'z chiqadi (textContent o'zgarmaydi).
function title(h){
 if(!h||h.firstElementChild)return;
 var parts=h.textContent.split(/(\s+)/),w=[];h.textContent="";
 parts.forEach(function(p){if(!p)return;if(/^\s+$/.test(p)){h.appendChild(document.createTextNode(p));return}
  var s=document.createElement("span");s.style.display="inline-block";s.textContent=p;h.appendChild(s);w.push(s)});
 G.from(w,{y:16,opacity:0,duration:.45,stagger:.05,ease:"power3.out",clearProps:"transform,opacity"})}

function enter(){
 if(app.querySelector(":scope>.clock"))return;
 title(app.querySelector(".head h1"));
 var items=all(".card:not(.paper):not(.alert),:scope>.topic,:scope>.stats>div").filter(near);
 items.forEach(function(e){e.style.animation="none"});
 if(items.length)G.from(items,{y:22,opacity:0,duration:.4,stagger:{amount:Math.min(.35,items.length*.06)},ease:"power2.out",clearProps:"transform,opacity"});
 all(":scope>.stats>div").forEach(function(d){
  var b=d.querySelector("b"),k=d.textContent.replace(/[\d—]/g,""),v=parseInt(b&&b.textContent,10);
  if(isNaN(v))return;count(b.firstChild,seen[k]||0,.15,function(){seen[k]=v})});
 var bars=all(":scope>.topic .bar i").filter(near);
 if(bars.length)G.from(bars,{scaleX:0,transformOrigin:"left center",duration:.8,delay:.25,stagger:.05,ease:"power2.out",clearProps:"transform"});
 if(/^🏆/.test((app.querySelector(".head h1")||{}).textContent||"")){
  var rows=all("tr").filter(near);
  if(rows.length)G.from(rows,{x:-18,opacity:0,duration:.35,stagger:{amount:.4},delay:.15,ease:"power2.out",clearProps:"transform,opacity"});
  rows.forEach(function(r){if(r.lastElementChild)count(r.lastElementChild.firstChild,0,.2)})}}

// Natija (+N ball) va bonus savol kartalari.
function special(h){
 var c=h.closest(".card");if(!c||h.fxDone)return;h.fxDone=true;
 if(/^\+\d+ ball!/.test(h.textContent)){
  var big=c.querySelector(".big");if(big)G.from(big,{scale:0,rotation:-25,duration:.9,ease:"elastic.out(1,.5)",clearProps:"transform"});
  count(h.firstChild,0,.1)}
 else if(/^🎯 Bonus savol/.test(h.textContent)&&!c.fxGlow){c.fxGlow=true;
  G.fromTo(c,{outline:"3px solid rgba(255,200,61,0)"},{outline:"3px solid rgba(255,200,61,1)",duration:.7,repeat:5,yoyo:true,ease:"sine.inOut",clearProps:"outline"})}}

function look(list){
 if(app.firstElementChild!==first){first=app.firstElementChild;if(first)enter()}
 if(app.querySelector(":scope>.clock"))return;
 list.forEach(function(m){m.addedNodes.forEach(function(n){
  if(n.nodeType!==1||!n.isConnected)return;
  if(n.tagName==="H3")special(n);else all("h3",n).forEach(special)})})}
new MutationObserver(look).observe(app,{childList:true,subtree:true});look([]);

// Silliq aylantirish faqat sichqonchali kompyuterda: telefonda Lenis yuklanmaydi.
if(matchMedia("(hover: hover) and (pointer: fine)").matches){
 var s=document.createElement("script");s.src="vendor/lenis.min.js";
 s.onload=function(){if(!window.Lenis)return;
  var l=new window.Lenis({lerp:.12,prevent:function(n){return n.tagName==="TEXTAREA"||n.tagName==="SELECT"}}),native=window.scrollTo.bind(window);
  G.ticker.add(function(t){l.raf(t*1000)});
  // Ilova oyna almashganda scrollTo(0,0) chaqiradi: Lenis harakatini ham shu zahoti to'xtatadi.
  window.scrollTo=function(x,y){if(typeof y==="number")l.scrollTo(y,{immediate:true,force:true});native.apply(null,arguments)}};
 document.head.appendChild(s)}
})();
