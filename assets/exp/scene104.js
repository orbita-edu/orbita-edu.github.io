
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
SCENES[104]=function(p,b,sm,st){
  var s="";
  s+=dial(p,42,96,"SIGNAL GEN","Vin step");
  s+=wire(192,140,238,140);
  s+=wire(238,118,238,162,"#5ef2c0",5)+wire(252,118,252,162,"#5ef2c0",5);
  s+=wire(252,140,318,140)+txt(282,128,L("قاعدة","base"),"#9fb0bd",11);
  s+=circ(372,150,54,"#10181f","#9fb0bd",2.2);
  s+=wire(348,112,348,188,"#e8eef4",5);
  s+=wire(318,140,348,140,"#e8eef4",3.4);
  s+=wire(348,122,390,92,"#e8eef4",3.4)+wire(398,92,390,64,"#e8eef4",3.4);
  s+='<rect x="382" y="34" width="32" height="30" rx="4" fill="#8a5a1d" stroke="#0b0e11"/>';
  s+=txt(376,52,"Rc → +Vcc","#f0b93e",12,"end");
  s+=arrow(348,178,402,208,"#5ef2c0",3.4);
  s+=wire(402,208,402,238,"#e8eef4",3);
  s+='<rect x="386" y="238" width="32" height="26" rx="4" fill="#8a5a1d" stroke="#0b0e11"/>'
    +wire(402,264,402,282,"#9fb0bd",3)+wire(378,282,426,282,"#9fb0bd",3)+wire(390,290,414,290,"#9fb0bd",3);
  s+=txt(372,226,L(sm.nameAr,sm.nameEn)+" · Av = ?","#c9d4de",12.5);
  s+=wire(398,92,452,92)+circ(452,92,5,"#f0b93e","#f0b93e",1)+txt(466,96,"Vout","#f0b93e",14,"start");
  var sat=st.on&&sm.gain*st.x/1000>8.5;
  s+=H.scope(p,452,232,228,150,"SCOPE · Vin / Vout",
    st.on?function(t){return 0.35*Math.sin(t*Math.PI*4);} :null,"#5ef2c0",
    st.on?function(t){var v=-0.92*Math.sin(t*Math.PI*4);
      return sat?Math.max(-0.78,Math.min(0.78,v)):v;} :null,"#f0b93e");
  s+=disp(p,42,252,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(2):"— —","V · LC 0.01 V");
  s+=txt(405,390,sat?L("الخرج مشبّع مقصوص عند حد التغذية — مستبعد وسببه مسمّى","Output saturated and clipped at the supply limit — excluded, cause named")
                     :L("الخرج معكوس الطور عن الدخل","The output is inverted against the input"),
         sat?"#ff9a8a":"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===104;});
  if(_cfg&&SCENES[104])_cfg.scene=SCENES[104];
})();
