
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
SCENES[109]=function(p,b,sm,st){
  var s="",x0=254,scale=1.7,wallX=x0+st.x*scale;
  s+=disp(p,42,52,220,96,"ECHO TIME",st.on?st.read.toFixed(0):"— —","µs · LC 1 µs");
  s+=H.box(p,64,238,150,92,"ROBOT",L(sm.nameAr,sm.nameEn));
  s+=circ(96,362,24,"#10181f","#9fb0bd",2.4)+circ(178,362,24,"#10181f","#9fb0bd",2.4);
  s+=circ(96,362,7,"#9fb0bd","#9fb0bd",1)+circ(178,362,7,"#9fb0bd","#9fb0bd",1);
  s+='<rect x="196" y="246" width="58" height="42" rx="9" fill="#10181f" stroke="#5ef2c0" stroke-width="2"/>'
    +circ(214,267,10,"#0b0e11","#e8eef4",2.4)+circ(238,267,10,"#0b0e11","#e8eef4",2.4);
  if(st.on){
    s+='<path d="M254 252 L'+wallX+' 196 L'+wallX+' 338 L254 282 Z" fill="#5ef2c0" opacity="0.10"/>';
    s+=arrow(258,258,wallX-8,258,"#5ef2c0",3);
    s+=arrow(wallX-8,282,258,282,"#f0b93e",3);
    s+=txt(wallX-8,246,L("ذهاب","out"),"#5ef2c0",11.5,"end");
    s+=txt(wallX-8,304,L("عودة","echo back"),"#f0b93e",11.5,"end");
  }
  s+='<rect x="'+wallX+'" y="186" width="26" height="196" rx="4" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(wallX+13,172,"d = "+st.x+" cm","#f0b93e",13);
  s+=wire(x0,392,x0+220*scale,392,"#9fb0bd",2.4);
  for(var d=0;d<=220;d+=20){
    s+=wire(x0+d*scale,392,x0+d*scale,382,"#9fb0bd",2)
      +txt(x0+d*scale,410,String(d),"#9fb0bd",10);
  }
  s+=txt(x0+220*scale+14,410,"cm","#9fb0bd",10.5,"start");
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===109;});
  if(_cfg&&SCENES[109])_cfg.scene=SCENES[109];

  var _cfg109=(window.__ORB101_EXPS||[]).find(function(c){return c.n===109;});
  if(_cfg109&&_cfg109.fromFit&&!_cfg109.__harm109){_cfg109.__harm109=1;var _prev109=_cfg109.fromFit;
    _cfg109.fromFit=function(fit,sm,pts){var out=_prev109(fit,sm,pts);out.accepted=331.3+0.606*(sm.temp||20);return out;};}
})();
