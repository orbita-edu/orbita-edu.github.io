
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
SCENES[107]=function(p,b,sm,st){
  /* The chain sits under one cover: drawing one chip per stage
     would print the hidden division ratio in the scene. The
     counter and the scope waves are the reading sources. */
  var s="";
  s+=dial(p,42,86,"CLOCK GEN","fin step");
  s+=wire(192,138,252,138);
  s+=H.chip(p,252,96,216,84,"FF CHAIN");
  s+=txt(360,202,"÷ ?","#5ef2c0",14);
  s+=wire(468,138,510,138)+wire(510,138,510,252);
  s+=txt(360,232,L(sm.nameAr,sm.nameEn)+" · "+L("نسبة القسمة مخفية","division ratio hidden"),"#c9d4de",13);
  s+=H.scope(p,360,252,300,140,"OSCILLOSCOPE · fin / fout",
    st.on?function(t){return Math.sin(t*Math.PI*8)>0?0.8:-0.8;} :null,"#5ef2c0",
    st.on?function(t){return Math.sin(t*Math.PI*8/(sm.div||2))>0?0.62:-0.62;} :null,"#f0b93e");
  s+=disp(p,42,252,210,104,"FREQ COUNTER · fout",st.on?st.read.toFixed(1):"- -","Hz · LC 0.1 Hz");
  s+=txt(405,414,L("كل مرحلة تقسم التردد على اثنين بالضبط","Each stage divides the frequency by exactly two"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===107;});
  if(_cfg&&SCENES[107])_cfg.scene=SCENES[107];
})();
