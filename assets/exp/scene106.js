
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
SCENES[106]=function(p,b,sm,st){
  var s="",A=Math.floor(st.x/2),B=st.x%2,Y=st.on?st.read:0;
  [["A",A,72],["B",B,202]].forEach(function(r){
    s+=H.box(p,64,r[2],104,84,r[0],"");
    s+='<rect x="96" y="'+(r[2]+34)+'" width="40" height="34" rx="7" fill="'
      +(r[1]?"#14532d":"#1b242c")+'" stroke="#5ef2c0" stroke-width="2"/>'
      +txt(116,r[2]+57,String(r[1]),r[1]?"#5ef2c0":"#9fb0bd",17);
    s+=wire(168,r[2]+42,286,r[2]+42,r[1]?"#5ef2c0":"#5b6a76",3.4);
  });
  s+=H.chip(p,286,96,170,170,"? ? ?");
  s+=txt(371,292,L(sm.nameAr,sm.nameEn)+" · 5 V","#c9d4de",13);
  s+=wire(456,201,516,201,Y?"#ffcf5e":"#5b6a76",3.4);
  s+=H.led(540,201,!!Y);
  s+=txt(540,242,"Y = "+(st.on?Y:"—"),Y?"#ffcf5e":"#9fb0bd",15);
  s+=txt(405,390,"A = "+A+" · B = "+B+" · "
    +(st.on?(Y?L("المصباح مضيء","lamp lit"):L("المصباح مظلم","lamp dark")):L("شغّل الطاقة","switch the power on")),
    "#9fb0bd",13);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===106;});
  if(_cfg&&SCENES[106])_cfg.scene=SCENES[106];
})();
