/* =====================================================================
   ORBITA Lab System V2 module: Experiment 2, Newton's law of cooling.
   The Honest Calorimeter (Arena winner C01, 2026-12-19) built on the
   Real Bench System, with the binding amendments of the final match
   and the completed numeric specification in
   arena/2026-12-19-exp2-newton-cooling/spec-completed.md.
   Fan branch closed: fixed gentle fan at detent II, 25 cm from the
   vessel axis, named on the aim card. Bench time 6x. Marks every
   3 bench minutes, run ends at the first mark with at least 9 rows
   and typed excess at most 20 C, capped at 11 rows.
   One pure physics model (hc2Model) computes every physical quantity;
   the scene only draws the indication the model computed. No slider,
   no set-value button, no automatic recording: temperature and lap
   time are read by the student from the engraved scale and the
   stopwatch face and typed by the student. The lap press freezes the
   scale image (named automatic capture of the indication); at most
   one frozen indication is pending and the next lap is locked until
   it is typed.
   ===================================================================== */
"use strict";
var HC2={
  TS:6,                 /* bench seconds per wall second */
  MARK_MIN:3,           /* bench minutes between marks */
  MIN_ROWS:9, MAX_ROWS:11, END_EXCESS:20,
  START_T:80, START_WIN:1.5,
  VOL_NOM:120, VOL_MIN:112, VOL_MAX:128,
  LAP_EARLY:45, LAP_LATE:75,        /* bench seconds around a mark */
  ROOM_SETTLE:90,                   /* bench seconds before final room typing */
  VESSELS:{
    bare:{hA:0.513,Cv:69, still:0.39, ar:"نحاس مكشوف",en:"Bare copper"},
    felt:{hA:0.399,Cv:69, still:0.40, ar:"نحاس بغلاف لباد",en:"Copper, felt jacket"},
    glass:{hA:0.521,Cv:210,still:0.69, ar:"زجاج بوروسيليكات",en:"Borosilicate glass"},
    coded:{hA:0.46, Cv:69, still:0.40, ar:"وعاء مرمّز",en:"Coded vessel"}
  }
};
function hc2Rand(a,b){return a+Math.random()*(b-a);}
function hc2NewState(){
  var exam=false; try{exam=!!(window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED());}catch(e){}
  return {
    exam:exam,
    room0:hc2Rand(23.5,26.5), drift:hc2Rand(-0.0125,0.0125),
    mult:hc2Rand(0.88,1.12), examHA:hc2Rand(0.36,0.56),
    zero:hc2Rand(-0.25,0.25), gain:hc2Rand(-0.002,0.002),
    tauStir:hc2Rand(8,14),
    vessel:null, jacketOn:false, vesselPos:"rest", lidOn:false,
    volume:0, power:0, fanOn:false,
    thermoPos:"room", bulbFrac:0.5, stirY:0, stirDir:0, stirTravel:0,
    Tliq:null, Tth:null, tau:12, S:0, ou:0,
    totalBenchMin:0, lastStrokeBench:-999, strokes:[],
    roomI:null, roomF:null, roomMean:null, roomMeanTries:0,
    phase:"room", timed:false, tRun:0, nextMark:0, startInd:null,
    rows:[], pending:null, missed:0, struckUsed:false,
    finalRoomAt:null, runEnded:false, endReason:null,
    lineY0:null, lineY1:null, submitted:null, fitShown:false,
    grade:null, finishedSaved:false, boiled:false,
    confirm:null, msg:"", drawer:null, readingOpen:false, nextMarkMin:0, roomSkipped:false,
    jugTilt:0, jugPos:null, dragVessel:null, swirl:0, flashMark:-1,
    lapFrozen:null, corrections:0
  };
}
function hc2RoomNow(h){return h.room0+h.drift*h.totalBenchMin;}
function hc2VesselDef(h){return HC2.VESSELS[h.vessel||"bare"];}
function hc2HA(h){
  var v=hc2VesselDef(h);
  var base=h.exam?h.examHA:v.hA*h.mult;
  var volF=1+0.0024*((h.volume||HC2.VOL_NOM)-HC2.VOL_NOM);
  return base*volF*(h.fanOn?1:v.still);
}
function hc2C(h){
  var v=hc2VesselDef(h);
  return (h.volume||0)*0.998e-3*4182+v.Cv;
}
function hc2KTrue(h){ /* fan-on k in /min, the graded constant */
  var v=hc2VesselDef(h);
  var base=h.exam?h.examHA:v.hA*h.mult;
  var volF=1+0.0024*((h.volume||HC2.VOL_NOM)-HC2.VOL_NOM);
  return 60*base*volF/hc2C(h);
}
function hc2Indicated(h){
  if(h.Tth==null)return hc2RoomNow(h);
  return (h.Tth+h.ou)*(1+h.gain)+h.zero;
}
/* Pure model step. dtBench = bench seconds elapsed. */
function hc2Model(h,dtBench){
  if(h.Tliq==null){h.Tliq=hc2RoomNow(h);h.Tth=h.Tliq;h.tau=h.tauStir;}
  var dtMin=dtBench/60;
  h.totalBenchMin+=dtMin;
  var room=hc2RoomNow(h);
  if(h.volume>0&&h.vesselPos!=="rest"){
    var C=hc2C(h),hA=hc2HA(h);
    var heatIn=(h.vesselPos==="hotplate")?0.55*h.power:0;
    /* exact exponential update for constant heat input over the step */
    var Teq=room+heatIn/hA;
    h.Tliq=Teq+(h.Tliq-Teq)*Math.exp(-hA/C*dtBench);
    if(h.Tliq>=100){h.Tliq=100;h.boiled=true;
      if(heatIn>hA*(100-room))h.volume=Math.max(60,h.volume-0.004*dtBench);}
    if(h.Tliq<room&&heatIn===0)h.Tliq=Math.max(h.Tliq,room-0.001);
  }else{
    h.Tliq=room;
  }
  /* stratification */
  var E=Math.max(0,h.Tliq-room);
  var Starget=(h.volume>0&&h.lidOn)?0.75*Math.sqrt(E/55):0;
  h.S+=(Starget-h.S)*(dtMin/4);
  /* thermometer lag with stated tau transition */
  var sinceStroke=(h.totalBenchMin*60)-h.lastStrokeBench;
  var tauTarget=(h.thermoPos==="vessel"&&sinceStroke<30)?h.tauStir:25;
  if(h.thermoPos==="room")tauTarget=h.tauStir;
  h.tau+=(tauTarget-h.tau)*(1-Math.exp(-dtBench/20));
  var Tbulb;
  if(h.thermoPos==="room")Tbulb=room;
  else if(h.bulbFrac<0.05)Tbulb=h.Tliq*0.35+room*0.65;      /* bulb above surface */
  else if(h.bulbFrac>0.95)Tbulb=h.Tliq-0.3;                  /* bulb on the bottom */
  else Tbulb=h.Tliq+h.S;
  h.Tth+=(Tbulb-h.Tth)*(1-Math.exp(-dtBench/Math.max(1,h.tau)));
  /* column fluctuation, Ornstein-Uhlenbeck sigma 0.04 C, corr 40 bench s */
  var a=Math.exp(-dtBench/40);
  h.ou=h.ou*a+0.04*Math.sqrt(1-a*a)*(Math.random()*2-1)*1.4;
  if(h.swirl>0)h.swirl=Math.max(0,h.swirl-dtBench/8);
}
function hc2ParseNum(s){
  if(s==null)return NaN;
  s=(""+s).replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-1632);})
           .replace(/٫/g,".").replace(/,/g,".").trim();
  if(!s)return NaN;
  var v=parseFloat(s);
  return isFinite(v)?v:NaN;
}
function hc2Decimals(s){
  s=(""+s).replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-1632);}).replace(/٫/g,".");
  var i=s.indexOf("."); if(i<0)return 0;
  return s.slice(i+1).replace(/[^0-9]/g,"").length;
}
function hc2FmtClock(benchSec){
  var s=Math.max(0,Math.floor(benchSec));
  return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
}

/* ---------- scene geometry ---------- */
var HC2G={W:1000,H:600,BENCH:500,MATX:655,HOTX:150,ROOMX:825,
  VESW:112,VESH:150,SCALE_BOT:455,SCALE_PX:3.6};
