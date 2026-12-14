/* =====================================================================
   ORBITA - Lab System V2 module: Experiment 74 (Lee's disc,
   thermal conductivity of a poor conductor, Heat Specialty
   Batch 2 conversion to the optics standard). The student
   measures the brass disc mass and diameter, the ebonite
   thickness and the room temperature, opens the steam valve
   and records the steady steam and brass temperatures, lifts
   the chest and ebonite away, reheats the brass directly,
   lifts the chest to start the cooling, and records the
   brass temperature at the stated 30 s marks (experiment
   time at the stated x10 scale). Newton's cooling fit to the
   recorded curve gives the slope at the steady temperature,
   and K follows from Lee's relation. Three disc setups keep
   their own dimensions, steady state, rows and extraction;
   completing one setup is enough. Aim audit (2026-12-11):
   the shipped procedure already demanded measured dimensions,
   a steady state and at least twelve cooling rows over a
   330 s span crossing the steady temperature with graph and
   slope extraction, so it stands. Constants honest: K
   ebonite accepted 0.170 W/(m K), brass specific heat
   385 J/(kg K) stated. Per-session seeded scatter at
   instrument granularity: the cooling mark thermometer
   reading carries orbScatter amp 0.12 deg C on its 0.5 deg C
   grid, and each setup's dimensions and temperatures are
   drawn per session under the shipped generator check, so
   no two students record identical stamped readings while
   the extraction stays inside tolerance (200-seed audit).
   Registration: LAB_BENCH_BUILDERS[74] = buildLd3Bench and
   window.ORB_LAB_74. Descriptor, theory and quiz stay in
   index.html; the fs74 shell reads this module at run time.
   Apparatus drawn with ORB_HEAT_KIT (steam generator,
   thermometers with magnified strips, dial balance,
   stopwatch, valve wheel) extended in-scene (disc stack,
   caliper and micrometer faces); samples in the dock
   popover only, steam switch and lift control in the glass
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
/* ---------- Exp 74 constants and the Lee's disc physics ---------- */
const LAB_LD3={
  K:0.170,           /* accepted conductivity of ebonite, W/(m K) */
  C:385,             /* stated specific heat of brass, J/(kg K) */
  INT:30,            /* stated interval between cooling marks, s */
  MAXMARKS:20,
  SPEED:10,          /* stated experiment-time scale */
  ROWS:12,SPAN:330,ABOVE:3,BELOW:4,DROP:11,
  MINSTART:9,MAXSTART:18
};
function ld3Fmt1(v){return (Math.round(v*10)/10).toFixed(1);}
function ld3Fmt2(v){return (Math.round(v*100)/100).toFixed(2);}
function ld3Fmt3(v){return (Math.round(v*1000)/1000).toFixed(3);}
function ld3WatchText(t){
  const c=Math.max(0,Math.floor(t*100)),m=Math.floor(c/6000),
    s=Math.floor((c-m*6000)/100),cc=c%100;
  return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0")+"."+String(cc).padStart(2,"0");
}
function ld3R05(x){return Math.round(x*2)/2;}
function ld3Area(d){return Math.PI*Math.pow(d/2000,2);}
function ld3SlopeTrue(c){
  return LAB_LD3.K*ld3Area(c.d)*(c.T1-c.T2)/((c.m/1000)*LAB_LD3.C*(c.L/1000));
}
function ld3BetaTrue(c){return ld3SlopeTrue(c)/(c.T2-c.Tr);}
function ld3Marks(c,Tstart,key){
  const beta=ld3BetaTrue(c),pts=[];
  for(let k=1;k<=LAB_LD3.MAXMARKS;k++){
    const t=LAB_LD3.INT*k,Tt=c.Tr+(Tstart-c.Tr)*Math.exp(-beta*t);
    if(Tt-c.Tr<12)break;
    const sc=(key&&typeof orbScatter==="function")
      ?orbScatter("ld74t:"+key+":"+k,0.06):0;
    pts.push({t:t,T:ld3R05(Tt+sc)});
  }
  return pts;
}
/* The shipped extraction, pure: Newton cooling fit by least
   squares in temperature (golden section on beta), slope at
   the steady temperature, K from Lee's relation. */
