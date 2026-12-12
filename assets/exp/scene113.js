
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
SCENES[113]=function(p,b,sm,st){
  var s="",fl=st.on?0.95:0.35;
  s+=H.box(p,64,96,150,92,"BOILER","TH = 540 °C");
  s+=circ(139,144,13,"#f0b93e","#0b0e11",2);
  s+=H.box(p,330,96,150,92,"TURBINE",L("البخار يتمدد","steam expands"));
  s+=circ(405,144,20,"none","#5ef2c0",3.4)+wire(405,124,405,164,"#5ef2c0",3)+wire(385,144,425,144,"#5ef2c0",3);
  s+=H.box(p,330,272,150,84,"CONDENSER","TL = 35 °C");
  s+=H.box(p,64,272,150,84,"PUMP",L("سائل راجع","liquid back"));
  s+=arrow(214,132,326,132,"#ff9a8a",4).replace('stroke-width="4"','stroke-width="4" opacity="'+fl+'"');
  s+=txt(270,120,L("بخار","steam"),"#ff9a8a",12);
  s+=arrow(405,188,405,268,"#f0b93e",4);
  s+=txt(438,232,L("عادم","exhaust"),"#f0b93e",12,"start");
  s+=arrow(330,314,218,314,"#7ec8ff",4);
  s+=txt(274,302,L("مكثّف سائل","condensate"),"#7ec8ff",12);
  s+=arrow(139,272,139,192,"#7ec8ff",4);
  s+=txt(104,236,L("ماء تغذية","feedwater"),"#7ec8ff",12,"end");
  s+=arrow(28,142,62,142,"#ff7a6e",4);
  s+=txt(139,80,"Qin = "+st.x+" kW","#ff9a8a",13);
  s+=arrow(405,356,405,392,"#7ec8ff",4);
  s+=txt(330,390,L("حرارة مطرودة Qout","heat rejected Qout"),"#7ec8ff",12);
  s+=disp(p,508,240,172,104,"OUTPUT · W",st.on?st.read.toFixed(1):"— —","kW · LC 0.1 kW");
  s+=txt(594,196,L(sm.nameAr,sm.nameEn),"#c9d4de",12.5);
  s+=txt(594,220,"η Carnot = 62 %","#9fb0bd",12);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===113;});
  if(_cfg&&SCENES[113])_cfg.scene=SCENES[113];
})();