function hc2VesselCentre(h){
  if(h.dragVessel)return h.dragVessel;
  if(h.vesselPos==="hotplate")return {x:HC2G.HOTX,y:428};
  if(h.vesselPos==="mat")return {x:HC2G.MATX,y:500};
  return {x:385,y:500};
}
function hc2LiquidSurfY(h,baseY){
  var depth=57*Math.min(1.6,(h.volume||0)/120);
  return baseY-6-depth;
}
function hc2ThermoXY(h){
  var vc=hc2VesselCentre(h);
  if(h.thermoPos==="room")return {x:HC2G.ROOMX,y:455};
  var surf=hc2LiquidSurfY(h,vc.y);
  var bulbY=surf+h.bulbFrac*(vc.y-10-surf);
  return {x:vc.x,y:bulbY};
}
function hc2ScaleTicks(x,yBot,pxPerC,tMin,tMax,minor){
  var s="";
  for(var t=Math.ceil(tMin/minor)*minor;t<=tMax+1e-9;t+=minor){
    var y=yBot-(t-tMin)*pxPerC;
    var major=Math.abs(t%5)<1e-9, mid=Math.abs(t%1)<1e-9;
    var len=major?16:(mid?11:7);
    s+='<line x1="'+(x-len)+'" y1="'+y.toFixed(1)+'" x2="'+x+'" y2="'+y.toFixed(1)+'" stroke="#222" stroke-width="'+(major?1.6:1)+'"/>';
    if(major)s+='<text x="'+(x-len-4)+'" y="'+(y+4).toFixed(1)+'" font-size="13" font-weight="700" fill="#222" text-anchor="end">'+Math.round(t)+'</text>';
  }
  return s;
}
function hc2VesselSVG(h,cx,baseY,type,opts){
  opts=opts||{};
  var w=HC2G.VESW,hh=HC2G.VESH,x=cx-w/2,y=baseY-hh;
  var s='<g '+(opts.id?'id="'+opts.id+'"':"")+'>';
  var liqY=hc2LiquidSurfY(h,baseY);
  var showLiq=opts.liquid&&(h.volume>0);
  if(type==="glass"){
    s+='<path d="M'+x+' '+y+' L'+(x+6)+' '+(baseY-8)+' Q'+(x+8)+' '+baseY+' '+(x+20)+' '+baseY+' L'+(x+w-20)+' '+baseY+' Q'+(x+w-8)+' '+baseY+' '+(x+w-6)+' '+(baseY-8)+' L'+(x+w)+' '+y+'" fill="rgba(170,210,225,.18)" stroke="#7fa8b8" stroke-width="3"/>';
    if(showLiq)s+='<path d="M'+(x+7)+' '+liqY+' Q'+cx+' '+(liqY+5)+' '+(x+w-7)+' '+liqY+' L'+(x+w-9)+' '+(baseY-6)+' L'+(x+9)+' '+(baseY-6)+' Z" fill="rgba(90,160,200,.45)"/>';
    s+='<ellipse cx="'+cx+'" cy="'+y+'" rx="'+(w/2)+'" ry="8" fill="none" stroke="#7fa8b8" stroke-width="3"/>';
  }else{
    var felt=(type==="felt"||type==="coded");
    s+='<defs><linearGradient id="hc2Cu'+(opts.uid||"")+'" x1="0" y1="0" x2="1" y2="0">'
      +'<stop offset="0" stop-color="#8a4b26"/><stop offset=".35" stop-color="#d98d54"/><stop offset=".55" stop-color="#f0b27e"/><stop offset="1" stop-color="#7c3f1f"/></linearGradient></defs>';
    s+='<path d="M'+x+' '+y+' L'+(x+5)+' '+(baseY-6)+' Q'+(x+7)+' '+baseY+' '+(x+18)+' '+baseY+' L'+(x+w-18)+' '+baseY+' Q'+(x+w-7)+' '+baseY+' '+(x+w-5)+' '+(baseY-6)+' L'+(x+w)+' '+y+' Z" fill="url(#hc2Cu'+(opts.uid||"")+')" stroke="#5f3319" stroke-width="2"/>';
    if(showLiq){ /* section window so level and bulb depth can be judged */
      s+='<rect x="'+(x+16)+'" y="'+(y+18)+'" width="'+(w-32)+'" height="'+(hh-26)+'" rx="6" fill="rgba(40,26,18,.55)"/>';
      s+='<path d="M'+(x+16)+' '+liqY+' Q'+cx+' '+(liqY+4)+' '+(x+w-16)+' '+liqY+' L'+(x+w-16)+' '+(baseY-8)+' L'+(x+16)+' '+(baseY-8)+' Z" fill="rgba(110,180,220,.75)"/>';
    }
    if(felt){
      s+='<path d="M'+(x-3)+' '+(y+16)+' L'+(x+2)+' '+(baseY-4)+' Q'+(x+4)+' '+(baseY+2)+' '+(x+18)+' '+(baseY+2)+' L'+(x+w-18)+' '+(baseY+2)+' Q'+(x+w-4)+' '+(baseY+2)+' '+(x+w-2)+' '+(baseY-4)+' L'+(x+w+3)+' '+(y+16)+' Q'+cx+' '+(y+30)+' '+(x-3)+' '+(y+16)+' Z" fill="#6d6a63" opacity=".92"/>';
      s+='<path d="M'+(x+10)+' '+(y+34)+' Q'+cx+' '+(y+46)+' '+(x+w-10)+' '+(y+34)+'" fill="none" stroke="#4c4a44" stroke-width="2" stroke-dasharray="5 4"/>';
      s+='<path d="M'+(x+10)+' '+(baseY-26)+' Q'+cx+' '+(baseY-14)+' '+(x+w-10)+' '+(baseY-26)+'" fill="none" stroke="#4c4a44" stroke-width="2" stroke-dasharray="5 4"/>';
      if(showLiq)s+='<rect x="'+(x+22)+'" y="'+(y+34)+'" width="'+(w-44)+'" height="'+(hh-48)+'" rx="6" fill="rgba(40,26,18,.45)"/>'
        +'<path d="M'+(x+22)+' '+liqY+' Q'+cx+' '+(liqY+4)+' '+(x+w-22)+' '+liqY+' L'+(x+w-22)+' '+(baseY-14)+' L'+(x+22)+' '+(baseY-14)+' Z" fill="rgba(110,180,220,.7)"/>';
      if(type==="coded")s+='<g><rect x="'+(cx-26)+'" y="'+(y+58)+'" width="52" height="24" rx="4" fill="#f4ecd8" stroke="#8a7a52"/><text x="'+cx+'" y="'+(y+75)+'" font-size="14" font-weight="800" fill="#5a4c28" text-anchor="middle">K-2</text></g>';
    }
    s+='<ellipse cx="'+cx+'" cy="'+y+'" rx="'+(w/2)+'" ry="8" fill="#a86438" stroke="#5f3319" stroke-width="2"/>';
    s+='<ellipse cx="'+cx+'" cy="'+y+'" rx="'+(w/2-10)+'" ry="5.5" fill="#4a2c16"/>';
  }
  /* etched fill line at 120 mL */
  var fillY=baseY-6-57;
  s+='<line x1="'+(x+8)+'" y1="'+fillY+'" x2="'+(x+30)+'" y2="'+fillY+'" stroke="#fff" stroke-width="2" opacity=".85"/>'
    +'<text x="'+(x+34)+'" y="'+(fillY+4)+'" font-size="11" font-weight="700" fill="#fff" opacity=".9">120 mL</text>';
  s+='</g>';
  return s;
}
function hc2SceneSVG(h){
  var vc=hc2VesselCentre(h), tp=hc2ThermoXY(h);
  var ind=hc2Indicated(h);
  var colY=HC2G.SCALE_BOT-ind*HC2G.SCALE_PX;
  var s='';
  s+='<defs><linearGradient id="hc2Wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe7ec"/><stop offset="1" stop-color="#c3d0d8"/></linearGradient>'
    +'<linearGradient id="hc2Bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e2d4"/><stop offset="1" stop-color="#cfc4ab"/></linearGradient></defs>';
  s+='<rect x="0" y="0" width="1000" height="500" fill="url(#hc2Wall)"/>';
  s+='<rect x="0" y="500" width="1000" height="100" fill="url(#hc2Bench)"/>';
  s+='<rect x="0" y="496" width="1000" height="7" fill="#a99a7c"/>';
  /* fan behind the mat position */
  s+='<g id="hc2Fan"><circle cx="655" cy="278" r="122" fill="#b9c6ce" stroke="#7d8f99" stroke-width="4"/>'
    +'<g id="hc2FanBlades">';
  for(var i=0;i<5;i++){
    s+='<path d="M655 278 Q'+(655+34)+' '+(278-78)+' '+(655+88)+' '+(278-52)+' Q'+(655+52)+' '+(278-6)+' 655 278" fill="#8fa5b1" opacity=".85" transform="rotate('+(i*72)+' 655 278)"/>';
  }
  s+='</g>';
  [38,66,94,116].forEach(function(r){s+='<circle cx="655" cy="278" r="'+r+'" fill="none" stroke="#6e828d" stroke-width="2" opacity=".7"/>';});
  for(var a=0;a<12;a++){var rad=a*Math.PI/6;
    s+='<line x1="'+(655+30*Math.cos(rad))+'" y1="'+(278+30*Math.sin(rad))+'" x2="'+(655+118*Math.cos(rad))+'" y2="'+(278+118*Math.sin(rad))+'" stroke="#6e828d" stroke-width="1.4" opacity=".55"/>';}
  s+='<circle cx="655" cy="278" r="27" fill="#5d707b"/><text x="655" y="274" font-size="12" font-weight="800" fill="#eaf2f6" text-anchor="middle">FAN</text>'
    +'<text x="655" y="290" font-size="11" font-weight="700" fill="#eaf2f6" text-anchor="middle">II</text>'
    +'<rect x="640" y="392" width="30" height="108" fill="#7d8f99"/><ellipse cx="655" cy="502" rx="62" ry="9" fill="#667985"/>'
    +'<g data-act="fan" style="cursor:pointer"><rect x="632" y="516" width="46" height="58" rx="8" fill="'+(h.fanOn?"#1d7a3a":"#54646e")+'" stroke="#33424b" stroke-width="2"/>'
    +'<circle cx="655" cy="'+(h.fanOn?534:556)+'" r="11" fill="#f2f6f8"/>'
    +'<text x="655" y="592" font-size="11" font-weight="700" fill="#33424b" text-anchor="middle">'+(h.fanOn?"ON":"OFF")+'</text></g></g>';
  /* hotplate */
  s+='<g><rect x="55" y="428" width="190" height="72" rx="10" fill="#3c4147" stroke="#22262b" stroke-width="2"/>'
    +'<ellipse cx="150" cy="428" rx="82" ry="13" fill="#191c1f"/><ellipse cx="150" cy="426" rx="66" ry="10" fill="#26292e"/>'
    +'<circle id="hc2Pilot" cx="205" cy="468" r="8" fill="'+(h.power>0?"#e23b2e":"#5a3a36")+'" stroke="#222" stroke-width="1.5"/>'
    +'<text x="205" y="492" font-size="10" font-weight="700" fill="#cfd6dc" text-anchor="middle">POWER</text>';
  for(var p=0;p<=6;p++){var ang=(-225+p*45)*Math.PI/180;
    s+='<line x1="'+(105+31*Math.cos(ang))+'" y1="'+(468+31*Math.sin(ang))+'" x2="'+(105+37*Math.cos(ang))+'" y2="'+(468+37*Math.sin(ang))+'" stroke="#cfd6dc" stroke-width="2"/>'
      +'<text x="'+(105+43*Math.cos(ang))+'" y="'+(471+43*Math.sin(ang))+'" font-size="9" font-weight="700" fill="#cfd6dc" text-anchor="middle">'+(p*100)+'</text>';}
  var kang=(-225+h.power/600*270)*Math.PI/180;
  s+='<g data-drag="knob" style="cursor:grab"><circle cx="105" cy="468" r="25" fill="#22262b" stroke="#9fb0ba" stroke-width="3"/>'
    +'<line id="hc2KnobPtr" x1="105" y1="468" x2="'+(105+20*Math.cos(kang))+'" y2="'+(468+20*Math.sin(kang))+'" stroke="#f4f7f9" stroke-width="4" stroke-linecap="round"/></g>'
    +'<text x="150" y="420" font-size="11" font-weight="700" fill="#54646e" text-anchor="middle">0-600 W</text></g>';
  /* insulating mat */
  s+='<ellipse cx="655" cy="503" rx="92" ry="12" fill="#4a3b2c"/><ellipse cx="655" cy="500" rx="92" ry="12" fill="#6b563e"/>';
  /* resting vessels and jacket */
  if(!h.exam){
    if(!(h.vesselPos!=="rest"&&(h.vessel==="bare"||h.vessel==="felt")))
      s+=hc2VesselSVG(h,385,500,h.jacketOn?"felt":"bare",{uid:"a",liquid:false});
    if(!(h.vesselPos!=="rest"&&h.vessel==="glass"))
      s+=hc2VesselSVG(h,480,500,"glass",{uid:"b",liquid:false});
    if(!h.jacketOn&&h.vessel!=="felt")
      s+='<g data-drag="jacket" style="cursor:grab"><path d="M545 372 L552 486 Q553 498 566 498 L592 498 Q605 498 606 486 L613 372 Q579 388 545 372 Z" fill="#6d6a63" stroke="#4c4a44" stroke-width="2"/>'
        +'<path d="M552 400 Q579 412 606 400" fill="none" stroke="#4c4a44" stroke-width="2" stroke-dasharray="5 4"/>'
        +'<text x="579" y="450" font-size="11" font-weight="700" fill="#f0eee8" text-anchor="middle">FELT</text></g>';
  }
  /* chosen vessel */
  if(h.vesselPos!=="rest"||h.exam){
    s+=hc2VesselSVG(h,vc.x,vc.y,h.exam?"coded":h.vessel,{uid:"c",liquid:true,id:"hc2VesselG"});
    if((h.vessel==="felt")&&h.volume===0&&!h.timed)
      s+='<rect data-drag="jacketOff" x="'+(vc.x-56)+'" y="'+(vc.y-120)+'" width="112" height="110" fill="rgba(0,0,0,0)" style="cursor:grab"/>';
    /* steam */
    var steamOp=(!h.lidOn&&h.Tliq>70)?Math.min(.75,(h.Tliq-70)/35):0;
    s+='<g id="hc2Steam" opacity="'+steamOp+'" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round">'
      +'<path d="M'+(vc.x-26)+' '+(vc.y-158)+' q-12 -26 0 -48 q12 -22 2 -44"/>'
      +'<path d="M'+(vc.x+4)+' '+(vc.y-160)+' q-12 -28 0 -52 q12 -24 2 -46"/>'
      +'<path d="M'+(vc.x+32)+' '+(vc.y-158)+' q-10 -24 0 -44 q10 -20 2 -40"/></g>';
    /* swirl */
    if(h.swirl>0)s+='<ellipse cx="'+vc.x+'" cy="'+hc2LiquidSurfY(h,vc.y)+'" rx="40" ry="6" fill="none" stroke="#dff2ff" stroke-width="3" opacity="'+(0.7*h.swirl)+'"/>';
    /* lid */
    if(h.lidOn){
      s+='<rect data-drag="lidOff" x="'+(vc.x-60)+'" y="'+(vc.y-166)+'" width="120" height="28" fill="rgba(0,0,0,0)" style="cursor:grab"/>';
      s+='<g id="hc2LidG"><ellipse cx="'+vc.x+'" cy="'+(vc.y-152)+'" rx="60" ry="10" fill="#8a939b" stroke="#59636b" stroke-width="2"/>'
        +'<circle cx="'+vc.x+'" cy="'+(vc.y-152)+'" r="7" fill="#59636b"/>'
        +'<circle cx="'+(vc.x+34)+'" cy="'+(vc.y-152)+'" r="6" fill="#59636b"/></g>';
    }else{
      s+='<g data-drag="lid" style="cursor:grab"><ellipse cx="565" cy="490" rx="52" ry="10" fill="#8a939b" stroke="#59636b" stroke-width="2"/>'
        +'<circle cx="565" cy="490" r="6" fill="#59636b"/><circle cx="595" cy="490" r="5" fill="#59636b"/>'
        +'<text x="565" y="516" font-size="11" font-weight="700" fill="#54646e" text-anchor="middle">LID</text></g>';
    }
    /* stirrer */
    if(h.lidOn){
      var sy=h.stirY;
      s+='<g data-drag="stirrer" style="cursor:ns-resize"><rect x="'+(vc.x+30)+'" y="'+(vc.y-238+sy)+'" width="8" height="196" rx="4" fill="#9fb0ba" stroke="#59636b"/>'
        +'<circle cx="'+(vc.x+34)+'" cy="'+(vc.y-244+sy)+'" r="11" fill="#54646e"/>'
        +'<ellipse cx="'+(vc.x+34)+'" cy="'+(vc.y-40+sy)+'" rx="15" ry="6" fill="none" stroke="#9fb0ba" stroke-width="4"/></g>';
    }
  }
  /* jug */
  var jp=h.jugPos||{x:292,y:500,tilt:0};
  s+='<g id="hc2Stream"></g>';
  s+='<g data-drag="jug" style="cursor:grab" transform="translate('+jp.x+' '+jp.y+') rotate('+(-jp.tilt*62)+')">'
    +'<path d="M-34 -104 L30 -104 L38 -18 Q39 0 20 0 L-20 0 Q-39 0 -38 -18 Z" fill="rgba(170,210,225,.25)" stroke="#7fa8b8" stroke-width="3"/>'
    +'<path d="M-34 -104 L-52 -92 L-34 -84" fill="none" stroke="#7fa8b8" stroke-width="4"/>'
    +'<path d="M34 -92 Q66 -78 58 -40 Q52 -14 36 -16" fill="none" stroke="#7fa8b8" stroke-width="6"/>'
    +'<path d="M-35 -66 L35 -66 L37 -20 Q38 -4 20 -4 L-20 -4 Q-38 -4 -37 -20 Z" fill="rgba(90,160,200,.4)"/>'
    +'<text x="0" y="-112" font-size="11" font-weight="700" fill="#54646e" text-anchor="middle">500 mL</text></g>';
  /* room water beaker */
  s+='<g><path d="M782 382 L788 492 Q789 500 800 500 L850 500 Q861 500 862 492 L868 382" fill="rgba(170,210,225,.18)" stroke="#7fa8b8" stroke-width="3"/>'
    +'<path d="M786 424 L864 424 L860 494 L790 494 Z" fill="rgba(90,160,200,.4)"/>'
    +'<text x="825" y="408" font-size="12" font-weight="800" fill="#33586b" text-anchor="middle">Room water</text></g>';
  /* clamp stand */
  s+='<g><rect x="716" y="492" width="66" height="12" rx="4" fill="#3c4147"/>'
    +'<rect x="744" y="120" width="8" height="376" fill="#7d8f99"/>'
    +'<rect x="'+Math.min(tp.x,748)+'" y="196" width="'+Math.abs(748-tp.x)+'" height="9" fill="#59636b"/>'
    +'<rect x="736" y="188" width="24" height="26" rx="4" fill="#3c4147"/></g>';
  /* thermometer */
  var dy=tp.y-455;
  s+='<g id="hc2ThermoG" transform="translate('+(tp.x-655)+' '+dy+')">'
    +'<rect x="637" y="66" width="36" height="398" rx="15" fill="#fdfdf8" stroke="#8a939b" stroke-width="2"/>'
    +hc2ScaleTicks(655,HC2G.SCALE_BOT,HC2G.SCALE_PX,0,100,1)
    +'<rect id="hc2Col" x="651" y="'+colY.toFixed(1)+'" width="8" height="'+(455-colY+14).toFixed(1)+'" rx="4" fill="#d8261c"/>'
    +'<ellipse cx="655" cy="462" rx="13" ry="17" fill="#d8261c" stroke="#8f130c" stroke-width="2"/>'
    +'<text x="655" y="58" font-size="13" font-weight="800" fill="#33424b" text-anchor="middle">°C</text>'
    +'<rect data-drag="thermo" x="622" y="60" width="66" height="420" fill="rgba(0,0,0,0)" style="cursor:grab"/></g>';
  /* stopwatch */
  var flash=(h.flashMark>=0);
  s+='<g><circle cx="930" cy="442" r="56" fill="#2e343a" stroke="'+(flash?"#ffb300":"#9fb0ba")+'" stroke-width="'+(flash?6:4)+'"/>'
    +'<circle cx="930" cy="442" r="45" fill="#10181d"/>'
    +'<text id="hc2WatchTxt" x="930" y="438" font-size="27" font-weight="800" fill="#b8ffd0" text-anchor="middle" font-family="monospace">'+hc2FmtClock(h.timed||h.runEnded?h.tRun:0)+'</text>'
    +'<text id="hc2LapTxt" x="930" y="462" font-size="15" font-weight="700" fill="#ffd98a" text-anchor="middle" font-family="monospace">'+(h.lapFrozen!=null?"LAP "+hc2FmtClock(h.lapFrozen):"")+'</text>'
    +'<text x="930" y="482" font-size="10" font-weight="700" fill="#9fb0ba" text-anchor="middle">Bench time 6x</text>'
    +'<g data-act="watch" style="cursor:pointer"><rect x="900" y="368" width="60" height="24" rx="8" fill="#c62828" stroke="#7f1414" stroke-width="2"/>'
    +'<text x="930" y="385" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">'+(h.timed?"LAP":"START")+'</text></g></g>';
  /* drag hit areas for vessels */
  if(!h.exam&&h.vesselPos==="rest"){
    s+='<rect data-drag="copper" x="322" y="342" width="126" height="162" fill="rgba(0,0,0,0)" style="cursor:grab"/>';
    s+='<rect data-drag="glass" x="417" y="342" width="126" height="162" fill="rgba(0,0,0,0)" style="cursor:grab"/>';
  }
  if(h.vesselPos!=="rest"){
    s+='<rect data-drag="vessel" x="'+(vc.x-58)+'" y="'+(vc.y-158)+'" width="116" height="34" fill="rgba(0,0,0,0)" style="cursor:grab"/>';
  }
  return s;
}
function hc2ScalePanelSVG(value,title){
  var lo=Math.max(0,Math.floor((value-8)*2)/2), hi=Math.min(100,lo+16);
  if(hi-lo<16)lo=hi-16;
  var px=26, yBot=440;
  var colY=yBot-(value-lo)*px;
  var s='<svg viewBox="0 0 240 470" style="width:min(240px,62vw);height:auto;display:block;margin:0 auto" role="img" aria-label="'+title+'">';
  s+='<rect x="86" y="14" width="72" height="442" rx="30" fill="#fdfdf8" stroke="#8a939b" stroke-width="2"/>';
  s+=hc2ScaleTicks(122,yBot,px,lo,hi,0.5);
  s+='<rect x="116" y="'+colY.toFixed(1)+'" width="12" height="'+(yBot-colY+16).toFixed(1)+'" rx="6" fill="#d8261c"/>';
  s+='<ellipse cx="122" cy="448" rx="17" ry="13" fill="#d8261c" stroke="#8f130c" stroke-width="2"/>';
  s+='<text x="122" y="34" font-size="15" font-weight="800" fill="#33424b" text-anchor="middle">°C</text>';
  s+='</svg>';
  return s;
}

