/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 75 (melting point
   of wax, Heat Specialty Batch 2 conversion to the optics
   standard). Three wax tubes keep their own heating and
   cooling curves; completing one tube is enough. The student
   chooses the burner flame by hand, lights the burner, and
   records the wax temperature at the stated 30 s marks
   (experiment time at the stated x8 scale) through the
   heating curve, ends the heating once the curve has clearly
   passed the melting plateau, removes the tube from the
   bath, and records the cooling curve at the same marks.
   The melting point is the mean of the heating plateau mean
   and the cooling freezing plateau mean, each found as the
   longest run of at least three consecutive rows inside a
   1.0 deg C band. Aim audit (2026-12-11): the shipped
   procedure already demanded full heating and cooling curves
   with two plateaus agreeing within 2.0 deg C and a fierce
   flame honestly spoiling the plateau, so it stands.
   Constants honest: paraffin melting point accepted
   56.0 deg C; gentle and medium flames give a clean plateau
   and the fierce flame overshoots it by 3.5 deg C so its
   plateau is spread beyond the band and refused by name.
   Per-session seeded scatter at instrument granularity: the
   mark thermometer reading carries orbScatter amp 0.12 deg C
   on its 0.5 deg C grid, and the tube amount and room
   temperature vary per session, so no two students record
   identical stamped readings while the extraction stays
   inside tolerance (200-seed audit). Registration:
   LAB_BENCH_BUILDERS[75] = buildMp3Bench and
   window.ORB_LAB_75. Descriptor, theory and quiz stay in
   index.html; the fs75 shell reads this module at run time.
   Apparatus drawn with ORB_HEAT_KIT (thermometer with
   magnified strip, stopwatch, knob, pads) extended in-scene
   (water bath, wax tube, burner flame); samples in the dock
   popover only, flame and heating switches in the glass
   side menu and as hand controls in the scene. No in-scene
   panels or permanent text.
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
/* ---------- Exp 75 constants and the wax plateau physics ---------- */
const LAB_MP3={
  TM:56.0,           /* accepted melting point of paraffin, deg C */
  INT:30,            /* stated interval between marks, s */
  SPEED:8,           /* stated experiment-time scale */
  HROWS:10,CROWS:8,BAND:1.0,AGREE:2.0,
  AMOUNTS:[0.9,1.0,1.1],
  FLAMES:[
    {key:"gentle",rate:0.11,melt:210,over:0},
    {key:"medium",rate:0.16,melt:150,over:0.5},
    {key:"fierce",rate:0.24,melt:90,over:3.5}
  ]
};
function mp3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function mp3WatchText(t){
  const c=Math.max(0,Math.floor(t*100)),m=Math.floor(c/6000),
    s=Math.floor((c-m*6000)/100),cc=c%100;
  return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(cc).padStart(2,"0");
}
function mp3R05(x){return Math.round(x*2)/2;}
function mp3FlameName(ix){
  return ix===0?T("لطيف","Gentle"):ix===1?T("متوسط","Medium"):T("عنيف","Fierce");
}
function mp3GenSamples(){
  return LAB_MP3.AMOUNTS.map((amt,i)=>{
    const Tr=[24,25,26][ri(0,2)];
    return {key:"tube"+(i+1),ix0:i,amount:amt,Tr:Tr,flameIx:1,
      phase:"setup",Tcur:Tr,t:0,markK:1,atMark:false,rows:[],
      meltLeft:0,melted:false,heatDone:false,coolDone:false,overT:null};
  });
}
function mp3Smp(b){return b.samples[b.ix];}
function mp3DispT(sm){
  let t=sm.Tcur;
  if(sm.atMark)
    t+=((typeof orbScatter==="function")
      ?orbScatter("mp75t:"+sm.key+":"+sm.phase+":"+sm.markK,0.12):0);
  return mp3R05(t);
}
function mp3State(b,sm){
  return {phase:sm.phase,flameIx:sm.flameIx,dispT:mp3DispT(sm),
    Tr:sm.Tr,t:sm.t,atMark:sm.atMark,heatDone:sm.heatDone,
    coolDone:sm.coolDone,melted:sm.melted,moving:!!b.moving};
}
/* The shipped extraction, pure: plateau runs on each curve. */
function mp3Plateau(rows){
  let best=null;
  for(let i=0;i<rows.length;i++){
    let lo=rows[i].T,hi=rows[i].T;
    for(let j=i;j<rows.length;j++){
      lo=Math.min(lo,rows[j].T);hi=Math.max(hi,rows[j].T);
      if(hi-lo>LAB_MP3.BAND)break;
      if(j-i+1>=3&&(!best||j-i+1>best.j-best.i+1))best={i:i,j:j};
    }
  }
  if(!best)return null;
  const seg=rows.slice(best.i,best.j+1);
  return {i:best.i,j:best.j,n:seg.length,
    mean:seg.reduce((a,r)=>a+r.T,0)/seg.length,
    slope:(seg[seg.length-1].T-seg[0].T)/Math.max(1,seg[seg.length-1].t-seg[0].t)};
}
function mp3Extract(rows,sm){
  const all=rows||[];
  const h=all.filter(r=>r.phase==="heating");
  const c=all.filter(r=>r.phase==="cooling");
  const ph=mp3Plateau(h),pc=mp3Plateau(c);
  const gates={counted:all.length,distinct:all.length,need:LAB_MP3.HROWS,
    hRows:h.length,cRows:c.length,plateauH:!!ph,plateauC:!!pc,
    agree:!!(ph&&pc&&Math.abs(ph.mean-pc.mean)<=LAB_MP3.AGREE),
    repeat:false};
  const ok=h.length>=LAB_MP3.HROWS&&c.length>=LAB_MP3.CROWS
    &&!!ph&&!!pc&&gates.agree;
  if(!ok)return {ok:false,gates:gates,counted:all,excluded:[],pts:all,h:h,c:c,ph:ph,pc:pc};
  const Tm=(ph.mean+pc.mean)/2;
  return {ok:true,gates:gates,counted:all,excluded:[],pts:all,h:h,c:c,
    ph:ph,pc:pc,Tm:Tm,slope:ph.slope,
    err:Math.abs(Tm-LAB_MP3.TM)/LAB_MP3.TM*100};
}
function mp3StateOf(b,sm){return mp3State(b,sm);}
/* Heating/cooling eligibility, as shipped. */
function mp3CanEndHeat(sm){
  const h=sm.rows.filter(r=>r.phase==="heating");
  if(h.length>=24)return true;
  if(h.length<8)return false;
  const last=h[h.length-1];
  if(last.T>=66)return true;
  const p=mp3Plateau(h);
  if(!p)return false;
  const after=h.slice(p.j+1).filter(r=>r.T>=p.mean+1.5);
  return after.length>=2;
}
function mp3CanEndCool(sm){
  const c=sm.rows.filter(r=>r.phase==="cooling");
  if(c.length>=24)return true;
  if(c.length<8)return false;
  const p=mp3Plateau(c);
  if(!p)return false;
  const after=c.slice(p.j+1).filter(r=>r.T<=p.mean-1.5);
  return after.length>=2;
}
/* Advance the true wax temperature by dt experiment seconds. */
function mp3Advance(sm,dt){
  const fl=LAB_MP3.FLAMES[sm.flameIx];
  let rem=dt,guard=0;
  while(rem>1e-9&&guard<40){guard++;
    if(sm.phase==="heating"){
      if(sm.meltLeft>0){
        const use=Math.min(rem,sm.meltLeft);
        sm.meltLeft-=use;rem-=use;
        const target=LAB_MP3.TM+fl.over;
        sm.Tcur+=(target-sm.Tcur)*Math.min(1,use/20);
        if(sm.meltLeft<=0){sm.melted=true;sm.Tcur=target;}
      }else if(!sm.melted&&sm.Tcur<LAB_MP3.TM){
        const need=(LAB_MP3.TM-sm.Tcur)/fl.rate;
        const use=Math.min(rem,need);
        sm.Tcur+=fl.rate*use;rem-=use;
        if(sm.Tcur>=LAB_MP3.TM-1e-9){
          sm.Tcur=LAB_MP3.TM;
          sm.meltLeft=fl.melt*sm.amount;
        }
      }else{
        sm.Tcur+=fl.rate*rem;rem=0;
        if(sm.Tcur>80)sm.Tcur=80;
      }
    }else if(sm.phase==="cooling"){
      if(sm.meltLeft>0){
        const use=Math.min(rem,sm.meltLeft);
        sm.meltLeft-=use;rem-=use;
        sm.Tcur+=(LAB_MP3.TM-sm.Tcur)*Math.min(1,use/20);
        if(sm.meltLeft<=0){sm.melted=false;sm.Tcur=LAB_MP3.TM;}
      }else if(sm.melted&&sm.Tcur>LAB_MP3.TM){
        const rate=0.13;
        const need=(sm.Tcur-LAB_MP3.TM)/rate;
        const use=Math.min(rem,need);
        sm.Tcur-=rate*use;rem-=use;
        if(sm.Tcur<=LAB_MP3.TM+1e-9){
          sm.Tcur=LAB_MP3.TM;
          sm.meltLeft=180*sm.amount;
        }
      }else{
        const rate=0.10;
        sm.Tcur=Math.max(sm.Tr,sm.Tcur-rate*rem);rem=0;
      }
    }else rem=0;
  }
}
/* ---------- Exp 75 flagship scene: water bath with wax tube
   over a burner, thermometer, stopwatch. 720 x 500,
   ORB_HEAT_KIT. */
