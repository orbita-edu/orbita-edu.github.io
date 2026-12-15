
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
SCENES[108]=function(p,b,sm,st){
  var s="",cx=372,cy=196,R=128;
  s+=dial(p,42,96,"CONTROLLER","pulses N");
  s+=wire(192,148,244,148);
  s+=circ(cx,cy,R,"#10181f","#9fb0bd",2.2);
  for(var d=0;d<360;d+=2){
    var a=(d-90)*Math.PI/180,maj=d%30===0,mid=d%10===0;
    s+=wire(cx+(R-(maj?16:mid?11:6))*Math.cos(a),cy+(R-(maj?16:mid?11:6))*Math.sin(a),
            cx+R*Math.cos(a),cy+R*Math.sin(a),"#5b6a76",maj?2.4:mid?1.4:0.8);
    if(maj)s+=txt(cx+(R-32)*Math.cos(a),cy+(R-32)*Math.sin(a)+4,String(d),"#9fb0bd",11);
  }
  var th=(st.on?st.read:0),pa=(th-90)*Math.PI/180;
  s+=arrow(cx,cy,cx+(R-24)*Math.cos(pa),cy+(R-24)*Math.sin(pa),"#ff7a6e",4);
  s+=circ(cx,cy,34,"#1b242c","#5ef2c0",2.4)+txt(cx,cy+5,"STEP","#e8eef4",11);
  s+=txt(cx,cy+R+34,L(sm.nameAr,sm.nameEn)+" · θstep = ?","#c9d4de",13);
  /* the angle encoder display is the reading source at 0.1 degree;
     the protractor shows the pointer position it reports */
  s+=disp(p,42,252,210,104,"ANGLE ENCODER · θ",st.on?th.toFixed(1):"- -","degrees · LC 0.1°");
  s+=txt(405,390,"N = "+st.x+" "+L("نبضة","pulses"),"#9fb0bd",13);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===108;});
  if(_cfg&&SCENES[108])_cfg.scene=SCENES[108];
})();
