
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
SCENES[112]=function(p,b,sm,st){
  var s="";
  s+=H.box(p,42,110,150,96,"SOURCE",L("أحادي اللون","monochromatic"));
  s+=circ(117,162,17,st.on?"#7ec8ff":"#39414a","#0b0e11",2);
  var A=st.on?st.read:0,T=Math.pow(10,-A);
  if(st.on){
    s+=wire(192,162,318,162,"#7ec8ff",5);
    s+=wire(382,162,452,162,"#7ec8ff",5).replace('stroke-width="5"','stroke-width="5" opacity="'+Math.max(0.12,T).toFixed(2)+'"');
  }
  s+='<rect x="318" y="92" width="64" height="150" rx="5" fill="none" stroke="#9fb0bd" stroke-width="2.6"/>';
  var depth=Math.min(1,A/1.3);
  s+='<rect x="322" y="118" width="56" height="120" fill="#7b2d8b" opacity="'+(0.30+0.60*depth).toFixed(2)+'"/>'
    +wire(322,118,378,118,"#c9a0dc",2.4);
  s+=txt(350,76,L(sm.nameAr,sm.nameEn)+" · c = "+st.x+" µM","#f0b93e",13);
  s+=txt(350,268,L("كوفيت","cuvette")+" · l = 1.00 cm","#9fb0bd",12);
  s+=H.box(p,452,110,118,96,"DETECTOR",st.on?("T = "+(T*100).toFixed(0)+" %"):"T = —");
  s+=H.box(p,52,268,250,76,L("اللون يعمق مع التركيز","COLOUR DEEPENS WITH c"),
           L("النفاذية تهبط أسيًا","transmittance falls exponentially"));
  s+=disp(p,380,266,210,104,"ABSORBANCE · A",st.on?st.read.toFixed(3):"— —","AU · LC 0.005");
  s+=txt(405,390,"A = ε l c = −log₁₀ T","#9fb0bd",13);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===112;});
  if(_cfg&&SCENES[112])_cfg.scene=SCENES[112];
})();
