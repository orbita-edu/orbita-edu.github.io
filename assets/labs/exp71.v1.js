/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 71 (Stefan-Boltzmann
   law, Heat Specialty Batch 2 conversion to the optics
   standard). A blackened disc (diameter 5.0 cm, stated) faces a
   thermopile (aperture 1.00 cm2, responsivity 3.00 mV/mW, both
   stated) across a sliding shutter. The student records the
   baseline with the heater off, then heats the disc at the
   eight heater settings, reads the pyrometer (1 deg C) and the
   millivoltmeter (0.1 mV), and records a row per setting. The
   graph of the net signal against (T^4 - T0^4) is a straight
   line through the origin whose slope, divided by the
   responsivity and the geometry factor A a/(pi d^2), is sigma.
   Three detector distances (15, 20, 25 cm) are the samples;
   each keeps its own baseline, rows and extraction, and
   completing one distance is enough. Aim audit (2026-12-11):
   the shipped bench already asked a baseline plus at least
   five settings over a wide span; the redesign authorised for
   this batch asks six counted settings spanning at least
   180 deg C with one row at 320 deg C or above, and makes the
   distance a sample axis so the geometry factor is tested,
   not just stated. Constants honest: sigma accepted
   5.67e-8 W/m2/K4. Per-session seeded scatter at instrument
   granularity: the settled disc temperature carries an integer
   degree offset by orbScatter amp 3 and the millivolt reading
   orbScatter amp 0.004 relative on its 0.1 mV grid, so no two
   students record identical stamped readings while the
   extraction stays inside tolerance (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[71] = buildSb3Bench and
   window.ORB_LAB_71. Descriptor, theory and quiz stay in
   index.html; the fs71 shell reads this module at run time.
   Apparatus drawn with ORB_HEAT_KIT extended in-scene (disc,
   shutter, thermopile, digital instrument faces); samples in
   the dock popover only, heater switch, setting stations and
   shutter in the glass side menu, rocker, knob and shutter
   plate in the scene as the same hand controls. No in-scene
   panels or permanent text: values live on the instruments,
   the dock, the menu and the drawers.
   ===================================================================== */
"use strict";
/* Typed readings (keypad campaign, heat and magnetism batch):
   Record opens the Orbita keypad; the student reads the scale,
   thermometer, meter or display and types the value, recorded
   exactly as typed into table, graph, extraction and the
   score out of 100 by deviation bands. Only impossible
   entries outside the instrument range are rejected, named
   by the pad. _true is only the no-keypad fallback. Timer
   marks and set stations remain instrument capture, named. */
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
/* ---------- Exp 71 constants and the radiation physics ---------- */
const LAB_SB3={
  SIG:5.67e-8,       /* accepted Stefan-Boltzmann constant, W/m2/K4 */
  RAD:0.025,         /* disc radius, m (diameter 5.0 cm, stated) */
  AP:1e-4,           /* thermopile aperture area, m2 (1.00 cm2, stated) */
  R:3000,            /* responsivity, mV per W received (3.00 mV/mW, stated) */
  SETS:[80,120,160,200,240,280,320,360], /* nominal disc temperatures, deg C */
  NEED:6,SPAN:180,HIGH:320,  /* stated extraction gates */
  MAXROWS:24,
  SAMPLES:[
    {key:"d15",d:0.15,nameAr:"مسافة 15.0 cm",nameEn:"Distance 15.0 cm"},
    {key:"d20",d:0.20,nameAr:"مسافة 20.0 cm",nameEn:"Distance 20.0 cm"},
    {key:"d25",d:0.25,nameAr:"مسافة 25.0 cm",nameEn:"Distance 25.0 cm"}
  ]
};
LAB_SB3.AREA=Math.PI*LAB_SB3.RAD*LAB_SB3.RAD;
function sb3G(d){return LAB_SB3.AREA*LAB_SB3.AP/(Math.PI*d*d);}
function sb3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function sb3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function sb3GenSamples(){
  return LAB_SB3.SAMPLES.map((def,i)=>({key:def.key,ix0:i,d:def.d,
    T0:[23,23.5,24,24.5,25,25.5,26,26.5,27,27.5,28][ri(0,10)],
    baseTrue:[0.3,0.4,0.5,0.6][ri(0,3)],base:null,rows:[]}));
}
function sb3Smp(b){return b.samples[b.ix];}
/* Settled disc temperature at a heater setting: nominal plus
   the seeded integer-degree offset of this sample and setting. */
function sb3SettledT(sm,setting){
  if(setting<=0)return sm.T0;
  const off=(typeof orbScatter==="function")
    ?Math.round(orbScatter("sb71t:"+sm.key+":"+setting,3)):0;
  return LAB_SB3.SETS[setting-1]+off;
}
/* Standing millivoltmeter reading: baseline plus, with the
   shutter open, the net radiation signal at the standing disc
   temperature, on the 0.1 mV grid with seeded scatter. */
function sb3Vdisp(b,sm){
  let net=0;
  if(b.shutter){
    const dx=Math.pow(b.dispT+273.15,4)-Math.pow(sm.T0+273.15,4);
    net=LAB_SB3.R*sb3G(sm.d)*LAB_SB3.SIG*Math.max(0,dx);
  }
  const sc=(typeof orbScatter==="function")
    ?orbScatter("sb71v:"+sm.key+":"+b.setting+":"+(b.shutter?1:0),0.004):0;
  return Math.round((sm.baseTrue+net)*(1+sc)*10)/10;
}
function sb3NextSetting(sm){
  const counted=sm.rows.filter(r=>r.counted).map(r=>r.set);
  for(const s of [1,3,5,7,8,2,4,6])if(counted.indexOf(s)<0)return s;
  return 8;
}
function sb3State(b,sm){
  return {power:!!b.power,setting:b.setting,shutter:!!b.shutter,
    settled:!!b.settled,heating:!!b.heating,dispT:b.dispT,
    V:sb3Vdisp(b,sm),T0:sm.T0,base:sm.base,nextSetting:sb3NextSetting(sm)};
}
/* The extraction, pure: counted rows at distinct settings, fit
   of net signal against (T^4 - T0^4)/1e8 through the origin,
   sigma = slopeSI / (R x G). Opens with a recorded baseline
   and six counted settings spanning 180 deg C including one
   row at 320 deg C or above. */
function sb3Extract(rows,sm){
  const counted=[],excluded=[];
  (rows||[]).forEach(r=>{
    const row={set:r.set,Tc:r.Tc,V:r.V,counted:r.counted,cause:r.cause||null};
    if(r.counted)counted.push(row);else excluded.push(row);
  });
  const base=sm?sm.base:null;
  const pts=counted.map(r=>{
    const dxk=(Math.pow(r.Tc+273.15,4)-Math.pow((base?base.Tc:sm.T0)+273.15,4))/1e8;
    return {set:r.set,Tc:r.Tc,V:r.V,net:base?r.V-base.V:NaN,dx:dxk};
  }).sort((a,b2)=>a.Tc-b2.Tc);
  const span=pts.length?Math.max.apply(null,pts.map(p=>p.Tc))
    -Math.min.apply(null,pts.map(p=>p.Tc)):0;
  const gates={counted:counted.length,distinct:pts.length,need:LAB_SB3.NEED,
    span:span,hasHigh:pts.some(p=>p.Tc>=LAB_SB3.HIGH),hasBase:!!base,
    repeat:excluded.some(r=>r.cause==="repeat")};
  if(!base||pts.length<LAB_SB3.NEED||span<LAB_SB3.SPAN||!gates.hasHigh)
    return {ok:false,gates:gates,counted:counted,excluded:excluded,pts:pts};
  let sxx=0,sxy=0;
  pts.forEach(p=>{sxx+=p.dx*p.dx;sxy+=p.dx*p.net;});
  const slope=sxy/sxx;                    /* mV per 1e8 K4 */
  const slopeSI=slope/1e8;                /* mV/K4 */
  const sig=slopeSI/(LAB_SB3.R*sb3G(sm.d));
  const err=Math.abs(sig-LAB_SB3.SIG)/LAB_SB3.SIG*100;
  return {ok:true,gates:gates,counted:counted,excluded:excluded,pts:pts,
    n:pts.length,sumXX:sxx,sumXY:sxy,slope:slope,slopeSI:slopeSI,
    sig:sig,err:err};
}
function sb3StateOf(b,sm){return sb3State(b,sm);}
/* ---------- Exp 71 flagship scene: heated blackened disc,
   sliding shutter, thermopile, pyrometer and millivoltmeter
   instrument faces, room thermometer, heater unit with rocker
   and setting knob. 720 x 500, ORB_HEAT_KIT. */
const SB3G={disc:{cx:170,cy:215,r:62},shut:{x:318,w:26,openY:78,closedY:170},
  tp:{x:392,y:172,w:104,h:86},knob:{cx:150,cy:404,r:30},
  pads:{y:380,h:42,minus:{x:206,w:44},plus:{x:258,w:44}},
  rocker:{x:66,y:404}};
function sb3KnobAngle(s){return -135+270*s/8;}
function sb3Glow(T){
  const f=Math.max(0,Math.min(1,(T-25)/335));
  const mix=(a,b2)=>Math.round(a+(b2-a)*f);
  return {f:f,fill:"rgb("+mix(38,255)+","+mix(38,138)+","+mix(44,38)+")"};
}
function sb3Panel(x,y,w,h,label,val,unit,lc){
  return `<g>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#sb3-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="#ffffff" opacity=".16"/>
   <text x="${x+w/2}" y="${y+20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7dee6">${label}</text>
   <rect x="${x+14}" y="${y+28}" width="${w-28}" height="36" rx="5" fill="#10181d" stroke="#0e1114"/>
   <text x="${x+w/2-14}" y="${y+55}" text-anchor="middle" font-size="24" font-weight="700" fill="#dfe7ea" font-family="ui-monospace,Menlo,Consolas,monospace">${val}</text>
   <text x="${x+w-26}" y="${y+55}" text-anchor="middle" font-size="11" fill="#9fb2ba">${unit}</text>
   <text x="${x+w/2}" y="${y+h-7}" text-anchor="middle" font-size="9.5" fill="#9fb2ba">${lc}</text>
  </g>`;
}
function sb3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="sb3";
  const sm=sb3Smp(b),def=LAB_SB3.SAMPLES[sm.ix0],st=sb3State(b,sm);
  const gl=sb3Glow(b.dispT);
  const shutY=b.shutter?SB3G.shut.openY:SB3G.shut.closedY;
  const knobTicks=[];
  for(let s=0;s<=8;s++)knobTicks.push({a:sb3KnobAngle(s),label:s});
  const rays=b.shutter
    ?`<g stroke="#e8a33d" stroke-width="1.8" stroke-dasharray="6 5" opacity="${0.25+0.65*gl.f}">
       <line x1="234" y1="182" x2="392" y2="196"/><line x1="238" y1="215" x2="392" y2="215"/>
       <line x1="234" y1="248" x2="392" y2="234"/></g>`
    :`<g stroke="#e8a33d" stroke-width="1.8" stroke-dasharray="6 5" opacity="${0.15+0.4*gl.f}">
       <line x1="234" y1="182" x2="316" y2="196"/><line x1="238" y1="215" x2="316" y2="215"/>
       <line x1="234" y1="248" x2="316" y2="234"/></g>`;
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   <rect x="86" y="150" width="18" height="298" fill="url(#${P}-anod)" stroke="#0e1114"/>
   <rect x="104" y="172" width="30" height="86" rx="6" fill="url(#${P}-anod)" stroke="#0e1114"/>
   <path d="M 110 186 q 9 9 0 18 q -9 9 0 18 q 9 9 0 18" fill="none" stroke="${b.power&&b.setting>0?"#e8762c":"#5d6b78"}" stroke-width="3"/>
   <circle cx="${SB3G.disc.cx}" cy="${SB3G.disc.cy}" r="${SB3G.disc.r+16}" fill="#ff8c2e" opacity="${(gl.f*0.30).toFixed(2)}"/>
   <circle cx="${SB3G.disc.cx}" cy="${SB3G.disc.cy}" r="${SB3G.disc.r}" fill="${gl.fill}" stroke="#0e1114" stroke-width="2.2"/>
   <circle cx="${SB3G.disc.cx}" cy="${SB3G.disc.cy}" r="${SB3G.disc.r*0.62}" fill="#ffd9a0" opacity="${(gl.f*0.55).toFixed(2)}"/>
   <text x="${SB3G.disc.cx}" y="128" text-anchor="middle" font-size="10" fill="#d7dee6">${T("قرص مسوّد Ø 5.0 cm","Blackened disc Ø 5.0 cm")}</text>
   ${rays}
   <rect x="${SB3G.shut.x+9}" y="64" width="8" height="286" fill="url(#${P}-steel)" stroke="#0e1114" stroke-width=".8"/>
   <rect x="${SB3G.shut.x}" y="${shutY}" width="${SB3G.shut.w}" height="92" rx="4" fill="url(#${P}-alu)" stroke="#0e1114" stroke-width="1.4"/>
   <circle cx="${SB3G.shut.x+13}" cy="${shutY+46}" r="6" fill="#e8a33d" stroke="#0e1114"/>
   <text x="${SB3G.shut.x+13}" y="374" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T(b.shutter?"الغالق مفتوح · اسحبه":"الغالق مغلق · اسحبه","Shutter "+(b.shutter?"open · drag it":"closed · drag it"))}</text>
   <rect x="${SB3G.tp.x}" y="${SB3G.tp.y}" width="${SB3G.tp.w}" height="${SB3G.tp.h}" rx="9" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="${SB3G.tp.x}" y="${SB3G.tp.y+28}" width="12" height="30" fill="#0b1a21"/>
   <path d="M ${SB3G.tp.x+22} ${SB3G.tp.y+26} l 26 17 l -26 17" fill="none" stroke="#9fb2ba" stroke-width="1.6"/>
   <rect x="${SB3G.tp.x+42}" y="${SB3G.tp.y+SB3G.tp.h}" width="16" height="190" fill="url(#${P}-anod)" stroke="#0e1114"/>
   <text x="${SB3G.tp.x+52}" y="150" text-anchor="middle" font-size="10" fill="#d7dee6">${T("عمود حراري","Thermopile")}</text>
   <line x1="232" y1="306" x2="392" y2="306" stroke="#9fb0bd" stroke-width="1.2"/>
   <line x1="232" y1="299" x2="232" y2="313" stroke="#9fb0bd" stroke-width="1.2"/>
   <line x1="392" y1="299" x2="392" y2="313" stroke="#9fb0bd" stroke-width="1.2"/>
   ${HK.plate({x:312,y:326,w:150,h:18,label:"d = "+(sm.d*100).toFixed(1)+" cm",fs:10})}
   ${HK.thermometer({p:P,x:556,top:70,bot:210,tMin:0,tMax:40,value:sm.T0,
     label:T("الغرفة °C","Room °C"),step:0.5,numEvery:10,
     strip:{x:592,w:40,win:5,label:T("مكبّر","Magnified")}})}
   ${sb3Panel(512,238,196,92,T("بيرومتر القرص","DISC PYROMETER"),
     Math.round(b.dispT),"°C",T("أصغر تدريج 1 °C","least count 1 °C"))}
   ${sb3Panel(512,342,196,92,T("خرج العمود الحراري","THERMOPILE OUTPUT"),
     sb3Fmt1(st.V),"mV",T("أصغر تدريج 0.1 mV","least count 0.1 mV"))}
   <rect x="16" y="348" width="316" height="104" rx="12" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="16" y="348" width="316" height="4" rx="2" fill="#ffffff" opacity=".16"/>
   ${HK.plate({x:174,y:364,w:250,h:17,label:T("وحدة تسخين القرص","DISC HEATER UNIT"),fs:9})}
   ${HK.rocker({p:P,x:SB3G.rocker.x,y:SB3G.rocker.y,w:42,h:54,on:b.power})}
   ${HK.knob({p:P,cx:SB3G.knob.cx,cy:SB3G.knob.cy,r:SB3G.knob.r,
     angle:sb3KnobAngle(b.setting),ticks:knobTicks})}
   ${HK.pad({x:SB3G.pads.minus.x,y:SB3G.pads.y,w:SB3G.pads.minus.w,h:SB3G.pads.h,label:"−",fs:20})}
   ${HK.pad({x:SB3G.pads.plus.x,y:SB3G.pads.y,w:SB3G.pads.plus.w,h:SB3G.pads.h,label:"+",fs:20})}
   <text x="254" y="440" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("درجة التسخين","Heater setting")}</text>`;
}
/* ---------- Exp 71 bench builder ---------- */
function buildSb3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=sb3GenSamples();
    b.ix=1;b.power=false;b.setting=0;b.shutter=true;
    b.dispT=b.samples[1].T0;b.settled=true;b.heating=false;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="sb3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="sb3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل قانون ستيفان وبولتزمان: المس مفتاح طاقة السخّان، وأدر قرص درجة التسخين بسحبه دائريًا أو بوسادتي الخطوة، واسحب لوح الغالق لأعلى وأسفل، وبدّل مسافات الكاشف من قائمة العينات في الدوك، والأسهم تضبط الدرجة","The Stefan-Boltzmann workspace: tap the heater power rocker, turn the heater setting knob by dragging it round or with its step pads, drag the shutter plate up and down, switch detector distances from the dock sample popover, and the arrow keys set the setting")}"><svg id="sb3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة إشعاع واقعية: قرص مسوّد متوهج على سخّان وغالق منزلق وعمود حراري وبيرومتر ومللي فولتميتر وترمومتر غرفة","A realistic radiation bench: a glowing blackened disc on a heater, a sliding shutter, a thermopile, a pyrometer, a millivoltmeter and a room thermometer")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="sb3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="sb3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs71-ctl" id="sb3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="sb3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="sb3Hint"></p>
   <div id="sb3TblPanel" style="display:none"></div>
   <div id="sb3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#sb3Hint"),svg=q("#sb3Svg");
  const smp=()=>sb3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=sb3SceneInner(b);};
  const paintState=()=>{
    const sm=smp(),sd=LAB_SB3.SAMPLES[sm.ix0],ex=sb3Extract(sm.rows,sm),st=sb3State(b,sm);
    const done=b.samples.filter(s2=>sb3Extract(s2.rows,s2).ok).length;
    const tb=q("#sb3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#sb3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :!sm.base?T("تسجيل قراءة الأساس (السخّان مطفأ)","Record the baseline (heater off)")
      :T("تسجيل صف الدرجة "+b.setting,"Record the setting "+b.setting+" row");
    const ro=q("#sb3Readout");
    if(ro)ro.textContent="d = "+(sm.d*100).toFixed(1)+" cm · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#sb3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id71=T(sd.nameAr,sd.nameEn)+" ("+(b.ix+1)+"/3)";
        const rec71=T("اتسجل: ","Recorded: ")+(sm.base?T("الأساس ","baseline ")+sb3Fmt1(sm.base.V)+" mV · ":T("لا أساس بعد · ","no baseline yet · "))
          +sm.rows.length+T(" صفوف · درجات محسوبة "," rows · counted settings ")
          +ex.gates.distinct+T(" من "," of ")+LAB_SB3.NEED
          +T(" · مدى الحرارة "," · temperature span ")+Math.round(ex.gates.span)+" °C / "+LAB_SB3.SPAN+" °C"
          +(ex.gates.hasHigh?T(" · صف قمة محسوب"," · a peak row is counted"):T(" · لا صف قمة بعد"," · no peak row yet"))
          +(ex.excluded.length?T(" · مستبعدة "," · excluded ")+ex.excluded.length+T(" بأسباب مكتوبة بجانبها"," with their causes written beside them"):"")
          +T(" · مسافات مكتملة "," · completed distances ")+done+"/3.";
        let step71,nxt71;
        if(!sm.base&&b.dispT>sm.T0+1){
          step71=T("الخطوة: ","Step: ")+id71+T(": القرص ساخن ولم تسجّل الأساس بعد، والأساس يُقاس والسخّان مطفأ والقرص في حرارة الغرفة.",": the disc is hot and you have not recorded the baseline yet, and the baseline is measured with the heater off and the disc at room temperature.");
          nxt71=T("أطفئ السخّان من مفاتيح المنصة في القائمة الجانبية أو مفتاحه في المشهد وانتظر برود القرص ثم سجّل الأساس.","Switch the heater off at the bench switches in the side menu or its rocker in the scene, wait for the disc to cool, then record the baseline.");
        }else if(!sm.base){
          step71=T("الخطوة: ","Step: ")+id71+T(": القرص في حرارة الغرفة والغالق "+(b.shutter?"مفتوح":"مغلق")+"، وقراءة العمود هي الأساس وحده.",": the disc is at room temperature, the shutter is "+(b.shutter?"open":"closed")+", and the thermopile reading is the baseline alone.");
          nxt71=b.shutter?T("اقرأ حرارة الغرفة على ترمومترها وخرج العمود على المللي فولتميتر وسجّل الأساس.","Read the room temperature on its thermometer and the thermopile output on the millivoltmeter, then record the baseline.")
            :T("افتح الغالق بسحب لوحه لأعلى أو من القائمة الجانبية، ثم سجّل الأساس.","Open the shutter by dragging its plate up or from the side menu, then record the baseline.");
        }else if(!b.shutter){
          step71=T("الخطوة: ","Step: ")+id71+T(": الغالق مغلق فالعمود يقرأ الأساس وحده مهما سخن القرص، والتسجيل مرفوض الآن.",": the shutter is closed, so the thermopile reads the baseline alone however hot the disc is, and recording is refused now.");
          nxt71=T("افتح الغالق بسحب لوحه لأعلى أو من مفاتيح المنصة في القائمة الجانبية، ثم اقرأ وسجّل.","Open the shutter by dragging its plate up or at the bench switches in the side menu, then read and record.");
        }else if(ex.ok){
          step71=T("الخطوة: ","Step: ")+id71+T(": ست درجات محسوبة بمدى واسع والاستخراج مفتوح.",": six counted settings over a wide span, and the extraction is open.");
          nxt71=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء، أو قِس درجة أخرى لتقوية الميل.","Open the graph and extraction panel and press the finish button, or measure another setting to strengthen the slope.");
        }else if(b.heating){
          step71=T("الخطوة: ","Step: ")+id71+T(": القرص يتحرك نحو حرارة الدرجة "+b.setting+" والبيرومتر والمللي فولتميتر يتحركان معه.",": the disc is moving toward the setting "+b.setting+" temperature and the pyrometer and millivoltmeter move with it.");
          nxt71=T("انتظر استقرار القرص، ثم اقرأ حرارته على البيرومتر وخرج العمود وسجّل الصف.","Wait for the disc to settle, then read its temperature on the pyrometer and the thermopile output, and record the row.");
        }else if(!b.power||b.setting===0){
          step71=T("الخطوة: ","Step: ")+id71+T(": سجّلت الأساس والسخّان مطفأ، والدرجة التالية المقترحة "+st.nextSetting+".",": you recorded the baseline and the heater is off, and the next setting suggested is "+st.nextSetting+".");
          nxt71=T("شغّل السخّان وأدر قرص الدرجة بيدك إلى "+st.nextSetting+" أو اخترها من القائمة الجانبية، وانتظر الاستقرار وسجّل.","Switch the heater on and turn the setting knob by hand to "+st.nextSetting+" or choose it in the side menu, wait for settling, and record.");
        }else{
          step71=T("الخطوة: ","Step: ")+id71+T(": القرص مستقر على الدرجة "+b.setting+": اقرأ البيرومتر والمللي فولتميتر واكتب قراءتيهما عند التسجيل.",": the disc has settled on setting "+b.setting+": read the pyrometer and millivoltmeter and type both readings on Record.");
          nxt71=T("اقرأ البيرومتر والمللي فولتميتر وسجّل الصف، ثم انتقل إلى الدرجة التالية المقترحة "+st.nextSetting+".","Read the pyrometer and millivoltmeter and record the row, then move to the next suggested setting "+st.nextSetting+".");
        }
        stx.textContent=step71+"\n"+rec71+"\n"+T("اللي جاي: ","Next: ")+nxt71;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintSb3Data(session);};
  session._sb3Paint=paintAll;
  const fitSample=ix=>{
    if(ix===b.ix||b.heating)return;
    b.ix=ix;const sm=smp();
    b.dispT=sm.T0;b.power=false;b.setting=0;b.settled=true;
    paintAll();
    const sd=LAB_SB3.SAMPLES[sm.ix0];
    hint.textContent=T("ركّبت الكاشف على "+sd.nameAr+": أساسها وصفوفها محفوظة كما تركتها، وبيانات المسافات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You set the detector at "+sd.nameEn+": its baseline and rows are preserved exactly as you left them, and the data of the other distances are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const settleTo=(target,done)=>{
    b.heating=true;b.settled=false;paintAll();
    const t0=performance.now(),from=b.dispT;
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      const p=Math.min(1,(now-t0)/1100);
      b.dispT=from+(target-from)*(1-Math.pow(1-p,2));
      paintScene();paintState();
      if(p<1)window.__raf=requestAnimationFrame(stepFn);
      else{b.heating=false;b.settled=true;b.dispT=target;paintAll();if(done)done();}
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  const applySetting=s=>{
    b.setting=Math.max(0,Math.min(8,Math.round(s)));
    const sm=smp();
    const target=(b.power&&b.setting>0)?sb3SettledT(sm,b.setting):sm.T0;
    if(Math.abs(target-b.dispT)<0.5){b.dispT=target;b.settled=true;paintAll();return;}
    settleTo(target,()=>{
      hint.textContent=b.setting>0&&b.power
        ?T("استقر القرص على الدرجة "+b.setting+": اقرأ حرارته على البيرومتر وخرج العمود على المللي فولتميتر ثم سجّل الصف.","The disc has settled on setting "+b.setting+": read its temperature on the pyrometer and the thermopile output on the millivoltmeter, then record the row.")
        :T("برد القرص إلى حرارة الغرفة وعادت قراءة العمود إلى الأساس وحده.","The disc has cooled to room temperature and the thermopile reading is back to the baseline alone.");
    });
  };
  const togglePower=()=>{
    b.power=!b.power;
    hint.textContent=b.power
      ?T("يعمل سخّان القرص: أدر قرص الدرجة إلى درجة تسخين وانتظر استقرار البيرومتر والمللي فولتميتر.","The disc heater is on: turn the setting knob to a heating setting and wait for the pyrometer and millivoltmeter to settle.")
      :T("أطفأت سخّان القرص: يبرد راجعًا نحو حرارة الغرفة وقراءة العمود تتبعه حتى الأساس.","You switched the disc heater off: it cools back toward room temperature and the thermopile reading follows it down to the baseline.");
    applySetting(b.setting);
  };
  const toggleShutter=()=>{
    b.shutter=!b.shutter;paintAll();
    const sm=smp(),st=sb3State(b,sm);
    hint.textContent=b.shutter
      ?T("فتحت الغالق بيدك: إشعاع القرص يصل إلى العمود من جديد فصعدت القراءة إلى على الميلي فولتميتر.","You opened the shutter by hand: the disc radiation reaches the thermopile again and the reading rose on the millivoltmeter.")
      :T("أغلقت الغالق بيدك: انقطع إشعاع القرص عن العمود فهبطت القراءة إلى الأساس وحده رغم أن القرص ما زال ساخنًا، ولا تسجيل والغالق مغلق.","You closed the shutter by hand: the disc radiation is cut off from the thermopile and the reading fell to the baseline alone although the disc is still hot, and there is no recording with the shutter closed.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),sd=LAB_SB3.SAMPLES[sm.ix0],ex=sb3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("طاقة السخّان","Heater power"),sub:b.power?T("يعمل","ON"):T("مطفأ","OFF"),on:b.power},
         {label:T("الغالق","Shutter"),sub:b.shutter?T("مفتوح","Open"):T("مغلق","Closed"),on:b.shutter}],
       pick:i=>{if(session.finished)return;if(i===0)togglePower();else toggleShutter();}},
      {title:T("درجة التسخين","Heater setting"),
       options:[1,2,3,4,5,6,7,8].map(s=>({label:T("درجة ","Setting ")+s,
         sub:s===b.setting?T("الدرجة الآن","Setting now"):(ex.pts.some(p=>p.set===s)?T("محسوبة في جدولك","Counted in your table"):T("لم تُقَس بعد","Not measured yet")),
         on:s===b.setting})),
       pick:i=>{if(!session.finished){if(!b.power)b.power=true;applySetting(i+1);}}},
      {title:T("المسافة قيد القياس","Distance in use"),
       lines:[T(sd.nameAr,sd.nameEn)+" · A = 1.963×10⁻³ m² · a = 1.00 cm²",
         T("درجات محسوبة ","Counted settings ")+ex.gates.distinct+"/"+LAB_SB3.NEED,
         sm.base?T("الأساس ","Baseline ")+sb3Fmt1(sm.base.V)+" mV":T("لا أساس بعد","No baseline yet")]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#sb3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#sb3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  let drag=null;
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished||drag)return;
    const p=svgPt(e),KB=SB3G.knob,PD=SB3G.pads;
    if(Math.hypot(p.x-KB.cx,p.y-KB.cy)<=KB.r+14){
      drag={id:e.pointerId,kind:"knob",
        last:Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI,acc:0,start:b.setting};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.x>=SB3G.shut.x-18&&p.x<=SB3G.shut.x+SB3G.shut.w+18&&p.y>=60&&p.y<=360){
      drag={id:e.pointerId,kind:"shut",y0:p.y,open0:b.shutter};
      try{svg.setPointerCapture(e.pointerId);}catch(err){}
      e.preventDefault();return;
    }
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.minus.x&&p.x<=PD.minus.x+PD.minus.w){applySetting(b.setting-1);return;}
    if(p.y>=PD.y&&p.y<=PD.y+PD.h&&p.x>=PD.plus.x&&p.x<=PD.plus.x+PD.plus.w){if(!b.power)b.power=true;applySetting(b.setting+1);return;}
    if(Math.hypot(p.x-SB3G.rocker.x,p.y-SB3G.rocker.y)<42){togglePower();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const p=svgPt(e);
    if(drag.kind==="knob"){
      const KB=SB3G.knob;
      const a=Math.atan2(p.x-KB.cx,-(p.y-KB.cy))*180/Math.PI;
      let d=a-drag.last;
      if(d>180)d-=360;else if(d<-180)d+=360;
      drag.last=a;drag.acc+=d;
      const s=Math.max(0,Math.min(8,Math.round(drag.start+drag.acc*8/270)));
      if(s!==b.setting){if(s>0&&!b.power)b.power=true;b.setting=s;paintScene();paintState();}
    }else if(drag.kind==="shut"){
      const want=p.y<drag.y0-24?true:(p.y>drag.y0+24?false:drag.open0);
      if(want!==b.shutter){b.shutter=want;paintScene();paintState();}
    }
  });
  const endDrag=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const kind=drag.kind;drag=null;
    if(kind==="knob")applySetting(b.setting);
    else{paintAll();
      hint.textContent=b.shutter
        ?T("الغالق مفتوح: إشعاع القرص يصل إلى العمود الحراري.","The shutter is open: the disc radiation reaches the thermopile.")
        :T("الغالق مغلق: العمود يقرأ الأساس وحده ولا تسجيل حتى تفتحه.","The shutter is closed: the thermopile reads the baseline alone and there is no recording until you open it.");}
  };
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#sb3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();if(!b.power)b.power=true;applySetting(b.setting+1);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();applySetting(b.setting-1);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();toggleShutter();}
  });
  q("#sb3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=sb3State(b,sm);
    if(!sm.base){
      if(b.dispT>sm.T0+1||b.heating){
        hint.textContent=T("التسجيل مرفوض الآن: لا أساس والقرص ساخن، فالأساس هو قراءة المحيط التي ستُطرح من كل صف ويُقاس والسخّان مطفأ والقرص في حرارة الغرفة. أطفئ السخّان وانتظر برود القرص ثم سجّل الأساس.",
          "Recording is refused now: there is no baseline and the disc is hot, for the baseline is the surroundings reading that will be subtracted from every row and it is measured with the heater off and the disc at room temperature. Switch the heater off, wait for the disc to cool, then record the baseline.");
        return;
      }
      if(!b.shutter){
        hint.textContent=T("التسجيل مرفوض الآن: الغالق مغلق، والأساس هو ما يراه العمود المفتوح من الغرفة والسخّان مطفأ. افتح الغالق بسحب لوحه لأعلى ثم سجّل الأساس.",
          "Recording is refused now: the shutter is closed, and the baseline is what the open thermopile sees of the room with the heater off. Open the shutter by dragging its plate up, then record the baseline.");
        return;
      }
      typeRec([
        {title:"Room temperature T0",unit:"°C",min:0,max:60,_true:sm.T0,
         hint:T("اقرأ البيرومتر على القرص البارد واكتب حرارة الغرفة بنفسك.","Read the pyrometer on the cold disc and type the room temperature yourself.")},
        {title:"Baseline thermopile V",unit:"mV",min:0,max:100,_true:st.V,
         hint:T("اقرأ المللي فولتميتر واكتب قراءة الأساس بنفسك؛ تتسجل كما كتبتها.","Read the millivoltmeter and type the baseline reading yourself; recorded as typed.")}],
      function(vals){
      sm.base={Tc:vals[0],V:vals[1]};
      hint.textContent=T("سجّلت قراءة الأساس كما كتبتها: حرارة الغرفة "+sb3Fmt1(vals[0])+" °C وقراءة العمود "+sb3Fmt1(vals[1])+" mV والسخّان مطفأ، وستُطرح من كل صف تسخين. شغّل السخّان واختر درجة وسجّل صفوفك.",
        "You recorded the baseline as typed: room temperature "+sb3Fmt1(vals[0])+" °C and a thermopile reading of "+sb3Fmt1(vals[1])+" mV with the heater off, and it will be subtracted from every heating row. Switch the heater on, choose a setting, and record your rows.");
      paintAll();
      });
      return;
    }
    if(!b.shutter){
      hint.textContent=T("التسجيل مرفوض الآن: الغالق مغلق فالعمود يقرأ الأساس وحده مهما سخن القرص، وأي صف الآن بلا إشارة قرص ويُفسد خطك. افتح الغالق بسحب لوحه لأعلى أو من القائمة الجانبية ثم اقرأ وسجّل.",
        "Recording is refused now: the shutter is closed, so the thermopile reads the baseline alone however hot the disc is, and any row now carries no disc signal and would spoil your line. Open the shutter by dragging its plate up or from the side menu, then read and record.");
      return;
    }
    if(!b.power||b.setting===0){
      hint.textContent=T("التسجيل مرفوض الآن: السخّان مطفأ أو درجته صفر فالقرص في حرارة الغرفة ولا إشارة إشعاع تُقاس. شغّل السخّان واختر درجة تسخين وانتظر الاستقرار ثم سجّل.",
        "Recording is refused now: the heater is off or its setting is zero, so the disc is at room temperature and there is no radiation signal to measure. Switch the heater on, choose a heating setting, wait for settling, then record.");
      return;
    }
    if(b.heating||!b.settled){
      hint.textContent=T("التسجيل مرفوض الآن: القرص ما زال يتحرك نحو حرارة درجته والبيرومتر والمللي فولتميتر يتحركان فلا قراءة واقفة تُختم. انتظر الاستقرار ثم سجّل.",
        "Recording is refused now: the disc is still moving toward its setting temperature and the pyrometer and millivoltmeter are moving, so there is no standing reading to stamp. Wait for settling, then record.");
      return;
    }
    if(sm.rows.length>=LAB_SB3.MAXROWS){hint.textContent=T("بلغت الحد الأقصى لصفوف هذه المسافة: أكمل من الرسم والاستخراج أو احذف صفًا من جدولها.","You reached the maximum number of rows for this distance: continue from the graph and extraction, or delete a row from its table.");return;}
    const TcTrue=Math.round(b.dispT),Vtrue=st.V;
    typeRec([
      {title:"Disc temperature T",unit:"°C",min:0,max:400,_true:TcTrue,
       hint:T("اقرأ البيرومتر واكتب حرارة القرص بنفسك.","Read the pyrometer and type the disc temperature yourself.")},
      {title:"Thermopile reading V",unit:"mV",min:0,max:100,_true:Vtrue,
       hint:T("اقرأ المللي فولتميتر واكتب قراءته بنفسك؛ تتسجل كما كتبتها.","Read the millivoltmeter and type its reading yourself; recorded as typed.")}],
    function(vals){
    const Tc=vals[0],V=vals[1];
    const cause=sm.rows.some(r=>r.counted&&r.set===b.setting)?"repeat":null;
    const rowN=sm.rows.length+1;
    sm.rows.push({set:b.setting,Tc:Tc,V:V,counted:!cause,cause:cause});
    if(cause)hint.textContent=T("سجّلت الصف "+rowN+" لهذه المسافة، لكنه مستبعد من الاستخراج: الدرجة "+b.setting+" محسوبة في جدولك من قبل وتكرارها لا يضيف نقطة جديدة للخط. المطلوب: درجات مختلفة بمدى واسع، والدرجة التالية المقترحة "+sb3NextSetting(sm)+".",
      "You recorded row "+rowN+" for this distance, but it is excluded from the extraction: setting "+b.setting+" is already counted in your table, and repeating it adds no new point to the line. What is required: different settings over a wide span, the next suggested being "+sb3NextSetting(sm)+".");
    else hint.textContent=T("سجّلت الصف "+rowN+" لهذه المسافة: الدرجة "+b.setting+" وحرارة القرص "+Tc+" °C وقراءة العمود "+sb3Fmt1(V)+" mV فإشارتها الصافية "+sb3Fmt1(V-sm.base.V)+" mV بعد طرح أساسك، وهو محسوب في الاستخراج. الدرجة التالية المقترحة "+sb3NextSetting(sm)+".",
      "You recorded row "+rowN+" for this distance: setting "+b.setting+", disc temperature "+Tc+" °C and thermopile reading "+sb3Fmt1(V)+" mV, so its net signal is "+sb3Fmt1(V-sm.base.V)+" mV after subtracting your baseline, and it counts in the extraction. The next setting suggested is "+sb3NextSetting(sm)+".");
    paintAll();
    });
  };
  paintAll();
}
/* ---------- Exp 71 readings table, graph and extraction ---------- */
function paintSb3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#sb3TblPanel"),pD=stage.querySelector("#sb3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=sb3Smp(b),sd=LAB_SB3.SAMPLES[smp.ix0];
  const ex=sb3Extract(smp.rows,smp),g=ex.gates;
  const causeTxt=c=>c==="repeat"
    ?T("مستبعد: درجة محسوبة من قبل","Excluded: a setting already counted")
    :T("محسوب","Counted");
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T(sd.nameAr,"the "+sd.nameEn.toLowerCase())}</b>${T(" · مساحة وجه القرص "," · disc face area ")}<b dir="ltr">A = 1.963×10⁻³ m²</b>${T(" · فتحة العمود "," · thermopile aperture ")}<b dir="ltr">a = 1.00 cm²</b>${T(" · الحساسية "," · responsivity ")}<b dir="ltr">R = 3.00 mV/mW</b>${smp.base?T(" · الأساس "," · baseline ")+`<b dir="ltr">${sb3Fmt1(smp.base.V)} mV</b>`:T(" · لا أساس بعد"," · no baseline yet")}</p>`;
  th+=`<table class="tt"><thead><tr><th>${T("القياس","Run")}</th><th>${T("الدرجة","Setting")}</th><th>${T("حرارة القرص T (°C)","Disc temperature T (°C)")}</th><th>${T("قراءة العمود V (mV)","Thermopile reading V (mV)")}</th><th>${T("الإشارة الصافية (mV)","Net signal (mV)")}</th><th>${T("(T⁴ − T0⁴)/10⁸ (K⁴)","(T⁴ − T0⁴)/10⁸ (K⁴)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>{
      const dx=(Math.pow(r.Tc+273.15,4)-Math.pow((smp.base?smp.base.Tc:smp.T0)+273.15,4))/1e8;
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.set}</td><td dir="ltr">${r.Tc}</td><td dir="ltr">${sb3Fmt1(r.V)}</td><td dir="ltr">${smp.base?sb3Fmt1(r.V-smp.base.V):"·"}</td><td dir="ltr">${sb3Fmt2(dx)}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delsb3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;
    }).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="sb3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذه المسافة والبدء من جديد","Clear all rows of this distance and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delsb3]").forEach(bt=>bt.onclick=()=>{smp.rows.splice(+bt.dataset.delsb3,1);if(session._sb3Paint)session._sb3Paint();});
  const clr=pT.querySelector("#sb3ClearSmp");
  if(clr)clr.onclick=()=>{smp.rows=[];smp.base=null;if(session._sb3Paint)session._sb3Paint();};
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T(sd.nameAr,sd.nameEn)}${T(" : الإشارة الصافية ضد فرق القوى الرابعة، وثابت ستيفان وبولتزمان من ميل الخط"," : the net signal against the fourth-power difference, and the Stefan-Boltzmann constant from the slope")}</h3>`;
  const fit=ex.ok?{slope:ex.slope,inter:0}:null;
  out+=labPlot12(ex.pts.map(p=>({x:p.dx,y:p.net})),{prefix:"sb3G",
    aria:T("رسم الإشارة الصافية ضد فرق القوى الرابعة من صفوفك","Graph of the net signal against the fourth-power difference from your rows"),
    xTitle:T("(T⁴ − T0⁴)/10⁸ (K⁴)","(T⁴ − T0⁴)/10⁸ (K⁴)"),
    yTitle:T("الإشارة الصافية (mV)","Net signal (mV)"),
    xMin:0,yMin:0,xMax:1700,yMax:80,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد أساس مسجّل وست درجات محسوبة بمدى 180 °C على الأقل وبينها صف عند 320 °C أو أكثر: درجاتك المحسوبة الآن ","The extraction opens after a recorded baseline and six counted settings spanning at least 180 °C with a row at 320 °C or above among them: your counted settings now are ")}${AR(g.distinct)}${T(" ومداها "," with a span of ")}${Math.round(g.span)} °C${g.hasHigh?T(" وبينها صف قمة"," and a peak row among them"):T(" ولا صف قمة بينها بعد"," and no peak row among them yet")}${T(". أكمل التسخين عند درجات ناقصة موزعة على المدى كله حتى يثبت ميل الخط.",". Complete the heating at the missing settings, spread over the whole range, so the slope of the line is pinned down.")}</p>`;
    if(g.repeat)out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك صف مستبعد لتكرار درجته، فالدرجة الواحدة تعطي نقطة واحدة على الخط وتكرارها لا يوسّع المدى. المطلوب: درجات مختلفة من الواطية إلى القمة.","The honesty gate: your table holds a row excluded for repeating its setting, for one setting gives one point on the line and repeating it does not widen the span. What is required: different settings from low to peak.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": درجة "," : setting ")}${p.set}${T(" وحرارة "," and temperature ")}${p.Tc} °C${T(" وإشارة صافية "," and net signal ")}${sb3Fmt1(p.net)} mV</span><b dir="ltr">dx·net = ${sb3Fmt2(p.dx*p.net)}, dx² = ${sb3Fmt2(p.dx*p.dx)}</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("المجاميع عبر نقاطك كلها","The sums across all your points")}</span><b dir="ltr">n = ${ex.n}, Σdx² = ${sb3Fmt2(ex.sumXX)}, Σ(dx·net) = ${sb3Fmt2(ex.sumXY)}</b></div>
   <div class="lab-xrow"><span>${T("ميل خط أفضل مطابقة من نقطة الأصل","The slope of the best fit line through the origin")}</span><b dir="ltr">slope = Σ(dx·net) / Σdx² = ${ex.slope.toFixed(5)} mV per 10⁸ K⁴</b></div>
   <div class="lab-xrow"><span>${T("التعويض: الميل لكل K⁴ ثم قسمة الحساسية والعامل الهندسي","Substituting: the slope per K⁴, then dividing by the responsivity and the geometry factor")}</span><b dir="ltr">σ = (slope/10⁸) / (R · A a/(π d²)) = ${ex.slopeSI.toExponential(3)} / (3000 × ${sb3G(smp.d).toExponential(3)}) = ${(ex.sig*1e8).toFixed(3)}×10⁻⁸ W/m²/K⁴</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لثابت ستيفان وبولتزمان ونسبة خطأ مستخرجك عنها","The accepted Stefan-Boltzmann constant and the percentage error of your extraction against it")}</span><b dir="ltr">σ accepted = 5.670×10⁻⁸ W/m²/K⁴ (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="sb3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=sb3Extract(s2.rows,s2);
    return T("المسافة ","Distance ")+(i2+1)+": "+(e2.ok?T("مكتملة، مستخرجها σ = ","complete, its extraction sigma = ")+(e2.sig*1e8).toFixed(3)+"×10⁻⁸"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("درجات محسوبة ","counted settings ")+e2.gates.distinct+"/"+LAB_SB3.NEED);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#sb3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:71,rows:smp.rows.filter(r=>r.counted).map(r=>[r.set,r.Tc,r.V]),
      cols:{set:["الدرجة","Setting"],Tc:["حرارة القرص T (°C)","Disc temperature T (°C)"],V:["قراءة العمود V (mV)","Thermopile reading V (mV)"]},
      meta:{dist:smp.d,runs:ex.n,slope:+ex.slope.toFixed(5),sigExt:+(ex.sig*1e8).toFixed(3)},
      graph:{pts:ex.pts.map(p=>[+p.dx.toFixed(2),+p.net.toFixed(1)])},
      result:{sym:"σ",value:+(ex.sig*1e8).toFixed(3),unit:"×10⁻⁸ W/m²/K⁴",accepted:5.67,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست ثابت ستيفان وبولتزمان على "+sd.nameAr+": سجّلت الأساس والسخّان مطفأ فكانت حرارة الغرفة "+sb3Fmt1(smp.base.Tc)+" °C وقراءة العمود "+sb3Fmt1(smp.base.V)+" mV، ثم سخّنت القرص المسوّد عند درجات متباعدة وقرأت حرارته على البيرومتر وخرج العمود على المللي فولتميتر. رسمت الإشارة الصافية ضد فرق القوى الرابعة فجاءت نقاطك على خط من نقطة الأصل ميله "+ex.slope.toFixed(5)+" mV لكل 10⁸ K⁴، وعوّضت σ = (slope/10⁸)/(R·Aa/(πd²)) فخرج مستخرجك "+(ex.sig*1e8).toFixed(3)+"×10⁻⁸ W/m²/K⁴ ضد المقبول 5.670×10⁻⁸ بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: الإشعاع الحراري يتبع القوة الرابعة للحرارة المطلقة، فخطك المستقيم ضد T⁴ − T0⁴ هو القانون نفسه مرسومًا بيدك.",
      "You measured the Stefan-Boltzmann constant at "+sd.nameEn+": you recorded the baseline with the heater off, a room temperature of "+sb3Fmt1(smp.base.Tc)+" °C and a thermopile reading of "+sb3Fmt1(smp.base.V)+" mV, then heated the blackened disc at well-spread settings and read its temperature on the pyrometer and the thermopile output on the millivoltmeter. You plotted the net signal against the fourth-power difference and your points fell on a line through the origin whose slope is "+ex.slope.toFixed(5)+" mV per 10^8 K^4, and substituting sigma = (slope/10^8)/(R A a/(pi d^2)) gave your extracted "+(ex.sig*1e8).toFixed(3)+"x10^-8 W/m2/K4 against the accepted 5.670x10^-8, an error of "+ex.err.toFixed(2)+" percent. The lesson: thermal radiation follows the fourth power of the absolute temperature, so your straight line against T^4 - T0^4 is the law itself drawn by your hand.");
    completeExp(session.exp,score,explain);
    if(session._sb3Paint)session._sb3Paint();
  };
}
/* ---------- Exp 71 registration glue ---------- */
LAB_BENCH_BUILDERS[71]=buildSb3Bench;
window.ORB_LAB_71={meta:{id:71,engine:"1.0"},
  mount:function(session){return buildSb3Bench(session);},
  paintData:function(session){return paintSb3Data(session);},
  extract:sb3Extract,scene:sb3SceneInner,smp:sb3Smp,
  state:sb3StateOf,SB:LAB_SB3,genSamples:sb3GenSamples,
  settledT:sb3SettledT,vdisp:sb3Vdisp};
