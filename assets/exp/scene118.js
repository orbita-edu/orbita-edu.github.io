
"use strict";
/* Experiment 118 scene: shaken support, spring and mass, amplitude
   envelope against a millimetre ruler, and a digital amplitude meter
   (LC 0.1 mm) as the typed reading source. No hidden f0 or Q label. */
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

/* 118 resonance: envelope dashed lines mark plus and minus A */
SCENES[118]=function(p,b,sm,st){
  var s="",A=st.on?st.read:0,off=Math.min(100,A*4.2);
  s+=H.box(p,42,268,180,84,L("محرك القيادة","DRIVE MOTOR"),"")+txt(132,370,"f = "+st.x+" Hz","#9fb0bd",12.5);
  s+=disp(p,42,64,190,96,"AMPLITUDE · A",st.on?A.toFixed(1):"- -","mm · LC 0.1 mm");
  s+=circ(132,322,22,"none","#5ef2c0",3)+wire(132,300,132,344,"#5ef2c0",2.6)+wire(110,322,154,322,"#5ef2c0",2.6);
  /* eccentric rod from motor to the moving support */
  s+=wire(154,310,300,104,"#9fb0bd",3.4);
  s+=circ(300,104,7,"#f0b93e","#f0b93e",1);
  /* support beam */
  s+='<rect x="238" y="92" width="250" height="16" rx="6" fill="#8a5a1d" stroke="#0b0e11"/>';
  s+=txt(363,80,L("دعامة مهتزة","shaken support"),"#9fb0bd",12);
  /* spring */
  var spring="M363 108 ";
  for(var i=1;i<=8;i++)spring+="L"+(363+(i%2?26:-26))+" "+(108+i*13)+" ";
  spring+="L363 224";
  s+='<path d="'+spring+'" fill="none" stroke="#c9d4de" stroke-width="3.4"/>';
  /* amplitude envelope */
  if(st.on&&A>0){
    s+=wire(452,252-off,560,252-off,"#f0b93e",2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 4"');
    s+=wire(452,252+off,560,252+off,"#f0b93e",2).replace('stroke-width="2"','stroke-width="2" stroke-dasharray="5 4"');
    s+=arrow(566,252-off,566,252+off,"#f0b93e",2.6);
    s+=txt(584,256,"2A","#f0b93e",13,"start");
  }
  if(st.on&&A>0){
    s+='<rect x="288" y="'+(224-off).toFixed(0)+'" width="150" height="58" rx="10" fill="none" stroke="#f0b93e" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.65"/>'
      +'<rect x="288" y="'+(224+off).toFixed(0)+'" width="150" height="58" rx="10" fill="none" stroke="#f0b93e" stroke-width="1.8" stroke-dasharray="6 5" opacity="0.65"/>';
  }
  s+=H.box(p,288,224,150,58,L(sm.nameAr,sm.nameEn),"");
  s+=wire(438,253,452,253,"#ff7a6e",3.4);
  /* ruler */
  s+='<rect x="452" y="140" width="46" height="214" rx="4" fill="#e8e2d0"/>';
  for(var v=0;v<=24;v++){
    var ry=252-v*4.2;
    s+=wire(452,ry,452+(v%6===0?20:(v%2===0?12:7)),ry,"#333333",v%6===0?1.8:1.2);
    if(v%6===0)s+=txt(492,ry+4,String(v),"#333333",10,"end");
  }
  s+=txt(475,130,"mm","#9fb0bd",11);
  s+=txt(405,390,"f = "+st.x+" Hz · "
    +L("القمة عند التردد الطبيعي، حصّرها بترددين على كل جانب","the peak stands at the natural frequency, bracket it with two frequencies on each side"),"#9fb0bd",12.5);
  s+=psuBox(p,st.on);return s;
};
  var _cfg=(window.__ORB101_EXPS||[]).find(function(c){return c.n===118;});
  if(_cfg&&SCENES[118])_cfg.scene=SCENES[118];
})();
