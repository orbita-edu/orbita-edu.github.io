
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
SCENES[117]=function(p,b,sm,st){
  var s="";
  s+=disp(p,380,44,200,96,"PHOTOGATE · v",st.on?st.read.toFixed(3):"- -","m/s · LC 0.001 m/s");
  s+=wire(52,318,668,318,"#9fb0bd",3.4);
  for(var i=0;i<12;i++)s+=wire(70+i*52,318,58+i*52,332,"#5b6a76",2);
  /* cart 1 moving */
  s+='<rect x="120" y="252" width="150" height="52" rx="9" fill="#1d4e79" stroke="#7ec8ff" stroke-width="2.4"/>'
    +txt(195,284,L(sm.nameAr,sm.nameEn)+" · m1 = ?","#ffffff",13);
  s+=circ(152,312,13,"#10181f","#9fb0bd",2.2)+circ(238,312,13,"#10181f","#9fb0bd",2.2);
  s+=arrow(150,224,262,224,"#7ec8ff",3.6)+txt(206,210,"u = 1.20 m/s","#7ec8ff",13);
  /* cart 2 at rest */
  s+='<rect x="392" y="252" width="150" height="52" rx="9" fill="#8a5a1d" stroke="#f0b93e" stroke-width="2.4"/>'
    +txt(467,284,"m2 = "+st.x+" g","#ffffff",14);
  s+=circ(424,312,13,"#10181f","#9fb0bd",2.2)+circ(510,312,13,"#10181f","#9fb0bd",2.2);
  s+=txt(467,224,L("ساكنة","at rest"),"#f0b93e",12.5);
  /* photogate arch after the collision point */
  s+=wire(586,318,586,214,"#5ef2c0",4)+wire(586,214,646,214,"#5ef2c0",4)+wire(646,214,646,318,"#5ef2c0",4);
  s+=txt(616,200,L("بوابة ضوئية","photogate"),"#5ef2c0",11.5);
  if(st.on)s+=arrow(430,176,566,176,"#5ef2c0",3.6)
    +txt(498,162,"v = "+st.read.toFixed(3)+" m/s","#5ef2c0",13);
  s+=txt(405,390,L("يلتصقان بعد التصادم ومركز الكتلة يتحرك بالسرعة نفسها قبل وبعد",
                    "They stick after impact; the centre of mass moves at the same speed before and after"),
         "#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===117;});
  if(_cfg&&SCENES[117])_cfg.scene=SCENES[117];
})();
