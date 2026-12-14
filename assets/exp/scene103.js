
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
SCENES[103]=function(p,b,sm,st){
  var s="";
  s+=dial(p,52,86,"GENERATOR","Vin = 5000 mV");
  s+=wire(202,118,300,118);
  s+='<rect x="300" y="104" width="84" height="28" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>'
    +txt(342,123,"1.0 kΩ","#ffffff",13);
  s+=wire(384,118,470,118)+circ(470,118,5,"#f0b93e","#f0b93e",1)
    +txt(470,100,"Vout","#f0b93e",14);
  s+=wire(470,118,470,150);
  s+=wire(438,150,502,150,"#5ef2c0",5)+wire(438,164,502,164,"#5ef2c0",5);
  s+=txt(548,190,L(sm.nameAr,sm.nameEn)+" · C = ?","#5ef2c0",12.5);
  s+=wire(470,164,470,206)+wire(470,206,127,206)+wire(127,206,127,190);
  s+=wire(438,206,502,206,"#9fb0bd",2.4);
  var ratio=st.on?Math.min(1,st.read/5000):0;
  var ph=st.on?Math.atan(Math.sqrt(Math.max(0,Math.pow(5000/Math.max(1,st.read),2)-1))):0;
  s+=H.scope(p,360,232,300,150,"OSCILLOSCOPE · Vin / Vout",
    st.on?function(t){return Math.sin(t*Math.PI*4);} :null,"#5ef2c0",
    st.on?function(t){return ratio*Math.sin(t*Math.PI*4-ph);} :null,"#f0b93e");
  s+=disp(p,52,252,210,104,"VOLTMETER · Vout",st.on?st.read.toFixed(0):"- -","mV · LC 1 mV");
  s+=txt(510,390,st.on?("Vout/Vin = "+ratio.toFixed(3)+" · "+L("عند القطع تساوي 0.707","at cutoff it is 0.707"))
                       :L("شغّل الطاقة لترى الخرج","Switch the power on to see the output"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===103;});
  if(_cfg&&SCENES[103])_cfg.scene=SCENES[103];
})();
