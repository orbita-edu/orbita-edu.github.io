
"use strict";
/* ================= EXP 43: BINDING ENERGY (be2) ================= */
/* The ONE workspace geometry of the rebuilt Exp 43 bench:
   the 720x640 workspace, the tray row pitch and the nucleus
   rack pitch. The scene drawing and the pointer hit tests
   both read these same numbers. The nuclear data itself
   (accepted masses, the stated constants, the defect and
   binding computation, the offer generator) lives only in
   LAB_BE and the shipped helpers beNuc / beCalc / beOffer,
   reused unchanged. */
const BE2_GEO={W:720,H:640,rowY:44,rowH:28,rackX:28,rackY:472,rackW:88,rackGap:8,rackH:104};
function be2Sample(b){return b.samples[b.ix||0];}
function be2Sync(session){
  const b=session.bench,smp=be2Sample(b);
  b.offer=smp.offer;b.sel=smp.sel;b.peakPick=smp.peakPick;
  session.rows=smp.rows;
}
function be2OfferDistinct(existing){
  const keyOf=o=>o.map(n=>n.key).join(",");
  for(let tries=0;tries<40;tries++){
    const off=beOffer();
    if(!existing.some(o=>keyOf(o)===keyOf(off)))return off;
  }
  return beOffer();
}
function be2Extract(smp){
  const rows=smp.rows;
  const fe=rows.find(r=>r.key==="fe56")||null;
  const hasLight=rows.some(r=>r.A<=16),hasHeavy=rows.some(r=>r.A>=120);
  const miss=[];
  if(rows.length<6)miss.push({k:"n",v:rows.length});
  if(!fe)miss.push({k:"fe"});
  if(!hasLight)miss.push({k:"light"});
  if(!hasHeavy)miss.push({k:"heavy"});
  if(miss.length)return {ok:false,miss:miss,fe:fe};
  const feAcc=beCalc(beNuc("fe56"),beNuc("fe56").M);
  const feErr=Math.abs(fe.ba-feAcc.ba)/feAcc.ba*100;
  /* A peak pick counts only while its row is still in the
     learner's own table: a pick whose row was deleted is no
     pick at all, so the finish and the score can never rest
     on a nucleus that is not in their curve. */
  const pick=(smp.peakPick&&rows.some(r=>r.key===smp.peakPick))?beNuc(smp.peakPick):null;
  const pickOK=pick?(pick.A>=50&&pick.A<=65):false;
  const score=Math.max(0,Math.min(100,Math.round(100-feErr-(pick&&!pickOK?25:0))));
  return {ok:true,miss:[],fe:fe,feAcc:feAcc,feErr:feErr,pick:pick,pickOK:pickOK,score:score};
}
function be2SceneInner(b){
  const G=BE2_GEO;
  const names=["A","B","C"];
  const smp=be2Sample(b);
  const nuc=beNuc(smp.sel);
  /* ----- sample lists tray (top left) ----- */
  let tray=`<rect x="14" y="14" width="300" height="118" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  tray+=`<text class="ins-num-sm" x="26" y="36">${T("قوائم النوويات (المس قائمة لتركيبها)","NUCLEUS LISTS (tap a list to fit it)")}</text>`;
  b.samples.forEach((ss,i)=>{
    const y=G.rowY+i*G.rowH,sel=i===(b.ix||0),ex=be2Extract(ss);
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="var(--amber)" opacity="${sel?0.22:0.05}"/>`;
    tray+=`<rect x="22" y="${y}" width="284" height="25" rx="7" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    if(b.kbd==="s"+i)tray+=`<rect x="19" y="${y-3}" width="290" height="31" rx="9" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    tray+=`<circle cx="38" cy="${y+12.5}" r="6" fill="#f59e0b" stroke="var(--ink)" stroke-width="0.8"/>`;
    tray+=`<text class="ins-num" x="50" y="${y+17}">List ${names[i]}</text>`;
    tray+=`<text class="ins-num-sm" x="298" y="${y+17}" text-anchor="end">${sel?T("قيد القياس الآن","IN USE NOW"):ex.ok?T("مكتملة ✓","COMPLETE ✓"):T("نوويات ","NUCLEI ")+ss.rows.length+" / "+ss.offer.length}</text>`;
  });
  /* ----- precision mass panel unit (top right) ----- */
  const lamp=!b.power?"#475569":"#57e389";
  let unit=`<rect class="b13-body" x="330" y="14" width="376" height="118" rx="10"/>
   <rect class="b13-shade" x="330" y="14" width="376" height="16" rx="10"/>
   ${b14Screw(342,26)}${b14Screw(694,26)}
   <text class="ins-num-sm" x="455" y="27" text-anchor="middle">ATOMIC MASS · ${nuc?nuc.sym:""}</text>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="#0b1a21"/>
   <rect x="346" y="40" width="218" height="52" rx="6" fill="none" stroke="rgba(125,211,252,.35)" stroke-width="1.2"/>
   <text x="455" y="76" text-anchor="middle" dir="ltr" style="fill:#57e389;font-size:24px;font-weight:700;font-family:ui-monospace,Menlo,Consolas,monospace">${b.power&&nuc?nuc.M.toFixed(4):"–––"}</text>
   <text x="556" y="76" text-anchor="end" style="fill:#9fd8bb;font-size:9px;font-weight:700">u</text>
   <circle cx="360" cy="108" r="5" fill="${lamp}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="372" y="112" dir="ltr">${!b.power?"OFF":(nuc?("A = "+nuc.A+" · Z = "+nuc.Z+" · N = "+(nuc.A-nuc.Z)):"")}</text>
   <rect x="580" y="44" width="112" height="62" rx="8" fill="var(--surface)" stroke="${b.kbd==="pwr"?"#0d9488":"var(--line)"}" stroke-width="${b.kbd==="pwr"?2:1.2}" ${b.kbd==="pwr"?"stroke-dasharray=\"5 4\"":""}/>
   <rect x="592" y="54" width="88" height="26" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1"/>
   <text class="ins-num" x="636" y="71" text-anchor="middle">${b.power?"ON":"OFF"}</text>
   <text class="ins-num-sm" x="636" y="98" text-anchor="middle">${T("مفتاح الطاقة (المسه)","POWER (tap it)")}</text>`;
  /* ----- mass spectrometer: source, flight tube, magnet, detector ----- */
  const glow=b.power?0.88:0.22,beam=b.power?0.75:0.12;
  let spec=`<rect x="20" y="176" width="680" height="212" rx="12" fill="var(--surface2)" opacity="0.4"/>
   <text class="ins-num-sm" x="105" y="196" text-anchor="middle">${T("مصدر التأين والعينة المحمّلة","ion source and the loaded sample")}</text>
   <rect class="b13-body" x="36" y="212" width="138" height="150" rx="9"/>
   <rect class="b13-shade" x="36" y="212" width="138" height="16" rx="8"/>
   ${b14Screw(48,224)}${b14Screw(162,224)}${b14Screw(48,350)}${b14Screw(162,350)}
   <rect x="58" y="238" width="94" height="86" rx="5" class="ins-glass"/>
   <path d="M92 324 L92 262 Q92 250 104 250 L106 250 Q118 250 118 262 L118 324 Z" fill="#f59e0b" opacity="${glow}"/>
   <path d="M95 324 L95 286 Q105 278 115 286 L115 324 Z" fill="#b45309" opacity="${b.power?0.35:0.15}"/>
   <rect class="ins-metal" x="97" y="238" width="16" height="10" rx="2"/>
   ${b14Screw(105,243)}
   <text class="ins-num" x="105" y="342" text-anchor="middle">${nuc?nuc.sym:""}</text>
   <rect class="ins-metal" x="174" y="272" width="150" height="15" rx="7"/>
   <path d="M174 279.5 L324 279.5" stroke="#fbbf24" stroke-width="2.2" opacity="${beam}"/>
   <text class="ins-num-sm" x="249" y="308" text-anchor="middle">${T("أنبوب الطيران","flight tube")}</text>
   <path d="M300 218 A120 120 0 0 1 470 330 L432 368 A76 76 0 0 0 344 262 Z" fill="var(--surface2)" stroke="var(--muted)" stroke-width="1.2" opacity="0.9"/>
   <path d="M312 230 A106 106 0 0 1 458 326 L430 354 A62 62 0 0 0 354 268 Z" fill="var(--ink)" opacity="0.07"/>
   <path d="M324 279.5 A86 86 0 0 1 410 365.5" fill="none" stroke="#fbbf24" stroke-width="2.2" opacity="${beam}"/>
   <text class="ins-num-sm" x="392" y="206" text-anchor="middle">${T("المغناطيس: يثني الأيونات بحسب كتلتها","magnet: bends the ions by mass")}</text>
   <rect class="b13-body" x="428" y="330" width="86" height="52" rx="6"/>
   <rect class="b13-shade" x="428" y="330" width="86" height="11" rx="6"/>
   ${b14Screw(437,340)}${b14Screw(505,340)}
   <rect x="442" y="350" width="58" height="17" rx="2" class="dig-screen"/>
   <rect x="447" y="360" width="5" height="5" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <rect x="456" y="355" width="5" height="10" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <rect x="465" y="358" width="5" height="7" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <rect x="474" y="353" width="5" height="12" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <rect x="483" y="357" width="5" height="8" fill="#fbbf24" opacity="${b.power?0.9:0.15}"/>
   <text class="ins-num-sm" x="471" y="322" text-anchor="middle">${T("الكاشف","detector")}</text>
   <rect x="530" y="212" width="162" height="150" rx="8" fill="var(--surface)" stroke="var(--line)"/>
   <text class="ins-num-sm" x="611" y="236" text-anchor="middle">${T("الثوابت المعلنة على المنصة","CONSTANTS STATED ON THE BENCH")}</text>
   <text class="ins-num" x="611" y="264" text-anchor="middle" dir="ltr">mH = 1.007825 u</text>
   <text class="ins-num" x="611" y="290" text-anchor="middle" dir="ltr">mn = 1.008665 u</text>
   <text class="ins-num" x="611" y="316" text-anchor="middle" dir="ltr">1 u = 931.5 MeV</text>
   <text class="ins-num-sm" x="611" y="344" text-anchor="middle">${T("وهي الثوابت التي تحسب بها المنصة","are the constants the bench computes with")}</text>`;
  /* ----- nucleus rack: one drawn vial per nucleus of the list ----- */
  let rack=`<text class="ins-num-sm" x="28" y="462">${T("رف عينات هذه القائمة: المس قارورة لتحميل نواتها في المصدر، فتقرأ اللوحة كتلتها","Sample rack of this list: tap a vial to load its nucleus into the source, and the panel reads its mass")}</text>`;
  smp.offer.forEach((n,i)=>{
    const x=G.rackX+i*(G.rackW+G.rackGap),sel=n.key===smp.sel,done=smp.rows.some(r=>r.key===n.key);
    rack+=`<rect x="${x}" y="${G.rackY}" width="${G.rackW}" height="${G.rackH}" rx="8" fill="var(--amber)" opacity="${sel?0.22:0.05}"/>`;
    rack+=`<rect x="${x}" y="${G.rackY}" width="${G.rackW}" height="${G.rackH}" rx="8" fill="none" stroke="${sel?"var(--amber)":"var(--line)"}" stroke-width="${sel?2:1}"/>`;
    if(b.kbd==="n"+i)rack+=`<rect x="${x-3}" y="${G.rackY-3}" width="${G.rackW+6}" height="${G.rackH+6}" rx="10" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    rack+=`<path d="M${x+32} ${G.rackY+58} L${x+32} ${G.rackY+24} Q${x+32} ${G.rackY+16} ${x+40} ${G.rackY+16} L${x+48} ${G.rackY+16} Q${x+56} ${G.rackY+16} ${x+56} ${G.rackY+24} L${x+56} ${G.rackY+58} Z" fill="#f59e0b" opacity="${b.power?0.85:0.35}" stroke="var(--ink)" stroke-width="0.8"/>`;
    rack+=`<rect class="ins-metal" x="${x+36}" y="${G.rackY+7}" width="16" height="8" rx="2"/>`;
    rack+=`<text class="ins-num" x="${x+44}" y="${G.rackY+76}" text-anchor="middle">${n.sym}</text>`;
    rack+=`<text class="ins-num-sm" x="${x+44}" y="${G.rackY+93}" text-anchor="middle" dir="ltr">A = ${n.A}</text>`;
    if(done)rack+=`<circle cx="${x+G.rackW-13}" cy="${G.rackY+13}" r="6" fill="#57e389" stroke="var(--ink)" stroke-width="0.8"/><path d="M${x+G.rackW-16} ${G.rackY+13} l2.2 2.2 l4 -4.4" stroke="#0b1a21" stroke-width="1.6" fill="none"/>`;
  });
  rack+=`<text class="ins-lc" x="360" y="606" text-anchor="middle">${T("أصغر قراءة للوحة 0.0001 u، والكتلة المسجلة هي الكتلة الواقفة على اللوحة نفسها لحظة التسجيل","The panel least count is 0.0001 u, and the recorded mass is the mass standing on the panel itself at the record press")}</text>
   <rect class="b13-bench" x="0" y="634" width="720" height="6"/>`;
  return tray+unit+spec+rack;
}
function buildBe2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build (one offer
     list, typed mass box) into the samples shape: the saved
     list becomes list 1 with its rows and its peak pick,
     and lists 2 and 3 are two further distinct offers from
     the same shipped generator. */
  if(!Array.isArray(b.samples)){
    const off1=(Array.isArray(b.offer)&&b.offer.length)?b.offer:beOffer();
    const s1={offer:off1,sel:b.sel||off1[0].key,peakPick:b.peakPick||null,rows:(session.rows||[]).slice()};
    const off2=be2OfferDistinct([off1]);
    const off3=be2OfferDistinct([off1,off2]);
    b.samples=[s1,
      {offer:off2,sel:off2[0].key,peakPick:null,rows:[]},
      {offer:off3,sel:off3[0].key,peakPick:null,rows:[]}];
    b.ix=0;b.tblOpen=false;b.kbd="n0";
    delete b.tab;
  }
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.kbd)b.kbd="n0";
  be2Sync(session);
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="be2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="be2Scene" dir="ltr" tabindex="0" aria-label="${T("مساحة عمل طاقة الربط النووية: المس قائمة نوويات على الصينية لتركيبها، والمس مفتاح الطاقة على لوحة الكتلة الدقيقة، والمس قارورة على رف العينات لتحميل نواتها في مصدر المطياف فتقرأ اللوحة كتلتها الذرية حتى 0.0001 وحدة كتل، واستخدم الأسهم الأفقية لاختيار العنصر والإدخال لتشغيله","The nuclear binding energy workspace: tap a nucleus list on the tray to fit it, tap the power rocker on the precision mass panel, tap a vial on the sample rack to load its nucleus into the spectrometer source so the panel reads its atomic mass to 0.0001 u, and use the horizontal arrow keys to choose a control and Enter to operate it")}"><svg id="be2Svg" viewBox="0 0 720 640" role="img" aria-label="${T("منصة طاقة ربط واقعية: صينية عليها ثلاث قوائم نوويات، ولوحة كتلة ذرية دقيقة رقمية بمفتاح طاقة، ومطياف كتلة بمصدر تأين وأنبوب طيران وقطاع مغناطيسي وكاشف، ولوحة ثوابت معلنة، ورف عليه قارورات نوويات القائمة تُلمس للتحميل","A realistic binding energy bench: a tray with three nucleus lists, a digital precision atomic mass panel with a power rocker, a mass spectrometer with an ion source, a flight tube, a magnetic sector and a detector, a plate of stated constants, and a rack of the list's nucleus vials tapped to load")}"></svg></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="be2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="be2Rec" style="flex:1;min-height:52px"></button>
   </div>
   <p class="small lab-hint" id="be2Hint"></p>
   <div id="be2TblPanel" style="display:none"></div>
   <div id="be2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#be2Hint");
  const svg=q("#be2Svg");
  const names=["A","B","C"];
  const paintScene=()=>{if(svg)svg.innerHTML=be2SceneInner(b);};
  const paintState=()=>{
    const smp=be2Sample(b),ex=be2Extract(smp);
    const done=b.samples.filter(ss=>be2Extract(ss).ok).length;
    const nuc=beNuc(smp.sel);
    const tb=q("#be2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+smp.rows.length+")";
    const rb=q("#be2Rec");
    if(rb)rb.textContent=session.finished?T("انتهت التجربة","Experiment finished")
      :T("تسجيل النواة المحمّلة (كتلتها الواقفة على اللوحة)","Record the loaded nucleus (its mass standing on the panel)");
    const stx=q("#be2State");
    if(stx)stx.textContent=
      session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
      :T("القائمة قيد القياس: ","The list in use: ")+names[b.ix||0]+T(" من 3 على الصينية، ونووياتها السبع من مولّد الجلسة نفسه. النواة المحمّلة الآن في المصدر: "," of 3 on the tray, its seven nuclei from the bench's own session generator. The nucleus now loaded in the source: ")+(nuc?nuc.sym:"")+T("، وكتلتها الواقفة على اللوحة "," , and its mass standing on the panel is ")+(b.power&&nuc?nuc.M.toFixed(4)+" u":T("مخفية والطاقة مطفأة","hidden while the power is off"))+T(". نوويات هذه القائمة المسجلة ",". Recorded nuclei of this list are ")+smp.rows.length+T(" من 6 على الأقل للاستخراج، وبينها الحديد 56 ونواة خفيفة ونواة ثقيلة حتمًا، والقوائم المكتملة "," of at least 6 for the extraction, necessarily including iron-56, one light nucleus and one heavy nucleus, and completed lists are ")+done+T(" من 3، والقائمة المعتمدة عند الإنهاء هي قيد القياس الآن."," of 3, and the list adopted at the finish is the one in use now.");
  };
  const paintAll=()=>{paintScene();paintState();paintBe2Data(session);};
  session._be2Paint=paintAll;
  const fitList=ix=>{
    if(ix===(b.ix||0))return;
    b.ix=ix;
    be2Sync(session);
    paintAll();
    const smp=be2Sample(b);
    hint.textContent=T("ركّبت القائمة ","You fitted list ")+names[ix]+T(": صفوفها المسجلة "," : its recorded rows are ")+smp.rows.length+T(" محفوظة كما تركتها، ونواة قمتها المحددة "," preserved exactly as you left them, and its identified peak nucleus is ")+(smp.peakPick?beNuc(smp.peakPick).sym:T("غير محددة بعد","not identified yet"))+T(". بيانات القوائم الأخرى محفوظة كما هي ولا تتداخل أبدًا.",". The data of the other lists are preserved exactly as they are and never mix.");
  };
  const togglePower=()=>{
    b.power=!b.power;
    b.kbd="pwr";
    paintAll();
    hint.textContent=b.power
      ?T("الطاقة مشغّلة: لوحة الكتلة مضيئة وتعرض كتلة النواة المحمّلة حتى 0.0001 وحدة كتل. المس قارورة على الرف لتحميل نواة، ثم سجّلها.","The power is on: the mass panel is lit and displays the mass of the loaded nucleus to 0.0001 u. Tap a vial on the rack to load a nucleus, then record it.")
      :T("الطاقة مطفأة: اللوحة مظلمة ولا قراءة ولا تسجيل حتى تشغّلها من مفتاحها على وحدة اللوحة.","The power is off: the panel is dark, there is no reading and no recording until you switch it on at its rocker on the panel unit.");
  };
  const loadNuc=ix=>{
    const smp=be2Sample(b);
    if(ix<0||ix>=smp.offer.length)return;
    b.kbd="n"+ix;
    smp.sel=smp.offer[ix].key;
    be2Sync(session);
    paintAll();
    const n=smp.offer[ix];
    hint.textContent=T("حمّلت النواة ","You loaded the nucleus ")+n.sym+T(" في مصدر المطياف: اللوحة تعرض كتلتها الذرية "," into the spectrometer source: the panel displays its atomic mass as ")+(b.power?n.M.toFixed(4)+" u":T("رقمًا مخفيًا والطاقة مطفأة، فشغّل الطاقة لقراءتها","a hidden number while the power is off, so switch the power on to read it"))+T("، وزر التسجيل يختم هذه الكتلة الواقفة نفسها في صفها مع عيب كتلتها وطاقة ربطها."," , and the record button stamps this very standing mass into its row with its mass defect and binding energy.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#be2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#be2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     a letterbox aware transform. Taps act at pointerdown
     themselves, and hit areas cover the whole drawing of
     each control: the tray list rows, the power rocker and
     every vial slot of the nucleus rack. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/BE2_GEO.W,r.height/BE2_GEO.H);
    const ox=(r.width-BE2_GEO.W*sc)/2,oy=(r.height-BE2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  svg.addEventListener("pointerdown",e=>{
    if(session.finished)return;
    const p=svgPt(e);
    if(p.x>=14&&p.x<=314&&p.y>=44&&p.y<=125){
      const row=Math.max(0,Math.min(2,Math.floor((p.y-44)/28)));
      b.kbd="s"+row;
      if(row!==(b.ix||0))fitList(row);else paintAll();
      return;
    }
    if(p.x>=580&&p.x<=692&&p.y>=44&&p.y<=106){togglePower();return;}
    const smp=be2Sample(b);
    if(p.y>=BE2_GEO.rackY&&p.y<=BE2_GEO.rackY+BE2_GEO.rackH){
      for(let i=0;i<smp.offer.length;i++){
        const x=BE2_GEO.rackX+i*(BE2_GEO.rackW+BE2_GEO.rackGap);
        if(p.x>=x&&p.x<=x+BE2_GEO.rackW){loadNuc(i);return;}
      }
    }
    /* The loaded vial in the source chamber advances to the
       next nucleus of the list, as the shipped changer's
       press did. */
    if(p.x>=58&&p.x<=152&&p.y>=238&&p.y<=330){
      const ix=smp.offer.findIndex(n=>n.key===smp.sel);
      loadNuc((ix+1)%smp.offer.length);
      return;
    }
  });
  const sceneBox=q("#be2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       horizontal arrows move the selection between the tray
       lists, the power rocker and the rack vials (the
       selected control carries the dashed teal frame), and
       Enter or Space operates the selected control. */
    const smp=be2Sample(b);
    const order=["s0","s1","s2","pwr"].concat(smp.offer.map((n,i)=>"n"+i));
    let ix=order.indexOf(b.kbd||"n0");if(ix<0)ix=4;
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      ix=(ix+(e.key==="ArrowRight"?1:-1)+order.length)%order.length;
      b.kbd=order[ix];
      paintAll();return;
    }
    if(e.key==="Enter"||e.key===" "){
      e.preventDefault();
      if(b.kbd==="pwr")togglePower();
      else if(b.kbd&&b.kbd.charAt(0)==="s")fitList(+b.kbd.charAt(1));
      else if(b.kbd&&b.kbd.charAt(0)==="n")loadNuc(+b.kbd.slice(1));
    }
  });
  q("#be2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    if(!b.power){hint.textContent=T("الطاقة مطفأة: شغّلها من مفتاحها على وحدة اللوحة أولًا، فمن غير طاقة اللوحة مظلمة ولا قراءة ولا تسجيل.","The power is off: switch it on at its rocker on the panel unit first; with no power the panel is dark, there is no reading and no recording.");return;}
    const smp=be2Sample(b);
    const nuc=beNuc(smp.sel);
    if(!nuc)return;
    /* The panel least count is 0.0001 u: the recorded mass is
       the very number standing on the panel at this press,
       so the mass the table displays is the mass stored is
       the mass the defect, the binding energies and the
       score are all computed from. */
    const M=nuc.M;
    const c=beCalc(nuc,M);
    const row={key:nuc.key,A:nuc.A,Z:nuc.Z,M:M,dm:c.dm,B:c.B,ba:c.ba};
    const ix=smp.rows.findIndex(r=>r.key===row.key);
    if(ix>=0)smp.rows.splice(ix,1,row);else smp.rows.push(row);
    smp.rows.sort((x,y)=>x.A-y.A);
    be2Sync(session);
    paintAll();
    hint.textContent=T("سُجّلت النواة "+nuc.sym+" في جدول هذه القائمة بكتلتها الواقفة "+AR(M.toFixed(4))+" u وبعيب كتلتها "+AR(c.dm.toFixed(4))+" u وبطاقة ربطها لكل نيوكليون "+AR(c.ba.toFixed(3))+" MeV، وكلها من قراءة اللوحة نفسها. حمّل النواة التالية من الرف وسجّلها.","The nucleus "+nuc.sym+" is recorded in the table of this list with its standing mass "+M.toFixed(4)+" u, its mass defect "+c.dm.toFixed(4)+" u and its binding energy per nucleon "+c.ba.toFixed(3)+" MeV, all from the panel reading itself. Load the next nucleus from the rack and record it.");
  };
  paintAll();
}
function paintBe2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#be2TblPanel"),pD=stage.querySelector("#be2Data");
  if(!pT||!pD)return;
  const b=session.bench;
  if(!Array.isArray(b.samples))return;
  const smp=be2Sample(b),ex=be2Extract(smp),rows=smp.rows;
  const names=["A","B","C"];
  let th=`<p class="small" style="margin:8px 0 0">${T("جدول القائمة ","Table of list ")}<b>List ${names[b.ix||0]}</b>${T(". كل صف يُختم بالكتلة الواقفة نفسها على اللوحة عند تسجيلها، وبعيب الكتلة وطاقة الربط وطاقة الربط لكل نيوكليون المحسوبة منها بالثوابت المعلنة."," . Every row is stamped with the mass itself standing on the panel when it was recorded, and with the mass defect, the binding energy and the binding energy per nucleon computed from it with the stated constants.")}</p>`;
  if(!rows.length){
    th+=`<p class="small" style="margin:10px 0 0">${T("لا نوويات بعد في هذه القائمة: حمّل نواة من رف العينات، واقرأ كتلتها على اللوحة، وسجّلها.","No nuclei yet in this list: load a nucleus from the sample rack, read its mass on the panel, and record it.")}</p>`;
  }else{
    const body=rows.map((r,i)=>{
      const nuc=beNuc(r.key);
      return `<tr><td>${nuc?nuc.sym:r.key}</td><td dir="ltr">${r.A}</td><td dir="ltr">${r.Z}</td><td dir="ltr">${r.M.toFixed(4)}</td><td dir="ltr">${r.dm.toFixed(4)}</td><td dir="ltr">${r.B.toFixed(1)}</td><td dir="ltr">${r.ba.toFixed(3)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-be2del="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;
    }).join("");
    th+=`<table class="tt"><thead><tr><th>${T("النواة","Nucleus")}</th><th>${T("عدد الكتلة A","Mass number A")}</th><th>${T("عدد البروتونات Z","Proton number Z")}</th><th>${T("كتلتك المقروءة M (u)","Your read mass M (u)")}</th><th>${T("عيب الكتلة Δm (u)","Mass defect Δm (u)")}</th><th>${T("طاقة الربط B (MeV)","Binding energy B (MeV)")}</th><th>${T("طاقة الربط لكل نيوكليون (MeV)","Binding energy per nucleon (MeV)")}</th><th></th></tr></thead><tbody>${body}</tbody></table>`;
  }
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-be2del]").forEach(x=>{x.onclick=()=>{smp.rows.splice(+x.dataset.be2del,1);be2Sync(session);if(session._be2Paint)session._be2Paint();};});
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج","Graph and extraction")} · List ${names[b.ix||0]}</h3>`;
  if(rows.length)out+=labPlot12(rows.map(r=>({x:r.A,y:r.ba})),{prefix:"be2G",aria:T("رسم طاقة الربط لكل نيوكليون مقابل عدد الكتلة من قيمك المحسوبة","Graph of binding energy per nucleon against mass number from your computed values"),xTitle:T("عدد الكتلة A","Mass number A"),yTitle:T("طاقة الربط لكل نيوكليون (MeV)","Binding energy per nucleon (MeV)"),zeroX:true,zeroY:true,xFmt:v=>v.toFixed(0),yFmt:v=>v.toFixed(1)});
  if(!ex.ok){
    const miss=ex.miss.map(m=>{
      if(m.k==="n")return T("نوويات مسجلة: "+AR(m.v)+" من "+AR(6),"recorded nuclei: "+m.v+" of 6");
      if(m.k==="fe")return T("صف للحديد 56، فهو نواة المقارنة في الاستخراج","a row for iron-56, the comparison nucleus of the extraction");
      if(m.k==="light")return T("نواة خفيفة بعدد كتلة 16 أو أقل","a light nucleus of mass number 16 or less");
      return T("نواة ثقيلة بعدد كتلة 120 أو أكثر","a heavy nucleus of mass number 120 or more");
    });
    out+=`<p class="small" style="margin:8px 0 0">${T("يفتح الاستخراج الكامل حين تكتمل بيانات هذه القائمة. الناقص الآن: ","The full extraction unlocks when the data of this list is complete. Still missing: ")}${miss.join(T(" · "," · "))}.</p>`;
    pD.innerHTML=out;return;
  }
  out+=`<div class="lab-extract">
     <div class="lab-xrow"><span>${T("طاقة ربطك لكل نيوكليون للحديد 56","Your binding energy per nucleon for iron-56")}</span><b dir="ltr">${ex.fe.ba.toFixed(3)} MeV</b></div>
     <div class="lab-xrow"><span>${T("القيمة المقبولة للحديد 56","Accepted value for iron-56")}</span><b dir="ltr">${ex.feAcc.ba.toFixed(3)} MeV</b></div>
     <div class="lab-xrow"><span>${T("نسبة خطأ الحديد 56","Percentage error of iron-56")}</span><b dir="ltr">${ex.feErr.toFixed(2)}%</b></div>
   </div>
   <p class="small" style="margin:10px 0 6px">${T("حدّد نواة القمة في منحنىك أنت: النواة صاحبة أعلى طاقة ربط لكل نيوكليون بين صفوفك.","Identify the peak nucleus of your own curve: the nucleus holding the highest binding energy per nucleon among your rows.")}</p>
   <div class="lab-matrow">${rows.map(r=>{const nuc=beNuc(r.key);return `<button type="button" class="lab-chip${smp.peakPick===r.key?" on":""}" data-be2peak="${r.key}">${nuc?nuc.sym:r.key}</button>`;}).join("")}</div>`;
  if(ex.pick){
    out+=`<p class="small" style="margin:6px 0 0">${ex.pickOK
      ?T("اختيارك "+ex.pick.sym+" يقع داخل منطقة القمة المقبولة (عدد الكتلة من 50 إلى 65): قمة المنحنى عند الحديد 56 فعلًا.","Your pick "+ex.pick.sym+" lies inside the accepted peak region (mass number 50 to 65): the peak of the curve is indeed at iron-56.")
      :T("اختيارك "+ex.pick.sym+" يقع خارج منطقة القمة المقبولة (عدد الكتلة من 50 إلى 65): قمة المنحنى المقبولة عند الحديد 56. راجع قيمك في الجدول: أعلى قيمة عندك يجب أن تكون عنده.","Your pick "+ex.pick.sym+" lies outside the accepted peak region (mass number 50 to 65): the accepted peak of the curve is at iron-56. Review your values in the table: your highest value should sit there.")}</p>
   <button class="btn primary block" id="be2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  }else{
    out+=`<p class="small" style="margin:6px 0 0">${T("اختر نواة القمة من الشرائح بالأعلى ليظهر زر الإنهاء.","Choose the peak nucleus from the chips above for the finish button to appear.")}</p>`;
  }
  const sumLine=b.samples.map((ss,i2)=>{
    const e2=be2Extract(ss);
    return "List "+names[i2]+": "+(e2.ok?T("مكتملة، خطأ حديدها ","complete, its iron error is ")+e2.feErr.toFixed(2)+"%":T("نوويات ","nuclei ")+ss.rows.length+"/6");
  }).join(T(" · "," · "));
  out+=`<p class="small" style="margin:10px 0 0">${T("تقدّم القوائم: ","Lists progress: ")}${sumLine}</p>`;
  pD.innerHTML=out;
  pD.querySelectorAll("button[data-be2peak]").forEach(x=>{x.onclick=()=>{smp.peakPick=x.dataset.be2peak;be2Sync(session);if(session._be2Paint)session._be2Paint();};});
  const fb=pD.querySelector("#be2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    const explain=T(
      "بنيت منحنى طاقة الربط بنفسك من كتل قرأتها على لوحة دقيقة بالقائمة "+names[b.ix||0]+": حمّلت "+AR(rows.length)+" نوويات من رف العينات إلى مصدر المطياف، وقرأت كتلة كل ذرة حتى 0.0001 وحدة كتل وهي واقفة على اللوحة، فحسبت المنصة من قراءاتك عيب الكتلة وطاقة الربط لكل نيوكليون بتحويل 931.5 MeV لكل وحدة. وجاءت قيمة الحديد 56 عندك "+AR(ex.fe.ba.toFixed(3))+" MeV لكل نيوكليون مقابل المقبولة "+AR(ex.feAcc.ba.toFixed(3))+"، بنسبة خطأ "+AR(ex.feErr.toFixed(2))+"٪. وحدّدت نواة القمة في منحنىك "+ex.pick.sym+"، وهي "+(ex.pickOK?"داخل":"خارج")+" منطقة القمة المقبولة حول الحديد 56. الدرس: الكتلة الناقصة لم تختف، بل تحوّلت إلى طاقة الربط التي تمسك النواة، والمقارنة العادلة بين النوويات تكون لكل نيوكليون، لأن طاقة الربط الكلية تكبر مع الحجم وحده.",
      "You built the binding energy curve yourself from masses you read on a precision panel, with list "+names[b.ix||0]+": you loaded "+rows.length+" nuclei from the sample rack into the spectrometer source and read each atomic mass to 0.0001 u standing on the panel, and from your readings the bench computed the mass defect and the binding energy per nucleon with the conversion of 931.5 MeV per unit. Your iron-56 value came out as "+ex.fe.ba.toFixed(3)+" MeV per nucleon against the accepted "+ex.feAcc.ba.toFixed(3)+", a percentage error of "+ex.feErr.toFixed(2)+"%. And you identified the peak nucleus of your curve as "+ex.pick.sym+", which lies "+(ex.pickOK?"inside":"outside")+" the accepted peak region around iron-56. The lesson: the missing mass did not vanish, it became the binding energy that holds the nucleus together, and the fair comparison between nuclei is per nucleon, because the total binding energy grows with size alone.");
    completeExp(session.exp,ex.score,explain);
  };
}
