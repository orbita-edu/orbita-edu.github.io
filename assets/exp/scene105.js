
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
SCENES[105]=function(p,b,sm,st){
  var s="";
  s+=H.box(p,42,104,150,92,"Vin = +0.50 V",L("دخل معلن","stated input"));
  s+=wire(192,140,232,140);
  s+='<rect x="232" y="126" width="76" height="28" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(270,145,"R1 = ?","#ffffff",13);
  s+=wire(308,140,352,140)+circ(352,140,5,"#f0b93e","#f0b93e",1);
  s+=txt(300,118,L("أرض افتراضية 0 V","virtual earth 0 V"),"#f0b93e",12,"end");
  s+='<path d="M352 104 L352 216 L478 160 Z" fill="#10181f" stroke="#9fb0bd" stroke-width="2.4"/>';
  s+=txt(386,132,"−","#e8eef4",20)+txt(386,196,"+","#e8eef4",18)+txt(414,166,"OP-AMP","#c9d4de",12);
  s+=wire(352,140,352,140);
  s+=wire(352,140,352,66)+wire(352,66,392,66);
  s+='<rect x="392" y="52" width="84" height="28" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(434,71,"Rf = "+st.x+" kΩ","#ffffff",12.5);
  s+=wire(476,66,512,66)+wire(512,66,512,160)+wire(478,160,512,160);
  s+=circ(512,160,5,"#f0b93e","#f0b93e",1)+txt(512,140,"Vout","#f0b93e",14);
  s+=wire(352,188,352,252)+wire(326,252,378,252,"#9fb0bd",3)+wire(336,260,368,260,"#9fb0bd",3)
    +txt(352,282,"GND","#9fb0bd",11.5);
  s+=wire(414,132,414,104)+txt(422,100,"+12 V","#9fb0bd",11,"start")
    +wire(414,188,414,220)+txt(422,238,"−12 V","#9fb0bd",11,"start");
  s+=txt(430,306,L(sm.nameAr,sm.nameEn)+" · R1 = ?","#c9d4de",13);
  var sat=st.on&&0.50*st.x/sm.R1>9.5;
  s+=disp(p,42,252,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(2):"— —","V · LC 0.01 V");
  s+=txt(430,390,sat?L("الخرج مشبّع عند حد التغذية — مستبعد وسببه مسمّى","Output saturated at the supply limit — excluded, cause named")
                     :L("الكسب نسبة مقاومتين فقط وبإشارة سالبة","Gain is a ratio of two resistors only, with a negative sign"),
         sat?"#ff9a8a":"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===105;});
  if(_cfg&&SCENES[105])_cfg.scene=SCENES[105];
})();
