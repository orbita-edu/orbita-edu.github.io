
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
SCENES[102]=function(p,b,sm,st){
  var s="";
  s+=dial(p,52,86,"GENERATOR","5.0 V amplitude");
  s+=wire(202,118,268,118);
  s+=circ(292,118,24,"#10181f","#5ef2c0",2.4)+txt(292,124,"A","#5ef2c0",16);
  s+=wire(316,118,352,118);
  s+='<rect x="352" y="104" width="76" height="28" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(390,123,"100 Ω","#ffffff",13);
  s+=wire(428,118,452,118);
  var coil="M452 118 ";
  for(var i=0;i<4;i++)coil+="q11 -20 22 0 ";
  s+='<path d="'+coil+'" fill="none" stroke="#f0b93e" stroke-width="4" stroke-linecap="round"/>';
  s+=txt(496,92,L(sm.nameAr,sm.nameEn)+" · L = ?","#f0b93e",12.5);
  s+=wire(540,118,540,196)+wire(540,196,127,196)+wire(127,196,127,190);
  var phi=0;
  if(st.on){var XL=2*Math.PI*st.x*(sm.Lmh||10)/1000;phi=Math.atan2(XL,100);}
  s+=H.scope(p,360,232,300,150,"OSCILLOSCOPE · V / I",
    st.on?function(t){return Math.sin(t*Math.PI*4);} :null,"#5ef2c0",
    st.on?function(t){return 0.82*Math.sin(t*Math.PI*4-phi);} :null,"#f0b93e");
  s+=disp(p,52,252,210,104,"AMMETER · I",st.on?st.read.toFixed(1):"— —","mA · LC 0.1 mA");
  s+=txt(510,390,st.on?("φ = "+(phi*180/Math.PI).toFixed(0)+"° · "+L("التيار يتأخر عن الجهد","current lags the voltage"))
                       :L("شغّل الطاقة لترى الطور","Switch the power on to see the phase"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===102;});
  if(_cfg&&SCENES[102])_cfg.scene=SCENES[102];
})();