/* ---------- grading (spec section 6) ---------- */
function hc2DeviationMarks(devPct){
  var A=[[1.5,70],[2.5,64],[4,56],[6,46],[9,34],[14,20],[20,10],[30,0]];
  if(devPct<=1.5)return 70;
  for(var i=1;i<A.length;i++){
    if(devPct<=A[i][0]){
      var x0=A[i-1][0],y0=A[i-1][1],x1=A[i][0],y1=A[i][1];
      return y0+(y1-y0)*(devPct-x0)/(x1-x0);
    }
  }
  return 0;
}
function hc2ValidRows(h){return h.rows.filter(function(r){return !r.missed&&!r.struck;});}
function hc2Points(h){
  return hc2ValidRows(h).map(function(r){
    return {t:r.tMin,T:r.T,E:r.T-h.roomMean,y:Math.log(r.T-h.roomMean),row:r};
  });
}
function hc2Fit(pts){
  var n=pts.length,sx=0,sy=0,sxx=0,sxy=0;
  pts.forEach(function(p){sx+=p.t;sy+=p.y;sxx+=p.t*p.t;sxy+=p.t*p.y;});
  var d=n*sxx-sx*sx; if(!d)return null;
  var m=(n*sxy-sx*sy)/d, b=(sy-m*sx)/n;
  return {m:m,b:b};
}
function hc2Grade(h){
  var pts=hc2Points(h), fit=hc2Fit(pts);
  var kTrue=hc2KTrue(h)/60, kSub=h.submitted.k;
  var dev=Math.abs(kSub-kTrue)/kTrue*100;
  var devMarks=hc2DeviationMarks(dev);
  var protocolRows=h.rows.length;
  var valid=hc2ValidRows(h).length;
  var rowMarks=6*(protocolRows?valid/protocolRows:0);
  var roomMarks=(h.roomI!=null?1:0)+(h.roomF!=null?1:0)
    +((h.roomMean!=null&&h.roomF!=null&&Math.abs(h.roomMean-(h.roomI+h.roomF)/2)<=0.05)?1:0);
  var lapOk=0,lapN=0;
  h.rows.forEach(function(r){if(!r.missed){lapN++;if(Math.abs(r.lapSec-r.markMin*60)<=30)lapOk++;}});
  var lapMarks=lapN?3*lapOk/lapN:0;
  var startOff=Math.abs((h.startInd==null?80:h.startInd)-80);
  var startMarks=3*Math.max(0,1-Math.max(0,startOff-0.5)/1.0);
  var protocol=rowMarks+roomMarks+lapMarks+startMarks;
  /* line balance, worst residual excluded from both */
  var span=pts.length?pts[pts.length-1].t-pts[0].t:0;
  var lineAt=function(t){return h.lineY0+(h.lineY1-h.lineY0)*(span?t/ (h.spanEnd||span):0);};
  var resS=pts.map(function(p){return Math.abs(p.y-lineAt(p.t));});
  var resF=fit?pts.map(function(p){return Math.abs(p.y-(fit.m*p.t+fit.b));}):resS.slice();
  var worst=resS.indexOf(Math.max.apply(null,resS));
  var rms=function(a){var v=a.filter(function(_,i){return i!==worst;});
    return Math.sqrt(v.reduce(function(s,x){return s+x*x;},0)/Math.max(1,v.length));};
  var ratio=rms(resS)/Math.max(0.004,rms(resF));
  var lineMarks=ratio<=1.15?6:Math.max(0,6*(2.5-ratio)/(2.5-1.15));
  var extractMarks=4+5; /* points and arithmetic were validated at submission */
  var graph=lineMarks+extractMarks;
  var total=Math.round(devMarks+protocol+graph);
  return {dev:dev,devMarks:devMarks,protocol:protocol,graph:graph,total:total,
    kTrue:kTrue,fit:fit,ratio:ratio,
    parts:{rows:rowMarks,room:roomMarks,lap:lapMarks,start:startMarks,line:lineMarks}};
}
function hc2Remark(h,g){
  var valid=hc2ValidRows(h);
  var unstirred=valid.filter(function(r){return r.strokes<2;}).length;
  if(h.roomF==null)return T("أكبر مصدر خطأ ظاهر: تخطيت قراءة حرارة الغرفة بعد التشغيل، فالمتوسط الذي استخدمته لا يمثل منتصف زمن التشغيل.",
    "Largest visible error source: you skipped the room reading after the run, so the mean you used does not estimate the run midpoint.");
  if(valid.length&&unstirred>=Math.ceil(valid.length/2))
    return T("أكبر مصدر خطأ ظاهر: قراءات كثيرة أُخذت من غير تقليب كافٍ قبلها، فبقيت الطبقة العليا أبرد من موضع البصيلة وانحنى رسم اللوغاريتم.",
    "Largest visible error source: many readings were taken without enough stirring before them, so the upper layer stayed cooler than the bulb position and bent the logarithm plot.");
  if(h.missed>0)return T("أكبر مصدر خطأ ظاهر: صفوف فاتت علاماتها، فقصُر مدى الخط الذي قست ميله.",
    "Largest visible error source: rows missed their marks, shortening the line whose slope you measured.");
  if(g.ratio>1.4)return T("أكبر مصدر خطأ ظاهر: خطك لا يوازن النقاط، فابعد عن مجموعة منها أكثر مما يلزم.",
    "Largest visible error source: your line does not balance the points, sitting farther from a group of them than it needs to.");
  if(Math.abs((h.startInd||80)-80)>1)return T("أكبر مصدر خطأ ظاهر: بدأت التوقيت بعيدًا عن 80 درجة، فقصُر فائض الحرارة الذي قسته.",
    "Largest visible error source: you started timing far from 80 C, shortening the temperature excess you measured.");
  return T("قراءاتك وخطك متوازنة: الخطأ الباقي في حدود تشتت قراءة التدريج نفسه.",
    "Your readings and line are balanced: the remaining error is within the scatter of reading the scale itself.");
}

