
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
SCENES[111]=function(p,b,sm,st){
  var s="";
  s+=H.box(p,36,118,138,96,"LASER","P0 = 10.00 mW");
  s+=circ(105,172,17,st.on?"#ff7a6e":"#39414a","#0b0e11",2);
  if(st.on){
    s+='<path d="M174 166 L252 121 L252 211 Z" fill="#ff7a6e" opacity="0.30"/>';
    s+=wire(174,166,252,166,"#ff9a8a",2.4);
  }else{
    /* the cone geometry stays visible, unlit, before switch-on */
    s+='<path d="M174 166 L252 121 L252 211 Z" fill="none" stroke="#5b6a76" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.75"/>';
  }
  s+=txt(214,112,"NA = 0.50 · θa = 30°","#f0b93e",12.5);
  s+=txt(196,232,L("مخروط القبول","acceptance cone"),"#9fb0bd",11.5);
  /* fibre face: core and cladding */
  s+='<rect x="252" y="118" width="16" height="96" fill="#14532d" stroke="#5ef2c0" stroke-width="2"/>'
    +'<rect x="258" y="140" width="4" height="52" fill="#5ef2c0"/>';
  s+=txt(260,246,L("وجه الليف","fibre face"),"#5ef2c0",11.5);
  /* coil: loops growing with length */
  var loops=2+Math.round(st.x/4);
  for(var i=0;i<loops;i++){
    var cx=330+i*38;
    s+='<ellipse cx="'+cx+'" cy="166" rx="30" ry="62" fill="none" stroke="'
      +(st.on?"#5ef2c0":"#3d5a66")+'" stroke-width="4" opacity="'+(st.on?0.95:0.6)+'"/>';
  }
  s+=wire(268,166,302,166,st.on?"#5ef2c0":"#3d5a66",4);
  var endX=330+(loops-1)*38+30;
  s+=wire(endX,166,575,166,st.on?"#5ef2c0":"#3d5a66",4)+wire(575,166,575,252,st.on?"#5ef2c0":"#3d5a66",4);
  s+=txt(392,258,L(sm.nameAr,sm.nameEn)+" · L = "+st.x+" m","#c9d4de",13.5);
  s+=disp(p,470,252,210,104,"POWER METER · Pout",st.on?st.read.toFixed(2):"— —","mW · LC 0.01 mW");
  s+=H.box(p,52,268,250,76,L("داخل المخروط: انعكاس كلي","INSIDE: TOTAL REFLECTION"),
           L("خارجه: يتسرب الضوء","outside: light leaks away"));
  s+=txt(405,390,L("كل متر يخصم نسبة ثابتة من القدرة: التوهين بالديسيبل لكل متر","Each metre takes a fixed fraction of the power: attenuation in dB per metre"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===111;});
  if(_cfg&&SCENES[111])_cfg.scene=SCENES[111];
})();
