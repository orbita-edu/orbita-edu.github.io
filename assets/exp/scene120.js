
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
SCENES[120]=function(p,b,sm,st){
  var s="",E=st.x;
  s+=H.box(p,42,96,160,104,"LIGHT SOURCE","E = "+E+" lux "+L("معلنة","stated"));
  s+=circ(122,158,18,st.on&&E>0?"#ffcf5e":"#39414a","#0b0e11",2);
  if(st.on&&E>0){
    var op=Math.min(0.95,0.18+E/900);
    [-34,0,34].forEach(function(dy){
      s+=arrow(202,158+dy*0.4,300,158+dy,"#ffcf5e",3)
        .replace('stroke-width="3"','stroke-width="3" opacity="'+op.toFixed(2)+'"');
    });
  }
  s+=H.box(p,300,86,190,150,"ORBITA SENSE",L(sm.nameAr,sm.nameEn));
  s+=circ(395,152,38,st.on&&E>0?"#8a6d2d":"#2a2f36","#f0b93e",2.6);
  s+=txt(395,158,L("حساس","sensor"),"#ffffff",12);
  s+=wire(490,161,508,161)
    +'<path d="M508 134 L508 188 L550 161 Z" fill="#10181f" stroke="#5ef2c0" stroke-width="2.4"/>'
    +wire(550,161,560,161)+wire(560,161,560,268)
    +txt(529,122,L("مضخّم","amplifier"),"#9fb0bd",11);
  s+=H.box(p,42,268,220,76,L("بطاقة المواصفات","SPECIFICATION CARD"),
           L("الحساسية مخفية حتى الاستخراج","sensitivity hidden until extraction"));
  s+=disp(p,350,268,210,104,"OUTPUT · Vout",st.on?st.read.toFixed(0):"— —","mV · LC 1 mV");
  s+=txt(405,390,E===0?L("في الظلام يبقى جهد الظلام وحده","In darkness only the dark voltage remains")
                       :L("الخرج يتناسب مع الإضاءة فوق جهد الظلام","Output grows with illuminance above the dark voltage"),
         "#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===120;});
  if(_cfg&&SCENES[120])_cfg.scene=SCENES[120];
})();