const MP3G={bath:{x:150,y:210,w:240,h:170},tube:{x:246,y:120,w:48,h:230},
  burner:{cx:270,cy:428},knob:{cx:470,cy:414,r:30},
  watch:{x:440,y:150,w:252,h:132}};
function mp3FlamePath(cx,cy,h,w,col,op){
  return `<path d="M ${cx} ${cy} C ${cx-w} ${cy-h*0.35}, ${cx-w*0.5} ${cy-h*0.75}, ${cx} ${cy-h} C ${cx+w*0.5} ${cy-h*0.75}, ${cx+w} ${cy-h*0.35}, ${cx} ${cy} Z" fill="${col}" opacity="${op}"/>`;
}
function mp3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="mp3";
  const sm=mp3Smp(b),st=mp3State(b,sm);
  const lit=sm.phase==="heating";
  const tubeOut=sm.phase==="cooling"||sm.phase==="done";
  const tubeX=tubeOut?560:MP3G.tube.x;
  const waxFrac=sm.melted||sm.meltLeft>0?1:0;
  const flH=[54,78,110][sm.flameIx];
  const ph=performance.now()/1000;
  const flick=1+0.05*Math.sin(ph*9);
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   ${lit?HK.steam({xs:[200,340],y:196,phase:ph,strength:.4,h:34}):""}
   <rect x="${MP3G.bath.x}" y="${MP3G.bath.y}" width="${MP3G.bath.w}" height="${MP3G.bath.h}" rx="10" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width="1.6"/>
   <rect x="${MP3G.bath.x+6}" y="${MP3G.bath.y+34}" width="${MP3G.bath.w-12}" height="${MP3G.bath.h-40}" fill="#5aa7c9" opacity=".55"/>
   <path d="M ${MP3G.bath.x+6} ${MP3G.bath.y+34} q 30 -6 60 0 t 60 0 t 60 0 t 48 0" fill="none" stroke="#bfe0f2" stroke-width="2"/>
   <text x="${MP3G.bath.x+120}" y="${MP3G.bath.y+24}" text-anchor="middle" font-size="10" fill="#d7dee6">${T("حمّام مائي","Water bath")}</text>
   <rect x="${MP3G.bath.x+16}" y="386" width="14" height="62" fill="url(#${P}-anod)" stroke="#0e1114"/>
   <rect x="${MP3G.bath.x+MP3G.bath.w-30}" y="386" width="14" height="62" fill="url(#${P}-anod)" stroke="#0e1114"/>
   <g>
     <path d="M ${tubeX} ${MP3G.tube.y} v ${MP3G.tube.h-24} a 24 24 0 0 0 48 0 v -${MP3G.tube.h-24}" fill="url(#${P}-glass)" stroke="#0e1114" stroke-width="1.6"/>
     <path d="M ${tubeX+5} ${MP3G.tube.y+120} v ${MP3G.tube.h-145} a 19 19 0 0 0 38 0 v -${MP3G.tube.h-145} z" fill="${waxFrac?"#f2d492":"#efe3c2"}" opacity="${waxFrac?".92":".95"}"/>
     <text x="${tubeX+24}" y="${MP3G.tube.y-10}" text-anchor="middle" font-size="10" fill="#d7dee6">${tubeOut?T("أنبوب الشمع خارج الحمّام","Wax tube out of the bath"):T("أنبوب الشمع · المسه للإخراج","Wax tube · tap to remove")}</text>
   </g>
   ${HK.thermometer({p:P,x:tubeOut?620:356,top:64,bot:300,tMin:0,tMax:100,
     value:st.dispT,label:T("الشمع °C","Wax °C"),step:0.5,numEvery:10,
     strip:{x:tubeOut?652:388,w:40,win:6,label:T("مكبّر","Magnified")}})}
   <g>
     <path d="M ${MP3G.burner.cx-34} 448 v -16 a 34 12 0 0 1 68 0 v 16 z" fill="url(#${P}-anod)" stroke="#0e1114" stroke-width="1.5"/>
     <rect x="${MP3G.burner.cx-7}" y="398" width="14" height="24" fill="url(#${P}-alu)" stroke="#0e1114"/>
     ${lit?mp3FlamePath(MP3G.burner.cx,398,flH*flick,26,"#3f7fd9",.75)
        +mp3FlamePath(MP3G.burner.cx,398,flH*0.62*flick,15,"#f2b13c",.9):""}
     <text x="${MP3G.burner.cx}" y="472" text-anchor="middle" font-size="10" fill="#d7dee6">${lit?T("الموقد مشتعل · لهب ","Burner lit · ")+mp3FlameName(sm.flameIx):T("الموقد · المسه للإشعال","Burner · tap to light")}</text>
   </g>
   ${HK.knob({p:P,cx:MP3G.knob.cx,cy:MP3G.knob.cy,r:MP3G.knob.r,
     frac:sm.flameIx/2,label:T("اللهب","Flame")})}
   ${HK.pad({p:P,x:MP3G.knob.cx-96,y:MP3G.knob.cy-20,w:52,h:52,label:"−"})}
   ${HK.pad({p:P,x:MP3G.knob.cx+44,y:MP3G.knob.cy-20,w:52,h:52,label:"+"})}
   ${HK.stopwatch({p:P,x:MP3G.watch.x,y:MP3G.watch.y,w:MP3G.watch.w,h:MP3G.watch.h,
     text:mp3WatchText(sm.t),
     running:(sm.phase==="heating"||sm.phase==="cooling")&&!sm.atMark,
     state:sm.phase==="setup"?T("ساعة الإيقاف جاهزة","STOPWATCH READY")
       :sm.phase==="done"?T("اكتمل المنحنيان","BOTH CURVES COMPLETE")
       :sm.atMark?T("علامة 30 s · متجمدة للقراءة","30 s MARK · HELD FOR READING")
       :sm.phase==="heating"?T("زمن التسخين يمرّ (×٨)","HEATING TIME RUNNING (x8)")
       :T("زمن التبريد يمرّ (×٨)","COOLING TIME RUNNING (x8)"),
     startLabel:T("بدء","Start"),resetLabel:T("تصفير","Reset")})}`;
}
/* ---------- Exp 75 bench builder ---------- */
function buildMp3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=mp3GenSamples();
    b.ix=1;b.moving=false;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="mp3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="mp3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل نقطة انصهار الشمع: أدر مقبض اللهب أو لوحتيه لاختيار اللهب، والمس الموقد لإشعاله، والمس أنبوب الشمع لإخراجه من الحمّام لبدء التبريد، وبدّل الأنابيب من قائمة العينات في الدوك","The wax melting point workspace: turn the flame knob or its pads to choose the flame, tap the burner to light it, tap the wax tube to remove it from the bath to start cooling, and switch tubes from the dock sample popover")}"><svg id="mp3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة نقطة انصهار الشمع واقعية: حمّام مائي فيه أنبوب شمع وترمومتر فوق موقد بمقبض لهب وساعة إيقاف","A realistic wax melting point bench: a water bath holding a wax tube and thermometer over a burner with a flame knob and a stopwatch")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="mp3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="mp3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs75-ctl" id="mp3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="mp3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="mp3Hint"></p>
   <div id="mp3TblPanel" style="display:none"></div>
   <div id="mp3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#mp3Hint"),svg=q("#mp3Svg");
  const smp=()=>mp3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=mp3SceneInner(b);};
  const phaseName=sm=>sm.phase==="setup"?T("اختيار اللهب","Choosing the flame")
    :sm.phase==="heating"?T("منحنى التسخين","The heating curve")
    :sm.phase==="cooling"?T("منحنى التبريد","The cooling curve")
    :T("اكتمل المنحنيان","Both curves complete");
  const paintState=()=>{
    const sm=smp(),ex=mp3Extract(sm.rows,sm),st=mp3State(b,sm);
    const done=b.samples.filter(s2=>mp3Extract(s2.rows,s2).ok).length;
    const tb=q("#mp3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#mp3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sm.phase==="setup"?T("إشعال الموقد وبدء التسخين","Light the burner and start heating")
      :sm.phase==="heating"?T("تسجيل صف علامة "+mp3WatchText(sm.t),"Record the "+mp3WatchText(sm.t)+" mark row")
      :sm.phase==="cooling"?T("تسجيل صف علامة "+mp3WatchText(sm.t),"Record the "+mp3WatchText(sm.t)+" mark row")
      :T("اكتمل المنحنيان","Both curves complete");
    const ro=q("#mp3Readout");
    if(ro)ro.textContent="t = "+mp3WatchText(sm.t)+" · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#mp3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id75=T("أنبوب الشمع ","Wax tube ")+(b.ix+1)+"/3 · "+phaseName(sm);
        const rec75=T("اتسجل: ","Recorded: ")+ex.gates.hRows+T(" صفوف تسخين من "," heating rows of ")+LAB_MP3.HROWS
          +" · "+ex.gates.cRows+T(" صفوف تبريد من "," cooling rows of ")+LAB_MP3.CROWS
          +T(" · أنابيب مكتملة "," · completed tubes ")+done+"/3.";
        let step75,nxt75;
        if(sm.phase==="setup"){
          step75=T("الخطوة: ","Step: ")+id75+T(": اللهب الآن "," : the flame is now ")+mp3FlameName(sm.flameIx)+T(" وحرارة الشمع حرارة الغرفة "," and the wax temperature is the room temperature of ")+mp3Fmt1(sm.Tr)+" °C.";
          nxt75=T("اختر لهبًا لطيفًا أو متوسطًا بمقبض اللهب أو لوحتيه، فاللهب العنيف يتجاوز هضبة الانصهار ويفسدها، ثم اشعل الموقد وسجّل عند علامات 30 s.","Choose a gentle or medium flame with the flame knob or its pads, for the fierce flame overshoots the melting plateau and spoils it, then light the burner and record at the 30 s marks.");
        }else if(sm.phase==="heating"&&ex.ok){
          step75=T("الخطوة: ","Step: ")+id75+T(": المنحنيان كافيان والاستخراج مفتوح.",": the two curves are sufficient and the extraction is open.");
          nxt75=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(sm.phase==="heating"&&sm.atMark){
          step75=T("الخطوة: ","Step: ")+id75+T(": علامة "+mp3WatchText(sm.t)+" متجمدة وحرارة الشمع واقفة على ترمومترها.",": the "+mp3WatchText(sm.t)+" mark is held and the wax temperature stands on its thermometer.");
          nxt75=T("اقرأ حرارة الشمع على الشريط المكبر وسجّل الصف، فيستأنف التسخين حتى العلامة التالية.","Read the wax temperature on the magnified strip and record the row, and the heating resumes until the next mark.");
        }else if(sm.phase==="heating"){
          step75=T("الخطوة: ","Step: ")+id75+T(": الموقد مشتعل بلهب ",": the burner is lit with the ")+mp3FlameName(sm.flameIx)+T(" وساعة الإيقاف تمرّ بمقياس ×٨: اقرأ الترمومتر عند كل علامة واكتبه.", " flame and the stopwatch runs at the x8 scale: read the thermometer at each mark and type it.");
          nxt75=mp3CanEndHeat(sm)?T("تجاوز منحنى التسخين هضبة الانصهار بوضوح: أخرج أنبوب الشمع من الحمّام بلمسه أو من القائمة الجانبية لبدء منحنى التبريد.","The heating curve has clearly passed the melting plateau: remove the wax tube from the bath by tapping it or from the side menu to start the cooling curve.")
            :T("انتظر علامة 30 s التالية حيث تتجمد الساعة والترمومتر، واقرأ وسجّل الصف حتى تتكون هضبة الانصهار ويتجاوزها المنحنى.","Wait for the next 30 s mark, where the watch and thermometer freeze, then read and record the row until the melting plateau forms and the curve passes it.");
        }else if(sm.phase==="cooling"&&sm.atMark){
          step75=T("الخطوة: ","Step: ")+id75+T(": علامة "+mp3WatchText(sm.t)+" متجمدة وحرارة الشمع واقفة على ترمومترها.",": the "+mp3WatchText(sm.t)+" mark is held and the wax temperature stands on its thermometer.");
          nxt75=T("اقرأ حرارة الشمع على الشريط المكبر وسجّل الصف، فيستأنف التبريد حتى العلامة التالية.","Read the wax temperature on the magnified strip and record the row, and the cooling resumes until the next mark.");
        }else if(sm.phase==="cooling"){
          step75=T("الخطوة: ","Step: ")+id75+T(": الأنبوب خارج الحمّام والشمع يبرد: اقرأ الترمومتر عند كل علامة واكتبه.",": the tube is out of the bath and the wax is cooling: read the thermometer at each mark and type it.");
          nxt75=T("انتظر علامة 30 s التالية واقرأ وسجّل الصف حتى تتكون هضبة التجمد ويتجاوزها المنحنى نزولًا.","Wait for the next 30 s mark, then read and record the row until the freezing plateau forms and the curve passes it downward.");
        }else{
          step75=T("الخطوة: ","Step: ")+id75+T(": منحنى التسخين ومنحنى التبريد مكتملان.",": the heating curve and cooling curve are complete.");
          nxt75=ex.ok?T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.")
            :T("الهضبتان لا تتفقان بعد: راجع المنحنيين في لوحة الرسم، فقد يكون اللهب العنيف أفسد هضبة الانصهار، وابدأ أنبوبًا آخر من قائمة العينات.","The two plateaus do not agree yet: review the two curves in the graph panel, for the fierce flame may have spoiled the melting plateau, and start another tube from the sample popover.");
        }
        stx.textContent=step75+"\n"+rec75+"\n"+T("اللي جاي: ","Next: ")+nxt75;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintMp3Data(session);};
  session._mp3Paint=paintAll;
  const loop=()=>{
    const sm=smp();
    let last=performance.now();
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      if(sm.phase!=="heating"&&sm.phase!=="cooling")return;
      if(sm.atMark)return;
      const dt=Math.min(0.25,(now-last)/1000)*LAB_MP3.SPEED;last=now;
      const mark=LAB_MP3.INT*sm.markK;
      if(sm.t+dt>=mark){
        mp3Advance(sm,mark-sm.t);
        sm.t=mark;sm.atMark=true;
        paintAll();
        hint.textContent=T("بلغت علامة "+mp3WatchText(sm.t)+" وتجمدت الساعة والترمومتر عند قيمتي العلامة: اقرأ حرارة الشمع وسجّل الصف.",
          "The "+mp3WatchText(sm.t)+" mark is reached and the watch and thermometer are frozen at the mark values: read the wax temperature and record the row.");
        return;
      }
      mp3Advance(sm,dt);sm.t+=dt;
      paintScene();paintState();
      window.__raf=requestAnimationFrame(stepFn);
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  const fitSample=ix=>{
    if(ix===b.ix)return;
    b.ix=ix;paintAll();
    const sm=smp();
    if((sm.phase==="heating"||sm.phase==="cooling")&&!sm.atMark)loop();
    hint.textContent=T("بدّلت إلى أنبوب الشمع "+(ix+1)+": منحنياه وصفوفه محفوظة كما تركتها، وبيانات الأنابيب الأخرى محفوظة ولا تتداخل أبدًا.",
      "You switched to wax tube "+(ix+1)+": its two curves and rows are preserved exactly as you left them, and the data of the other tubes are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const setFlame=ix=>{
    const sm=smp();
    ix=Math.max(0,Math.min(2,ix));
    if(sm.phase==="cooling"||sm.phase==="done"){
      hint.textContent=T("لا دور لمقبض اللهب في منحنى التبريد: الأنبوب خارج الحمّام والشمع يبرد وحده. أكمل علامات التبريد والتسجيل.",
        "The flame knob has no role in the cooling curve: the tube is out of the bath and the wax cools alone. Complete the cooling marks and recording.");
      return;
    }
    if(ix===sm.flameIx){paintAll();return;}
    sm.flameIx=ix;
    hint.textContent=ix===2
      ?T("اخترت اللهب العنيف: سيصعد الشمع بسرعة ويتجاوز هضبة الانصهار بدرجات فينتشر صف الهضبة أبعد من نطاق الدرجة الواحدة ويُرفض الاستخراج باسمه. اختر لهبًا لطيفًا أو متوسطًا لهضبة نظيفة.",
        "You chose the fierce flame: the wax will climb fast and overshoot the melting plateau by degrees, so the plateau row spreads beyond the one-degree band and the extraction is refused by name. Choose a gentle or medium flame for a clean plateau.")
      :T("اخترت اللهب "+mp3FlameName(ix)+": "+(sm.phase==="setup"?"اشعل الموقد بلمسه أو بزر التسجيل وابدأ علامات التسخين.":"سيتغير معدل التسخين من هنا."),
        "You chose the "+mp3FlameName(ix).toLowerCase()+" flame: "+(sm.phase==="setup"?"light the burner by tapping it or with the record button and start the heating marks.":"the heating rate changes from here."));
    paintAll();
  };
  const light=()=>{
    const sm=smp();
    if(sm.phase!=="setup"){
      hint.textContent=T("الموقد مشتعل بالفعل أو انتهى دوره: أكمل علامات المنحنى الحالي والتسجيل عند كل علامة 30 s.",
        "The burner is already lit or its role is over: complete the marks of the current curve and record at each 30 s mark.");
      return;
    }
    sm.phase="heating";sm.t=0;sm.markK=1;sm.atMark=false;
    sm.Tcur=sm.Tr;sm.melted=false;sm.meltLeft=0;
    hint.textContent=T("أشعلت الموقد بيدك بلهب "+mp3FlameName(sm.flameIx)+": بدأ الحمّام يسخّن الشمع وانطلقت ساعة الإيقاف بمقياس ×٨. عند كل علامة 30 s تتجمد الساعة والترمومتر فاقرأ وسجّل الصف.",
      "You lit the burner by hand with the "+mp3FlameName(sm.flameIx).toLowerCase()+" flame: the bath began heating the wax and the stopwatch started at the x8 scale. At each 30 s mark the watch and thermometer freeze, so read and record the row.");
    paintAll();loop();
  };
  const removeTube=()=>{
    const sm=smp();
    if(sm.phase!=="heating"){
      hint.textContent=T("لا إخراج في هذه الخطوة: الأنبوب يُخرج من الحمّام بعد أن يتجاوز منحنى التسخين هضبة الانصهار بوضوح. أكمل الخطوة الحالية أولًا.",
        "There is no removal in this step: the tube is removed from the bath after the heating curve has clearly passed the melting plateau. Complete the current step first.");
      return;
    }
    if(sm.atMark){
      hint.textContent=T("الإخراج مرفوض الآن: علامة "+mp3WatchText(sm.t)+" متجمدة للقراءة. سجّل صف العلامة أولًا ثم أخرج الأنبوب.",
        "Removal is refused now: the "+mp3WatchText(sm.t)+" mark is held for reading. Record the mark row first, then remove the tube.");
      return;
    }
    if(!mp3CanEndHeat(sm)){
      hint.textContent=T("الإخراج مرفوض الآن: منحنى التسخين لم يتجاوز هضبة الانصهار بوضوح بعد، فإخراج الأنبوب الآن يترك الهضبة ناقصة ولا تُستخرج نقطة الانصهار. أكمل علامات التسخين حتى تتكون الهضبة ويتجاوزها المنحنى.",
        "Removal is refused now: the heating curve has not clearly passed the melting plateau yet, so removing the tube now leaves the plateau incomplete and the melting point cannot be extracted. Complete the heating marks until the plateau forms and the curve passes it.");
      return;
    }
    sm.phase="cooling";sm.t=0;sm.markK=1;sm.atMark=false;
    sm.melted=true;sm.meltLeft=0;sm.heatDone=true;
    hint.textContent=T("أخرجت أنبوب الشمع من الحمّام بيدك: أطفئ الموقد وبدأ الشمع يبرد وحده وانطلقت ساعة الإيقاف من الصفر. عند كل علامة 30 s اقرأ وسجّل الصف حتى تتكون هضبة التجمد.",
      "You removed the wax tube from the bath by hand: the burner went out, the wax began cooling alone, and the stopwatch started from zero. At each 30 s mark read and record the row until the freezing plateau forms.");
    paintAll();loop();
  };
  session._orbMenuControls=()=>{
    const sm=smp(),ex=mp3Extract(sm.rows,sm);
    return [
      {title:T("لهب الموقد","Burner flame"),
       options:[0,1,2].map(i=>({label:mp3FlameName(i),
         sub:i===2?T("يتجاوز الهضبة ويفسدها","Overshoots and spoils the plateau")
           :i===0?T("هضبة نظيفة بطيئة","A clean slow plateau"):T("هضبة نظيفة","A clean plateau"),
         on:sm.flameIx===i})),
       pick:i=>{if(!session.finished)setFlame(i);}},
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("إشعال الموقد وبدء التسخين","Light the burner and start heating"),sub:sm.phase==="setup"?T("جاهز","Ready"):T("بدأ التسخين","Heating started"),on:sm.phase==="heating"},
         {label:T("إخراج الأنبوب وبدء التبريد","Remove the tube and start cooling"),sub:sm.phase==="heating"&&mp3CanEndHeat(sm)?T("تجاوز المنحنى الهضبة","The curve passed the plateau"):T("بعد تجاوز الهضبة","After passing the plateau"),on:sm.phase==="cooling"||sm.phase==="done"}],
       pick:i=>{if(session.finished)return;if(i===0)light();else removeTube();}},
      {title:T("الأنبوب قيد القياس","Tube in use"),
       lines:[T("أنبوب الشمع ","Wax tube ")+(b.ix+1)+" / 3 · "+phaseName(sm),
         T("صفوف تسخين ","Heating rows ")+ex.gates.hRows+"/"+LAB_MP3.HROWS,
         T("صفوف تبريد ","Cooling rows ")+ex.gates.cRows+"/"+LAB_MP3.CROWS]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#mp3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#mp3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  let knobDrag=null;
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e),sm=smp();
    if(Math.hypot(p.x-MP3G.knob.cx,p.y-MP3G.knob.cy)<52){
      knobDrag={a0:Math.atan2(p.y-MP3G.knob.cy,p.x-MP3G.knob.cx),f0:sm.flameIx/2};
      e.preventDefault();return;
    }
    if(p.x>=MP3G.knob.cx-100&&p.x<=MP3G.knob.cx-40&&p.y>=MP3G.knob.cy-24&&p.y<=MP3G.knob.cy+36){setFlame(sm.flameIx-1);e.preventDefault();return;}
    if(p.x>=MP3G.knob.cx+40&&p.x<=MP3G.knob.cx+100&&p.y>=MP3G.knob.cy-24&&p.y<=MP3G.knob.cy+36){setFlame(sm.flameIx+1);e.preventDefault();return;}
    const tubeX=(sm.phase==="cooling"||sm.phase==="done")?560:MP3G.tube.x;
    if(p.x>=tubeX-8&&p.x<=tubeX+56&&p.y>=MP3G.tube.y-24&&p.y<=MP3G.tube.y+MP3G.tube.h){removeTube();e.preventDefault();return;}
    if(Math.hypot(p.x-MP3G.burner.cx,p.y-424)<56){light();e.preventDefault();return;}
  });
  svg.addEventListener("pointermove",e=>{
    if(!knobDrag||session.finished)return;
    const p=svgPt(e);
    let da=Math.atan2(p.y-MP3G.knob.cy,p.x-MP3G.knob.cx)-knobDrag.a0;
    while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;
    const frac=Math.max(0,Math.min(1,knobDrag.f0+da/(Math.PI*1.5)));
    setFlame(Math.round(frac*2));
  });
  const endDrag=()=>{knobDrag=null;};
  svg.addEventListener("pointerup",endDrag);
  svg.addEventListener("pointercancel",endDrag);
  const sceneBox=q("#mp3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    const sm=smp();
    if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();setFlame(sm.flameIx+1);}
    else if(e.key==="ArrowLeft"||e.key==="ArrowDown"){e.preventDefault();setFlame(sm.flameIx-1);}
    else if(e.key==="Enter"||e.key===" "){e.preventDefault();if(sm.phase==="setup")light();else removeTube();}
  });
  q("#mp3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),st=mp3State(b,sm);
    if(sm.phase==="setup"){light();return;}
    if(sm.phase==="done"){
      hint.textContent=T("اكتمل المنحنيان: أكمل من لوحة الرسم والاستخراج أو بدّل الأنبوب من قائمة العينات في الدوك.",
        "Both curves are complete: continue from the graph and extraction panel, or switch tube from the dock sample popover.");
      return;
    }
    if(!sm.atMark){
      hint.textContent=T("التسجيل مرفوض الآن: الصفوف تُسجَّل عند علامات 30 s المعلنة فقط حيث تتجمد الساعة والترمومتر. انتظر العلامة التالية ثم اقرأ وسجّل الصف.",
        "Recording is refused now: rows are recorded at the stated 30 s marks only, where the watch and thermometer freeze. Wait for the next mark, then read and record the row.");
      return;
    }
    const ph=sm.phase;
    typeRec([{title:"Wax temperature T",unit:"°C",min:0,max:100,_true:st.dispT,
      hint:T("اقرأ الترمومتر عند العلامة واكتب حرارة الشمع بنفسك؛ تتسجل كما كتبتها، والزمن من علامة ساعة الإيقاف.","Read the thermometer at the mark and type the wax temperature yourself; recorded as typed, with the time from the stopwatch mark.")}],
    function(vals){
    sm.rows.push({t:sm.t,T:vals[0],phase:ph,counted:true,cause:null});
    sm.atMark=false;sm.markK++;
    const ex=mp3Extract(sm.rows,sm);
    if(ph==="cooling"&&mp3CanEndCool(sm)){
      sm.phase="done";sm.coolDone=true;
    }
    hint.textContent=T("سجّلت صف علامة "+mp3WatchText(sm.t)+" من منحنى "+(ph==="heating"?"التسخين":"التبريد")+" كما كتبته: حرارة الشمع "+mp3Fmt1(vals[0])+" °C، وهو محسوب في الاستخراج. "+(ex.ok?"الهضبتان متفقتان والاستخراج مفتوح في لوحة الرسم.":sm.phase==="done"?"اكتمل المنحنيان.":"يستأنف المنحنى حتى العلامة التالية."),
      "You recorded the "+mp3WatchText(sm.t)+" mark row of the "+ph+" curve as typed: wax temperature "+mp3Fmt1(vals[0])+" °C, and it counts in the extraction. "+(ex.ok?"The two plateaus agree and the extraction is open in the graph panel.":sm.phase==="done"?"Both curves are complete.":"The curve resumes until the next mark."));
    paintAll();
    if(sm.phase==="heating"||sm.phase==="cooling")loop();
    });
  };
  paintAll();
  const sm0=smp();
  if((sm0.phase==="heating"||sm0.phase==="cooling")&&!sm0.atMark)loop();
}
/* ---------- Exp 75 readings table, graphs and extraction ---------- */
function paintMp3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#mp3TblPanel"),pD=stage.querySelector("#mp3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=mp3Smp(b);
  const ex=mp3Extract(smp.rows,smp),g=ex.gates;
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T("أنبوب الشمع "+AR(b.ix+1),"wax tube "+(b.ix+1))}</b>${T(" · اللهب "," · flame ")}<b>${mp3FlameName(smp.flameIx)}</b>${T(" · حرارة الغرفة "," · room temperature ")}<b dir="ltr">Tr = ${mp3Fmt1(smp.Tr)} °C</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("المنحنى","Curve")}</th><th>${T("الزمن t (s)","Time t (s)")}</th><th>${T("حرارة الشمع T (°C)","Wax temperature T (°C)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td>${r.phase==="heating"?T("تسخين","Heating"):T("تبريد","Cooling")}</td><td dir="ltr">${r.t}</td><td dir="ltr">${mp3Fmt1(r.T)}</td><td>${T("محسوب","Counted")}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delmp3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="mp3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا الأنبوب والبدء من جديد","Clear all rows of this tube and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delmp3]").forEach(bt=>bt.onclick=()=>{const di=+bt.dataset.delmp3,wasLast=di===smp.rows.length-1,wasCooling=wasLast&&smp.rows[di]&&smp.rows[di].phase==="cooling";smp.rows.splice(di,1);if(wasCooling&&smp.phase==="done"){smp.phase="cooling";smp.coolDone=false;smp.markK=smp.rows.filter(r=>r.phase==="cooling").length+1;smp.t=LAB_MP3.INT*smp.markK;smp.atMark=true;}if(session._mp3Paint)session._mp3Paint();});
  const clr=pT.querySelector("#mp3ClearSmp");
  if(clr)clr.onclick=()=>{
    const amt=LAB_MP3.AMOUNTS[b.ix],Tr=smp.Tr;
    b.samples[b.ix]={key:"tube"+(b.ix+1),ix0:b.ix,amount:amt,Tr:Tr,flameIx:1,
      phase:"setup",Tcur:Tr,t:0,markK:1,atMark:false,rows:[],
      meltLeft:0,melted:false,heatDone:false,coolDone:false,overT:null};
    if(session._mp3Paint)session._mp3Paint();
  };
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("أنبوب الشمع "+AR(b.ix+1),"wax tube "+(b.ix+1))}${T(" : حرارة الشمع ضد الزمن في التسخين والتبريد، ونقطة الانصهار من هضبتي المنحنيين"," : the wax temperature against time in heating and cooling, and the melting point from the plateaus of the two curves")}</h3>`;
  const fitH=ex.ph?{slope:ex.ph.slope,inter:ex.ph.mean-ex.ph.slope*((ex.h[ex.ph.i].t+ex.h[ex.ph.j].t)/2)}:null;
  out+=labPlot12(ex.h.map(r=>({x:r.t,y:r.T})),{prefix:"mp3H",
    aria:T("رسم منحنى تسخين الشمع: الحرارة ضد الزمن من صفوف علاماتك مع خط هضبة الانصهار","Graph of the wax heating curve: temperature against time from your mark rows with the melting plateau line"),
    xTitle:T("زمن التسخين t (s)","Heating time t (s)"),
    yTitle:T("حرارة الشمع T (°C)","Wax temperature T (°C)"),
    xMin:0,yMin:20,xMax:720,yMax:80,fit:fitH,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  const fitC=ex.pc?{slope:ex.pc.slope,inter:ex.pc.mean-ex.pc.slope*((ex.c[ex.pc.i].t+ex.c[ex.pc.j].t)/2)}:null;
  out+=labPlot12(ex.c.map(r=>({x:r.t,y:r.T})),{prefix:"mp3C",
    aria:T("رسم منحنى تبريد الشمع: الحرارة ضد الزمن من صفوف علاماتك مع خط هضبة التجمد","Graph of the wax cooling curve: temperature against time from your mark rows with the freezing plateau line"),
    xTitle:T("زمن التبريد t (s)","Cooling time t (s)"),
    yTitle:T("حرارة الشمع T (°C)","Wax temperature T (°C)"),
    xMin:0,yMin:20,xMax:720,yMax:80,fit:fitC,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد عشرة صفوف تسخين وثمانية صفوف تبريد على الأقل وهضبة من ثلاثة صفوف متتالية على الأقل داخل نطاق درجة واحدة في كل منحنى واتفاق متوسطي الهضبتين في درجتين: صفوفك الآن تسخين ","The extraction opens after at least ten heating rows and eight cooling rows, a plateau of at least three consecutive rows inside a one-degree band on each curve, and the two plateau means agreeing within two degrees: your rows now are heating ")}${AR(g.hRows)}${T(" وتبريد "," and cooling ")}${AR(g.cRows)}${T("، هضبة التسخين "," , the heating plateau ")}${g.plateauH?T("متكونة","formed"):T("غير متكونة بعد","not formed yet")}${T(" وهضبة التبريد "," and the cooling plateau ")}${g.plateauC?T("متكونة","formed"):T("غير متكونة بعد","not formed yet")}${T(". اللهب العنيف يتجاوز الهضبة وينشرها أبعد من النطاق فيُرفض باسمه؛ اختر لهبًا لطيفًا أو متوسطًا وأكمل العلامات.",". The fierce flame overshoots the plateau and spreads it beyond the band, so it is refused by name; choose a gentle or medium flame and complete the marks.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.h.forEach((p,pi)=>{
    const inP=pi>=ex.ph.i&&pi<=ex.ph.j;
    rows+=`<div class="lab-xrow"><span>${T("تسخين، الصف ","Heating, row ")}${AR(pi+1)}${T(": زمن "," : time ")}${p.t} s${T(" وحرارة شمع "," and wax temperature ")}${mp3Fmt1(p.T)} °C${inP?T(" (في هضبة الانصهار)"," (in the melting plateau)"):""}</span><b dir="ltr">T = ${mp3Fmt1(p.T)} °C</b></div>`;
  });
  ex.c.forEach((p,pi)=>{
    const inP=pi>=ex.pc.i&&pi<=ex.pc.j;
    rows+=`<div class="lab-xrow"><span>${T("تبريد، الصف ","Cooling, row ")}${AR(pi+1)}${T(": زمن "," : time ")}${p.t} s${T(" وحرارة شمع "," and wax temperature ")}${mp3Fmt1(p.T)} °C${inP?T(" (في هضبة التجمد)"," (in the freezing plateau)"):""}</span><b dir="ltr">T = ${mp3Fmt1(p.T)} °C</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("متوسط هضبة الانصهار في منحنى التسخين وميلها شبه الصفري","The mean of the melting plateau on the heating curve and its near-zero slope")}</span><b dir="ltr">slope = ${ex.ph.slope.toFixed(4)} °C/s, Tm,heat = ${mp3Fmt1(ex.ph.mean)} °C</b></div>
   <div class="lab-xrow"><span>${T("متوسط هضبة التجمد في منحنى التبريد","The mean of the freezing plateau on the cooling curve")}</span><b dir="ltr">Tm,cool = ${mp3Fmt1(ex.pc.mean)} °C</b></div>
   <div class="lab-xrow"><span>${T("نقطة الانصهار: متوسط متوسطي الهضبتين","The melting point: the mean of the two plateau means")}</span><b dir="ltr">Tm = (${mp3Fmt1(ex.ph.mean)} + ${mp3Fmt1(ex.pc.mean)}) / 2 = ${mp3Fmt1(ex.Tm)} °C</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لنقطة انصهار البارافين ونسبة خطأ مستخرجك عنها","The accepted melting point of paraffin and the percentage error of your extraction against it")}</span><b dir="ltr">Tm accepted = 56.0 °C (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="mp3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=mp3Extract(s2.rows,s2);
    return T("الأنبوب ","Tube ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه Tm = ","complete, its extraction Tm = ")+mp3Fmt1(e2.Tm)+" °C"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("صفوف تسخين/تبريد ","heating/cooling rows ")+e2.gates.hRows+"/"+e2.gates.cRows);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#mp3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:75,rows:smp.rows.map(r=>[r.phase,r.t,r.T]),
      cols:{phase:["المنحنى","Curve"],t:["الزمن t (s)","Time t (s)"],T:["حرارة الشمع T (°C)","Wax temperature T (°C)"]},
      meta:{flame:mp3FlameName(smp.flameIx),plateauHeat:+ex.ph.mean.toFixed(1),
        plateauCool:+ex.pc.mean.toFixed(1),TmExt:+ex.Tm.toFixed(1)},
      graph:{pts:ex.h.map(p=>[p.t,p.T])},
      result:{sym:"Tm",value:+ex.Tm.toFixed(1),unit:"°C",accepted:56.0,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست نقطة انصهار الشمع على الأنبوب "+AR(b.ix+1)+" بلهب "+mp3FlameName(smp.flameIx)+": أشعلت الموقد وسجّلت حرارة الشمع عند علامات 30 s عبر منحنى التسخين حتى تجاوز هضبة الانصهار، ثم أخرجت الأنبوب من الحمّام وسجّلت منحنى التبريد حتى هضبة التجمد. جاء متوسط هضبة الانصهار "+mp3Fmt1(ex.ph.mean)+" °C ومتوسط هضبة التجمد "+mp3Fmt1(ex.pc.mean)+" °C، ومتوسطهما نقطة الانصهار "+mp3Fmt1(ex.Tm)+" °C ضد المقبول 56.0 بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: أثناء الانصهار والتجمد تذهب الطاقة إلى تغيير الحالة لا إلى رفع الحرارة، فتقف الحرارة على هضبة تكشف نقطة الانصهار.",
      "You measured the melting point of wax on tube "+(b.ix+1)+" with the "+mp3FlameName(smp.flameIx).toLowerCase()+" flame: you lit the burner and recorded the wax temperature at the 30 s marks through the heating curve until it passed the melting plateau, then removed the tube from the bath and recorded the cooling curve to the freezing plateau. The melting plateau mean came out "+mp3Fmt1(ex.ph.mean)+" °C and the freezing plateau mean "+mp3Fmt1(ex.pc.mean)+" °C, and their mean is the melting point "+mp3Fmt1(ex.Tm)+" °C against the accepted 56.0, an error of "+ex.err.toFixed(2)+" percent. The lesson: during melting and freezing the energy goes into changing the state, not raising the temperature, so the temperature stands on a plateau that reveals the melting point.");
    completeExp(session.exp,score,explain);
    if(session._mp3Paint)session._mp3Paint();
  };
}
/* ---------- Exp 75 registration glue ---------- */
LAB_BENCH_BUILDERS[75]=buildMp3Bench;
window.ORB_LAB_75={meta:{id:75,engine:"1.0"},
  mount:function(session){return buildMp3Bench(session);},
  paintData:function(session){return paintMp3Data(session);},
  extract:mp3Extract,scene:mp3SceneInner,smp:mp3Smp,
  state:mp3StateOf,MP:LAB_MP3,genSamples:mp3GenSamples,advance:mp3Advance};