/* ---------- builder ---------- */
function buildCool2Bench(session){
  session.view="bench";
  var def=session.def;
  if(!session.bench||!session.bench.hc)session.bench={hc:hc2NewState()};
  var h=session.bench.hc;
  if(h.exam&&h.vesselPos==="rest"){h.vessel="coded";h.vesselPos="mat";h.jacketOn=true;}
  var stage=document.getElementById("expStage");if(!stage)return;
  if(!document.getElementById("hc2Style")){
    var st=document.createElement("style");st.id="hc2Style";
    st.textContent=".hc2 .hc2-steps{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}"
      +".hc2 .hc2-step{padding:5px 10px;border-radius:999px;background:var(--card2,#e8eef2);font-size:.85rem;font-weight:700;opacity:.65}"
      +".hc2 .hc2-step.on{opacity:1;background:#17762e;color:#fff}"
      +".hc2 .hc2-scene{border-radius:14px;overflow:hidden;border:1px solid rgba(0,0,0,.18);background:#dfe7ec;max-width:1020px;margin:0 auto}"
      +".hc2 .hc2-scene svg{width:100%;height:auto;display:block;touch-action:none}"
      +".hc2 .hc2-bar{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}"
      +".hc2 .hc2-bar .btn{flex:1;min-height:52px;min-width:104px}"
      +".hc2 .hc2-panel{margin-top:10px;padding:12px;border-radius:14px;background:var(--card,#fff);border:1px solid rgba(0,0,0,.14)}"
      +".hc2 input[type=text]{font-size:1.15rem;padding:10px;border-radius:10px;border:2px solid #8a939b;width:110px;text-align:center;direction:ltr}"
      +".hc2 .hc2-fields{display:flex;gap:14px;flex-wrap:wrap;align-items:end;justify-content:center}"
      +".hc2 .hc2-fields label{display:flex;flex-direction:column;gap:5px;font-weight:700;font-size:.92rem}"
      +".hc2 table.tt{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}"
      +".hc2 table.tt th,.hc2 table.tt td{padding:7px 6px;border-bottom:1px solid rgba(0,0,0,.12);text-align:center}"
      +".hc2 .hc2-err{color:#b3261e;font-weight:700}"
      +".hc2 .hc2-aim{padding:8px 12px;border-radius:12px;background:var(--card2,#eef4ee);font-weight:700;margin:6px 0;font-size:.96rem}";
    document.head.appendChild(st);
  }
  var steps=[["إعداد","Set up"],["قياس وتسجيل","Measure"],["جدول","Table"],["رسم","Graph"],["استخراج","Extract"],["نتيجة","Result"]];
  stage.innerHTML='<div class="hc2">'
    +'<div class="lab-top"><div class="lab-lawbox"><span class="fxl" data-tex="'+def.formula+'"></span></div>'
    +'<button class="btn ghost sm" id="labInstrBtn">'+T("التعليمات","Instructions")+'</button></div>'
    +'<p class="hc2-aim">'+T("الهدف: تعيين ثابت التبريد k لنظام سائل ووعاء يبرد في تيار مروحة هادئ، من منحنى التبريد. زمن البنش 6 أضعاف الزمن الحقيقي، وقراءة كل 3 دقائق بنش.",
      "Aim: to determine the cooling constant k of a liquid and vessel system cooling in a gentle fan draught, from the cooling curve. Bench time runs at 6x, one reading every 3 bench minutes.")+'</p>'
    +'<div class="hc2-steps" id="hc2Steps">'+steps.map(function(s,i){
        return '<span class="hc2-step" data-step="'+i+'">'+T(s[0],s[1])+'</span>';}).join("")+'</div>'
    +'<p class="small" id="hc2State" style="margin:0 0 8px"></p>'
    +'<div class="hc2-scene" id="hc2Scene" dir="ltr" tabindex="0" aria-label="'
    +T("بنش تبريد نيوتن: سخان وإبريق وأوعية ومروحة وترمومتر وساعة إيقاف. اسحب الأشياء بيدك، وF للمروحة وL للبدء أو اللفة وR لموضع القراءة.",
       "Newton cooling bench: hotplate, jug, vessels, fan, thermometer and stopwatch. Drag the apparatus by hand; F for the fan, L for start or lap, R for the reading position.")
    +'"><svg id="hc2Svg" viewBox="0 0 1000 600" role="img"></svg></div>'
    +'<p class="small lab-hint" id="hc2Hint" aria-live="polite"></p>'
    +'<div id="hc2Confirm"></div>'
    +'<div id="hc2Pending"></div>'
    +'<div class="hc2-bar">'
    +'<button type="button" class="btn ghost" id="hc2ReadBtn">'+T("موضع القراءة","Reading position")+'</button>'
    +'<button type="button" class="btn ghost" id="hc2TblBtn">'+T("الجدول","Table")+'</button>'
    +'<button type="button" class="btn ghost" id="hc2GraphBtn">'+T("الرسم والاستخراج","Graph and extraction")+'</button>'
    +'<button type="button" class="btn ghost" id="hc2NewBtn">'+T("تشغيل جديد","New run")+'</button>'
    +'</div>'
    +'<div id="hc2Drawer"></div>'
    +'<div id="hc2Result"></div>'
    +feedbackBox()+'</div>';
  try{typesetInlineTex(stage);}catch(e){}
  var q=function(s){return stage.querySelector(s);};
  var svg=q("#hc2Svg");
  session._orbMenuControls=function(){
    return [{title:T("تجربة تبريد نيوتن","Newton cooling experiment"),
      lines:[T("الخطوة الحالية: ","Current step: ")+hc2StepName(h),
             T("صفوف مسجلة: ","Rows recorded: ")+hc2ValidRows(h).length]}];
  };

  function stepIndex(){
    if(h.grade)return 5;
    if(h.submitted)return 4;
    if(h.runEnded&&h.roomMean!=null)return 3;
    if(h.runEnded)return 2;
    if(h.timed)return 1;
    return 0;
  }
  function hc2StepName(hh){
    var names=[["إعداد","Set up"],["قياس وتسجيل","Measure"],["جدول","Table"],["رسم","Graph"],["استخراج","Extract"],["نتيجة","Result"]];
    var s=names[stepIndex()];return T(s[0],s[1]);
  }
  function guidance(){
    if(h.grade)return T("انتهت التجربة وحُفظت نتيجتها. تقدر تبدأ تشغيلًا جديدًا من الزر أسفل البنش.",
      "The experiment is finished and saved. You can start a new run from the button below the bench.");
    if(h.pending)return T("اكتب قراءة الحرارة وزمن اللفة كما قرأتهما من الصورة المجمدة وساعة الإيقاف. اللفة التالية مقفولة حتى تكتب هذا الصف.",
      "Type the temperature and the lap time as you read them from the frozen scale and the stopwatch. The next lap is locked until this row is typed.");
    if(h.timed){
      var next=h.nextMarkMin*60;
      return T("قلّب ثلاث ضربات كاملة قبل العلامة، واقرأ العمود في موضع القراءة، واضغط LAP عند العلامة. العلامة التالية عند ",
        "Stir three full strokes before the mark, read the column in the reading position, and press LAP at the mark. Next mark at ")
        +hc2FmtClock(next)+T(" من زمن البنش."," bench time.");
    }
    if(h.runEnded&&h.roomF==null&&!h.roomSkipped){
      if(h.thermoPos!=="room")return T("انتهى التشغيل. اسحب الترمومتر إلى كأس ماء الغرفة وانتظر استقرار العمود، ثم اقرأ حرارة الغرفة مرة ثانية بنفس الترمومتر.",
        "The run has ended. Drag the thermometer into the room water beaker and wait for the column to settle, then read room temperature again with the same thermometer.");
      var left=h.finalRoomAt==null?HC2.ROOM_SETTLE:Math.max(0,HC2.ROOM_SETTLE-(h.totalBenchMin*60-h.finalRoomAt));
      if(left>0)return T("العمود يستقر في ماء الغرفة: الكتابة تُفتح بعد ","The column is settling in the room water: typing unlocks in ")
        +Math.ceil(left)+T(" ثانية بنش."," bench seconds.");
      return T("اكتب حرارة الغرفة الثانية كما قرأتها، ثم اكتب متوسط القراءتين بنفسك في درج الجدول.",
        "Type the second room temperature as you read it, then type the mean of the two readings yourself in the table drawer.");
    }
    if(h.runEnded&&h.roomMean==null)return T("افتح درج الجدول واكتب متوسط قراءتي حرارة الغرفة بنفسك.",
      "Open the table drawer and type the mean of the two room readings yourself.");
    if(h.runEnded)return T("افتح الرسم والاستخراج: وازِن خطك على النقاط بيدك، واكتب نقطتين على خطك ثم الميل ثم k.",
      "Open graph and extraction: balance your line on the points by hand, type two points on your line, then the slope, then k.");
    if(h.roomI==null)return T("الترمومتر في ماء الغرفة. افتح موضع القراءة، واقرأ العمود بين تدريجات نصف الدرجة، واكتب حرارة الغرفة في درج الجدول. نفس الترمومتر سيقيس السائل، فيلغي صفره نفسه من فرق الحرارة.",
      "The thermometer is in the room water. Open the reading position, read the column between the half-degree divisions, and type the room temperature in the table drawer. The same thermometer will measure the liquid, so its zero cancels in the excess.");
    if(h.vesselPos==="rest")return h.exam
      ?T("الوعاء المرمّز موضوع على الحصيرة العازلة. اسحب الإبريق فوقه وأمِله لتصب حتى خط 120 mL.",
        "The coded vessel stands on the insulating mat. Drag the jug over it and tilt to pour to the 120 mL line.")
      :T("اسحب وعاءً إلى الحصيرة العازلة: النحاس، أو النحاس بعد لف غلاف اللباد حوله بسحبه إليه، أو الزجاج.",
        "Drag a vessel onto the insulating mat: the copper, the copper after wrapping the felt jacket round it by dragging the jacket to it, or the glass.");
    if(h.volume<HC2.VOL_MIN)return T("اسحب الإبريق فوق الوعاء وأمِله بسحبه لأسفل لتصب الماء حتى خط 120 mL المحفور. الحجم الحالي لا يكفي لغمر البصيلة كما يجب.",
      "Drag the jug over the vessel and pull down to tilt it, pouring to the etched 120 mL line. The present volume would not immerse the bulb properly.");
    if(h.volume>HC2.VOL_MAX)return T("الماء فوق حد الغطاء: اسحب الوعاء من حافته نحو الإبريق لتصب الفائض راجعًا حتى تقترب من خط 120 mL.",
      "The water is above what the lid allows: drag the vessel by its rim toward the jug to pour the excess back, near the 120 mL line.");
    if(!h.lidOn)return T("اسحب الغطاء إلى فوهة الوعاء حتى يستقر، واسحب الترمومتر إلى الوعاء واضبط عمق بصيلته في الثلث الأوسط من الماء بسحب المشبك رأسيًا.",
      "Drag the lid onto the vessel mouth until it seats, drag the thermometer to the vessel, and set its bulb in the middle third of the water by dragging the clamp vertically.");
    if(h.thermoPos!=="vessel")return T("اسحب الترمومتر إلى الوعاء عبر فتحة الغطاء، واضبط بصيلته في الثلث الأوسط من الماء.",
      "Drag the thermometer into the vessel through the lid hole, with its bulb in the middle third of the water.");
    if(h.vesselPos==="mat"&&h.Tliq<76)return T("اسحب الوعاء من حافته إلى السخان، وأدر مقبض القدرة بسحبه دائريًا، وسخّن حتى يقترب العمود من 84 درجة. التسخين السريع يجعل السائل أسخن من العمود، فخفف القدرة قرب الهدف.",
      "Drag the vessel by its rim onto the hotplate, turn the power knob by circular drag, and heat until the column nears 84 C. Fast heating leaves the liquid hotter than the column, so ease the power near the target.");
    if(h.vesselPos==="hotplate")return T("سخّن حتى يقترب العمود من 84 درجة، ثم أدر المقبض إلى الصفر واسحب الوعاء راجعًا إلى الحصيرة العازلة. فوق 90 درجة يهتز الغطاء ويتصاعد البخار من حافته.",
      "Heat until the column nears 84 C, then turn the knob to zero and drag the vessel back onto the insulating mat. Above 90 C the lid rattles and steam jets at its rim.");
    if(!h.fanOn)return T("شغّل المروحة بلمس مفتاحها، وانتظر نزول العمود، واضغط START على ساعة الإيقاف لحظة مروره بـ80 درجة.",
      "Switch the fan on by tapping its switch, watch the column fall, and press START on the stopwatch as it crosses 80 C.");
    return T("انتظر نزول العمود واضغط START على ساعة الإيقاف لحظة مروره بـ80 درجة. البدء داخل 78.5 إلى 81.5 درجة مقبول، والأقرب إلى 80 أفضل.",
      "Watch the column fall and press START on the stopwatch as it crosses 80 C. Starting between 78.5 and 81.5 C is accepted; closer to 80 is better.");
  }
  function paintScene(){
    svg.innerHTML=hc2SceneSVG(h);
    q("#hc2State").textContent=guidance();
    var si=stepIndex();
    stage.querySelectorAll(".hc2-step").forEach(function(el,i){
      el.classList.toggle("on",i===si);});
    if(h.msg)q("#hc2Hint").textContent=h.msg;
    paintConfirm(); paintPending();
  }
  function say(ar,en){h.msg=T(ar,en);var el=q("#hc2Hint");if(el)el.textContent=h.msg;}
  function paintConfirm(){
    var box=q("#hc2Confirm");
    if(!h.confirm){box.innerHTML="";return;}
    box.innerHTML='<div class="hc2-panel"><p style="margin:0 0 8px;font-weight:700">'+h.confirm.text+'</p>'
      +'<div class="hc2-bar"><button type="button" class="btn amber" id="hc2ConfYes">'
      +T("نعم، أنهِ التشغيل","Yes, end the run")+'</button>'
      +'<button type="button" class="btn ghost" id="hc2ConfNo">'
      +T("لا، أكمل التشغيل","No, keep the run")+'</button></div></div>';
    q("#hc2ConfYes").onclick=function(){var f=h.confirm.onYes;h.confirm=null;f();};
    q("#hc2ConfNo").onclick=function(){h.confirm=null;paintScene();};
  }
  function paintPending(){
    var box=q("#hc2Pending");
    if(!h.pending){box.innerHTML="";return;}
    if(box.dataset.mark==String(h.pending.markMin)&&box.innerHTML)return;
    box.dataset.mark=String(h.pending.markMin);
    box.innerHTML='<div class="hc2-panel"><h3 style="margin:0 0 6px">'
      +T("الصورة المجمدة عند اللفة، علامة ","Frozen scale at the lap, mark ")
      +h.pending.markMin+T(" دقيقة بنش"," bench minutes")+'</h3>'
      +'<p class="small" style="margin:0 0 8px">'+T("اقرأ قمة العمود الأحمر بين تدريجات نصف الدرجة واكتبها لعشر درجة، واكتب زمن اللفة كما ظهر على وجه ساعة الإيقاف.",
        "Read the top of the red column between the half-degree divisions to a tenth of a degree, and type the lap time as it stood on the stopwatch face.")+'</p>'
      +hc2ScalePanelSVG(h.pending.ind,T("مقياس الترمومتر المجمد عند اللفة","Frozen thermometer scale at the lap"))
      +'<div class="hc2-fields">'
      +'<label>T (°C)<input type="text" inputmode="decimal" id="hc2InT" autocomplete="off"></label>'
      +'<label>'+T("زمن اللفة، دقائق","Lap time, minutes")+'<input type="text" inputmode="numeric" id="hc2InMin" autocomplete="off"></label>'
      +'<label>'+T("ثوانٍ","Seconds")+'<input type="text" inputmode="numeric" id="hc2InSec" autocomplete="off"></label>'
      +'<button type="button" class="btn primary" id="hc2RecBtn" style="min-height:52px">'
      +T("تسجيل الصف","Record row")+'</button></div>'
      +'<p class="hc2-err" id="hc2PendErr"></p></div>';
    if(h.exam){["hc2InT","hc2InMin","hc2InSec"].forEach(function(id){
      var el=q("#"+id); if(el)el.onpaste=function(){return false;};});}
    q("#hc2RecBtn").onclick=recordPending;
    var first=q("#hc2InT"); if(first&&window.innerWidth>700)first.focus();
  }
  function recordPending(){
    var err=q("#hc2PendErr");
    var tRaw=q("#hc2InT").value, minRaw=q("#hc2InMin").value, secRaw=q("#hc2InSec").value;
    var Tv=hc2ParseNum(tRaw), mn=hc2ParseNum(minRaw), sc=hc2ParseNum(secRaw);
    function reject(ar,en){err.textContent=T(ar,en);}
    if(isNaN(Tv))return reject("اكتب حرارة مقروءة من المقياس.","Type a temperature read from the scale.");
    if(hc2Decimals(tRaw)>1)return reject("المقياس لا يُقرأ لأجزاء المئة من الدرجة: اكتب لعشر درجة واحدة.",
      "The scale cannot be read to hundredths of a degree: type to one tenth.");
    if(Tv>100)return reject("فوق قمة مقياس الترمومتر.","Above the top of the thermometer scale.");
    if(Tv<0)return reject("تحت قاع مقياس الترمومتر.","Below the bottom of the thermometer scale.");
    if(h.roomI!=null&&Tv<=h.roomI)return reject("عند حرارة الغرفة أو دونها: فرق الحرارة لن يكون موجبًا ولوغاريتمه غير معرف.",
      "At or below room temperature: the excess would not be positive and its logarithm is undefined.");
    if(Tv>82.5)return reject("أسخن من حرارة البدء: السخان مطفأ والسائل لا يكتسب حرارة.",
      "Hotter than the starting temperature: the heater is off and the liquid cannot gain heat.");
    if(isNaN(mn)||isNaN(sc)||mn<0||sc<0||sc>=60||mn>32)
      return reject("هذا ليس زمنًا أظهرته ساعة الإيقاف في هذا التشغيل.",
        "That is not a time this stopwatch showed during the run.");
    var tMin=mn+sc/60;
    var prev=hc2ValidRows(h);
    if(prev.length&&tMin<=prev[prev.length-1].tMin)
      return reject("الأزمنة يجب أن تزيد نزولًا في الجدول.","Times must increase down the table.");
    var row={markMin:h.pending.markMin,tMin:tMin,T:Tv,lapSec:h.pending.lapSec,
      ind:h.pending.ind,strokes:h.pending.strokes};
    h.rows.push(row); h.pending=null;
    q("#hc2Pending").dataset.mark="";
    var valid=hc2ValidRows(h).length;
    var excess=Tv-(h.roomI||0);
    if(row.markMin>=30||(valid>=HC2.MIN_ROWS&&excess<=HC2.END_EXCESS)){
      endRun("protocol");
      say("اكتمل التشغيل: "+valid+" صفوف صالحة. انقل الترمومتر إلى ماء الغرفة لقراءة حرارة الغرفة الثانية.",
        "Run complete: "+valid+" valid rows. Move the thermometer to the room water for the second room reading.");
    }else{
      say("سُجّل الصف كما كتبته. العلامة التالية عند "+hc2FmtClock(h.nextMarkMin*60)+" من زمن البنش: قلّب قبلها واقرأ العمود.",
        "Row recorded as typed. Next mark at "+hc2FmtClock(h.nextMarkMin*60)+" bench time: stir before it and read the column.");
    }
    paintScene(); paintDrawer();
  }
  function endRun(reason){
    h.timed=false; h.runEnded=true; h.endReason=reason; h.pending=null;
    h.drawer="table";
  }
  function paintDrawer(){
    var box=q("#hc2Drawer");
    if(h.drawer==="table")box.innerHTML=tableHTML();
    else if(h.drawer==="graph")box.innerHTML=graphHTML();
    else if(h.drawer==="reading")box.innerHTML=readingHTML();
    else {box.innerHTML="";return;}
    wireDrawer();
  }
  function readingHTML(){
    return '<div class="hc2-panel"><h3 style="margin:0 0 6px">'
      +T("موضع القراءة: عينك عمودية على المقياس","Reading position: eye square to the scale")+'</h3>'
      +'<p class="small" style="margin:0 0 8px">'+T("التدريج الصغير نصف درجة. قدّر قمة العمود بين تدريجين لعشر درجة، ولا توجد قراءة رقمية جاهزة.",
        "The minor division is half a degree. Estimate the column top between divisions to a tenth; there is no ready-made digital value.")+'</p>'
      +'<div id="hc2ReadScale">'+hc2ScalePanelSVG(hc2Indicated(h),T("مقياس الترمومتر في موضع القراءة","Thermometer scale in the reading position"))+'</div></div>';
  }
  function tableHTML(){
    var roomMean=h.roomMean;
    var rows=h.rows.map(function(r,i){
      if(r.missed)return '<tr><td>'+(i+1)+'</td><td colspan="4">'
        +T("فاتت العلامة","Missed mark")+' '+r.markMin+' min</td><td></td></tr>';
      if(r.struck)return '<tr><td>'+(i+1)+'</td><td colspan="4">'
        +T("صف مشطوب","Struck row")+' '+r.markMin+' min</td><td></td></tr>';
      var E=roomMean!=null?r.T-roomMean:null;
      return '<tr><td>'+(i+1)+'</td><td dir="ltr">'+r.tMin.toFixed(2)+'</td>'
        +'<td dir="ltr">'+r.T.toFixed(1)+'</td>'
        +'<td dir="ltr">'+(E!=null?E.toFixed(1):"—")+'</td>'
        +'<td dir="ltr">'+(E!=null&&E>0?Math.log(E).toFixed(3):"—")+'</td>'
        +'<td>'+(!h.exam&&!h.struckUsed&&!h.submitted
          ?'<button type="button" class="btn ghost sm" data-strike="'+i+'">'+T("اشطب","Strike")+'</button>':"")
        +'</td></tr>';
    }).join("");
    var settleLeft=0;
    if(h.runEnded&&h.roomF==null&&h.thermoPos==="room"&&h.finalRoomAt!=null)
      settleLeft=Math.max(0,HC2.ROOM_SETTLE-(h.totalBenchMin*60-h.finalRoomAt));
    return '<div class="hc2-panel"><h3 style="margin:0 0 6px">'+T("جدول القياسات","Measurements table")+'</h3>'
      +'<p class="small" style="margin:0 0 8px">'+T("ساعة البنش الآن ","Bench stopwatch now ")
      +'<b dir="ltr" id="hc2MiniWatch">'+hc2FmtClock(h.tRun)+'</b>'
      +(h.timed?T("، العلامة التالية "," · next mark ")+'<b dir="ltr">'+hc2FmtClock(h.nextMarkMin*60)+'</b>':"")
      +'</p>'
      +'<div class="hc2-fields">'
      +'<label>'+T("حرارة الغرفة قبل (°C)","Room before (°C)")
      +'<input type="text" inputmode="decimal" id="hc2RoomI" value="'+(h.roomI!=null?h.roomI:"")+'" '+(h.timed||h.runEnded?"disabled":"")+'></label>'
      +'<label>'+T("حرارة الغرفة بعد (°C)","Room after (°C)")
      +'<input type="text" inputmode="decimal" id="hc2RoomF" value="'+(h.roomF!=null?h.roomF:"")+'" '
      +((h.runEnded&&settleLeft<=0&&h.thermoPos==="room")?"":"disabled")+'>'
      +(settleLeft>0?'<span class="small">'+T("يُفتح بعد ","unlocks in ")+Math.ceil(settleLeft)+T(" ثانية بنش"," bench s")+'</span>':"")
      +'</label>'
      +'<label>'+T("متوسط حرارة الغرفة (°C)","Mean room (°C)")
      +'<input type="text" inputmode="decimal" id="hc2RoomMean" value="'+(h.roomMean!=null?h.roomMean:"")+'" '
      +((h.roomF!=null||h.roomSkipped)?"":"disabled")+'></label>'
      +'<button type="button" class="btn primary" id="hc2RoomSave" style="min-height:52px">'
      +T("حفظ قراءات الغرفة","Save room readings")+'</button>'
      +(h.runEnded&&h.roomF==null&&!h.roomSkipped
        ?'<button type="button" class="btn ghost" id="hc2RoomSkip" style="min-height:52px">'
          +T("تخطي القراءة الثانية","Skip second reading")+'</button>':"")
      +'</div><p class="hc2-err" id="hc2RoomErr"></p>'
      +'<div style="overflow-x:auto"><table class="tt"><thead><tr><th>#</th>'
      +'<th dir="ltr">t / min</th><th dir="ltr">T / °C</th>'
      +'<th dir="ltr">(T − T<sub>room</sub>) / °C</th>'
      +'<th dir="ltr">ln[(T − T<sub>room</sub>)/1 °C]</th><th></th></tr></thead>'
      +'<tbody>'+(rows||'<tr><td colspan="6">'+T("لا صفوف بعد","No rows yet")+'</td></tr>')+'</tbody></table></div>'
      +'<p class="small">'+T("العمودان الأخيران محسوبان من قراءاتك أنت ومتوسط حرارة الغرفة الذي كتبته.",
        "The last two columns are calculated from your own typed readings and your typed room mean.")+'</p></div>';
  }
  function graphGeom(){return {W:720,H:460,L:78,R:24,Tp:26,B:58,xMax:30,yMin:2.3,yMax:4.2};}
  function graphHTML(){
    var G=graphGeom();
    var X=function(t){return G.L+(G.W-G.L-G.R)*t/G.xMax;};
    var Y=function(y){return G.Tp+(G.H-G.Tp-G.B)*(G.yMax-y)/(G.yMax-G.yMin);};
    var s='<div class="hc2-panel"><h3 style="margin:0 0 6px">'
      +T("الرسم والاستخراج","Graph and extraction")+'</h3>';
    var valid=hc2ValidRows(h);
    var span=valid.length>1?valid[valid.length-1].tMin-valid[0].tMin:0;
    if(h.roomMean==null){
      s+='<p class="small">'+T("اكتب متوسط حرارة الغرفة في درج الجدول أولًا، فالنقاط تُرسم من قراءاتك ومتوسطك أنت.",
        "Type the mean room temperature in the table drawer first: points are plotted from your readings and your mean.")+'</p>';
    }
    s+='<svg id="hc2Graph" viewBox="0 0 '+G.W+' '+G.H+'" dir="ltr" style="width:100%;height:auto;display:block;touch-action:none" role="img" aria-label="'
      +T("رسم لوغاريتم فرق الحرارة مقابل الزمن","Graph of logarithm of temperature excess against time")+'">';
    s+='<rect x="'+G.L+'" y="'+G.Tp+'" width="'+(G.W-G.L-G.R)+'" height="'+(G.H-G.Tp-G.B)+'" fill="#fdfdf8" stroke="#8a939b"/>';
    for(var gy=2.3;gy<=4.201;gy+=0.02){
      var major=Math.abs(gy*10-Math.round(gy*10))<1e-6;
      s+='<line x1="'+G.L+'" y1="'+Y(gy)+'" x2="'+(G.W-G.R)+'" y2="'+Y(gy)+'" stroke="'+(major?"#b9c6ce":"#e3eaee")+'" stroke-width="1"/>';
      if(major)s+='<text x="'+(G.L-8)+'" y="'+(Y(gy)+4)+'" font-size="13" text-anchor="end" fill="#33424b">'+gy.toFixed(1)+'</text>';
    }
    for(var gx=0;gx<=30;gx+=0.5){
      var gm=gx%3===0;
      s+='<line x1="'+X(gx)+'" y1="'+G.Tp+'" x2="'+X(gx)+'" y2="'+(G.H-G.B)+'" stroke="'+(gm?"#b9c6ce":"#e3eaee")+'" stroke-width="1"/>';
      if(gm)s+='<text x="'+X(gx)+'" y="'+(G.H-G.B+20)+'" font-size="13" text-anchor="middle" fill="#33424b">'+gx+'</text>';
    }
    s+='<text x="'+((G.L+G.W-G.R)/2)+'" y="'+(G.H-8)+'" font-size="15" font-weight="700" text-anchor="middle" fill="#33424b">t / min</text>';
    s+='<text x="20" y="'+((G.Tp+G.H-G.B)/2)+'" font-size="15" font-weight="700" text-anchor="middle" fill="#33424b" transform="rotate(-90 20 '+((G.Tp+G.H-G.B)/2)+')">ln[(T − T_room)/1 °C]</text>';
    if(h.roomMean!=null){
      var pts=hc2Points(h);
      if(h.lineY0==null&&pts.length){
        var meanY=pts.reduce(function(a,p){return a+p.y;},0)/pts.length;
        h.lineY0=meanY;h.lineY1=meanY;h.spanEnd=pts[pts.length-1].t;
      }
      if(h.lineY0!=null){
        s+='<line id="hc2Line" x1="'+X(0)+'" y1="'+Y(h.lineY0)+'" x2="'+X(h.spanEnd||30)+'" y2="'+Y(h.lineY1)+'" stroke="#17762e" stroke-width="3"/>';
        s+='<circle data-handle="0" cx="'+X(0)+'" cy="'+Y(h.lineY0)+'" r="18" fill="#17762e" stroke="#fff" stroke-width="3" style="cursor:ns-resize"/>';
        s+='<circle data-handle="1" cx="'+X(h.spanEnd||30)+'" cy="'+Y(h.lineY1)+'" r="18" fill="#17762e" stroke="#fff" stroke-width="3" style="cursor:ns-resize"/>';
        s+='<text id="hc2HandleTxt" x="'+(G.L+8)+'" y="'+(G.Tp+20)+'" font-size="14" font-weight="700" fill="#17762e"></text>';
      }
      if(h.fitShown){
        var fit=hc2Fit(pts);
        if(fit)s+='<line x1="'+X(0)+'" y1="'+Y(fit.b)+'" x2="'+X(h.spanEnd||30)+'" y2="'+Y(fit.m*(h.spanEnd||30)+fit.b)+'" stroke="#7b1fa2" stroke-width="2.5" stroke-dasharray="8 5"/>';
      }
      pts.forEach(function(p){
        var dy=0.1/Math.max(1,p.E);
        s+='<line x1="'+X(p.t)+'" y1="'+Y(p.y-dy)+'" x2="'+X(p.t)+'" y2="'+Y(p.y+dy)+'" stroke="#90a4ae" stroke-width="2"/>'
          +'<circle cx="'+X(p.t)+'" cy="'+Y(p.y)+'" r="6" fill="#1565c0" stroke="#fff" stroke-width="2"/>';
      });
    }
    s+='</svg>';
    if(!h.runEnded){
      s+='<p class="small">'+T("المحاور مرسومة من أول لحظة. النقاط تظهر من جدولك فقط، وخطك ترسمه بيدك بعد اكتمال التشغيل.",
        "The axes are drawn from the first second. Points appear only from your table, and you draw your line by hand after the run.")+'</p>';
    }else if(valid.length<HC2.MIN_ROWS||span<21){
      s+='<p class="hc2-err">'+T("لا استخراج بعد: عندك ","No extraction yet: you have ")+valid.length
        +T(" صفوف صالحة على مدى "," valid rows spanning ")+span.toFixed(1)
        +T(" دقيقة، والمطلوب 9 صفوف على مدى 21 دقيقة على الأقل. ابدأ تشغيلًا جديدًا.",
          " minutes; 9 rows spanning at least 21 minutes are required. Start a new run.")+'</p>';
    }else if(!h.submitted){
      s+='<p class="small">'+T("اسحب مقبضي الخط الأخضر رأسيًا حتى يوازن خطك النقاط، ثم اقرأ نقطتين متباعدتين على خطك نفسه واكتبهما، ثم الميل، ثم k بوحدة لكل ثانية.",
        "Drag the two green line handles vertically until your line balances the points, then read two well separated points on your own line and type them, then the slope, then k in per second.")+'</p>'
        +'<div class="hc2-fields" dir="ltr">'
        +'<label>t1 / min<input type="text" inputmode="decimal" id="hc2T1"></label>'
        +'<label>y1<input type="text" inputmode="decimal" id="hc2Y1"></label>'
        +'<label>t2 / min<input type="text" inputmode="decimal" id="hc2T2"></label>'
        +'<label>y2<input type="text" inputmode="decimal" id="hc2Y2"></label>'
        +'<label>m / min⁻¹<input type="text" inputmode="decimal" id="hc2M"></label>'
        +'<label>k / s⁻¹<input type="text" inputmode="decimal" id="hc2K" placeholder="8.3e-4"></label>'
        +'<button type="button" class="btn primary" id="hc2SubmitK" style="min-height:52px">'
        +T("تسليم k","Submit k")+'</button></div>'
        +'<p class="hc2-err" id="hc2ExtErr"></p>';
    }else{
      s+='<p class="small">'+T("سلّمت k. تقدر الآن تطلب خط المربعات الصغرى للمقارنة، وقيمتك المسلمة لا تتغير بعده.",
        "You have submitted k. You may now request the least squares line for comparison; your submitted value cannot change after it.")+'</p>'
        +(!h.fitShown?'<button type="button" class="btn ghost" id="hc2FitBtn" style="min-height:52px">'
          +T("إظهار خط المربعات الصغرى","Show least squares line")+'</button>':"");
    }
    s+='</div>';
    return s;
  }
  function parseSci(s){
    s=(""+s).replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-1632);})
      .replace(/٫/g,".").replace(/[×x]\s*10\^?(-?\d+)/i,"e$1").trim();
    var v=parseFloat(s); return isFinite(v)?v:NaN;
  }
  function submitExtraction(){
    var err=q("#hc2ExtErr");
    var t1=hc2ParseNum(q("#hc2T1").value),y1=hc2ParseNum(q("#hc2Y1").value),
        t2=hc2ParseNum(q("#hc2T2").value),y2=hc2ParseNum(q("#hc2Y2").value),
        m=parseSci(q("#hc2M").value),k=parseSci(q("#hc2K").value);
    function reject(ar,en){err.textContent=T(ar,en);h.corrections++;}
    if([t1,y1,t2,y2,m,k].some(isNaN))
      return reject("اكتب النقطتين والميل وk كلها بأرقام.","Type both points, the slope and k as numbers.");
    var valid=hc2ValidRows(h);
    var span=valid[valid.length-1].tMin-valid[0].tMin;
    if(t2-t1<0.8*span)
      return reject("النقطتان أقرب مما يجب: الفاصل بينهما "+(t2-t1).toFixed(1)
        +" دقيقة، والمطلوب 80٪ على الأقل من مدى قراءاتك ("+(0.8*span).toFixed(1)+" دقيقة).",
        "The points are too close: their separation is "+(t2-t1).toFixed(1)
        +" min, and at least 80 percent of your span ("+(0.8*span).toFixed(1)+" min) is required.");
    var lineAt=function(t){return h.lineY0+(h.lineY1-h.lineY0)*t/(h.spanEnd||30);};
    if(Math.abs(y1-lineAt(t1))>0.003||Math.abs(y2-lineAt(t2))>0.003)
      return reject("إحدى النقطتين ليست على خطك: اقرأها من الخط الأخضر نفسه.",
        "One of the points is not on your line: read it from the green line itself.");
    if(m>=0||k<=0)
      return reject("لوغاريتم فرق الحرارة ينخفض مع تبريد السائل، فالميل سالب وk موجب.",
        "The logarithm of the excess falls as the liquid cools, so the slope is negative and k is positive.");
    var mCalc=(y2-y1)/(t2-t1);
    if(Math.abs(m-mCalc)/Math.abs(mCalc)>0.005)
      return reject("الميل لا يطابق نقطتيك: m يساوي (y2 ناقص y1) على (t2 ناقص t1). راجع الحساب.",
        "The slope does not match your two points: m equals (y2 minus y1) over (t2 minus t1). Check the arithmetic.");
    var kCalc=-m/60;
    if(Math.abs(k-kCalc)/kCalc>0.005)
      return reject("تحويل الوحدة لا يطابق: k بوحدة لكل ثانية يساوي سالب الميل مقسومًا على 60.",
        "The unit conversion does not match: k in per second equals minus the slope divided by 60.");
    h.submitted={t1:t1,y1:y1,t2:t2,y2:y2,m:m,k:k};
    h.grade=hc2Grade(h);
    paintScene(); paintDrawer(); paintResult();
  }
  function paintResult(){
    var box=q("#hc2Result");
    if(!h.grade){box.innerHTML="";return;}
    var g=h.grade;
    var band=g.dev<=1.5?T("شريط العلامات الكاملة للانحراف","Full deviation band")
      :g.dev<=4?T("شريط قريب","Near band"):g.dev<=9?T("شريط متوسط","Middle band")
      :T("شريط بعيد","Far band");
    box.innerHTML='<div class="hc2-panel"><h3 style="margin:0 0 8px">'+T("النتيجة","Result")+'</h3>'
      +'<div class="lab-extract">'
      +'<div class="lab-xrow" style="gap:14px"><span>'+T("ثابت التبريد الذي استخرجته","Your extracted cooling constant")
      +'</span><b dir="ltr">k = '+h.submitted.k.toExponential(3)+' s⁻¹</b></div>'
      +'<div class="lab-xrow" style="gap:14px"><span>'+T("القيمة الحقيقية لنظامك","True value for your system")
      +'</span><b dir="ltr">k = '+g.kTrue.toExponential(3)+' s⁻¹</b></div>'
      +'<div class="lab-xrow" style="gap:14px"><span>'+T("الانحراف","Deviation")+'</span><b dir="ltr">'
      +g.dev.toFixed(2)+'% · '+band+'</b></div>'
      +'<div class="lab-xrow" style="gap:14px"><span>'+T("درجة الانحراف","Deviation marks")+'</span><b dir="ltr">'
      +g.devMarks.toFixed(1)+' / 70</b></div>'
      +'<div class="lab-xrow" style="gap:14px"><span>'+T("الجدول والبروتوكول","Table and protocol")+'</span><b dir="ltr">'
      +g.protocol.toFixed(1)+' / 15</b></div>'
      +'<div class="lab-xrow" style="gap:14px"><span>'+T("الرسم والاستخراج","Graph and extraction")+'</span><b dir="ltr">'
      +g.graph.toFixed(1)+' / 15</b></div>'
      +'<div class="lab-xrow" style="gap:14px"><span>'+T("الدرجة الكلية","Total grade")+'</span><b dir="ltr">'
      +g.total+' / 100</b></div></div>'
      +'<p class="small">'+hc2Remark(h,g)+'</p>'
      +'<button type="button" class="btn primary block" id="hc2Finish" style="min-height:52px" '
      +(h.finishedSaved?"disabled":"")+'>'
      +T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")+'</button></div>';
    var fb=q("#hc2Finish");
    if(fb)fb.onclick=function(){
      if(h.finishedSaved)return;
      h.finishedSaved=true; session.finished=true; fb.disabled=true;
      try{window.LAB_REPORT={n:2,
        rows:hc2ValidRows(h).map(function(r){return [r.tMin,r.T,+(r.T-h.roomMean).toFixed(1),
          +Math.log(r.T-h.roomMean).toFixed(3)];}),
        meta:{vessel:h.vessel,roomMean:h.roomMean,slope:h.submitted.m,
          kExt:h.submitted.k,kTrue:g.kTrue,grade:g.total},
        result:{sym:"k",value:h.submitted.k,unit:"/s",accepted:g.kTrue,errPct:g.dev}};}catch(e){}
      var explain=T("رسمت لوغاريتم فرق الحرارة مقابل الزمن من قراءاتك أنت على الترمومتر المرسوم وساعة الإيقاف، ووازنت خطك على النقاط بيدك، فخرج الميل "
        +h.submitted.m.toFixed(4)+" لكل دقيقة، ومنه k يساوي "+h.submitted.k.toExponential(3)
        +" لكل ثانية، مقابل القيمة الحقيقية "+g.kTrue.toExponential(3)
        +" لكل ثانية، بانحراف "+g.dev.toFixed(2)+"٪ ودرجة "+g.total+" من 100. اللوغاريتم حوّل منحنى التبريد الأسي إلى خط مستقيم ميله سالب k، وقراءاتك الموزعة على مدى واسع هي ما جعلت الميل دقيقًا.",
        "You plotted the logarithm of the temperature excess against time from your own thermometer and stopwatch readings, balanced your line on the points by hand, and got a slope of "
        +h.submitted.m.toFixed(4)+" per minute, giving k = "+h.submitted.k.toExponential(3)
        +" per second against the true value "+g.kTrue.toExponential(3)
        +" per second, a deviation of "+g.dev.toFixed(2)+" percent and a grade of "+g.total
        +" out of 100. The logarithm turned the exponential cooling curve into a straight line of slope minus k, and your readings spread over a wide span are what made that slope accurate.");
      completeExp(session.exp,g.total,explain);
      paintScene();
    };
  }
  function wireDrawer(){
    var save=q("#hc2RoomSave");
    if(save)save.onclick=function(){
      var err=q("#hc2RoomErr");
      function reject(ar,en){err.textContent=T(ar,en);}
      if(h.roomI==null&&!h.timed&&!h.runEnded){
        var v=hc2ParseNum(q("#hc2RoomI").value);
        if(isNaN(v)||v<10||v>40)
          return reject("هذه لا يمكن أن تكون حرارة ماء الغرفة.","That cannot be the temperature of the room water.");
        if(hc2Decimals(q("#hc2RoomI").value)>1)
          return reject("المقياس لا يُقرأ لأجزاء المئة: اكتب لعشر درجة.","The scale cannot be read to hundredths: type to one tenth.");
        h.roomI=v;
        say("سُجلت حرارة الغرفة قبل التشغيل كما كتبتها. اختر الوعاء الآن.",
          "Room temperature before the run recorded as typed. Choose the vessel now.");
      }
      if(h.runEnded&&h.roomF==null&&!h.roomSkipped){
        var vf=hc2ParseNum(q("#hc2RoomF").value);
        if(isNaN(vf)||vf<10||vf>40)
          return reject("هذه لا يمكن أن تكون حرارة ماء الغرفة.","That cannot be the temperature of the room water.");
        h.roomF=vf;
        say("سُجلت حرارة الغرفة بعد التشغيل. اكتب متوسط القراءتين بنفسك.",
          "Room temperature after the run recorded. Type the mean of the two readings yourself.");
        paintScene();paintDrawer();return;
      }
      if(h.roomF!=null||h.roomSkipped){
        var vm=hc2ParseNum(q("#hc2RoomMean").value);
        if(isNaN(vm))return reject("اكتب متوسط قراءتي حرارة الغرفة.","Type the mean of the two room readings.");
        var expected=h.roomSkipped?h.roomI:(h.roomI+h.roomF)/2;
        if(Math.abs(vm-expected)>0.05){
          h.roomMeanTries++;
          return reject("المتوسط لا يطابق قراءتيك: المتوسط هو مجموع القراءتين مقسومًا على 2. راجع الحساب، بلا عقوبة.",
            "The mean does not match your two readings: the mean is their sum divided by 2. Check the arithmetic, without penalty.");
        }
        h.roomMean=vm; h.drawer="graph";
        say("المتوسط صحيح. افتح الرسم ووازِن خطك على النقاط.",
          "Mean correct. Open the graph and balance your line on the points.");
      }
      paintScene();paintDrawer();
    };
    var skip=q("#hc2RoomSkip");
    if(skip)skip.onclick=function(){
      h.roomSkipped=true;
      say("تخطيت قراءة الغرفة الثانية: سيُستخدم متوسطك من القراءة الأولى وحدها، وتخسر علاماتها في البروتوكول.",
        "Second room reading skipped: your mean will use the first reading alone, and its protocol marks are lost.");
      paintScene();paintDrawer();
    };
    stage.querySelectorAll("[data-strike]").forEach(function(bt){
      bt.onclick=function(){
        if(h.exam||h.struckUsed)return;
        var r=h.rows[+bt.dataset.strike];
        if(r){r.struck=true;h.struckUsed=true;
          say("شُطب الصف وسُجل الشطب. الشطب مرة واحدة في التدريب فقط.",
            "Row struck and the strike recorded. One strike only, in practice.");
          paintScene();paintDrawer();}
      };
    });
    var sub=q("#hc2SubmitK"); if(sub)sub.onclick=submitExtraction;
    var fit=q("#hc2FitBtn");
    if(fit)fit.onclick=function(){h.fitShown=true;paintDrawer();};
    var graph=q("#hc2Graph");
    if(graph&&h.lineY0!=null&&!h.submitted){
      var G=graphGeom(),dragH=null;
      var pt=function(e){var r=graph.getBoundingClientRect();
        return {x:(e.clientX-r.left)*G.W/r.width,y:(e.clientY-r.top)*G.H/r.height};};
      graph.addEventListener("pointerdown",function(e){
        var hd=e.target.getAttribute&&e.target.getAttribute("data-handle");
        if(hd!=null){dragH=+hd;graph.setPointerCapture(e.pointerId);}
      });
      graph.addEventListener("pointermove",function(e){
        if(dragH==null)return;
        var p=pt(e);
        var y=G.yMax-(p.y-G.Tp)/(G.H-G.Tp-G.B)*(G.yMax-G.yMin);
        y=Math.max(G.yMin,Math.min(G.yMax,y));
        if(dragH===0)h.lineY0=y;else h.lineY1=y;
        var line=q("#hc2Line");
        var Y=function(v){return G.Tp+(G.H-G.Tp-G.B)*(G.yMax-v)/(G.yMax-G.yMin);};
        if(line){line.setAttribute("y1",Y(h.lineY0));line.setAttribute("y2",Y(h.lineY1));}
        var handles=graph.querySelectorAll("[data-handle]");
        if(handles[0])handles[0].setAttribute("cy",Y(h.lineY0));
        if(handles[1])handles[1].setAttribute("cy",Y(h.lineY1));
        var txt=q("#hc2HandleTxt");
        if(txt)txt.textContent="("+(dragH===0?0:(h.spanEnd||30).toFixed(1))+" min, "+y.toFixed(3)+")";
      });
      graph.addEventListener("pointerup",function(){dragH=null;});
    }
  }
  /* ---------- bench actions ---------- */
  var audioCtx=null;
  function chime(){
    try{
      audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
      if(audioCtx.state==="suspended")audioCtx.resume();
      var o=audioCtx.createOscillator(),g=audioCtx.createGain();
      o.frequency.value=880;g.gain.value=0.06;
      o.connect(g);g.connect(audioCtx.destination);
      o.start();g.gain.exponentialRampToValueAtTime(0.0001,audioCtx.currentTime+0.35);
      o.stop(audioCtx.currentTime+0.4);
    }catch(e){}
  }
  function disturb(ar,en,onYes){
    h.confirm={text:T(ar,en),onYes:onYes};paintScene();
  }
  function toggleFan(){
    if(h.timed&&h.fanOn){
      disturb("إطفاء المروحة يغير نظام التبريد الذي ينتمي إليه الثابت وينهي هذا التشغيل. هل تنهيه؟",
        "Switching the fan off changes the cooling system the constant belongs to and ends this run. End it?",
        function(){h.fanOn=false;endRun("disturbed");paintScene();paintDrawer();});
      return;
    }
    h.fanOn=!h.fanOn;
    say(h.fanOn?"المروحة تعمل على الدرجة II، على بعد 25 سم من الوعاء.":"المروحة مطفأة.",
      h.fanOn?"Fan running at detent II, 25 cm from the vessel.":"Fan off.");
    paintScene();
  }
  function startPress(){
    var ind=hc2Indicated(h);
    function refuse(ar,en){say(ar,en);paintScene();}
    if(h.roomI==null)return refuse("اقرأ حرارة الغرفة واكتبها أولًا بنفس الترمومتر.",
      "Read and type the room temperature first, with the same thermometer.");
    if(h.vesselPos!=="mat")return refuse("الوعاء ليس على الحصيرة العازلة: التوقيت يبدأ وهو على الحصيرة لا على السخان.",
      "The vessel is not on the insulating mat: timing starts on the mat, not on the hotplate.");
    if(h.power>0)return refuse("السخان ما زال يعمل: أدر المقبض إلى الصفر أولًا.",
      "The heater is still on: turn the knob to zero first.");
    if(!h.lidOn)return refuse("الغطاء غير مستقر على الوعاء: من دونه لا ثابت تبريد واحد يصف النظام.",
      "The lid is not seated: without it no single cooling constant describes the system.");
    if(!h.fanOn)return refuse("المروحة مطفأة: الثابت الذي تقيسه هو ثابت نظام المروحة الهادئة.",
      "The fan is off: the constant you measure belongs to the gentle fan system.");
    if(h.thermoPos!=="vessel")return refuse("الترمومتر ليس في السائل.","The thermometer is not in the liquid.");
    if(h.bulbFrac<0.3)return refuse("بصيلة الترمومتر فوق سطح الماء أو قريبة منه: أنزل المشبك حتى تصير في الثلث الأوسط.",
      "The thermometer bulb is above or near the surface: lower the clamp into the middle third.");
    if(h.bulbFrac>0.75)return refuse("بصيلة الترمومتر تلامس قاع الوعاء: ارفع المشبك حتى تصير في الثلث الأوسط.",
      "The thermometer bulb touches the vessel bottom: raise the clamp into the middle third.");
    if(ind<80-HC2.START_WIN||ind>80+HC2.START_WIN)
      return refuse("العمود عند "+ind.toFixed(1)+" درجة تقريبًا، وخارج نافذة البدء 78.5 إلى 81.5. سخّن أو انتظر النزول حتى يعبر 80.",
        "The column is near "+ind.toFixed(1)+" C, outside the 78.5 to 81.5 start window. Heat, or wait for the fall through 80.");
    h.timed=true;h.tRun=0;h.nextMarkMin=0;h.startInd=ind;h.rows=[];h.missed=0;
    captureLap(0);
    say("بدأ التوقيت عند عبور 80 درجة. اكتب صف الصفر من الصورة المجمدة، ثم قلّب واقرأ واضغط LAP عند كل علامة 3 دقائق.",
      "Timing started at the 80 C crossing. Type row zero from the frozen scale, then stir, read and press LAP at every 3 minute mark.");
    paintScene();
  }
  function captureLap(markMin){
    var strokes=h.strokes.filter(function(t){return h.totalBenchMin*60-t<=75;}).length;
    h.pending={markMin:markMin,ind:hc2Indicated(h),lapSec:h.tRun,strokes:strokes};
    h.lapFrozen=h.tRun;
    h.nextMarkMin=markMin+HC2.MARK_MIN;
    var box=q("#hc2Pending"); if(box)box.dataset.mark="";
  }
  function lapPress(){
    if(!h.timed){startPress();return;}
    if(h.pending){
      say("صف مجمد لم يُكتب بعد: اكتبه أولًا، فاللفة التالية مقفولة حتى يُكتب.",
        "A frozen row is still untyped: type it first; the next lap is locked until it is typed.");
      paintScene();return;
    }
    var markSec=h.nextMarkMin*60;
    if(h.tRun<markSec-HC2.LAP_EARLY){
      say("مبكر جدًا على علامة "+h.nextMarkMin+" دقيقة: اللفة تُقبل من 45 ثانية بنش قبل العلامة.",
        "Too early for the "+h.nextMarkMin+" minute mark: a lap is accepted from 45 bench seconds before the mark.");
      paintScene();return;
    }
    captureLap(h.nextMarkMin);
    chime();
    say("التُقطت اللفة وتجمدت صورة المقياس. اكتب الحرارة وزمن اللفة كما قرأتهما.",
      "Lap captured and the scale image frozen. Type the temperature and lap time as you read them.");
    paintScene();
  }
  /* ---------- direct manipulation ---------- */
  var drag=null;
  function svgPt(e){
    var r=svg.getBoundingClientRect();
    var sc=Math.min(r.width/1000,r.height/600);
    var ox=(r.width-1000*sc)/2,oy=(r.height-600*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  }
  svg.addEventListener("pointerdown",function(e){
    if(session.finished&&h.finishedSaved)return;
    var t=e.target,act=null,kind=null,node=t;
    while(node&&node!==svg){
      if(node.getAttribute){
        if(!act)act=node.getAttribute("data-act");
        if(!kind)kind=node.getAttribute("data-drag");
      }
      node=node.parentNode;
    }
    if(act==="fan"){toggleFan();return;}
    if(act==="watch"){lapPress();return;}
    if(!kind)return;
    var p=svgPt(e);
    drag={kind:kind,x0:p.x,y0:p.y,moved:false,
      stirY0:h.stirY,bulb0:h.bulbFrac};
    try{svg.setPointerCapture(e.pointerId);}catch(err){}
    e.preventDefault();
  });
  svg.addEventListener("pointermove",function(e){
    if(!drag)return;
    var p=svgPt(e);drag.moved=true;
    if(drag.kind==="knob"){
      var ang=Math.atan2(p.y-468,p.x-105)*180/Math.PI;
      var rel=((ang+225)%360+360)%360;
      h.power=Math.max(0,Math.min(600,Math.round(rel/270*600/10)*10));
      if(rel>300)h.power=0;
      paintScene();return;
    }
    if(drag.kind==="stirrer"){
      var ny=Math.max(-20,Math.min(20,drag.stirY0+(p.y-drag.y0)));
      var dir=Math.sign(ny-h.stirY);
      if(dir!==0&&h.stirDir!==0&&dir!==h.stirDir){
        if(h.stirTravel>=26){
          h.strokes.push(h.totalBenchMin*60);
          h.lastStrokeBench=h.totalBenchMin*60;
          h.S*=0.35;h.swirl=1;
        }
        h.stirTravel=0;
      }
      if(dir!==0)h.stirDir=dir;
      h.stirTravel+=Math.abs(ny-h.stirY);
      h.stirY=ny;paintScene();return;
    }
    if(drag.kind==="thermo"){
      if(p.x>745){h.thermoPos="room";}
      else{
        h.thermoPos="vessel";
        var vc=hc2VesselCentre(h),surf=hc2LiquidSurfY(h,vc.y);
        h.bulbFrac=Math.max(0,Math.min(1,(p.y-surf)/Math.max(20,vc.y-10-surf)));
      }
      paintScene();return;
    }
    if(drag.kind==="jug"){
      var vc2=hc2VesselCentre(h);
      var over=h.vesselPos!=="rest"&&Math.abs(p.x-vc2.x)<120&&p.y<vc2.y-40;
      if(over&&drag.overY==null)drag.overY=p.y;
      if(!over)drag.overY=null;
      var tilt=over?Math.max(0,Math.min(1,(p.y-drag.overY)/85)):0;
      h.jugPos={x:p.x,y:over?Math.min(500,drag.overY+80+tilt*24):Math.min(500,p.y+70),
        tilt:tilt};
      paintScene();return;
    }
    if(drag.kind==="copper"||drag.kind==="glass"||drag.kind==="vessel"){
      h.dragVessel={x:p.x,y:Math.min(500,p.y+150)};
      paintScene();return;
    }
    if(drag.kind==="jacket"||drag.kind==="lid"){
      drag.x=p.x;drag.y=p.y;return;
    }
  });
  svg.addEventListener("pointerup",function(e){
    if(!drag)return;
    var p=svgPt(e),kind=drag.kind;drag=null;
    if(kind==="jug"){
      h.jugPos=null;paintScene();return;
    }
    if(kind==="copper"||kind==="glass"){
      h.dragVessel=null;
      if(p.x>545&&p.x<770&&p.y>280){
        h.vessel=kind==="glass"?"glass":(h.jacketOn?"felt":"bare");
        h.vesselPos="mat";h.volume=0;h.lidOn=false;
        say("الوعاء على الحصيرة العازلة. صب الماء بالإبريق حتى خط 120 mL.",
          "Vessel on the insulating mat. Pour water with the jug to the 120 mL line.");
      }
      paintScene();return;
    }
    if(kind==="jacket"){
      var onCopper=(p.x>300&&p.x<480&&p.y>320)||(h.vesselPos==="mat"&&Math.abs(p.x-655)<100&&p.y>300);
      if(onCopper&&h.volume===0&&!h.timed){
        h.jacketOn=true;
        if(h.vesselPos==="mat"&&h.vessel==="bare")h.vessel="felt";
        say("لُف غلاف اللباد حول الوعاء النحاسي ورُبط. العزل على الجدار الجانبي فقط، ففقد الغطاء والقاعدة باقٍ.",
          "Felt jacket wrapped and tied round the copper vessel. Insulation covers the side wall only; lid and base losses remain.");
      }
      paintScene();return;
    }
    if(kind==="lid"){
      var vc=hc2VesselCentre(h);
      if(h.vesselPos!=="rest"&&Math.abs(p.x-vc.x)<110&&p.y<vc.y-90){
        if(h.volume<HC2.VOL_MIN||h.volume>HC2.VOL_MAX){
          say("الحجم خارج 112 إلى 128 mL: الغطاء لا يستقر كما يجب. عدّل الصب أولًا.",
            "Volume outside 112 to 128 mL: the lid will not seat properly. Adjust the pour first.");
        }else{
          h.lidOn=true;
          say("استقر الغطاء، وفتحتاه فوق الترمومتر والمقلّب.","Lid seated, its holes over thermometer and stirrer.");
        }
      }
      paintScene();return;
    }
    if(kind==="vessel"){
      var drop=h.dragVessel;h.dragVessel=null;
      if(h.timed){
        disturb("نقل الوعاء أثناء التشغيل يغير نظام التبريد وينهي هذا التشغيل. هل تنهيه؟",
          "Moving the vessel during the run changes the cooling system and ends this run. End it?",
          function(){endRun("disturbed");paintScene();paintDrawer();});
        paintScene();return;
      }
      if(drop&&drop.x>545&&drop.x<770){h.vesselPos="mat";}
      else if(drop&&drop.x>40&&drop.x<270){h.vesselPos="hotplate";}
      else if(drop&&drop.x>=270&&drop.x<=545&&h.volume>HC2.VOL_MAX&&!h.lidOn){
        h.volume=Math.max(HC2.VOL_NOM,h.volume-14);
        say("صُب الفائض راجعًا إلى الإبريق. الحجم يقترب من خط 120 mL.",
          "Excess poured back into the jug. Volume nears the 120 mL line.");
      }
      paintScene();return;
    }
    if(kind==="lidOff"){
      if(h.timed){
        disturb("رفع الغطاء يغير نظام التبريد الذي ينتمي إليه الثابت وينهي هذا التشغيل. هل تنهيه؟",
          "Lifting the lid changes the cooling system the constant belongs to and ends this run. End it?",
          function(){h.lidOn=false;endRun("disturbed");paintScene();paintDrawer();});
      }else{h.lidOn=false;say("رُفع الغطاء.","Lid lifted.");}
      paintScene();return;
    }
    if(kind==="jacketOff"){
      h.jacketOn=false;if(h.vessel==="felt")h.vessel="bare";
      say("خُلع غلاف اللباد عن الوعاء النحاسي.","Felt jacket removed from the copper vessel.");
      paintScene();return;
    }
    if(kind==="thermo"){
      if(h.timed&&h.thermoPos==="room"){
        disturb("نقل الترمومتر من السائل أثناء التشغيل ينهي هذا التشغيل. هل تنهيه؟",
          "Moving the thermometer out of the liquid during the run ends this run. End it?",
          function(){endRun("disturbed");paintScene();paintDrawer();});
        paintScene();return;
      }
      if(h.runEnded&&h.thermoPos==="room"&&h.finalRoomAt==null){
        h.finalRoomAt=h.totalBenchMin*60;h.drawer="table";
      }
      paintScene();paintDrawer();return;
    }
    paintScene();
  });
  q("#hc2Scene").addEventListener("keydown",function(e){
    if(e.key==="f"||e.key==="F"){toggleFan();}
    else if(e.key==="l"||e.key==="L"){lapPress();}
    else if(e.key==="r"||e.key==="R"){
      h.drawer=h.drawer==="reading"?null:"reading";paintDrawer();}
  });
  q("#labInstrBtn").onclick=function(){renderLabInstructions(session,true);};
  q("#hc2ReadBtn").onclick=function(){
    h.drawer=h.drawer==="reading"?null:"reading";paintDrawer();};
  q("#hc2TblBtn").onclick=function(){
    h.drawer=h.drawer==="table"?null:"table";paintDrawer();};
  q("#hc2GraphBtn").onclick=function(){
    h.drawer=h.drawer==="graph"?null:"graph";paintDrawer();};
  q("#hc2NewBtn").onclick=function(){
    if(h.exam&&h.timed){
      say("في الامتحان لا تشغيل جديد أثناء التشغيل الموقوت.",
        "In the exam there is no new run during the timed run.");return;
    }
    session.bench={hc:hc2NewState()};h=session.bench.hc;
    if(h.exam){h.vessel="coded";h.vesselPos="mat";h.jacketOn=true;}
    session.finished=false;
    q("#hc2Result").innerHTML="";q("#hc2Pending").dataset.mark="";
    say("بدأ تشغيل جديد بسحب جديد لثابت النظام وحرارة الغرفة وشخصية الترمومتر.",
      "New run started with a fresh draw of the system constant, room temperature and thermometer character.");
    paintScene();paintDrawer();
  };
  /* ---------- one time base ---------- */
  var lastTs=null,fanAngle=0,lastMarkChime=-1;
  function tick(now){
    if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
    if(lastTs==null)lastTs=now;
    var dtWall=Math.min(0.1,(now-lastTs)/1000);lastTs=now;
    var dtBench=dtWall*HC2.TS;
    if(!h.exam&&window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED()&&!h.timed&&h.rows.length===0){
      h.exam=true;
      if(h.vesselPos==="rest"){h.vessel="coded";h.vesselPos="mat";h.jacketOn=true;paintScene();}
    }
    hc2Model(h,dtBench);
    /* pouring */
    if(h.jugPos&&h.jugPos.tilt>0.15&&!h.lidOn&&h.vesselPos!=="rest"){
      h.volume=Math.min(165,h.volume+h.jugPos.tilt*12*dtWall);
      if(h.volume>=165)say("الماء يفيض عن الوعاء: أعد الإبريق إلى وضعه.",
        "Water is spilling over the vessel: level the jug.");
    }
    if(h.timed){
      h.tRun+=dtBench;
      var markSec=h.nextMarkMin*60;
      if(!h.pending&&h.tRun>=markSec&&lastMarkChime!==h.nextMarkMin){
        lastMarkChime=h.nextMarkMin;h.flashMark=h.nextMarkMin;chime();
        setTimeout(function(){h.flashMark=-1;if(session.view==="bench")paintScene();},900);
        paintScene();
      }
      if(!h.pending&&h.nextMarkMin<=30&&h.tRun>markSec+HC2.LAP_LATE){
        h.rows.push({markMin:h.nextMarkMin,missed:true});h.missed++;
        var missedMark=h.nextMarkMin;
        h.nextMarkMin+=HC2.MARK_MIN;
        say("فاتت علامة "+missedMark+" دقيقة وسُجلت فائتة، ولا تُملأ بأثر رجعي.",
          "The "+missedMark+" minute mark was missed and recorded as missed; it is never backfilled.");
        if(missedMark>=30||h.nextMarkMin>30){endRun("cap");}
        paintScene();paintDrawer();
      }
      if(h.pending&&h.tRun>(h.pending.markMin+HC2.MARK_MIN)*60+HC2.LAP_LATE){
        h.rows.push({markMin:h.pending.markMin,struck:true,byRule:true});
        h.pending=null;q("#hc2Pending").dataset.mark="";
        say("بقي الصف المجمد بلا كتابة بعد الحد المعلن، فشُطب بالقاعدة وتابع التشغيل.",
          "The frozen row stayed untyped past the stated bound, so it was struck by rule and the run continues.");
        paintScene();paintDrawer();
      }
    }
    /* dynamic scene updates without rebuilding */
    var col=svg.querySelector("#hc2Col");
    if(col){
      var ind=hc2Indicated(h),colY=HC2G.SCALE_BOT-ind*HC2G.SCALE_PX;
      col.setAttribute("y",colY.toFixed(1));
      col.setAttribute("height",(455-colY+14).toFixed(1));
    }
    var wt=svg.querySelector("#hc2WatchTxt");
    if(wt)wt.textContent=hc2FmtClock(h.timed||h.runEnded?h.tRun:0);
    var mw=q("#hc2MiniWatch"); if(mw)mw.textContent=hc2FmtClock(h.tRun);
    var stateEl=q("#hc2State");
    if(stateEl){var gTxt=guidance();if(stateEl.textContent!==gTxt)stateEl.textContent=gTxt;}
    if(h.fanOn){
      fanAngle=(fanAngle+dtWall*540)%360;
      var blades=svg.querySelector("#hc2FanBlades");
      if(blades)blades.setAttribute("transform","rotate("+fanAngle.toFixed(1)+" 655 278)");
    }
    var steam=svg.querySelector("#hc2Steam");
    if(steam)steam.setAttribute("opacity",
      (!h.lidOn&&h.Tliq>70)?Math.min(.75,(h.Tliq-70)/35).toFixed(2):0);
    var stream=svg.querySelector("#hc2Stream");
    if(stream){
      if(h.jugPos&&h.jugPos.tilt>0.15&&h.vesselPos!=="rest"){
        var vc=hc2VesselCentre(h);
        stream.innerHTML='<path d="M'+(h.jugPos.x-40)+' '+(h.jugPos.y-88)
          +' Q'+(vc.x-30)+' '+(vc.y-190)+' '+vc.x+' '+hc2LiquidSurfY(h,vc.y)
          +'" fill="none" stroke="#7fc4e8" stroke-width="'+(2+h.jugPos.tilt*4)+'" stroke-linecap="round" opacity=".85"/>';
      }else stream.innerHTML="";
    }
    if(h.pending&&!q("#hc2InT"))paintPending();
    if(h.drawer==="reading"){
      var rs=q("#hc2ReadScale");
      if(rs&&!drag)rs.innerHTML=hc2ScalePanelSVG(hc2Indicated(h),
        T("مقياس الترمومتر في موضع القراءة","Thermometer scale in the reading position"));
    }
    if(h.runEnded&&h.roomF==null&&h.drawer==="table"&&h.thermoPos==="room"){
      /* refresh settle countdown once a second of wall time */
      if(!tick._lastTable||now-tick._lastTable>1000){
        tick._lastTable=now;
        var ae=document.activeElement;
        if(!ae||ae.tagName!=="INPUT")paintDrawer();
      }
    }
    window.__raf=requestAnimationFrame(tick);
  }
  paintScene();
  if(h.drawer)paintDrawer();
  if(h.grade)paintResult();
  window.__raf=requestAnimationFrame(tick);
}
/* The generic desktop workspace would shrink this scene into a side box;
   the Real Bench System requires the apparatus dominant, so this bench
   keeps the full stage width. Other experiments keep the workspace. */
if(typeof applyWorkspace==="function"&&!window.__hc2WsWrapped){
  window.__hc2WsWrapped=true;
  var __hc2OrigWs=applyWorkspace;
  applyWorkspace=function(session){
    if(session&&session.def&&session.def.n===2)return;
    return __hc2OrigWs(session);
  };
}
LAB_BENCH_BUILDERS[2]=buildCool2Bench;
window.ORB_LAB_2={meta:{id:2,engine:"2.0-honest-calorimeter"},
  mount:function(session){return buildCool2Bench(session);},
  model:{HC2:HC2,newState:hc2NewState,step:hc2Model,kTrue:hc2KTrue,
    indicated:hc2Indicated,grade:hc2Grade,deviationMarks:hc2DeviationMarks}};