function ld3FitK(rows,m,d,L,T1,T2,Tr){
  const gates={rows:rows.length>=LAB_LD3.ROWS,span:false,above:0,below:0,
    drop:false,bad:false,counted:rows.length,distinct:rows.length,
    need:LAB_LD3.ROWS,repeat:false};
  let bad=false;
  for(let i=0;i<rows.length;i++){
    if(!(rows[i].t>0)||!(rows[i].T>0))bad=true;
    if(i>0&&(!(rows[i].t>rows[i-1].t)||!(rows[i].T<rows[i-1].T)))bad=true;
  }
  gates.bad=bad;
  if(rows.length){
    gates.span=(rows[rows.length-1].t-rows[0].t)>=LAB_LD3.SPAN;
    gates.above=rows.filter(r=>r.T>T2).length;
    gates.below=rows.filter(r=>r.T<T2).length;
    gates.drop=rows[rows.length-1].T<=T2-LAB_LD3.DROP;
  }
  const ok=gates.rows&&gates.span&&gates.above>=LAB_LD3.ABOVE
    &&gates.below>=LAB_LD3.BELOW&&gates.drop&&!bad;
  if(!ok)return {ok:false,gates:gates,pts:rows};
  const pts=rows;
  const sse=beta=>{
    let na=0,da=0;const es=pts.map(p=>Math.exp(-beta*p.t));
    for(let i=0;i<pts.length;i++){na+=(pts[i].T-Tr)*es[i];da+=es[i]*es[i];}
    const a=na/da;let s=0;
    for(let i=0;i<pts.length;i++){const r=pts[i].T-(Tr+a*es[i]);s+=r*r;}
    return s;
  };
  let lo=0.0004,hi=0.0045;
  for(let it=0;it<60;it++){const m1=lo+(hi-lo)*0.382,m2=lo+(hi-lo)*0.618;
    if(sse(m1)<sse(m2))hi=m2;else lo=m1;}
  const beta=(lo+hi)/2;
  let na=0,da=0;const es=pts.map(p=>Math.exp(-beta*p.t));
  for(let i=0;i<pts.length;i++){na+=(pts[i].T-Tr)*es[i];da+=es[i]*es[i];}
  const a=na/da;
  const slope=beta*(T2-Tr);
  const A=ld3Area(d);
  const K=(m/1000)*LAB_LD3.C*(L/1000)*slope/(A*(T1-T2));
  const tStar=(a>(T2-Tr)&&(T2-Tr)>0)?Math.log(a/(T2-Tr))/beta:NaN;
  return {ok:true,gates:gates,pts:pts,beta:beta,a:a,slope:slope,A:A,K:K,
    err:Math.abs(K-LAB_LD3.K)/LAB_LD3.K*100,tStar:tStar,n:pts.length};
}
function ld3GenCheck(c,key){
  const s=ld3SlopeTrue(c),beta=ld3BetaTrue(c);
  if(s<0.042||s>0.075)return false;
  if(beta<0.0013||beta>0.0022)return false;
  const tSpan=(1/beta)*Math.log((c.T2+12-c.Tr)/(c.T2-10-c.Tr));
  if(tSpan>540)return false;
  for(let k=0;k<=6;k++){
    const pts=ld3Marks(c,c.T2+9+1.5*k,key);
    const full=ld3FitK(pts,c.m,c.d,c.L,c.T1,c.T2,c.Tr);
    if(!full.ok||full.err>1.2)return false;
    const subs=[pts.filter((_,i)=>i%2===0),pts.filter((_,i)=>i%2===1)];
    for(let n=12;n<pts.length;n++){subs.push(pts.slice(0,n));subs.push(pts.slice(pts.length-n));}
    for(let sj=0;sj<subs.length;sj++){
      if(subs[sj].length<12)continue;
      const f=ld3FitK(subs[sj],c.m,c.d,c.L,c.T1,c.T2,c.Tr);
      if(f.ok&&f.err>1.5)return false;
    }
    for(let wa=0;wa<pts.length;wa++)for(let wb=wa+12;wb<=pts.length;wb+=2){
      const f=ld3FitK(pts.slice(wa,wb),c.m,c.d,c.L,c.T1,c.T2,c.Tr);
      if(f.ok&&f.err>1.5)return false;
    }
  }
  return true;
}
function ld3Gen(key){
  for(let guard=0;guard<2000;guard++){
    const c={m:[900,950,1000,1050][ri(0,3)],d:[99,100,101][ri(0,2)],
      L:[2.2,2.4,2.6,2.8][ri(0,3)],T1:[98,99,100][ri(0,2)],
      T2:[57,59,61,63][ri(0,3)],Tr:[24,25,26][ri(0,2)]};
    if(ld3GenCheck(c,key||"setup1"))return c;
  }
  return {m:1000,d:100,L:2.6,T1:99,T2:61,Tr:25};
}
function ld3GenSamples(){
  const picked=[],usedL={};let guard=0;
  while(picked.length<3&&guard<80){guard++;const c=ld3Gen("setup"+(picked.length+1));
    if(usedL[c.L])continue;usedL[c.L]=1;picked.push(c);}
  guard=0;
  while(picked.length<3&&guard<200){guard++;const c=ld3Gen("setup"+(picked.length+1));
    if(picked.some(p=>p.L===c.L&&p.m===c.m&&p.T2===c.T2))continue;picked.push(c);}
  while(picked.length<3)picked.push(ld3Gen("setup"+(picked.length+1)));
  return picked.map((c,i)=>({key:"setup"+(i+1),ix0:i,gen:c,phase:"dims1",
    dims:null,steady:null,valve:false,Tcur:c.Tr,rows:[],coolT:0,
    markK:1,atMark:false,coolDone:false,Tstart:null}));
}
function ld3Smp(b){return b.samples[b.ix];}
function ld3DispT(sm){
  let t=sm.Tcur;
  if(sm.phase==="cool"&&sm.atMark)
    t+=((typeof orbScatter==="function")
      ?orbScatter("ld74t:"+sm.key+":"+sm.markK,0.06):0);
  return ld3R05(t);
}
function ld3SteamT(sm){
  return (sm.phase==="heat"&&!sm.valve)?sm.gen.Tr:sm.gen.T1;
}
function ld3State(b,sm){
  return {phase:sm.phase,valve:sm.valve,dispT:ld3DispT(sm),
    steamT:ld3R05(ld3SteamT(sm)),Tr:sm.gen.Tr,coolT:sm.coolT,
    atMark:sm.atMark,coolDone:sm.coolDone,moving:!!b.moving,
    settled:!!b.settled,dims:sm.dims,steady:sm.steady};
}
function ld3Extract(rows,sm){
  const counted=(rows||[]).filter(r=>r.counted);
  if(!sm||!sm.dims||sm.dims.L==null||!sm.steady){
    return {ok:false,gates:{counted:counted.length,distinct:counted.length,
      need:LAB_LD3.ROWS,span:false,above:0,below:0,drop:false,repeat:false},
      counted:counted,excluded:[],pts:counted};
  }
  const f=ld3FitK(counted,sm.dims.m,sm.dims.d,sm.dims.L,
    sm.steady.T1,sm.steady.T2,sm.dims.Tr);
  f.counted=counted;f.excluded=[];
  return f;
}
function ld3StateOf(b,sm){return ld3State(b,sm);}
/* ---------- Exp 74 flagship scene: steam chest over ebonite
   and brass discs, steam/brass/room thermometers, dial
   balance, caliper and micrometer faces, stopwatch.
   720 x 500, ORB_HEAT_KIT. */
const LD3G={stack:{cx:232},valve:{cx:150,cy:118,r:24},
  chest:{x:122,y:150,w:220,h:86},bal:{cx:566,cy:392,R:54},
  watch:{x:440,y:300,w:252,h:132},face:{x:430,y:286,w:262,h:104}};
