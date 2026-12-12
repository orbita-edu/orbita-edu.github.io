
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
SCENES[110]=function(p,b,sm,st){
  var s="";
  s+=disp(p,42,66,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(0):"— —","mV · LC 1 mV");
  s+=H.box(p,42,216,170,92,"BATH CONTROL","T = "+st.x+" °C "+L("معلنة","stated"));
  s+=txt(430,86,L("حمام مائي","Water bath")+" · "+L(sm.nameAr,sm.nameEn),"#c9d4de",14);
  s+='<path d="M300 118 L300 356 Q300 376 320 376 L540 376 Q560 376 560 356 L560 118" fill="none" stroke="#7ec8ff" stroke-width="3.4"/>';
  s+='<rect x="304" y="168" width="252" height="204" fill="#1d4e79" opacity="0.55"/>';
  s+=wire(304,168,556,168,"#7ec8ff",3);
  s+='<rect x="344" y="128" width="14" height="196" rx="7" fill="#e8eef4"/>'
    +'<rect x="348" y="'+(324-Math.max(0,Math.min(90,st.x))*1.9).toFixed(0)+'" width="6" height="'+(14+Math.max(0,Math.min(90,st.x))*1.9).toFixed(0)+'" rx="3" fill="#ff7a6e"/>'
    +circ(351,338,17,"#ff7a6e","#ff7a6e",1)
    +txt(351,112,L("ترمومتر","thermometer"),"#9fb0bd",11.5);
  s+='<rect x="478" y="128" width="26" height="150" rx="8" fill="#10181f" stroke="#5ef2c0" stroke-width="2.4"/>'
    +'<rect x="485" y="238" width="12" height="34" rx="5" fill="#c9d4de"/>'
    +txt(491,112,L("حساس","sensor"),"#5ef2c0",11.5);
  s+=wire(491,128,491,96,"#5b6a76",3)+wire(491,96,252,96,"#5b6a76",3);
  s+=txt(405,390,L("الحساس والترمومتر في الحمام نفسه حتى تتساوى حرارتهما","Sensor and thermometer share the bath so their temperatures match"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===110;});
  if(_cfg&&SCENES[110])_cfg.scene=SCENES[110];
})();
