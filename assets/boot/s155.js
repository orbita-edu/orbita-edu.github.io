
/* ===== LOGIN FALLING LAYER + TOUCH RIPPLE =====
   The falling layer is built once, inside the login screen only, and
   animates with pure CSS: no loop runs anywhere in the app. Its shapes
   are soft glowing dots, small stars and soft orbs only. The touch
   ripple is one short lived element per touch, a soft green bloom about
   76px wide at the touch point, on every screen. Under
   prefers-reduced-motion neither the falling items nor the ripple
   listeners are installed. */
(function(){
"use strict";
var RM=false;try{RM=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
var login=document.getElementById("scr-login");
if(login&&!RM){
  var fall=document.createElement("div");fall.id="loginFall";fall.setAttribute("aria-hidden","true");
  var STAR='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.8l2.5 7.7 7.7 2.5-7.7 2.5L12 22.2l-2.5-7.7L1.8 12l7.7-2.5z"/></svg>';
  var seed=1357911;function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
  for(var i=0;i<16;i++){
    var kind=(i%5===3)?"star":((i%3===0)?"orb":"dot");
    var tier=i%3; /* 0 far, 1 mid, 2 near: the depth of this item */
    var size=kind==="star"?(11+Math.floor(rnd()*7)):kind==="orb"?(20+Math.floor(rnd()*16)):(5+Math.floor(rnd()*5));
    if(tier===0)size=Math.max(4,Math.round(size*.68));else if(tier===2)size=Math.round(size*1.28);
    var o=document.createElement("div");o.className="lf-item lf-"+(tier===0?"far":tier===2?"near":"mid");
    o.style.left=(2+rnd()*94)+"%";o.style.width=size+"px";o.style.height=size+"px";
    var dur=(11+rnd()*10)*(tier===0?1.35:tier===2?.85:1);
    o.style.animationDuration=dur.toFixed(2)+"s";o.style.animationDelay=(-rnd()*18)+"s";
    o.style.opacity=(tier===0?(.34+rnd()*.16):tier===2?(.78+rnd()*.2):(.52+rnd()*.22)).toFixed(2);
    var inn=document.createElement("div");inn.className="lf-in lf-"+kind;
    var sway=(2.6+rnd()*2.4);
    inn.style.animationDuration=(kind==="dot")?(sway.toFixed(2)+"s"):(sway.toFixed(2)+"s,"+(2.2+rnd()*2.2).toFixed(2)+"s");
    if(kind==="star")inn.innerHTML=STAR;
    o.appendChild(inn);fall.appendChild(o);
  }
  login.insertBefore(fall,login.firstChild);
}
if(RM)return;
var lastRip=0,pDown=false;
function rip(x,y){
  if(document.querySelectorAll(".touch-rip").length>=4)return;
  var r=document.createElement("div");r.className="touch-rip";
  r.style.left=x+"px";r.style.top=y+"px";
  document.body.appendChild(r);
  setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r);},900);
}
window.addEventListener("pointerdown",function(e){pDown=true;rip(e.clientX,e.clientY);},{passive:true});
window.addEventListener("pointermove",function(e){if(!pDown)return;var n=performance.now();if(n-lastRip>230){lastRip=n;rip(e.clientX,e.clientY);}},{passive:true});
window.addEventListener("pointerup",function(){pDown=false;},{passive:true});
window.addEventListener("pointercancel",function(){pDown=false;},{passive:true});
})();
