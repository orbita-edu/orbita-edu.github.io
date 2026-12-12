
"use strict";
/* ===== Experiments 101-120 audited and redrawn (Mohamed, 2026-12-12) =====
   Every scene: correct topology/flow, labels clear of the pads and plate
   (nothing below y=410), no hidden value leaked by a label, captions that
   state the physics. Constants harmonised: speed of sound uses one formula
   v = 331.3 + 0.606 T in 109 and 119; Wien cavities differ in emissivity
   (spectrum height) while the peak, a universal constant, stays fixed. */
(function(){
var O=window.__ORB101; if(!O)return;
var H=O.H, disp=O.disp, psuBox=O.psuBox, L=O.L;
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function txt(x,y,t,col,size,anchor){
  return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||13)
    +'" font-weight="600" fill="'+(col||"#c9d4de")+'">'+esc(t)+'</text>';
}
function wire(x1,y1,x2,y2,col,w){
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" fill="none" stroke="'+(col||"#5b6a76")
    +'" stroke-width="'+(w||3)+'" stroke-linecap="round"/>';
}
function arrow(x1,y1,x2,y2,col,w){
  var a=Math.atan2(y2-y1,x2-x1);
  return wire(x1,y1,x2,y2,col,w||3)
    +'<path d="M'+x2+' '+y2+' L'+(x2-12*Math.cos(a-.42)).toFixed(1)+' '+(y2-12*Math.sin(a-.42)).toFixed(1)
    +' L'+(x2-12*Math.cos(a+.42)).toFixed(1)+' '+(y2-12*Math.sin(a+.42)).toFixed(1)+' Z" fill="'+(col||"#5ef2c0")+'"/>';
}
function circ(cx,cy,r,fill,stroke,w){
  return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+(fill||"none")+'" stroke="'
    +(stroke||"#9fb0bd")+'" stroke-width="'+(w||2)+'"/>';
}
function dial(p,x,y,label,sub){
  return H.box(p,x,y,150,104,label,sub)
    +circ(x+75,y+58,27,"#1b242c","#9fb0bd",2)
    +wire(x+75,y+58,x+58,y+42,"#e8eef4",4)
    +circ(x+75,y+58,5,"#e8eef4","#e8eef4",1);
}
var SCENES={};

/* 101 centripetal: top view, tangent velocity, inward force, radius stated */
SCENES[115]=function(p,b,sm,st){
  var s="",T=st.x,lam=st.on?st.read:2898000/T;
  var glow=T<1000?"#8a2d1d":T<1300?"#c1440e":T<1600?"#e8762d":T<1850?"#f0a83e":"#f5d98b";
  s+=H.box(p,42,86,170,150,"BLACKBODY","T = "+T+" K");
  s+=circ(127,168,st.on?46:40,st.on?glow:"#2a2f36","#0b0e11",2);
  s+=txt(127,262,L(sm.nameAr,sm.nameEn),"#c9d4de",13);
  var gx=262,gy=86,gw=318,gh=176;
  s+='<rect x="'+gx+'" y="'+gy+'" width="'+gw+'" height="'+gh+'" rx="8" fill="#050d0f" stroke="#173a3a"/>';
  s+=txt(gx+gw/2,gy-12,L("الطيف","SPECTRUM")+" · λ →","#c9d4de",12);
  var eps=sm.eps||0.95,pts="";
  for(var i=0;i<=90;i++){
    var lnm=300+i*(4200/90),x=lam/lnm;
    var planck=Math.pow(x,5)/(Math.exp(4.965*x)-1);
    var norm=planck/0.00695;
    var px=gx+gw*(lnm-300)/4200,py=gy+gh-8-Math.min(1,norm)*eps*(gh-34);
    pts+=(i?"L":"M")+px.toFixed(1)+" "+py.toFixed(1)+" ";
  }
  if(st.on)s+='<path d="'+pts+'" fill="none" stroke="#f0b93e" stroke-width="3"/>';
  var peakX=gx+gw*(lam-300)/4200;
  if(st.on){
    s+=wire(peakX,gy+18,peakX,gy+gh-8,"#5ef2c0",2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 4"');
    s+=txt(Math.max(gx+74,Math.min(gx+gw-74,peakX)),gy+16,"λmax = "+lam.toFixed(0)+" nm","#5ef2c0",12.5);
  }
  [500,1500,2500,3500].forEach(function(v){
    var px=gx+gw*(v-300)/4200;
    s+=wire(px,gy+gh-8,px,gy+gh-2,"#5b6a76",2)+txt(px,gy+gh+22,String(v),"#9fb0bd",10);
  });
  s+=H.box(p,42,292,220,72,L("أحمر ثم برتقالي ثم أبيض","RED, ORANGE, THEN WHITE"),
           L("القمة تنزلق نحو الأزرق","peak slides toward blue"));
  s+=disp(p,330,274,210,104,"PEAK · λmax",st.on?st.read.toFixed(0):"— —","nm · LC 5 nm");
  s+=txt(405,390,"λmax × T = 2898 µm·K","#9fb0bd",13);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===115;});
  if(_cfg&&SCENES[115])_cfg.scene=SCENES[115];

  var _cfg115=(window.__ORB101_EXPS||[]).find(function(c){return c.n===115;});
  if(_cfg115){var _eps=[0.95,0.85,0.75];_cfg115.samples.forEach(function(sm,i){sm.eps=_eps[i];});}
})();