function ld3StripFace(x,y,w,h,label,val,unit,lc){
  return `<g>
   <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="url(#ld3-anod)" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="${x}" y="${y}" width="${w}" height="4" rx="2" fill="#ffffff" opacity=".16"/>
   <text x="${x+w/2}" y="${y+22}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#d7dee6">${label}</text>
   <rect x="${x+16}" y="${y+34}" width="${w-32}" height="38" rx="5" fill="#10181d" stroke="#0e1114"/>
   <text x="${x+w/2-16}" y="${y+62}" text-anchor="middle" font-size="25" font-weight="700" fill="#dfe7ea" font-family="ui-monospace,Menlo,Consolas,monospace">${val}</text>
   <text x="${x+w-30}" y="${y+62}" text-anchor="middle" font-size="11" fill="#9fb2ba">${unit}</text>
   <text x="${x+w/2}" y="${y+h-9}" text-anchor="middle" font-size="9.5" fill="#9fb2ba">${lc}</text>
  </g>`;
}
function ld3SceneInner(b){
  const HK=ORB_HEAT_KIT,P="ld3";
  const sm=ld3Smp(b),st=ld3State(b,sm),g=sm.gen;
  const chestAside=sm.phase==="cool";
  const chestX=chestAside?452:LD3G.chest.x;
  const chestY=chestAside?150:(sm.phase==="reheat"?196:LD3G.chest.y);
  const poorAside=sm.phase==="reheat"||sm.phase==="cool";
  const ph=performance.now()/1000;
  const right=sm.phase==="dims1b"
    ?ld3StripFace(LD3G.face.x,LD3G.face.y,LD3G.face.w,LD3G.face.h,
       T("فرجار فيرنيري · قطر القرصين","VERNIER CALIPER · DISC DIAMETER"),
       ld3Fmt2(g.d),"mm",T("أصغر تدريج 0.05 mm","least count 0.05 mm"))
    :sm.phase==="dims2"
    ?ld3StripFace(LD3G.face.x,LD3G.face.y,LD3G.face.w,LD3G.face.h,
       T("ميكرومتر · سُمك الإبونيت","MICROMETER · EBONITE THICKNESS"),
       ld3Fmt2(g.L),"mm",T("أصغر تدريج 0.01 mm","least count 0.01 mm"))
    :sm.phase==="cool"
    ?HK.stopwatch({p:P,x:LD3G.watch.x,y:LD3G.watch.y,w:LD3G.watch.w,h:LD3G.watch.h,
       text:ld3WatchText(sm.coolT),running:!sm.atMark&&!sm.coolDone,
       state:sm.coolDone?T("اكتمل التبريد","COOLING COMPLETE")
         :(sm.atMark?T("علامة 30 s · متجمدة للقراءة","30 s MARK · HELD FOR READING"):T("زمن التبريد يمرّ (×١٠)","COOLING TIME RUNNING (x10)")),
       startLabel:T("بدء","Start"),resetLabel:T("تصفير","Reset")})
    :HK.balance({p:P,cx:LD3G.bal.cx,cy:LD3G.bal.cy,R:LD3G.bal.R,maxG:1200,massG:g.m});
  return `
   ${HK.defs(P)}
   ${HK.room({p:P,benchY:448})}
   ${sm.valve&&sm.phase==="heat"?HK.steam({xs:[180,284],y:118,phase:ph,strength:.5,h:36}):""}
   <rect x="196" y="300" width="16" height="148" fill="url(#${P}-anod)" stroke="#0e1114"/>
   <rect x="252" y="300" width="16" height="148" fill="url(#${P}-anod)" stroke="#0e1114"/>
   <ellipse cx="232" cy="268" rx="104" ry="14" fill="#d9a441" stroke="#0e1114" stroke-width="1.4"/>
   <rect x="128" y="268" width="208" height="26" fill="#d9a441" stroke="#0e1114" stroke-width="1.4"/>
   <ellipse cx="232" cy="294" rx="104" ry="14" fill="#b9862f" stroke="#0e1114" stroke-width="1.4"/>
   <text x="232" y="330" text-anchor="middle" font-size="10" fill="#d7dee6">${T("قرص النحاس","Brass disc")}</text>
   ${poorAside
     ?`<rect x="44" y="300" width="104" height="12" rx="3" fill="#6b5138" stroke="#0e1114" stroke-width="1.3"/>
       <text x="96" y="330" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("قرص الإبونيت جانبًا","Ebonite aside")}</text>`
     :`<rect x="128" y="254" width="208" height="14" rx="3" fill="#6b5138" stroke="#0e1114" stroke-width="1.3"/>
       <text x="232" y="246" text-anchor="middle" font-size="10" fill="#d7dee6">${T("قرص الإبونيت","Ebonite disc")}</text>`}
   <g>
     <path d="M ${chestX} ${chestY+44} v -18 a 110 34 0 0 1 220 0 v 18 z" fill="url(#${P}-alu)" stroke="#0e1114" stroke-width="1.6"/>
     <rect x="${chestX}" y="${chestY+44}" width="220" height="42" fill="url(#${P}-alu)" stroke="#0e1114" stroke-width="1.6"/>
     <rect x="${chestX}" y="${chestY+44}" width="220" height="5" fill="#ffffff" opacity=".3"/>
     <text x="${chestX+110}" y="${chestY+70}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#39414b">${T("صندوق البخار · المسه للرفع","STEAM CHEST · TAP TO LIFT")}</text>
   </g>
   ${sm.phase==="heat"||sm.phase==="dims1"||sm.phase==="dims1b"||sm.phase==="dims2"
     ?`${HK.valveWheel({p:P,cx:LD3G.valve.cx,cy:LD3G.valve.cy,r:LD3G.valve.r,
          angle:sm.valve?90:0,on:sm.valve})}
       <text x="${LD3G.valve.cx}" y="82" text-anchor="middle" font-size="9.5" fill="#d7dee6">${T("عجلة صمّام البخار","Steam valve wheel")}</text>`:""}
   ${HK.thermometer({p:P,x:96,top:44,bot:170,tMin:0,tMax:110,
     value:st.steamT,label:T("البخار °C","Steam °C"),step:0.5,numEvery:20})}
   ${HK.thermometer({p:P,x:368,top:64,bot:252,tMin:0,tMax:110,
     value:st.dispT,label:T("النحاس °C","Brass °C"),step:0.5,numEvery:10,
     strip:{x:404,w:40,win:6,label:T("مكبّر","Magnified")}})}
   ${HK.thermometer({p:P,x:664,top:64,bot:210,tMin:0,tMax:40,
     value:g.Tr,label:T("الغرفة °C","Room °C"),step:0.5,numEvery:10})}
   ${right}`;
}
/* ---------- Exp 74 bench builder ---------- */
function buildLd3Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  if(!Array.isArray(b.samples)){
    b.samples=ld3GenSamples();
    b.ix=0;b.moving=false;b.settled=true;b.tblOpen=false;
  }
  const stage=document.getElementById("expStage");if(!stage)return;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="ld3State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="ld3Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل قرص لي: المس عجلة صمّام البخار لفتحه، والمس صندوق البخار لرفعه في خطوته، وبدّل إعدادات القرص من قائمة العينات في الدوك","The Lee disc workspace: tap the steam valve wheel to open it, tap the steam chest to lift it at its step, and switch disc setups from the dock sample popover")}"><svg id="ld3Svg" viewBox="0 0 720 500" role="img" aria-label="${T("منصة قرص لي واقعية: صندوق بخار فوق قرص إبونيت رقيق فوق قرص نحاس وثلاثة ترمومترات وميزان قرصي وساعة إيقاف","A realistic Lee disc bench: a steam chest over a thin ebonite disc over a brass disc, three thermometers, a dial balance and a stopwatch")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="ld3TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="ld3Rec" style="flex:1;min-height:52px">${T("تسجيل هذا القياس","Record this run")}</button>
   </div>
   <div class="fs74-ctl" id="ld3CtlRow" style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:stretch">
     <span id="ld3Readout" dir="ltr" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;padding:0 12px;min-height:52px;border:1px solid var(--line);border-radius:12px;background:var(--surface2)"></span>
   </div>
   <p class="small lab-hint" id="ld3Hint"></p>
   <div id="ld3TblPanel" style="display:none"></div>
   <div id="ld3Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#ld3Hint"),svg=q("#ld3Svg");
  const smp=()=>ld3Smp(b);
  const paintScene=()=>{if(svg)svg.innerHTML=ld3SceneInner(b);};
  const phaseName=sm=>sm.phase==="dims1"?T("قياس الكتلة","Measuring the mass")
    :sm.phase==="dims1b"?T("قياس القطر","Measuring the diameter")
    :sm.phase==="dims2"?T("قياس السُمك وحرارة الغرفة","Measuring thickness and room temperature")
    :sm.phase==="heat"?T("التسخين حتى الاستقرار","Heating to the steady state")
    :sm.phase==="lift"?T("رفع الصندوق والإبونيت","Lifting the chest and ebonite")
    :sm.phase==="reheat"?T("إعادة تسخين النحاس","Reheating the brass")
    :T("منحنى التبريد","The cooling curve");
  const paintState=()=>{
    const sm=smp(),ex=ld3Extract(sm.rows,sm),st=ld3State(b,sm);
    const done=b.samples.filter(s2=>ld3Extract(s2.rows,s2).ok).length;
    const tb=q("#ld3TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+sm.rows.length+")";
    const rb=q("#ld3Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :sm.phase==="dims1"?T("تسجيل كتلة النحاس","Record the brass mass")
      :sm.phase==="dims1b"?T("تسجيل قطر القرصين","Record the disc diameter")
      :sm.phase==="dims2"?T("تسجيل سُمك الإبونيت وحرارة الغرفة","Record the ebonite thickness and room temperature")
      :sm.phase==="heat"?T("تسجيل حرارتي الاستقرار","Record the two steady temperatures")
      :sm.phase==="lift"||sm.phase==="reheat"?T("رفع صندوق البخار بيدك","Lift the steam chest by hand")
      :T("تسجيل صف علامة "+ld3WatchText(sm.coolT),"Record the "+ld3WatchText(sm.coolT)+" mark row");
    const ro=q("#ld3Readout");
    if(ro)ro.textContent="t = "+ld3WatchText(sm.coolT)+" · "+T("اقرأ التدريج واكتب عند التسجيل","Read the scale · type on Record");
    const stx=q("#ld3State");
    if(stx){
      if(session.finished)stx.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");
      else{
        const id74=T("إعداد القرص ","Disc setup ")+(b.ix+1)+"/3 · "+phaseName(sm);
        const rec74=T("اتسجل: ","Recorded: ")+(sm.dims?T("الأبعاد ","dimensions "):T("لا أبعاد بعد ","no dimensions yet "))
          +(sm.steady?T("· الاستقرار ","· steady ")+ld3Fmt1(sm.steady.T1)+"/"+ld3Fmt1(sm.steady.T2)+" °C ":"")
          +"· "+sm.rows.length+T(" صفوف تبريد محسوبة من "," counted cooling rows of ")+LAB_LD3.ROWS
          +T(" · إعدادات مكتملة "," · completed setups ")+done+"/3.";
        let step74,nxt74;
        if(sm.phase==="dims1"){
          step74=T("الخطوة: ","Step: ")+id74+T(": قرص النحاس على الميزان القرصي.",": the brass disc stands on the dial balance.");
          nxt74=T("اقرأ كتلة النحاس على الميزان وسجّلها، ثم قِس قطر القرصين بالفرجار.","Read the brass mass on the balance and record it, then measure the disc diameter with the caliper.");
        }else if(sm.phase==="dims1b"){
          step74=T("الخطوة: ","Step: ")+id74+T(": قطر القرصين على الفرجار الفيرنيري.",": the disc diameter stands on the vernier caliper.");
          nxt74=T("اقرأ قطر القرصين على الفرجار وسجّله.","Read the disc diameter on the caliper and record it.");
        }else if(sm.phase==="dims2"){
          step74=T("الخطوة: ","Step: ")+id74+T(": سُمك الإبونيت على الميكرومتر وحرارة الغرفة على ترمومترها.",": the ebonite thickness stands on the micrometer and the room temperature on its thermometer.");
          nxt74=T("اقرأ سُمك الإبونيت وحرارة الغرفة وسجّلهما، ثم ركّب الجهاز وافتح صمّام البخار.","Read the ebonite thickness and room temperature and record them, then assemble the apparatus and open the steam valve.");
        }else if(sm.phase==="heat"&&!sm.valve){
          step74=T("الخطوة: ","Step: ")+id74+T(": الجهاز مركّب وصمّام البخار مغلق فلا حرارة استقرار تُقرأ.",": the apparatus is assembled and the steam valve is closed, so there is no steady temperature to read.");
          nxt74=T("افتح صمّام البخار بلمس عجلته أو من مفاتيح المنصة في القائمة الجانبية وانتظر استقرار حرارة النحاس.","Open the steam valve by tapping its wheel or at the bench switches in the side menu and wait for the brass temperature to settle.");
        }else if(sm.phase==="heat"&&b.moving){
          step74=T("الخطوة: ","Step: ")+id74+T(": البخار يتدفق وحرارة النحاس تصعد نحو استقرارها عبر الإبونيت.",": steam is flowing and the brass temperature is climbing toward its steady state through the ebonite.");
          nxt74=T("انتظر استقرار ترمومتر النحاس، ثم اقرأ حرارتي البخار والنحاس وسجّلهما.","Wait for the brass thermometer to settle, then read the steam and brass temperatures and record them.");
        }else if(sm.phase==="heat"){
          step74=T("الخطوة: ","Step: ")+id74+T(": استقر النحاس والبخار: اقرأ الترمومترين واكتب حرارتي الاستقرار عند التسجيل.",": the brass and steam have settled: read the two thermometers and type the steady temperatures on Record.");
          nxt74=T("اقرأ الترمومترين على شريطيهما المكبرين وسجّل حرارتي الاستقرار.","Read the two thermometers on their magnified strips and record the two steady temperatures.");
        }else if(sm.phase==="lift"){
          step74=T("الخطوة: ","Step: ")+id74+T(": سجّلت الاستقرار "+ld3Fmt1(sm.steady.T1)+"/"+ld3Fmt1(sm.steady.T2)+" °C والصندوق ما زال على الإبونيت.",": you recorded the steady state "+ld3Fmt1(sm.steady.T1)+"/"+ld3Fmt1(sm.steady.T2)+" °C and the chest still stands on the ebonite.");
          nxt74=T("ارفع صندوق البخار وقرص الإبونيت بيدك بلمس الصندوق أو من القائمة الجانبية، فيجلس الصندوق على النحاس مباشرة ويسخّنه فوق الاستقرار.","Lift the steam chest and ebonite disc by hand by tapping the chest or from the side menu, so the chest sits directly on the brass and heats it above the steady temperature.");
        }else if(sm.phase==="reheat"){
          const ready=sm.Tcur>=Math.min(sm.gen.T2+LAB_LD3.MAXSTART,sm.gen.T1-6)-0.05;
          step74=T("الخطوة: ","Step: ")+id74+T(": النحاس يسخن فوق الاستقرار"+(ready?" بالمقدار الكافي لبدء التبريد.":"."),": the brass is heating above the steady temperature"+(ready?", enough to start the cooling.":"."));
          nxt74=ready?T("ارفع صندوق البخار بيدك لبدء التبريد وانطلاق ساعة الإيقاف، وسجّل عند علامات 30 s.","Lift the steam chest by hand to start the cooling and the stopwatch, and record at the 30 s marks.")
            :T("انتظر حتى تستقر حرارة النحاس عند حرارة إعادة التسخين، ثماني عشرة درجة فوق الاستقرار، فمنحنى التبريد يبدأ من تلك الحرارة المستقرة ويعبر الاستقرار بصفوف كافية فوقه.","Wait until the brass temperature settles at the reheating temperature, eighteen degrees above the steady temperature, for the cooling curve starts from that settled temperature and crosses the steady temperature with enough rows above it.");
        }else if(ex.ok){
          step74=T("الخطوة: ","Step: ")+id74+T(": منحنى التبريد كافٍ والاستخراج مفتوح.",": the cooling curve is sufficient and the extraction is open.");
          nxt74=T("افتح لوحة الرسم والاستخراج واضغط زر الإنهاء.","Open the graph and extraction panel and press the finish button.");
        }else if(sm.atMark){
          step74=T("الخطوة: ","Step: ")+id74+T(": علامة "+ld3WatchText(sm.coolT)+" متجمدة وحرارة النحاس واقفة على ترمومترها.",": the "+ld3WatchText(sm.coolT)+" mark is held and the brass temperature stands on its thermometer.");
          nxt74=T("اقرأ حرارة النحاس على الشريط المكبر وسجّل الصف، فيستأنف التبريد حتى العلامة التالية.","Read the brass temperature on the magnified strip and record the row, and the cooling resumes until the next mark.");
        }else{
          step74=T("الخطوة: ","Step: ")+id74+T(": النحاس يبرد وحده إلى الغرفة وساعة الإيقاف تمرّ بمقياس ×١٠.",": the brass is cooling alone toward the room and the stopwatch runs at the x10 scale.");
          nxt74=T("انتظر علامة 30 s التالية حيث تتجمد الساعة والترمومتر، واقرأ وسجّل الصف.","Wait for the next 30 s mark, where the watch and thermometer freeze, then read and record the row.");
        }
        stx.textContent=step74+"\n"+rec74+"\n"+T("اللي جاي: ","Next: ")+nxt74;
      }
    }
  };
  const paintAll=()=>{paintScene();paintState();paintLd3Data(session);};
  session._ld3Paint=paintAll;
  const moveTo=(target,tauMs,done)=>{
    const sm=smp();
    if(Math.abs(target-sm.Tcur)<0.05){sm.Tcur=target;b.settled=true;b.moving=false;paintAll();if(done)done();return;}
    b.moving=true;b.settled=false;paintAll();
    const t0=performance.now(),from=sm.Tcur;
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      const p=Math.min(1,(now-t0)/tauMs);
      sm.Tcur=from+(target-from)*(1-Math.pow(1-p,2));
      paintScene();paintState();
      if(p<1)window.__raf=requestAnimationFrame(stepFn);
      else{b.moving=false;b.settled=true;sm.Tcur=target;paintAll();if(done)done();}
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  const fitSample=ix=>{
    if(ix===b.ix||b.moving)return;
    b.ix=ix;paintAll();
    hint.textContent=T("بدّلت إلى إعداد القرص "+(ix+1)+": أبعاده واستقراره وصفوفه محفوظة كما تركتها، وبيانات الإعدادات الأخرى محفوظة ولا تتداخل أبدًا.",
      "You switched to disc setup "+(ix+1)+": its dimensions, steady state and rows are preserved exactly as you left them, and the data of the other setups are preserved and never mix.");
  };
  session._orbFitSample=fitSample;
  const toggleValve=()=>{
    const sm=smp();
    if(sm.phase!=="heat"){
      hint.textContent=T("لا دور لصمّام البخار في هذه الخطوة: الصمّام يعمل في خطوة التسخين حتى الاستقرار فقط.",
        "The steam valve has no role in this step: the valve works in the heating step up to the steady state only.");
      return;
    }
    sm.valve=!sm.valve;
    if(sm.valve){
      hint.textContent=T("فتحت صمّام البخار بيدك: البخار يتدفق إلى الصندوق وحرارة النحاس تصعد عبر الإبونيت نحو استقرارها. انتظر استقرار الترمومتر ثم سجّل حرارتي الاستقرار.",
        "You opened the steam valve by hand: steam flows to the chest and the brass temperature climbs through the ebonite toward its steady state. Wait for the thermometer to settle, then record the two steady temperatures.");
      moveTo(sm.gen.T2,1600,()=>{
        hint.textContent=T("استقر النحاس: اقرأ حرارتي البخار والنحاس على الترمومترين وسجّلهما.","The brass has settled: read the steam and brass temperatures on the two thermometers and record them.");
      });
    }else{
      hint.textContent=T("أغلقت صمّام البخار: توقف تدفق البخار وبدأ النحاس يبرد نحو الغرفة ولا استقرار يُقاس. افتح الصمّام وانتظر الاستقرار من جديد.",
        "You closed the steam valve: the steam flow stopped and the brass began cooling toward the room, so there is no steady state to measure. Open the valve and wait for settling again.");
      moveTo(sm.gen.Tr,1600);
    }
    paintAll();
  };
  const coolLoop=()=>{
    const sm=smp();
    let last=performance.now();
    const stepFn=now=>{
      if(!session.alive||LAB_SESSION!==session||session.view!=="bench")return;
      if(sm.phase!=="cool"||sm.atMark||sm.coolDone)return;
      const dt=Math.min(0.25,(now-last)/1000);last=now;
      sm.coolT+=dt*LAB_LD3.SPEED;
      const mark=LAB_LD3.INT*sm.markK;
      const beta=ld3BetaTrue(sm.gen);
      if(sm.coolT>=mark){
        sm.coolT=mark;sm.atMark=true;
        sm.Tcur=sm.gen.Tr+(sm.Tstart-sm.gen.Tr)*Math.exp(-beta*mark);
        paintAll();
        hint.textContent=T("بلغت علامة "+ld3WatchText(sm.coolT)+" وتجمدت الساعة والترمومتر عند قيمتي العلامة: اقرأ حرارة النحاس وسجّل الصف.",
          "The "+ld3WatchText(sm.coolT)+" mark is reached and the watch and thermometer are frozen at the mark values: read the brass temperature and record the row.");
        return;
      }
      sm.Tcur=sm.gen.Tr+(sm.Tstart-sm.gen.Tr)*Math.exp(-beta*sm.coolT);
      paintScene();paintState();
      window.__raf=requestAnimationFrame(stepFn);
    };
    window.__raf=requestAnimationFrame(stepFn);
  };
  const lift=()=>{
    const sm=smp();
    if(sm.phase==="lift"){
      sm.phase="reheat";
      hint.textContent=T("رفعت صندوق البخار وقرص الإبونيت بيدك: جلس الصندوق على قرص النحاس مباشرة فبدأت حرارته تصعد من الاستقرار. انتظر حتى تستقر حرارته عند ثماني عشرة درجة فوق الاستقرار ثم ارفع الصندوق لبدء التبريد.",
        "You lifted the steam chest and ebonite disc by hand: the chest now sits directly on the brass disc and its temperature climbs from the steady state. Wait until it settles eighteen degrees above the steady temperature, then lift the chest to start the cooling.");
      moveTo(Math.min(sm.gen.T2+LAB_LD3.MAXSTART,sm.gen.T1-6),2200);
      paintAll();return;
    }
    if(sm.phase==="reheat"){
      if(sm.Tcur<Math.min(sm.gen.T2+LAB_LD3.MAXSTART,sm.gen.T1-6)-0.05){
        hint.textContent=T("الرفع مرفوض الآن: حرارة النحاس على الترمومتر لم تستقر بعد عند حرارة إعادة التسخين، ثماني عشرة درجة فوق الاستقرار، فمنحنى التبريد يبدأ من تلك الحرارة المستقرة. انتظر استقرارها ثم ارفع الصندوق.",
          "Lifting is refused now: the brass temperature of "+ld3Fmt1(ld3DispT(sm))+" °C has not exceeded the steady temperature of "+ld3Fmt1(sm.gen.T2)+" °C at the reheating temperature yet, eighteen degrees above the steady temperature, for the cooling curve starts from that settled temperature. Wait for it to settle, then lift the chest.");
        return;
      }
      sm.phase="cool";sm.Tstart=sm.Tcur;sm.coolT=0;sm.markK=1;
      sm.atMark=false;sm.coolDone=false;b.moving=false;
      hint.textContent=T("رفعت صندوق البخار بيدك: بدأ قرص النحاس يبرد وحده إلى الغرفة وانطلقت ساعة الإيقاف من الصفر بمقياس ×١٠. عند كل علامة 30 s تتجمد الساعة والترمومتر فاقرأ وسجّل الصف.",
        "You lifted the steam chest by hand: the brass disc began cooling alone toward the room and the stopwatch started from zero at the x10 scale. At each 30 s mark the watch and thermometer freeze, so read and record the row.");
      paintAll();coolLoop();return;
    }
    hint.textContent=T("لا رفع في هذه الخطوة بعد: الصندوق يُرفع بعد تسجيل حرارتي الاستقرار، ثم مرة أخرى لبدء التبريد. أكمل الخطوة الحالية أولًا.",
      "There is no lifting in this step yet: the chest is lifted after recording the two steady temperatures, then again to start the cooling. Complete the current step first.");
  };
  session._orbMenuControls=()=>{
    const sm=smp(),ex=ld3Extract(sm.rows,sm);
    return [
      {title:T("مفاتيح المنصة","Bench switches"),
       options:[
         {label:T("صمّام البخار","Steam valve"),sub:sm.valve?T("مفتوح","Open"):T("مغلق","Closed"),on:sm.valve},
         {label:T("رفع صندوق البخار","Lift the steam chest"),sub:sm.phase==="lift"||sm.phase==="reheat"?T("جاهز في هذه الخطوة","Ready in this step"):T("بعد تسجيل الاستقرار","After recording the steady state"),on:sm.phase==="cool"}],
       pick:i=>{if(session.finished)return;if(i===0)toggleValve();else lift();}},
      {title:T("الإعداد قيد القياس","Setup in use"),
       lines:[T("إعداد القرص ","Disc setup ")+(b.ix+1)+" / 3 · "+phaseName(sm),
         sm.steady?T("الاستقرار ","Steady ")+ld3Fmt1(sm.steady.T1)+"/"+ld3Fmt1(sm.steady.T2)+" °C":T("الاستقرار لم يُسجَّل بعد","Steady state not recorded yet"),
         T("صفوف تبريد محسوبة ","Counted cooling rows ")+ex.gates.counted+"/"+LAB_LD3.ROWS]}
    ];
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#ld3TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#ld3TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const s=Math.min(r.width/720,r.height/500);
    const ox=(r.width-720*s)/2,oy=(r.height-500*s)/2;
    return {x:(e.clientX-r.left-ox)/s,y:(e.clientY-r.top-oy)/s};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e),sm=smp();
    if(Math.hypot(p.x-LD3G.valve.cx,p.y-LD3G.valve.cy)<44){toggleValve();e.preventDefault();return;}
    const chestX=sm.phase==="cool"?452:LD3G.chest.x;
    const chestY=sm.phase==="cool"?150:(sm.phase==="reheat"?196:LD3G.chest.y);
    if(p.x>=chestX&&p.x<=chestX+220&&p.y>=chestY-40&&p.y<=chestY+96){lift();e.preventDefault();return;}
  });
  const sceneBox=q("#ld3Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    if(e.key==="Enter"||e.key===" "){e.preventDefault();lift();}
    else if(e.key==="ArrowRight"||e.key==="ArrowUp"){e.preventDefault();toggleValve();}
  });
  q("#ld3Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    const sm=smp(),g=sm.gen,st=ld3State(b,sm);
    if(sm.phase==="dims1"){
      typeRec([
        {title:"Brass mass m",unit:"g",min:1,max:1200,_true:g.m,
         hint:T("اقرأ الميزان واكتب كتلة النحاس بنفسك.","Read the balance and type the brass mass yourself.")}],
      function(vals){
      sm.dims={m:vals[0],d:null,L:null,Tr:null};
      sm.phase="dims1b";
      hint.textContent=T("سجّلت كما كتبت كتلة النحاس "+vals[0]+" g. الآن اقرأ قطر القرصين على الفرجار الفيرنيري وسجّله.",
        "You recorded as typed the brass mass of "+vals[0]+" g. Now read the disc diameter on the vernier caliper and record it.");
      paintAll();
      });
      return;
    }
    if(sm.phase==="dims1b"){
      typeRec([
        {title:"Disc diameter d",unit:"mm",min:1,max:120,_true:g.d,
         hint:T("اقرأ قطر القرص على المقياس واكتبه بنفسك؛ يتسجل كما كتبته.","Read the disc diameter on the scale and type it yourself; recorded as typed.")}],
      function(vals){
      sm.dims.d=vals[0];
      sm.phase="dims2";
      hint.textContent=T("سجّلت كما كتبت قطر القرصين "+ld3Fmt2(vals[0])+" mm فمساحة الوجه "+(ld3Area(vals[0])*1e4).toFixed(2)+" cm². الآن اقرأ سُمك الإبونيت على الميكرومتر وحرارة الغرفة وسجّلهما.",
        "You recorded as typed the disc diameter of "+ld3Fmt2(vals[0])+" mm, so the face area is "+(ld3Area(vals[0])*1e4).toFixed(2)+" cm2. Now read the ebonite thickness on the micrometer and the room temperature, and record them.");
      paintAll();
      });
      return;
    }
    if(sm.phase==="dims2"){
      typeRec([
        {title:"Ebonite thickness L",unit:"mm",min:0.1,max:20,_true:g.L,
         hint:T("اقرأ الميكرومتر واكتب سُمك الإبونيت بنفسك.","Read the micrometer and type the ebonite thickness yourself.")},
        {title:"Room temperature Tr",unit:"°C",min:0,max:40,_true:g.Tr,
         hint:T("اقرأ الترمومتر واكتب حرارة الغرفة بنفسك؛ تتسجل كما كتبتها.","Read the thermometer and type the room temperature yourself; recorded as typed.")}],
      function(vals){
      sm.dims.L=vals[0];sm.dims.Tr=vals[1];
      sm.phase="heat";sm.Tcur=g.Tr;
      hint.textContent=T("سجّلت كما كتبت سُمك الإبونيت "+ld3Fmt2(vals[0])+" mm وحرارة الغرفة "+ld3Fmt1(vals[1])+" °C. الجهاز مركّب: افتح صمّام البخار بلمس عجلته وانتظر استقرار حرارة النحاس ثم سجّل حرارتي الاستقرار.",
        "You recorded as typed the ebonite thickness of "+ld3Fmt2(vals[0])+" mm and the room temperature of "+ld3Fmt1(vals[1])+" °C. The apparatus is assembled: open the steam valve by tapping its wheel, wait for the brass temperature to settle, then record the two steady temperatures.");
      paintAll();
      });
      return;
    }
    if(sm.phase==="heat"){
      if(!sm.valve){
        hint.textContent=T("التسجيل مرفوض الآن: صمّام البخار مغلق فلا بخار متدفق ولا حرارة استقرار تُقرأ. افتح الصمّام بلمس عجلته أو من القائمة الجانبية وانتظر الاستقرار ثم سجّل.",
          "Recording is refused now: the steam valve is closed, so no steam flows and there is no steady temperature to read. Open the valve by tapping its wheel or from the side menu, wait for settling, then record.");
        return;
      }
      if(b.moving){
        hint.textContent=T("التسجيل مرفوض الآن: حرارة النحاس ما زالت تصعد نحو استقرارها فأي قراءة الآن أقل من حرارة الاستقرار الحقيقية. انتظر استقرار الترمومتر ثم سجّل حرارتي الاستقرار.",
          "Recording is refused now: the brass temperature is still climbing toward its steady state, so any reading now is below the true steady temperature. Wait for the thermometer to settle, then record the two steady temperatures.");
        return;
      }
      typeRec([
        {title:"Steam temperature T1",unit:"°C",min:0,max:110,_true:st.steamT,
         hint:T("اقرأ ترمومتر البخار واكتب حرارته بنفسك.","Read the steam thermometer and type its temperature yourself.")},
        {title:"Brass temperature T2",unit:"°C",min:0,max:110,_true:st.dispT,
         hint:T("اقرأ ترمومتر النحاس واكتب حرارته بنفسك؛ تتسجل كما كتبتها.","Read the brass thermometer and type its temperature yourself; recorded as typed.")}],
      function(vals){
      if(!(vals[0]>vals[1])){hint.textContent=T("قراءة مستحيلة: حرارة البخار التي كتبتها ليست أعلى من حرارة النحاس، فلا فرق يقود الحرارة عبر الإبونيت. اقرأ الترمومترين واكتب قيمتيهما الحقيقيتين.","Impossible reading: the steam temperature you typed is not above the brass temperature, so no difference drives heat through the ebonite. Read the two thermometers and type their true values.");return;}
      sm.steady={T1:vals[0],T2:vals[1]};
      sm.phase="lift";
      hint.textContent=T("سجّلت حرارتي الاستقرار كما كتبتهما: البخار "+ld3Fmt1(vals[0])+" °C والنحاس "+ld3Fmt1(vals[1])+" °C. ارفع صندوق البخار وقرص الإبونيت بيدك فيجلس الصندوق على النحاس مباشرة ويسخّنه فوق الاستقرار.",
        "You recorded the two steady temperatures as typed: steam "+ld3Fmt1(vals[0])+" °C and brass "+ld3Fmt1(vals[1])+" °C. Lift the steam chest and ebonite disc by hand so the chest sits directly on the brass and heats it above the steady temperature.");
      paintAll();
      });
      return;
    }
    if(sm.phase==="lift"||sm.phase==="reheat"){lift();return;}
    /* phase cool */
    if(sm.coolDone){
      hint.textContent=T("اكتمل التبريد: أكمل من لوحة الرسم والاستخراج أو بدّل الإعداد من قائمة العينات في الدوك.",
        "The cooling is complete: continue from the graph and extraction panel, or switch setup from the dock sample popover.");
      return;
    }
    if(!sm.atMark){
      hint.textContent=T("التسجيل مرفوض الآن: الصفوف تُسجَّل عند علامات 30 s المعلنة فقط حيث تتجمد الساعة والترمومتر. انتظر العلامة التالية ثم اقرأ وسجّل الصف.",
        "Recording is refused now: rows are recorded at the stated 30 s marks only, where the watch and thermometer freeze. Wait for the next mark, then read and record the row.");
      return;
    }
    typeRec([{title:"Brass temperature T",unit:"°C",min:0,max:110,_true:st.dispT,
      hint:T("اقرأ الترمومتر عند العلامة واكتب حرارة النحاس بنفسك؛ تتسجل كما كتبتها، والزمن من علامة ساعة الإيقاف.","Read the thermometer at the mark and type the brass temperature yourself; recorded as typed, with the time from the stopwatch mark.")}],
    function(vals){
    sm.rows.push({t:sm.coolT,T:vals[0],counted:true,cause:null});
    sm.atMark=false;sm.markK++;
    const ex=ld3Extract(sm.rows,sm);
    const beta=ld3BetaTrue(g);
    const nextT=g.Tr+(sm.Tstart-g.Tr)*Math.exp(-beta*LAB_LD3.INT*sm.markK);
    if(sm.markK>LAB_LD3.MAXMARKS||nextT-g.Tr<12)sm.coolDone=true;
    hint.textContent=T("سجّلت صف علامة "+ld3WatchText(sm.coolT)+" كما كتبته: حرارة النحاس "+ld3Fmt1(vals[0])+" °C، وهو محسوب في الاستخراج. "+(ex.ok?"منحنى التبريد كافٍ والاستخراج مفتوح في لوحة الرسم.":sm.coolDone?"اكتمل التبريد.":"يستأنف التبريد حتى العلامة التالية."),
      "You recorded the "+ld3WatchText(sm.coolT)+" mark row as typed: brass temperature "+ld3Fmt1(vals[0])+" °C, and it counts in the extraction. "+(ex.ok?"The cooling curve is sufficient and the extraction is open in the graph panel.":sm.coolDone?"The cooling is complete.":"The cooling resumes until the next mark."));
    paintAll();
    if(!sm.coolDone)coolLoop();
    });
  };
  paintAll();
}
/* ---------- Exp 74 readings table, graph and extraction ---------- */
function paintLd3Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#ld3TblPanel"),pD=stage.querySelector("#ld3Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=ld3Smp(b);
  const ex=ld3Extract(smp.rows,smp),g=ex.gates;
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول ","Table of ")}<b>${T("إعداد القرص "+AR(b.ix+1),"disc setup "+(b.ix+1))}</b>${smp.dims?T(" · الكتلة "," · mass ")+`<b dir="ltr">m = ${smp.dims.m} g</b>`+T(" · القطر "," · diameter ")+(smp.dims.d!=null?`<b dir="ltr">d = ${ld3Fmt2(smp.dims.d)} mm</b>`:"")+(smp.dims.L!=null?T(" · السُمك "," · thickness ")+`<b dir="ltr">L = ${ld3Fmt2(smp.dims.L)} mm</b>`:""):""}${smp.steady?T(" · الاستقرار "," · steady ")+`<b dir="ltr">${ld3Fmt1(smp.steady.T1)}/${ld3Fmt1(smp.steady.T2)} °C</b>`:""}${T(" · الحرارة النوعية للنحاس المعلنة "," · stated brass specific heat ")}<b dir="ltr">c = 385 J/(kg·K)</b></p>`;
  th+=`<table class="tt"><thead><tr><th>${T("الصف","Row")}</th><th>${T("زمن التبريد t (s)","Cooling time t (s)")}</th><th>${T("حرارة النحاس T (°C)","Brass temperature T (°C)")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${
    smp.rows.map((r,i)=>`<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.t}</td><td dir="ltr">${ld3Fmt1(r.T)}</td><td>${T("محسوب","Counted")}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delld3="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`).join("")
  }</tbody></table>`;
  if(smp.rows.length&&!session.finished)th+=`<button type="button" class="btn ghost sm" id="ld3ClearSmp" style="margin-top:8px;min-height:44px">${T("مسح كل صفوف هذا الإعداد والبدء من جديد","Clear all rows of this setup and start afresh")}</button>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delld3]").forEach(bt=>bt.onclick=()=>{const di=+bt.dataset.delld3,wasLast=di===smp.rows.length-1;smp.rows.splice(di,1);if(wasLast&&smp.coolDone&&smp.Tstart!=null){smp.coolDone=false;smp.markK=smp.rows.length+1;smp.coolT=LAB_LD3.INT*smp.markK;smp.atMark=true;smp.Tcur=smp.gen.Tr+(smp.Tstart-smp.gen.Tr)*Math.exp(-ld3BetaTrue(smp.gen)*smp.coolT);}if(session._ld3Paint)session._ld3Paint();});
  const clr=pT.querySelector("#ld3ClearSmp");
  if(clr)clr.onclick=()=>{
    const fresh=ld3GenSamples()[b.ix];
    b.samples[b.ix]=fresh;
    if(session._ld3Paint)session._ld3Paint();
  };
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · ${T("إعداد القرص "+AR(b.ix+1),"disc setup "+(b.ix+1))}${T(" : حرارة النحاس ضد زمن التبريد، والتوصيلية من ميل المنحنى عند الاستقرار"," : the brass temperature against cooling time, and the conductivity from the curve slope at the steady temperature")}</h3>`;
  const fit=ex.ok?{slope:-ex.slope,inter:smp.steady.T2+ex.slope*ex.tStar}:null;
  out+=labPlot12(smp.rows.map(r=>({x:r.t,y:r.T})),{prefix:"ld3G",
    aria:T("رسم حرارة النحاس ضد زمن التبريد من صفوف علاماتك مع مماس المنحنى عند حرارة الاستقرار","Graph of the brass temperature against cooling time from your mark rows with the curve tangent at the steady temperature"),
    xTitle:T("زمن التبريد t (s)","Cooling time t (s)"),
    yTitle:T("حرارة النحاس T (°C)","Brass temperature T (°C)"),
    xMin:0,yMin:20,xMax:620,yMax:90,fit:fit,
    xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(0)});
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد أبعاد واستقرار مسجّلين واثني عشر صف تبريد على الأقل بمدى 330 s، ثلاثة فوق حرارة الاستقرار وأربعة تحتها وآخرها أدنى منها بإحدى عشرة درجة على الأقل: صفوفك المحسوبة الآن ","The extraction opens after recorded dimensions and steady state and at least twelve cooling rows spanning 330 s, three above the steady temperature, four below it, and the last at least eleven degrees below it: your counted rows now are ")}${AR(g.counted)}${T("، فوق الاستقرار "," , above the steady temperature ")}${AR(g.above||0)}${T(" وتحتتها "," and below it ")}${AR(g.below||0)}${T(". أكمل علامات 30 s والتسجيل حتى يعبر منحنى التبريد حرارة الاستقرار بمدى واسع.",". Complete the 30 s marks and recording until the cooling curve crosses the steady temperature over a wide span.")}</p>`;
    pD.innerHTML=out;
    return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("الصف ","Row ")}${AR(pi+1)}${T(": زمن "," : time ")}${p.t} s${T(" وحرارة نحاس "," and brass temperature ")}${ld3Fmt1(p.T)} °C</span><b dir="ltr">T − Tr = ${ld3Fmt1(p.T-smp.dims.Tr)} K</b></div>`;
  });
  const score=orbGradeB(ex.err);
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("توفيق نيوتن للتبريد على نقاطك: ثابت التبريد وسعة المنحنى","The Newton cooling fit to your points: the cooling constant and curve amplitude")}</span><b dir="ltr">β = ${ex.beta.toFixed(5)} /s, a = ${ld3Fmt1(ex.a)} K</b></div>
   <div class="lab-xrow"><span>${T("ميل منحنى التبريد عند حرارة الاستقرار","The slope of the cooling curve at the steady temperature")}</span><b dir="ltr">slope = β(T2 − Tr) = ${ex.beta.toFixed(5)} × ${ld3Fmt1(smp.steady.T2-smp.dims.Tr)} = ${ex.slope.toFixed(4)} K/s</b></div>
   <div class="lab-xrow"><span>${T("التعويض في علاقة لي: التوصيلية من كتلة النحاس وسُمك الإبونيت والميل وفرق حرارتي الاستقرار","Substituting in Lee's relation: the conductivity from the brass mass, ebonite thickness, slope and steady temperature difference")}</span><b dir="ltr">K = m c L slope / (A (T1 − T2)) = ${ld3Fmt3(ex.K)} W/(m·K)</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لتوصيلية الإبونيت ونسبة خطأ مستخرجك عنها","The accepted conductivity of ebonite and the percentage error of your extraction against it")}</span><b dir="ltr">K accepted = 0.170 W/(m·K) (error ${ex.err.toFixed(2)}%)</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="ld3Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  const sumLine=b.samples.map((s2,i2)=>{
    const e2=ld3Extract(s2.rows,s2);
    return T("الإعداد ","Setup ")+(i2+1)+": "+(e2.ok?T("مكتمل، مستخرجه K = ","complete, its extraction K = ")+ld3Fmt3(e2.K)+" W/(m·K)"+T(" بخطأ "," with an error of ")+e2.err.toFixed(2)+"%":T("صفوف تبريد محسوبة ","counted cooling rows ")+e2.gates.counted+"/"+LAB_LD3.ROWS);
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم العينات: ","Samples progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#ld3Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{window.LAB_REPORT={n:74,rows:smp.rows.filter(r=>r.counted).map(r=>[r.t,r.T]),
      cols:{t:["زمن التبريد t (s)","Cooling time t (s)"],T:["حرارة النحاس T (°C)","Brass temperature T (°C)"]},
      meta:{m:smp.dims.m,d:smp.dims.d,L:smp.dims.L,T1:smp.steady.T1,T2:smp.steady.T2,
        slope:+ex.slope.toFixed(4),KExt:+ex.K.toFixed(3)},
      graph:{pts:ex.pts.map(p=>[p.t,p.T])},
      result:{sym:"K",value:+ex.K.toFixed(3),unit:"W/(m·K)",accepted:0.170,errPct:ex.err}};}catch(e){}
    const explain=T(
      "قست التوصيلية الحرارية للإبونيت بقرص لي على الإعداد "+AR(b.ix+1)+": قست كتلة النحاس "+smp.dims.m+" g وقطر القرصين "+ld3Fmt2(smp.dims.d)+" mm وسُمك الإبونيت "+ld3Fmt2(smp.dims.L)+" mm وحرارة الغرفة "+ld3Fmt1(smp.dims.Tr)+" °C، وفتحت صمّام البخار وسجّلت الاستقرار "+ld3Fmt1(smp.steady.T1)+"/"+ld3Fmt1(smp.steady.T2)+" °C، ثم رفعت الصندوق والإبونيت وأعدت تسخين النحاس ورفعت الصندوق لبدء التبريد وسجّلت عند علامات 30 s. وفّقت قانون نيوتن على منحنى تبريدك فجاء ميله عند الاستقرار "+ex.slope.toFixed(4)+" K/s، وعوّضت في علاقة لي فخرجت التوصيلية "+ld3Fmt3(ex.K)+" W/(m·K) ضد المقبول 0.170 بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة. الدرس: في الاستقرار يتساوى ما يعبر الإبونيت مع ما يفقده النحاس، فميل منحنى التبريد وحده يكشف توصيلية العازل.",
      "You measured the thermal conductivity of ebonite with Lee's disc on setup "+(b.ix+1)+": you measured the brass mass of "+smp.dims.m+" g, the disc diameter of "+ld3Fmt2(smp.dims.d)+" mm, the ebonite thickness of "+ld3Fmt2(smp.dims.L)+" mm and the room temperature of "+ld3Fmt1(smp.dims.Tr)+" °C, opened the steam valve and recorded the steady state "+ld3Fmt1(smp.steady.T1)+"/"+ld3Fmt1(smp.steady.T2)+" °C, then lifted the chest and ebonite, reheated the brass, lifted the chest to start the cooling, and recorded at the 30 s marks. You fitted Newton's law to your cooling curve and its slope at the steady temperature came out "+ex.slope.toFixed(4)+" K/s, and substituting in Lee's relation gave the conductivity "+ld3Fmt3(ex.K)+" W/(m K) against the accepted 0.170, an error of "+ex.err.toFixed(2)+" percent. The lesson: in the steady state what crosses the ebonite equals what the brass loses, so the slope of the cooling curve alone reveals the conductivity of the insulator.");
    completeExp(session.exp,score,explain);
    if(session._ld3Paint)session._ld3Paint();
  };
}
/* ---------- Exp 74 registration glue ---------- */
LAB_BENCH_BUILDERS[74]=buildLd3Bench;
window.ORB_LAB_74={meta:{id:74,engine:"1.0"},
  mount:function(session){return buildLd3Bench(session);},
  paintData:function(session){return paintLd3Data(session);},
  extract:ld3Extract,scene:ld3SceneInner,smp:ld3Smp,
  state:ld3StateOf,LD:LAB_LD3,genSamples:ld3GenSamples,fitK:ld3FitK};
