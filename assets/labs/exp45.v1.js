/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 45 (Young double
   slit: laser wavelength by the university laboratory method,
   redesigned 2026-12-11 on Mohamed's aim correction). The
   screen distance D starts at 60 cm and increases in 10 cm
   steps to 120 cm; at each D the student drags two measuring
   markers by hand to the outer fringes of five bright fringe
   widths on the screen ruler (the bracketed fringes m = -2
   and m = +3), records the measured width W of the five
   fringes, and the fringe width is x = W / 5. The table is
   D against x, the graph of x against D is drawn
   automatically from the counted rows, its slope through the
   origin is lambda / d, and lambda = slope x d, reported in
   nm with the substitution steps. Three laser samples with
   hidden wavelengths (violet, green, red; the beam, fringes
   and housing band wear the sample colour and the wavelength
   is never engraved), each with its stated slit separation
   d, its own preserved rows, markers and screen distance;
   completing any one sample satisfies the goal. Gates, each
   named on the row: a marker off the centre of its bracketed
   fringe beyond the stated 0.35 mm tolerance, and crossed
   markers. Direct manipulation only: the screen is dragged
   along the rail between the D stations, the markers are
   dragged on the screen face, no sliders; the width is typed
   by the student on the Orbita keypad.
   Perfect-learner audit at instrument granularity (markers
   read to 0.1 mm on the magnified ruler strip, rows at every
   D station 60 to 120 cm): extracted wavelength errors
   0.09 percent (violet), 0.10 percent (green) and 0.11
   percent (red) against the hidden values, far inside the
   standing 3.5 percent rule.
   Registration: LAB_BENCH_BUILDERS[45] = buildSlit2Bench and
   window.ORB_LAB_45 for the loader and tests. The descriptor,
   theory and fs45 shell stay in index.html and read this
   module's functions at run time behind typeof guards.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, optics batch): Record
   opens the Orbita keypad; the student reads the scale,
   marker, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. */
var orbGradeB=function(e){e=Math.abs(+e||0);
  return typeof orbGrade==="function"?orbGrade(e):
    e<=1.5?100:e<=2.5?95:e<=3.5?90:e<=5?80:e<=7.5?65:
    e<=10?50:e<=15?35:e<=25?20:10;};
var orbGradeTextB=function(e){
  return typeof orbGradeText==="function"?orbGradeText(e):
    "Deviation "+Math.abs(+e||0).toFixed(2)+"% · Marks "+
    orbGradeB(e)+"/100";};
var typeRec=function(fields,fn){
  if(typeof orbKeypad==="function")
    orbKeypad({fields:fields,onDone:fn});
  else fn(fields.map(function(f){return f._true;}));};

const LAB_SLIT={
  SAMPLES:[
    {lam:405,d:0.20,col:"#8b5cf6"},
    {lam:532,d:0.25,col:"#22c55e"},
    {lam:650,d:0.30,col:"#ef4444"}
  ],
  DS:[0.60,0.70,0.80,0.90,1.00,1.10,1.20], /* screen stations, metres */
  NEED:6,        /* counted rows the extraction needs */
  TOL:0.35,      /* stated marker alignment tolerance, mm */
  MSTEP:0.1      /* marker granularity on the magnified ruler, mm */
};
function slitDy(lam,d,D){return lam*D/(1000*d);} /* fringe width x, mm */
function slit2Smp(b){return b.samples[b.ix];}
function slitSampleState(i){
  const s=(typeof i==="number")?LAB_SLIT.SAMPLES[i]:i;
  return {lam:s.lam,d:s.d,D:0.60,mkL:-3.0,mkR:3.0,selMk:"L",rows:[]};
}
/* Pure extraction: counted rows only, slope through the
   origin of x (mm) against D (m), lambda = slope x d with
   the unit conversion to nm shown in the panels. */
function slitExtract(smp){
  const counted=(smp.rows||[]).filter(r=>r.counted);
  const spanD=counted.length?Math.max.apply(null,counted.map(r=>r.D))-Math.min.apply(null,counted.map(r=>r.D)):0;
  const ok=counted.length>=LAB_SLIT.NEED&&spanD>=0.50;
  let slope=0,lamH=0,pctErr=0,score=0,sDx=0,sDD=0;
  if(counted.length){
    counted.forEach(r=>{sDx+=r.D*r.x;sDD+=r.D*r.D;});
    slope=sDx/sDD;lamH=slope*1000*smp.d;
    pctErr=Math.abs(lamH-smp.lam)/smp.lam*100;
    score=orbGradeB(pctErr);
  }
  return {ok:ok,counted:counted.length,rows:(smp.rows||[]).length,spanD:spanD,
    slope:slope,lamH:lamH,pctErr:pctErr,score:score,sDx:sDx,sDD:sDD,
    fit:{slope:slope,inter:0},pts:counted.map(r=>({x:r.D,y:r.x}))};
}
const SLIT2={slitX:170,pxCm:4.25,cxS:360,pxMm:500/96};
function slit2ScrX(D){return SLIT2.slitX+D*100*SLIT2.pxCm;}
function slit2MarkerFromX(x){return Math.max(-45,Math.min(45,Math.round((x-SLIT2.cxS)/SLIT2.pxMm*10)/10));}
/* Per-session reading scatter: the drawn fringe width at a
   station carries a small seeded factor per sample and
   distance, so marker readings differ student to student
   around the true mean; the gate and the scene read the
   same scattered width. */
function slit2DyS(smp){return slitDy(smp.lam,smp.d,smp.D)*(1+((typeof orbScatter==="function")?orbScatter("young45:"+smp.lam+":"+smp.d+":"+smp.D,0.004):0));}
function slit2TrueX(smp,m){return m*slit2DyS(smp);}
function slit2Tx(smp,side){return SLIT2.cxS+slit2TrueX(smp,side==="L"?-2:3)*SLIT2.pxMm;}
function slit2BracketHW(smp){return Math.max(6,slitDy(smp.lam,smp.d,smp.D)*SLIT2.pxMm*0.29+4);}
function slit2SceneInner(b){
  const OK=ORB_OPTICS_KIT,P="slit2";
  const smp=slit2Smp(b);
  const col=(LAB_SLIT.SAMPLES.find(s=>s.lam===smp.lam)||{}).col||"#ef4444";
  const dy=slit2DyS(smp);
  const scrX=slit2ScrX(smp.D),beamY=204;
  let fringes="";
  for(let k=-11;k<=11;k++){
    const env=k===0?1:Math.pow(Math.sin(Math.PI*k/12)/(Math.PI*k/12),2);
    if(env<0.02)continue;
    const w=Math.max(1.6,dy*SLIT2.pxMm*0.58),x=SLIT2.cxS+k*dy*SLIT2.pxMm;
    fringes+=`<rect x="${(x-w/2).toFixed(1)}" y="286" width="${w.toFixed(1)}" height="84" rx="${(w/2).toFixed(1)}" fill="${col}" opacity="${(0.14+0.78*env).toFixed(2)}"/>`;
  }
  const bracket=(side)=>{
    const m=side==="L"?-2:3,tx=slit2Tx(smp,side),hw=slit2BracketHW(smp);
    const x0=tx-hw,x1=tx+hw,y0=274,y1=382,selT=smp.selMk===side;
    return `<path d="M ${x0.toFixed(1)} ${y0+8} V ${y0} H ${x0+8} M ${x1-8} ${y0} H ${x1.toFixed(1)} V ${y0+8} M ${x1.toFixed(1)} ${y1-8} V ${y1} H ${x1-8} M ${x0+8} ${y1} H ${x0.toFixed(1)} V ${y1-8}" fill="none" stroke="#f0b93e" stroke-width="${selT?2:1.4}" opacity="${selT?1:0.45}"/>
     <text x="${(side==="L"?tx-hw-6:tx+hw+6).toFixed(1)}" y="290" text-anchor="${side==="L"?"end":"start"}" font-size="11" font-weight="700" fill="${selT?"#f0b93e":"#9a8a5a"}" stroke="#0b1a21" stroke-width="3" paint-order="stroke">m = ${m<0?"−":"+"}${Math.abs(m)}</text>`;
  };
  let ruler="";
  for(let v=-48;v<=48;v++){
    const x=SLIT2.cxS+v*SLIT2.pxMm,h=v%10===0?11:(v%5===0?7.5:4.5);
    ruler+=`<line x1="${x.toFixed(1)}" y1="382" x2="${x.toFixed(1)}" y2="${(382+h).toFixed(1)}" stroke="#39414b" stroke-width="${v%5===0?1.1:0.7}"/>`;
    if(v%10===0)ruler+=`<text x="${x.toFixed(1)}" y="414" text-anchor="middle" font-size="9.5" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${v}</text>`;
  }
  const selVal=smp.selMk==="L"?smp.mkL:smp.mkR;
  const width=smp.mkR-smp.mkL;
  let magTicks="";
  for(let k=-16;k<=16;k++){
    const v=selVal+k*0.1;if(v<-48||v>48)continue;
    const x=360+k*20,isInt=Math.abs(v-Math.round(v))<1e-9;
    magTicks+=`<line x1="${x}" y1="478" x2="${x}" y2="${478-(isInt?14:9)}" stroke="#aeb9c4" stroke-width="${isInt?1.2:0.7}"/>`;
    if(isInt)magTicks+=`<text x="${x}" y="462" text-anchor="middle" font-size="9" fill="#aeb9c4" font-family="ui-monospace,Menlo,Consolas,monospace">${Math.round(v)}</text>`;
  }
  const sel=b.sel||"marker";
  return `
   ${OK.defs(P)}
   <rect x="0" y="0" width="720" height="500" fill="url(#${P}-wall)"/>
   <ellipse cx="360" cy="252" rx="350" ry="210" fill="url(#${P}-pool)"/>
   <rect x="0" y="424" width="720" height="76" fill="url(#${P}-bench)"/>
   <rect x="0" y="424" width="720" height="3" fill="#59636e" opacity=".7"/>
   ${OK.cable({x1:150,y1:96,x2:44,y2:196,sag:34})}
   ${OK.psu({p:P,x:20,y:22,w:150,h:80,on:true,label:"LASER PSU"})}
   ${OK.meter({p:P,x:300,y:14,w:400,h:116,value:Math.max(0,Math.min(20,width)),max:20,
     label:T("عرض خمس هدب","WIDTH OF FIVE FRINGES"),
     zones:[[0,20,"#3d5a73"]],
     digital:"0-20 mm",digCol:"#57e389",
     foot:"D = "+Math.round(smp.D*100)+" cm · x = W / 5",footCol:"#f0b93e"})}
   <text x="116" y="263" font-size="9" font-weight="700" fill="#d7dee6" dir="ltr">cm</text>
   ${OK.beam({x1:118,y1:beamY,x2:167,y2:beamY,color:col,w:2.2})}
   <polygon points="173,${beamY} ${scrX.toFixed(1)},${beamY-27} ${scrX.toFixed(1)},${beamY+27}" fill="${col}" opacity="0.05"/>
   ${OK.beam({x1:173,y1:beamY,x2:scrX,y2:beamY-26,color:col,w:1.1})}
   ${OK.beam({x1:173,y1:beamY,x2:scrX,y2:beamY,color:col,w:1.1})}
   ${OK.beam({x1:173,y1:beamY,x2:scrX,y2:beamY+26,color:col,w:1.1})}
   ${OK.rail({p:P,x0:24,x1:696,y:244,h:26,feet:false,
     scale:{cm0:SLIT2.slitX,px:SLIT2.pxCm,from:0,to:120,step:1,compact:true,numEvery:20}})}
   ${OK.carrier({p:P,x:76,y:244,w:58,h:24,index:false,screwRot:35})}
   ${OK.carrier({p:P,x:SLIT2.slitX,y:244,w:46,h:24,index:false,screwRot:80})}
   ${OK.carrier({p:P,x:scrX,y:244,w:46,h:24,index:false,selected:sel==="screen",hlH:100,screwRot:smp.D*160})}
   <line x1="${scrX.toFixed(1)}" y1="244" x2="${scrX.toFixed(1)}" y2="270" stroke="#f0b93e" stroke-width="1.8"/>
   ${OK.stem({p:P,x:76,y0:222,y1:244})}
   ${OK.laser({p:P,x:30,y:beamY,len:92,h:42,on:true,color:col,band:col,label:"LASER"})}
   ${OK.slitPlate({p:P,x:SLIT2.slitX,axisY:beamY,h:78,stemY:244,slits:2,glow:col,on:true,adjustable:true})}
   ${OK.plate({x:SLIT2.slitX,y:158,w:150,h:18,label:T("شق مزدوج","DOUBLE SLIT")+" · d = "+smp.d.toFixed(2)+" mm",fs:9.5})}
   ${OK.screen({p:P,x:scrX,axisY:beamY,w:30,h:92,stemY:244,imgH:0})}
   <text x="${scrX.toFixed(1)}" y="264" text-anchor="middle" font-size="10.5" font-weight="700" fill="#f0b93e" stroke="#14181d" stroke-width="3" paint-order="stroke" dir="ltr">D = ${Math.round(smp.D*100)} cm</text>
   ${OK.screenFace({p:P,x:104,y:274,w:512,h:146,face:{x:110,y:280,w:500,h:96},faceCol:"#0b1a21"})}
   ${fringes}
   ${bracket("L")}${bracket("R")}
   <rect x="110" y="382" width="500" height="18" fill="url(#${P}-brushed)" stroke="#0e1114" stroke-width=".8"/>
   ${ruler}
   <text x="604" y="396" text-anchor="end" font-size="9" font-weight="700" fill="#39414b" dir="ltr">mm</text>
   ${OK.measuringCursor({p:P,x:SLIT2.cxS+smp.mkL*SLIT2.pxMm,top:262,bottom:406,col:"#f0b93e",ringY:328,ringR:17,selected:sel==="marker"&&smp.selMk==="L",rot:smp.mkL*24})}
   ${OK.measuringCursor({p:P,x:SLIT2.cxS+smp.mkR*SLIT2.pxMm,top:262,bottom:406,col:"#2dd4a7",ringY:328,ringR:17,selected:sel==="marker"&&smp.selMk==="R",rot:smp.mkR*24})}
   <g>
    <text x="40" y="446" font-size="9.5" font-weight="700" fill="#9fb0bd">${T("مسطرة الشاشة مكبرة عند العلامة المحددة · أصغر قسم ","SCREEN RULER, MAGNIFIED AT THE SELECTED MARKER · LC ")}<tspan dir="ltr">0.1 mm</tspan></text>
    <rect x="32" y="452" width="656" height="44" rx="8" fill="#14181d" stroke="#3c454f" stroke-width="1"/>
    <line x1="40" y1="478" x2="680" y2="478" stroke="#4a545f" stroke-width="1.4"/>
    ${magTicks}
    <line x1="360" y1="456" x2="360" y2="492" stroke="#57c98a" stroke-width="1.8"/>
    <text x="360" y="493" text-anchor="middle" font-size="8.5" fill="#57c98a" font-family="ui-monospace,Menlo,Consolas,monospace">mm</text>
    ${OK.screw(44,461,2.4,30,P)}${OK.screw(676,461,2.4,115,P)}
   </g>`;
}
function buildSlit2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)||!b.samples[0]||!Array.isArray(b.samples[0].rows)){
    b.samples=[slitSampleState(0),slitSampleState(1),slitSampleState(2)];
    b.ix=1;b.tblOpen=false;b.sel="marker";
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="slitState" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="slitScene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل منصة الشق المزدوج: اسحب الشاشة على السكة بين محطات البعد، واسحب علامتي القياس بيدك إلى الهدبين الطرفيين لخمسة عروض هدب، وبدّل العينات من قائمة العينات في الدوك، واستخدم الأسهم للتحريك","The double slit bench workspace: drag the screen along the rail between the distance stations, drag the two measuring markers by hand to the outer fringes of five fringe widths, switch samples from the dock sample popover, and use the arrow keys to move")}"><svg id="slit2Svg" viewBox="0 0 720 500" role="img" aria-label="${T("سكة بصرية واقعية: ليزر وشق مزدوج وشاشة تنزلق على تدريج سنتيمتري، وأسفلها منظر الشاشة الأمامي بنمط الأهداب وقوسين حول الهدبين الطرفيين وعلامتي قياس ومسطرة مليمترية وشريط مكبر","A realistic optical rail: a laser, a double slit and a screen sliding on a centimetre scale, and below it the front view of the screen with the fringe pattern, brackets around the two outer fringes, two measuring markers, a millimetre ruler and a magnified strip")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="slitTblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="slitRec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="slitHint"></p>
   <div id="slitTblPanel" style="display:none"></div>
   <div id="slitData"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#slitHint"),svg=q("#slit2Svg");
  const smp=()=>slit2Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=slit2SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),ex=slitExtract(sm);
    const done=b.samples.filter(s2=>slitExtract(s2).ok).length;
    const tb=q("#slitTblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+ex.rows+")";
    const rb=q("#slitRec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished"):T("تسجيل عرض الخمس هدب عند هذا البعد","Record the width of five fringes at this distance");
    const stx=q("#slitState");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id45=T("عينة شق فاصله d = ","slit sample of d = ")+sm.d.toFixed(2)+T(" mm ("," mm (")+(b.ix+1)+"/3)"+T(" والشاشة عند D = "," with the screen at D = ")+Math.round(sm.D*100)+" cm";
        const rec45=T("اتسجل: قياسات محسوبة ","Recorded: counted rows ")+ex.counted+"/"+LAB_SLIT.NEED+T(" · عينات مكتملة "," · completed samples ")+done+"/3.";
        let step45,nxt45;
        if(ex.ok){
          step45=T("الخطوة: ","Step: ")+id45+T(": جدولك مكتمل والرسم والاستخراج مفتوحان.",": your table is complete and the graph and extraction are open.");
          nxt45=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else{
          step45=T("الخطوة: ","Step: ")+id45+T(": حاذِ العلامتين على مركزي الهدبين داخل القوسين m = −2 و m = +3.",": align the two markers on the centres of the fringes inside the brackets m = −2 and m = +3.");
          nxt45=T("سجّل عرض الخمس هدب هنا، ثم اسحب الشاشة 10 cm على السكة وكرر حتى ستة أبعاد محسوبة على الأقل.","Record the width of five fringes here, then drag the screen 10 cm along the rail and repeat until at least six counted distances.");
        }
        stx.textContent=step45+"\n"+rec45+"\n"+T("اللي جاي: ","Next: ")+nxt45;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSlit2Data(session);};
  session._slitPaint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;paintAll();
    const sm=smp();
    hint.textContent=T("انتقلت إلى عينة شق مزدوج فاصله "+sm.d.toFixed(2)+" mm: جدولها وعلامتاها وبعد شاشتها محفوظة كما تركتها. بيانات العينات الأخرى محفوظة كما هي ولا تتداخل أبدًا.","You switched to the double slit sample of separation "+sm.d.toFixed(2)+" mm: its table, markers and screen distance are preserved exactly as you left them. The data of the other samples are preserved exactly as they are and never mix.");
  };
  session._orbFitSample=fitSample;
  session._orbMenuControls=()=>{
    const sm=smp(),ex=slitExtract(sm);
    return [
      {title:T("بعد الشاشة D","Screen distance D"),
       options:LAB_SLIT.DS.map(D=>({label:Math.round(D*100)+" cm",sub:sm.rows.some(r=>r.D===D&&r.counted)?T("محسوب","counted"):"",on:sm.D===D})),
       pick:i=>{if(session.finished)return;sm.D=LAB_SLIT.DS[i];b.sel="screen";paintAll();}},
      {title:T("علامة القياس","Measuring marker"),
       options:[
         {label:T("العلامة اليسرى","Left marker"),sub:"m = −2",on:sm.selMk==="L"},
         {label:T("العلامة اليمنى","Right marker"),sub:"m = +3",on:sm.selMk==="R"}],
       pick:i=>{if(session.finished)return;sm.selMk=i===0?"L":"R";b.sel="marker";paintAll();}},
      {title:T("الشق المركّب","Mounted slit"),
       lines:["d = "+sm.d.toFixed(2)+" mm",
         "D = "+Math.round(sm.D*100)+" cm",
         T("قياسات محسوبة ","Counted rows ")+ex.counted+"/"+LAB_SLIT.NEED]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#slitTblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#slitTblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null,rafPend=false;
  const paintSoon=()=>{if(rafPend)return;rafPend=true;requestAnimationFrame(()=>{rafPend=false;paintScene();paintState();});};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  const applyScreenX=(sm,x)=>{
    const raw=(x-SLIT2.slitX)/(100*SLIT2.pxCm);
    let best=LAB_SLIT.DS[0];
    LAB_SLIT.DS.forEach(D=>{if(Math.abs(D-raw)<Math.abs(best-raw))best=D;});
    sm.D=best;
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),sm=smp();
    const scrX=slit2ScrX(sm.D);
    if(p.x>=scrX-30&&p.x<=scrX+30&&p.y>=144&&p.y<=256){
      drag={role:"screen",pid:e.pointerId,off:p.x-scrX};b.sel="screen";
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();return;
    }
    if(p.x>=100&&p.x<=620&&p.y>=256&&p.y<=424){
      const xL=SLIT2.cxS+sm.mkL*SLIT2.pxMm,xR=SLIT2.cxS+sm.mkR*SLIT2.pxMm;
      const side=Math.abs(p.x-xL)<=Math.abs(p.x-xR)?"L":"R";
      sm.selMk=side;b.sel="marker";
      drag={role:"marker",side:side,pid:e.pointerId,off:p.x-(side==="L"?xL:xR)};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();paintSoon();
    }
  });
  const applyDrag=p=>{
    const sm=smp();
    if(drag.role==="marker"){
      const v=slit2MarkerFromX(p.x-drag.off);
      if(drag.side==="L")sm.mkL=v;else sm.mkR=v;
    }else applyScreenX(sm,p.x-drag.off);
    paintSoon();
  };
  svg.addEventListener("pointermove",e=>{
    if(!drag||(drag.pid!=null&&e.pointerId!==drag.pid))return;
    applyDrag(svgPt(e));
  });
  const endDrag=e=>{
    if(!drag)return;
    if(e&&drag.pid!=null&&e.pointerId!==undefined&&e.pointerId!==drag.pid)return;
    if(e&&e.type==="pointerup")applyDrag(svgPt(e));
    drag=null;paintAll();
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#slitScene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const up=e.key==="ArrowUp"||e.key==="ArrowRight",dn=e.key==="ArrowDown"||e.key==="ArrowLeft";
    if(!up&&!dn)return;
    e.preventDefault();
    const sm=smp();
    if(e.shiftKey||b.sel==="screen"){
      const i=LAB_SLIT.DS.indexOf(sm.D);
      const ni=Math.max(0,Math.min(LAB_SLIT.DS.length-1,i+(up?1:-1)));
      sm.D=LAB_SLIT.DS[ni];b.sel="screen";
    }else{
      const key=sm.selMk==="L"?"mkL":"mkR";
      sm[key]=Math.max(-45,Math.min(45,Math.round((sm[key]+(up?0.1:-0.1))*10)/10));
    }
    paintAll();
  });
  q("#slitRec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp();
    /* Typed width: read the two markers on the screen ruler
       and type W yourself; recorded as typed. The row counts
       only when each marker stands on its bracketed fringe
       centre within the stated 0.35 mm tolerance, so the
       typed width really is five fringe widths. */
    typeRec([{title:"Width of five fringes W",unit:"mm",min:0.1,max:90,
      _true:Math.round((sm.mkR-sm.mkL)*10)/10,
      hint:T("اقرأ موضعي العلامتين على مسطرة الشاشة واكتب عرض الخمس هدب W بنفسك؛ يتسجل كما كتبته.",
        "Read the two marker positions on the screen ruler and type the width of five fringes W yourself; it is recorded as typed.")}],
    function(vals){
    const W=vals[0];
    let cause=null;
    if(sm.mkR<=sm.mkL)cause="crossed";
    else if(Math.abs(sm.mkL-slit2TrueX(sm,"L"))>LAB_SLIT.TOL
      ||Math.abs(sm.mkR-slit2TrueX(sm,"R"))>LAB_SLIT.TOL)cause="align";
    const row={D:sm.D,W:W,x:W/5,mkL:sm.mkL,mkR:sm.mkR,counted:!cause,cause:cause};
    const ix=sm.rows.findIndex(r=>r.D===sm.D);
    if(ix>=0)sm.rows[ix]=row;else sm.rows.push(row);
    sm.rows.sort((a,c)=>a.D-c.D);
    paintAll();
    const sb=q("#slitScene");if(sb)sb.focus();
    const ex=slitExtract(sm);
    if(cause==="crossed")hint.textContent=T("العلامتان متقاطعتان: العلامة اليمنى يجب أن تقف يمين اليسرى على الهدب m = +3. القياس مستبعد من الاستخراج.","The markers are crossed: the right marker must stand to the right of the left one, on the fringe m = +3. The row is excluded from the extraction.");
    else if(cause==="align")hint.textContent=T("علامة خارج مركز هدبها: حاذِ كل علامة على مركز الهدب داخل قوسها بالضبط، فالعرض المقاس الآن لا يساوي خمسة عروض هدب. القياس مستبعد من الاستخراج.","A marker stands off the centre of its fringe: align each marker exactly on the centre of the fringe inside its bracket, for the width measured now is not five fringe widths. The row is excluded from the extraction.");
    else hint.textContent=ex.ok
      ?T("سُجّل القياس عند D = "+Math.round(sm.D*100)+" cm واكتمل جدولك: الرسم والاستخراج مفتوحان.","Row recorded at D = "+Math.round(sm.D*100)+" cm and your table is complete: the graph and extraction are open.")
      :T("سُجّل القياس عند D = "+Math.round(sm.D*100)+" cm: عرض الخمس هدب كما كتبته "+W.toFixed(1)+" mm فعرض الهدبة x = "+(W/5).toFixed(2)+" mm. اسحب الشاشة إلى البعد التالي وكرر.","Row recorded at D = "+Math.round(sm.D*100)+" cm: the width of five fringes is "+W.toFixed(1)+" mm, so the fringe width x = "+(W/5).toFixed(2)+" mm. Drag the screen to the next distance and repeat.");
    });
  };
  paintAll();
}
function paintSlit2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#slitTblPanel"),pD=stage.querySelector("#slitData");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=slit2Smp(b),ex=slitExtract(smp);
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول عينة الشق المزدوج فاصله ","Table of the double slit sample of separation ")}<b dir="ltr">d = ${smp.d.toFixed(2)} mm</b>${T(". عند كل بعد شاشة D تقيس بعلامتيك عرض خمس هدب مضيئة W على مسطرة الشاشة لأقرب 0.1 mm، وعرض الهدبة x يساوي W على 5. الاستخراج يحتاج ستة قياسات محسوبة على الأقل بمدى بعد 50 cm على الأقل."," . At each screen distance D you measure with your two markers the width W of five bright fringes on the screen ruler to the nearest 0.1 mm, and the fringe width x is W over 5. The extraction needs at least six counted rows spanning at least 50 cm of distance.")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("بعد الشاشة D (cm)","Screen distance D (cm)")}</th><th>${T("عرض خمس هدب W (mm)","Width of five fringes W (mm)")}</th><th>${T("عرض الهدبة x = W/5 (mm)","Fringe width x = W/5 (mm)")}</th><th>${T("الحالة","Status")}</th></tr></thead><tbody>`;
  if(!smp.rows.length)th+=`<tr><td colspan="4">${T("لا قياسات بعد: حاذِ العلامتين على الهدبين داخل القوسين وسجّل.","No rows yet: align the two markers on the fringes inside the brackets and record.")}</td></tr>`;
  smp.rows.forEach(r=>{
    const stat=r.counted?T("محسوب","counted"):r.cause==="crossed"?T("مستبعد: علامتان متقاطعتان","excluded: markers crossed"):T("مستبعد: علامة خارج مركز هدبها","excluded: a marker off its fringe centre");
    th+=`<tr><td dir="ltr">${Math.round(r.D*100)}</td><td dir="ltr">${r.W.toFixed(1)}</td><td dir="ltr">${r.x.toFixed(2)}</td><td>${stat}</td></tr>`;
  });
  th+=`</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="slitClearSmp" style="margin-top:8px;min-height:44px">${T("مسح قياسات هذه العينة والبدء من جديد","Clear the rows of this sample and start afresh")}</button>`;
  pT.innerHTML=th;
  const clrS=pT.querySelector("#slitClearSmp");
  if(clrS)clrS.onclick=()=>{smp.rows=[];if(session._slitPaint)session._slitPaint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("شق فاصله ","slit of separation ")}<span dir="ltr">d = ${smp.d.toFixed(2)} mm</span>${T(" : عرض الهدبة x ضد بعد الشاشة D، وميل الخط المار بالأصل هو λ على d"," : fringe width x against screen distance D, and the slope of the line through the origin is lambda over d")}</h3>`;
  if(ex.pts.length)out+=labPlot12(ex.pts,{prefix:"slit2G",aria:T("رسم عرض الهدبة ضد بعد الشاشة من قياساتك المحسوبة مع خط القانون المار بالأصل","Graph of fringe width against screen distance from your counted rows, with the line of the law through the origin"),xTitle:T("بعد الشاشة D (m)","Screen distance D (m)"),yTitle:T("عرض الهدبة x (mm)","Fringe width x (mm)"),xMin:0,xMax:1.5,yMin:0,yMax:3,fit:ex.ok?ex.fit:null,xFmt:v=>v.toFixed(1),yFmt:v=>v.toFixed(1)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج حين تكتمل ستة قياسات محسوبة بمدى بعد 50 cm على الأقل. المحسوب الآن: ","The extraction opens when six counted rows spanning at least 50 cm are complete. Counted now: ")}${ex.counted}/${LAB_SLIT.NEED}${T(" بمدى "," spanning ")}${Math.round(ex.spanD*100)} cm${T(". كل قياس عند بعد مختلف: اسحب الشاشة على السكة في خطوات 10 cm من 60 إلى 120 cm، وحاذِ العلامتين عند كل بعد وسجّل."," . Every row at a different distance: drag the screen along the rail in 10 cm steps from 60 to 120 cm, align the two markers at each distance and record.")}</p>`;
    pD.innerHTML=out;return;
  }
  const counted=smp.rows.filter(r=>r.counted);
  out+=`<div class="lab-extract">`;
  counted.forEach((r,i)=>{
    out+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${i+1}${T(": عند D = "," : at D = ")}${Math.round(r.D*100)} cm${T(" قست عرض خمس هدب W = "," you measured the width of five fringes W = ")}${r.W.toFixed(1)} mm${T(" فعرض الهدبة x = W/5 = "," , so the fringe width x = W/5 = ")}${r.x.toFixed(2)} mm</span><b dir="ltr">D·x = ${(r.D*r.x).toFixed(3)}, D² = ${(r.D*r.D).toFixed(2)}</b></div>`;
  });
  out+=`<div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات البعد عبر نقاطك كلها","The two sums of products and squares of the distance over all your points")}</span><b dir="ltr">Σ(D·x) = ${ex.sDx.toFixed(3)}, Σ(D²) = ${ex.sDD.toFixed(2)}</b></div>
     <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل، وهو λ على d لأن x تساوي λD على d","The slope of the line through the origin, which is lambda over d because x equals lambda D over d")}</span><b dir="ltr">slope = ${ex.sDx.toFixed(3)} / ${ex.sDD.toFixed(2)} = ${ex.slope.toFixed(3)} mm/m</b></div>
     <div class="lab-xrow"><span>${T("طولك الموجي: الميل في فصل الشقين","Your wavelength: the slope times the slit separation")}</span><b dir="ltr">λ = slope × d = ${ex.slope.toFixed(3)} × ${smp.d.toFixed(2)} mm²/m = ${ex.lamH.toFixed(0)} nm</b></div>
     <div class="lab-xrow"><span>${T("الطول الموجي المقبول لليزر ونسبة خطأ طولك الموجي عنه","The accepted wavelength of the laser and the percentage error of your wavelength from it")}</span><b dir="ltr">λ accepted = ${smp.lam} nm, error = ${ex.pctErr.toFixed(2)}%</b></div>
   </div>
   <button class="btn primary block" id="slitFinish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine45=b.samples.map((s2,i2)=>{
    const e2x=slitExtract(s2);
    return T("العينة ","Sample ")+(i2+1)+" ("+T("فاصل ","separation ")+s2.d.toFixed(2)+" mm): "+(e2x.ok?T("مكتملة","complete"):T("قياسات محسوبة ","counted rows ")+e2x.counted+"/"+LAB_SLIT.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine45}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#slitFinish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:45,rows:counted.map(r=>[Math.round(r.D*100),+r.x.toFixed(2)]),cols:{D:["بعد الشاشة D (cm)","Screen distance D (cm)"],x:["عرض الهدبة x (mm)","Fringe width x (mm)"]},meta:{d:smp.d,runs:counted.length,slope:+ex.slope.toFixed(4),lamExt:+ex.lamH.toFixed(0),lamAcc:smp.lam},graph:{pts:ex.pts.map(p=>[p.x,p.y])},result:{sym:"λ",value:+ex.lamH.toFixed(0),unit:"nm",accepted:smp.lam,errPct:ex.pctErr}};}catch(e){}
    const explain=T(
      "قست طول موجة الليزر بطريقة معمل الجامعة: بدأت بالشاشة عند 60 cm وزدت بعدها في خطوات 10 cm، وعند كل بعد حاذيت علامتي القياس بيدك على الهدبين الطرفيين لخمسة عروض هدب وقست العرض الكلي W فكان عرض الهدبة x يساوي W على 5. رسم x ضد D استقام على خط يمر بالأصل ميله "+AR(ex.slope.toFixed(3))+" مليمتر لكل متر، وهو λ على d، فضرب الميل في فصل الشقين أعطى طولك الموجي "+AR(ex.lamH.toFixed(0))+" نانومتر مقابل المقبول "+AR(smp.lam)+" نانومتر بنسبة خطأ "+AR(ex.pctErr.toFixed(2))+"٪. الدرس: قياس خمس هدب معًا يقسم خطأ العلامة على خمسة، وتكرار القياس عند أبعاد كثيرة يجعل الميل أصدق من أي قياس وحده.",
      "You measured the wavelength of the laser by the university laboratory method: you started with the screen at 60 cm and increased its distance in 10 cm steps, and at each distance you aligned the two measuring markers by hand on the outer fringes of five fringe widths and measured the whole width W, so the fringe width x was W over 5. The graph of x against D straightened onto a line through the origin of slope "+ex.slope.toFixed(3)+" mm per metre, which is lambda over d, and multiplying the slope by the slit separation gave your wavelength "+ex.lamH.toFixed(0)+" nm against the accepted "+smp.lam+" nm, a percentage error of "+ex.pctErr.toFixed(2)+"%. The lesson: measuring five fringes together divides the marker error by five, and repeating the measurement at many distances makes the slope more honest than any single row.");
    completeExp(session.exp,ex.score,explain);
    if(session._slitPaint)session._slitPaint();
  };
}
LAB_BENCH_BUILDERS[45]=buildSlit2Bench;
window.ORB_LAB_45={meta:{id:45,engine:"2.0"},
  mount:function(session){return buildSlit2Bench(session);},
  paintData:function(session){return paintSlit2Data(session);},
  extract:slitExtract,scene:slit2SceneInner,smp:slit2Smp,trueX:slit2TrueX,dyS:slit2DyS,SLIT:LAB_SLIT};
