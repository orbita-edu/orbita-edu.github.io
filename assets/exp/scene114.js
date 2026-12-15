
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
SCENES[114]=function(p,b,sm,st){
  var s="";
  s+=H.box(p,64,96,160,92,"EVAPORATOR",L("حيز بارد 4 °C","cold space 4 °C"));
  s+='<path d="M92 162 q14 -16 28 0 q14 16 28 0 q14 -16 28 0" fill="none" stroke="#7ec8ff" stroke-width="4"/>';
  s+=H.box(p,330,96,160,92,"COMPRESSOR",L("شغل داخل","work in"));
  s+=circ(410,144,20,"none","#f0b93e",3.4)+wire(410,124,410,164,"#f0b93e",3)+wire(390,144,430,144,"#f0b93e",3);
  s+=H.box(p,330,272,160,84,"CONDENSER",L("غرفة 32 °C","room 32 °C"));
  s+=H.box(p,64,272,160,84,"EXPANSION VALVE",L("خنق","throttling"));
  s+=arrow(224,132,326,132,"#7ec8ff",4);
  s+=txt(275,120,L("بخار بارد","cold vapour"),"#7ec8ff",12);
  s+=arrow(410,188,410,268,"#ff9a8a",4);
  s+=txt(443,232,L("بخار ساخن","hot vapour"),"#ff9a8a",12,"start");
  s+=arrow(330,314,228,314,"#f0b93e",4);
  s+=txt(279,302,L("سائل دافئ","warm liquid"),"#f0b93e",12);
  s+=arrow(144,272,144,192,"#7ec8ff",4);
  s+=txt(110,236,L("خليط بارد","cold mixture"),"#7ec8ff",12,"end");
  s+=arrow(28,142,62,142,"#7ec8ff",4);
  s+=txt(144,80,"QL = "+st.x.toFixed(1)+" kW","#7ec8ff",13);
  s+=arrow(410,356,410,392,"#ff9a8a",4);
  s+=txt(315,390,L("حرارة مطرودة QH = QL + W","heat rejected QH = QL + W"),"#ff9a8a",12);
  s+=disp(p,508,240,172,104,"COMPRESSOR · W",st.on?st.read.toFixed(2):"- -","kW · LC 0.01 kW");
  s+=txt(594,196,L(sm.nameAr,sm.nameEn),"#c9d4de",12.5);
  s+=txt(594,220,"COP Carnot = 9.9","#9fb0bd",12);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===114;});
  if(_cfg&&SCENES[114])_cfg.scene=SCENES[114];
})();
