
"use strict";
/* ============================================================
   WAVES ROUND W3 REBUILD — Experiment 90 (Melde).
   Registration proof (checked against the built page before
   this rebuild): LAB_DEFS[90] exists, is method-form
   (init(session){...}, not a return-style init), carries
   full Arabic and English five-part instructions (aim,
   idea, steps, extract, watch), and its builder was
   registered (LAB_BENCH_BUILDERS[90]=buildMelBench). This
   block replaces that descriptor and that builder with the
   rebuilt mel2 pair below; no other experiment is touched.
   Neighbours 89 and 91 are untouched.

   SINGLE SOURCE OF TRUTH (the Experiment 34 rule): every
   physical constant stays in the ONE shipped definition
   LAB_MEL (the stated 50 Hz vibrator frequency, the hidden
   accepted density 0.60 g/m, g, the six-mass labelled set,
   the pulley travel 60..180 cm, the 0.5 cm ruler step, the
   fine adjust range plus or minus 0.8 percent of the
   tension and its 0.02 percent step, the 0.015 loop
   steadiness tolerance, the five-distinct-tensions gate),
   the shipped physics (melX0, melX, melNStar, melDetune)
   and the shipped extractor (melExtract) are reused
   unchanged, and every measurement-geometry value of the
   new workspace is defined EXACTLY ONCE in MEL2_GEO (and
   the panel rectangles beside it), read alike by the scene
   drawing, the pointer conversion, the hit tests and the
   row stamps. Values are kept at full internal precision;
   rounding is only the shipped instrument rounding (the
   length stands on the 0.5 cm ruler grid, the fine adjust
   on its 0.02 percent step grid), and the recorded value
   is always the standing displayed value: a row stamps
   the fitted mass, the standing pulley length and the
   standing locked pattern's own loop count, exactly as
   they stand when the record button is pressed.

   SAMPLES RULE, stated explicitly: this experiment has
   NO measured sample by nature. Its measured unknown is
   the linear density of the ONE string fitted on the
   bench, a single fixed physical constant of the
   apparatus (LAB_MEL.MU = 0.60 g/m); the shipped
   generator defines no set or range of string densities
   to draw samples from (unlike the sonometer's wire set
   or Kundt's rod metals), so there is nothing to sample
   and no sample is invented. The learner's variation is
   across the six labelled masses of the shipped set
   (six tensions), every run preserved in the one table,
   and five counted runs at five different tensions
   satisfy the goal.

   DECLARED MODEL CHANGES: none to any generator, gate,
   tolerance or scoring formula. The paradigm changes are
   interaction only: (a) the two HTML sliders (pulley
   position, fine tension adjust) are gone: the pulley is
   dragged by hand in the scene, and the fine tension is
   set by dragging the drawn knob on the control panel
   circularly or by its drawn step pads; (b) the two typed
   boxes (loop count, length reading) are gone: the record
   button stamps the standing mass, length and loop count
   themselves, so the old typed-reading match check (typed
   length within half a ruler step of the standing length)
   and the miscount gate (typed count against the
   pattern's actual count) have no counterpart: the
   recorded values ARE the standing displayed values by
   construction, and a loop count stamped from a locked
   pattern is the pattern's own count. The HTML power
   button becomes the drawn rocker on the control panel
   (tapping the vibrator body toggles it too), and the
   HTML mass buttons become the drawn mass rack on the
   panel. All remaining gates (pattern locked within the
   stated 0.015 loop tolerance, vibrator-off refusal, five
   counted runs at five different tensions, the run cap),
   the extraction and the scoring formula (100 - 8 *
   errPct) are exactly the shipped ones.
   ============================================================ */

/* ================= EXP 90: MELDE'S EXPERIMENT (mel2) ================= */
/* The ONE reading geometry of the rebuilt Exp 90 bench,
   plus the drawn control rectangles of its control panel.
   X0 is the scene x of the vibrator tip (the zero of the
   bench ruler) and PXCM the scene pixels per centimetre of
   pulley travel, the very factors the shipped scene drew
   with. The scene drawing, the pointer conversion and
   every hit test read these same numbers. */
const MEL2_GEO={W:360,H:486,X0:50,PXCM:1.42,SY:104};
const MEL2_PANEL={x:6,y:338,w:348,h:142};
const MEL2_ROCKER={x:14,y:352,w:80,h:32};
const MEL2_KNOB={cx:140,cy:368,r:24};
const MEL2_TWIN={x:178,y:352,w:74,h:32};
const MEL2_TPADS=[{s:-1,x:260,w:42},{s:1,x:308,w:42}];
const MEL2_TPADS_Y=352,MEL2_TPADS_H=32;
const MEL2_RACK={x:10,y:414,w:52,h:32,dx:57};
function mel2X(L){return MEL2_GEO.X0+L*MEL2_GEO.PXCM;}
function mel2LofX(x){return (x-MEL2_GEO.X0)/MEL2_GEO.PXCM;}
function mel2TrimAngle(trim){
  const frac=(trim+LAB_MEL.TRIM)/(2*LAB_MEL.TRIM);
  return -2.356+frac*4.712;
}
function mel2SceneInner(b){
  const X0=MEL2_GEO.X0,SC=MEL2_GEO.PXCM,SY=MEL2_GEO.SY;
  const x=melX(b),nS=Math.max(1,Math.round(x)),det=Math.abs(x-Math.round(x));
  const locked=b.power&&det<=LAB_MEL.TOL;
  const near=b.power&&!locked&&det<=0.12;
  const px=X0+SC*b.L,seg=px-X0;
  let top="";
  /* vibrator */
  top+=`<rect x="12" y="90" width="32" height="40" rx="4" fill="${b.power?"#0e7c9c":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1.4"/>`;
  top+=`<line x1="44" y1="98" x2="50" y2="104" stroke="var(--ink)" stroke-width="1.6"/><line x1="44" y1="122" x2="50" y2="104" stroke="var(--ink)" stroke-width="1.6"/>`;
  if(b.power)top+=`<path d="M 20 84 q 8 -6 16 0" fill="none" stroke="var(--teal)" stroke-width="1.2" opacity="0.7"/><path d="M 16 78 q 12 -8 24 0" fill="none" stroke="var(--teal)" stroke-width="1.1" opacity="0.45"/>`;
  top+=`<text class="ins-num-sm" x="28" y="146" text-anchor="middle" style="font-size:9px">${T("هزاز كهربائي (المسه للطاقة)","Electric vibrator (tap it for power)")}</text>`;
  top+=`<text class="ins-num-sm" x="28" y="159" text-anchor="middle" style="font-size:9px" dir="ltr">f = 50 Hz</text>`;
  /* standing wave on the string */
  let wave="";
  if(!b.power){
    wave+=`<line x1="${X0}" y1="104" x2="${px.toFixed(1)}" y2="104" stroke="var(--ink)" stroke-width="1.4"/>`;
  }else if(locked){
    const amp=23;
    let up="",dn="",mid="";
    for(let i=0;i<=60;i++){const xi=i/60,yv=Math.sin(Math.PI*nS*xi),X=(X0+seg*xi).toFixed(1);
      up+=(i?"L":"M")+` ${X} ${(104-amp*yv).toFixed(1)} `;dn+=(i?"L":"M")+` ${X} ${(104+amp*yv).toFixed(1)} `;}
    for(let i=0;i<=120;i++){const xi=i/120,X=(X0+seg*xi).toFixed(1);
      mid+=(i?"L":"M")+` ${X} ${(104-amp*Math.sin(Math.PI*nS*xi)).toFixed(1)} `;}
    wave+=`<path d="${up}" fill="none" stroke="var(--teal)" stroke-width="1" opacity="0.55"/><path d="${dn}" fill="none" stroke="var(--teal)" stroke-width="1" opacity="0.55"/>`;
    wave+=`<path d="${mid}" fill="none" stroke="var(--red)" stroke-width="1.8"/>`;
    for(let k=0;k<=nS;k++){const X=X0+seg*k/nS;wave+=`<circle cx="${X.toFixed(1)}" cy="104" r="2.2" fill="var(--ink)"/>`;}
  }else{
    const amp=Math.max(2.5,23*(1-det/0.45));
    let p1="",p2="";
    for(let i=0;i<=120;i++){const xi=i/120,X=(X0+seg*xi).toFixed(1),s=Math.sin(Math.PI*x*xi);
      p1+=(i?"L":"M")+` ${X} ${(104-amp*s).toFixed(1)} `;p2+=(i?"L":"M")+` ${X} ${(104-amp*0.75*Math.sin(Math.PI*x*xi+0.8)).toFixed(1)} `;}
    wave+=`<line x1="${X0}" y1="104" x2="${px.toFixed(1)}" y2="104" stroke="var(--muted)" stroke-width="0.8" stroke-dasharray="4 3"/>`;
    wave+=`<path d="${p2}" fill="none" stroke="var(--muted)" stroke-width="1.2" opacity="0.5"/><path d="${p1}" fill="none" stroke="var(--red)" stroke-width="1.5" opacity="0.85"/>`;
  }
  top+=wave;
  /* pulley, carriage, bench, hanging mass */
  if(b.sel==="L")top+=`<rect x="${(px-26).toFixed(1)}" y="62" width="62" height="164" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  top+=`<circle cx="${px.toFixed(1)}" cy="114" r="10" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.6"/><circle cx="${px.toFixed(1)}" cy="114" r="2.6" fill="var(--ink)"/>`;
  top+=`<rect x="${(px-13).toFixed(1)}" y="126" width="26" height="9" rx="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.1"/>`;
  top+=`<text class="ins-num-sm" x="${(px-16).toFixed(1)}" y="146" text-anchor="end" style="font-size:9px">${T("بكرة: اسحبها","Pulley: drag it")}</text>`;
  top+=`<rect x="8" y="166" width="344" height="9" rx="2" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1"/>`;
  top+=`<line x1="24" y1="175" x2="24" y2="192" stroke="var(--ink)" stroke-width="2"/><line x1="336" y1="175" x2="336" y2="192" stroke="var(--ink)" stroke-width="2"/>`;
  top+=`<line x1="${(px+10).toFixed(1)}" y1="114" x2="${(px+10).toFixed(1)}" y2="180" stroke="var(--ink)" stroke-width="1.3"/>`;
  top+=`<rect x="${(px-3).toFixed(1)}" y="180" width="26" height="27" rx="3" fill="#fdf6e3" stroke="var(--ink)" stroke-width="1.4"/>`;
  top+=`<text class="ins-num-sm" x="${(px+10).toFixed(1)}" y="197" text-anchor="middle" style="font-size:9px" dir="ltr">${b.mass} g</text>`;
  /* bench ruler under the string */
  let ruler=`<line x1="${X0}" y1="216" x2="${(X0+SC*190).toFixed(1)}" y2="216" stroke="var(--ink)" stroke-width="1.2"/>`;
  for(let c=0;c<=190;c+=5){
    const X=X0+SC*c,maj=c%20===0,mid=c%10===0;
    ruler+=`<line x1="${X.toFixed(1)}" y1="216" x2="${X.toFixed(1)}" y2="${216+(maj?10:(mid?7:4))}" stroke="var(--ink)" stroke-width="${maj?1.1:0.7}"/>`;
    if(maj)ruler+=`<text class="ins-num-sm" x="${X.toFixed(1)}" y="238" text-anchor="middle" style="font-size:8px" dir="ltr">${c}</text>`;
  }
  ruler+=`<line x1="${px.toFixed(1)}" y1="206" x2="${px.toFixed(1)}" y2="228" stroke="var(--teal)" stroke-width="1.8"/>`;
  ruler+=`<text class="ins-num-sm" x="180" y="254" text-anchor="middle" style="font-size:9px">${T("مسطرة المنصة (بالسنتيمتر): الصفر عند طرف الهزاز، وطول الوتر المهتز حتى نقطة تماس البكرة","The bench ruler (in centimetres): zero at the tip of the vibrator, and the vibrating length runs to the tangent point of the pulley")}</text>`;
  top+=ruler;
  /* magnified ruler strip around the pulley */
  const winC=Math.max(8,Math.min(172,b.L)),winLo=winC-8;
  const Xr=v=>16+(v-winLo)/16*328;
  let mag=`<text class="ins-num-sm" x="16" y="282">${T("مسطرة المنصة مكبرة (بالسنتيمتر): اقرأ طول الوتر المهتز L عند العلامة الخضراء","The bench ruler, magnified (in centimetres): read the vibrating length L at the teal mark")}</text>`;
  mag+=`<line x1="16" y1="298" x2="344" y2="298" stroke="var(--ink)" stroke-width="1.6"/>`;
  for(let k=Math.ceil(winLo*2);k<=Math.floor((winLo+16)*2);k++){
    const v=k/2,x=Xr(v),isInt=Math.abs(v-Math.round(v))<1e-9;
    const h=isInt?11:7;
    mag+=`<line x1="${x.toFixed(1)}" y1="298" x2="${x.toFixed(1)}" y2="${298+h}" stroke="var(--ink)" stroke-width="${isInt?1.2:0.8}"/>`;
    if(isInt)mag+=`<text class="ins-num-sm" x="${x.toFixed(1)}" y="322" text-anchor="middle" style="font-size:9px" dir="ltr">${Math.round(v)}</text>`;
  }
  const mx=Xr(b.L);
  mag+=`<line x1="${mx.toFixed(1)}" y1="288" x2="${mx.toFixed(1)}" y2="312" stroke="var(--teal)" stroke-width="1.8"/><polygon points="${(mx-5).toFixed(1)},288 ${(+mx+5).toFixed(1)},288 ${mx.toFixed(1)},295" fill="var(--teal)"/>`;
  /* control panel: power rocker, fine tension knob, trim
     window, trim step pads, mass rack */
  let panel=`<rect x="${MEL2_PANEL.x}" y="${MEL2_PANEL.y}" width="${MEL2_PANEL.w}" height="${MEL2_PANEL.h}" rx="10" fill="var(--surface)" stroke="var(--line)"/>`;
  if(b.sel==="P")panel+=`<rect x="${MEL2_ROCKER.x-3}" y="${MEL2_ROCKER.y-3}" width="${MEL2_ROCKER.w+6}" height="${MEL2_ROCKER.h+6}" rx="8" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  panel+=`<rect x="${MEL2_ROCKER.x}" y="${MEL2_ROCKER.y}" width="${MEL2_ROCKER.w}" height="${MEL2_ROCKER.h}" rx="6" fill="${b.power?"#57e389":"var(--surface2)"}" stroke="var(--ink)" stroke-width="1.1"/>
  <text class="ins-num" x="${MEL2_ROCKER.x+MEL2_ROCKER.w/2}" y="${MEL2_ROCKER.y+20}" text-anchor="middle">${b.power?"POWER ON":"POWER OFF"}</text>
  <text class="ins-num-sm" x="${MEL2_ROCKER.x+MEL2_ROCKER.w/2}" y="398" text-anchor="middle">${T("مفتاح الطاقة (المسه)","power rocker (tap it)")}</text>`;
  const ka=mel2TrimAngle(b.trim),kx=MEL2_KNOB.cx,kcy=MEL2_KNOB.cy,kr=MEL2_KNOB.r;
  if(b.sel==="K")panel+=`<circle cx="${kx}" cy="${kcy}" r="${kr+6}" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  panel+=`<circle cx="${kx}" cy="${kcy}" r="${kr}" fill="var(--surface2)" stroke="var(--ink)" stroke-width="1.4"/>`;
  [-0.8,-0.4,0,0.4,0.8].forEach(tv=>{
    const a=mel2TrimAngle(tv/100);
    const x1=kx+(kr+2)*Math.sin(a),y1=kcy-(kr+2)*Math.cos(a),x2=kx+(kr+7)*Math.sin(a),y2=kcy-(kr+7)*Math.cos(a);
    panel+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--ink)" stroke-width="1"/>`;
  });
  panel+=`<line x1="${kx}" y1="${kcy}" x2="${(kx+(kr-5)*Math.sin(ka)).toFixed(1)}" y2="${(kcy-(kr-5)*Math.cos(ka)).toFixed(1)}" stroke="var(--ink)" stroke-width="2.4"/>
  <circle cx="${kx}" cy="${kcy}" r="4" class="ins-hub"/>
  <text class="ins-num-sm" x="${kx}" y="398" text-anchor="middle">${T("قرص الشد الدقيق","fine tension knob")}</text>`;
  const trimTxt=(b.trim>=0?"+":"−")+Math.abs(b.trim*100).toFixed(2)+" %";
  panel+=`<rect x="${MEL2_TWIN.x}" y="${MEL2_TWIN.y}" width="${MEL2_TWIN.w}" height="${MEL2_TWIN.h}" rx="4" fill="#0f1b24"/>
  <text x="${MEL2_TWIN.x+MEL2_TWIN.w/2}" y="${MEL2_TWIN.y+21}" text-anchor="middle" dir="ltr" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;font-weight:700" fill="#7dd3fc">${trimTxt}</text>
  <text class="ins-num-sm" x="${MEL2_TWIN.x+MEL2_TWIN.w/2}" y="398" text-anchor="middle">${T("نافذة الضبط","adjust window")}</text>`;
  MEL2_TPADS.forEach(p=>{
    panel+=`<rect x="${p.x}" y="${MEL2_TPADS_Y}" width="${p.w}" height="${MEL2_TPADS_H}" rx="6" fill="var(--surface2)" stroke="var(--line)"/><text class="ins-num" x="${p.x+p.w/2}" y="${MEL2_TPADS_Y+21}" text-anchor="middle">${p.s>0?"+":"−"}</text>`;
  });
  panel+=`<text class="ins-num-sm" x="305" y="398" text-anchor="middle">${T("وسادتا الخطوة","step pads")}</text>`;
  panel+=`<text class="ins-num-sm" x="180" y="460" text-anchor="middle">${T("رف الكتل المعلقة: المس كتلة لتعليقها","The hanging-mass rack: tap a mass to hang it")}</text>`;
  LAB_MEL.MASSES.forEach((m,i)=>{
    const cx0=MEL2_RACK.x+i*MEL2_RACK.dx,fitted=m===b.mass,done=b.runs.some(r=>r.counted&&r.M===m);
    panel+=`<rect x="${cx0}" y="${MEL2_RACK.y}" width="${MEL2_RACK.w}" height="${MEL2_RACK.h}" rx="6" fill="var(--amber)" opacity="${fitted?0.25:0.04}"/>`;
    panel+=`<rect x="${cx0}" y="${MEL2_RACK.y}" width="${MEL2_RACK.w}" height="${MEL2_RACK.h}" rx="6" fill="none" stroke="${fitted?"var(--amber)":"var(--line)"}" stroke-width="${fitted?2:1}"/>`;
    if(b.sel==="M"&&fitted)panel+=`<rect x="${cx0-3}" y="${MEL2_RACK.y-3}" width="${MEL2_RACK.w+6}" height="${MEL2_RACK.h+6}" rx="8" fill="none" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="5 4"/>`;
    panel+=`<text class="ins-num" x="${cx0+MEL2_RACK.w/2}" y="${MEL2_RACK.y+20}" text-anchor="middle" dir="ltr">${m} g${done?" ✓":""}</text>`;
  });
  panel+=`<text class="ins-num-sm" x="180" y="474" text-anchor="middle">${T("التحكم المختار يحمل إطارًا أخضر متقطعًا","The selected control carries a dashed teal frame")}</text>`;
  return `<text class="ins-num-sm" x="180" y="16" text-anchor="middle">${T("منظر جانبي: هزاز ووتر وبكرة وكتلة معلقة","Side view: a vibrator, a string, a pulley and a hanging mass")}</text>
   ${top}
   ${mag}
   ${panel}
   <rect class="b13-bench" x="0" y="480" width="360" height="6"/>`;
}
function buildMel2Bench(session){
  session.view="bench";
  const def=session.def,b=session.bench;
  const stage=document.getElementById("expStage");if(!stage)return;
  /* Migrate a bench saved by the previous build (HTML
     sliders and typed boxes) into the drawn-control shape:
     the fitted mass, pulley length, fine trim and every
     recorded run carry over exactly as they stood. */
  if(!Array.isArray(b.runs))b.runs=[];
  if(b.power==null)b.power=false;
  if(b.mass==null)b.mass=100;
  if(b.L==null)b.L=120;
  if(b.trim==null)b.trim=0;
  if(b.tblOpen===undefined)b.tblOpen=false;
  if(!b.sel)b.sel="L";
  if(b.tab)delete b.tab;
  stage.innerHTML=`
   <div class="lab-top">
     <div class="lab-lawbox"><span class="fxl" data-tex="${def.formula}"></span></div>
     <button class="btn ghost sm" id="labInstrBtn">${T("التعليمات","Instructions")}</button>
   </div>
   <p class="small" id="mel2State" style="margin:0 0 8px"></p>
   <div class="lab-scene" id="mel2Scene" dir="ltr" tabindex="0" style="margin-top:6px" aria-label="${T("مساحة عمل تجربة ميلدي: المس مفتاح الطاقة على لوحة التحكم أو جسم الهزاز لتشغيله، والمس كتلة على رف الكتل لتعليقها، واسحب البكرة بيدك على المنصة، وأدر قرص الشد الدقيق بسحبه دائريًا أو بوسادتي خطوته، والأسهم تنقّل الاختيار بين التحكمات وتحرّك المختار خطوة","The Melde workspace: tap the power rocker on the control panel or the body of the vibrator to switch it on, tap a mass on the mass rack to hang it, drag the pulley by hand along the bench, turn the fine tension knob by dragging it round or with its two step pads, and the arrow keys move the selection between the controls and move the selected one by one step")}"><svg id="mel2Svg" viewBox="0 0 ${MEL2_GEO.W} ${MEL2_GEO.H}" role="img" aria-label="${T("منصة ميلدي واقعية: هزاز كهربائي بطاقته 50 Hz ووتر أفقي ونمط موجات موقوفة حي وبكرة منزلقة بكتلة معلقة معلّمة ومسطرة منصة مكبرة ولوحة تحكم فيها مفتاح طاقة وقرص شد دقيق ونافذة ضبط ووسادتا خطوات ورف كتل","A realistic Melde bench: an electric vibrator labelled 50 Hz, a horizontal string with a live standing wave pattern, a sliding pulley with a labelled hanging mass, a magnified bench ruler, and a control panel with a power rocker, a fine tension knob, an adjust window, two step pads and a mass rack")}"></svg></div>
   <div id="mel2Read" style="margin-top:6px"></div>
   <div style="display:flex;gap:8px;margin-top:10px">
     <button type="button" class="btn ghost" id="mel2TblBtn" style="min-height:52px"></button>
     <button type="button" class="btn amber" id="mel2Rec" style="flex:1;min-height:52px">${T("تسجيل هذه القراءة","Record this run")}</button>
     <button type="button" class="btn ghost" id="mel2Redo" style="min-height:52px;display:none">${T("مسح الكل","Clear all")}</button>
   </div>
   <p class="small lab-hint" id="mel2Hint"></p>
   <div id="mel2TblPanel" style="display:none"></div>
   <div id="mel2Data"></div>
   ${feedbackBox()}`;
  try{typesetInlineTex(stage);}catch(e){}
  const q=s=>stage.querySelector(s);
  const hint=q("#mel2Hint");
  const svg=q("#mel2Svg");
  const paintScene=()=>{
    if(svg)svg.innerHTML=mel2SceneInner(b);
    const det=melDetune(b),locked=b.power&&det<=LAB_MEL.TOL,near=b.power&&!locked&&det<=0.12;
    const rd=q("#mel2Read");
    if(rd){
      const Tv=(b.mass/1000*LAB_MEL.G).toFixed(3);
      if(!b.power)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("الهزاز مطفأ: الوتر ساكن مستقيم فلا نمط عليه أصلًا، والتسجيل مستحيل في هذه الحالة. شغّله بلمس مفتاح الطاقة على اللوحة أو جسم الهزاز نفسه.","The vibrator is off: the string rests straight, so there is no pattern on it at all, and recording is impossible in this state. Switch it on by tapping the power rocker on the panel or the body of the vibrator itself.")}</p>`;
      else if(locked)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("النمط مقفل في الرنين: حلقات كبيرة ثابتة حادة المعالم على طول الوتر المهتز. الكتلة المعلقة ","The pattern is locked in resonance: large, steady, sharply defined loops along the vibrating string. The hanging mass is ")}<b dir="ltr">${b.mass} g</b>${T(" (شدّها الاسمي "," (its nominal tension is ")}<b dir="ltr">T = ${Tv} N</b>${T(")، وعدّ الحلقات بعينك على الوتر، واقرأ الطول L عند العلامة الخضراء على شريط المسطرة المكبر، ثم سجّل: سيُختم عدد الحلقات والطول الواقفان نفسيهما.","), count the loops with your eye on the string, read the length L at the teal mark on the magnified ruler strip, then record: the standing loop count and length themselves will be stamped.")}</p>`;
      else if(near)rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("النمط يقترب من الرنين لكنه لم يقفل بعد: الحلقات تتكوّن صغيرة وتنساق ببطء. واصل تدوير قرص الشد الدقيق ببطء، أو خطوة بخطوة بوسادتيه، حتى تكبر الحلقات وتثبت وتحدّ معالمها، فعندها فقط تُحسب القراءة.","The pattern nears resonance but has not locked yet: the loops are forming small and drifting slowly. Keep turning the fine tension knob slowly, or step by step with its pads, until the loops grow large, stand steady and sharpen, for only then does a run count.")}</p>`;
      else rd.innerHTML=`<p class="small" style="text-align:center;margin:0">${T("النمط بعيد عن الرنين: اهتزاز صغير مضطرب بلا حلقات ثابتة. اسحب البكرة أو بدّل الكتلة من الرف لتقترب، ثم أدر قرص الشد الدقيق حتى يقفل النمط في حلقات كبيرة ثابتة.","The pattern is far from resonance: a small, messy vibration with no steady loops. Drag the pulley or change the mass on the rack to come closer, then turn the fine tension knob until the pattern locks into large, steady loops.")}</p>`;
    }
    const st=q("#mel2State");
    if(st){
      const ex=melExtract(b.runs);
      st.textContent=session.finished?T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.")
        :T("الهزاز ","The vibrator is ")+(b.power?T("يعمل","on"):T("مطفأ","off"))+T(". قراءاتك المحسوبة عددها ",". Your counted runs number ")+ex.gates.counted+T(" عند "," at ")+ex.gates.distinct+T(" من الشدود المختلفة، والمطلوب "," of the different tensions, and ")+LAB_MEL.NEED+T(" قراءات محسوبة عند "," counted runs at ")+LAB_MEL.NEED+T(" شدود مختلفة، ومجموع قراءاتك المسجلة "," different tensions are required, and your total recorded runs are ")+b.runs.length+T(" من أصل "," of at most ")+LAB_MEL.MAXRUNS+".";
    }
    const tb=q("#mel2TblBtn");
    if(tb)tb.textContent=T("جدول القراءات","Readings table")+" ("+b.runs.length+")";
    const rb=q("#mel2Redo");if(rb)rb.style.display=b.runs.length>0&&!session.finished?"":"none";
  };
  const paint=()=>{paintScene();paintMel2Data(session);};
  session._mel2Paint=paint;
  const snapL=v=>Math.round(v/LAB_MEL.LSTEP)*LAB_MEL.LSTEP;
  const setL=v=>{b.L=Math.max(LAB_MEL.LRANGE[0],Math.min(LAB_MEL.LRANGE[1],snapL(v)));paintScene();};
  const snapTrim=v=>Math.round(v/LAB_MEL.TRIMSTEP)*LAB_MEL.TRIMSTEP;
  const setTrim=v=>{b.trim=Math.max(-LAB_MEL.TRIM,Math.min(LAB_MEL.TRIM,snapTrim(v)));paintScene();};
  const togglePower=()=>{b.power=!b.power;paintScene();hint.textContent=b.power?T("الهزاز يعمل: اسحب البكرة إلى طول من اختيارك، وأدر قرص الشد الدقيق حتى يقفل النمط في حلقات كبيرة ثابتة، ثم عدّ الحلقات واقرأ الطول وسجّل.","The vibrator is on: drag the pulley to a length of your choice, turn the fine tension knob until the pattern locks into large, steady loops, then count the loops, read the length and record."):T("الهزاز مطفأ: الوتر ساكن ولا نمط عليه، والتسجيل مستحيل حتى تشغّله.","The vibrator is off: the string rests still with no pattern on it, and recording is impossible until you switch it on.");};
  const setMass=m=>{
    if(m===b.mass)return;
    b.mass=m;paintScene();
    hint.textContent=T("علّقت كتلة "+m+" g من الرف: شدّها الاسمي T يساوي "+(m/1000*LAB_MEL.G).toFixed(3)+" N. لكل كتلة قفلها الخاص: أعد ضبط الشد الدقيق حتى يقفل النمط من جديد قبل أن تسجّل.","You hung the "+m+" g mass from the rack: its nominal tension T is "+(m/1000*LAB_MEL.G).toFixed(3)+" N. Every mass has its own lock: trim the fine tension adjust again until the pattern locks afresh before you record.");
  };
  q("#labInstrBtn").onclick=()=>renderLabInstructions(session,true);
  q("#mel2TblBtn").onclick=()=>{b.tblOpen=!b.tblOpen;const p=q("#mel2TblPanel");if(p)p.style.display=b.tblOpen?"":"none";};
  /* Direct manipulation only: pointer handlers live on the
     persistent SVG root and hit test by coordinates through
     the letterbox aware transform, so the repaints (which
     replace only the inner content) never drop a tap. Every
     tap acts at pointerdown itself. Hit areas cover the
     whole drawing of each control: the full power rocker,
     the vibrator body, the full knob disc, each full step
     pad, each full rack cell, and the pulley together with
     its carriage, its string tangent and its hanging mass.
     A drag is tracked by its pointer id and ends only at
     pointerup or pointercancel for that same id: a move
     that reports buttons = 0 never cancels it. */
  const svgPt=e=>{
    const r=svg.getBoundingClientRect();
    const sc=Math.min(r.width/MEL2_GEO.W,r.height/MEL2_GEO.H);
    const ox=(r.width-MEL2_GEO.W*sc)/2,oy=(r.height-MEL2_GEO.H*sc)/2;
    return {x:(e.clientX-r.left-ox)/sc,y:(e.clientY-r.top-oy)/sc};
  };
  let drag=null;
  if(svg){
    svg.addEventListener("pointerdown",e=>{
      if(session.finished||drag)return;
      const p=svgPt(e);
      if(p.x>=MEL2_ROCKER.x&&p.x<=MEL2_ROCKER.x+MEL2_ROCKER.w&&p.y>=MEL2_ROCKER.y&&p.y<=MEL2_ROCKER.y+MEL2_ROCKER.h){b.sel="P";togglePower();return;}
      const dk=Math.hypot(p.x-MEL2_KNOB.cx,p.y-MEL2_KNOB.cy);
      if(dk<=MEL2_KNOB.r+10){
        /* The trim knob turns incrementally from the grab point
           (Round 5 drag audit): the same 4.712 radian sweep and
           the same trim grid, but grabbing it away from its
           pointer never snaps the trim. The pulley drag was
           relative already and only gains the release application
           in endDrag below. */
        b.sel="K";drag={id:e.pointerId,type:"knob",last:Math.atan2(p.x-MEL2_KNOB.cx,-(p.y-MEL2_KNOB.cy)),acc:0,startT:b.trim};
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        e.preventDefault();return;
      }
      for(const pd of MEL2_TPADS){
        if(p.x>=pd.x&&p.x<=pd.x+pd.w&&p.y>=MEL2_TPADS_Y&&p.y<=MEL2_TPADS_Y+MEL2_TPADS_H){b.sel="K";setTrim(b.trim+pd.s*LAB_MEL.TRIMSTEP);return;}
      }
      if(p.x>=MEL2_TWIN.x&&p.x<=MEL2_TWIN.x+MEL2_TWIN.w&&p.y>=MEL2_TWIN.y&&p.y<=MEL2_TWIN.y+MEL2_TWIN.h){b.sel="K";paintScene();return;}
      if(p.y>=MEL2_RACK.y-4&&p.y<=MEL2_RACK.y+MEL2_RACK.h+4&&p.x>=MEL2_RACK.x-4&&p.x<=MEL2_RACK.x+6*MEL2_RACK.dx){
        const i=Math.max(0,Math.min(LAB_MEL.MASSES.length-1,Math.floor((p.x-MEL2_RACK.x)/MEL2_RACK.dx)));
        b.sel="M";setMass(LAB_MEL.MASSES[i]);paintScene();return;
      }
      if(p.x>=6&&p.x<=54&&p.y>=82&&p.y<=140){b.sel="P";togglePower();return;}
      const px=mel2X(b.L);
      if(p.x>=px-26&&p.x<=px+36&&p.y>=62&&p.y<=226){
        b.sel="L";drag={id:e.pointerId,type:"L",off:mel2LofX(p.x)-b.L};
        try{svg.setPointerCapture(e.pointerId);}catch(err){}
        setL(mel2LofX(p.x)-drag.off);
        e.preventDefault();return;
      }
    });
    /* The drag math, factored out so the release point can be run
       through it at pointerup (Round 5 drag audit). */
    const applyDrag=p=>{
      if(drag.type==="knob"){
        const a=Math.atan2(p.x-MEL2_KNOB.cx,-(p.y-MEL2_KNOB.cy));
        let d=a-drag.last;
        if(d>Math.PI)d-=2*Math.PI;else if(d<-Math.PI)d+=2*Math.PI;
        drag.last=a;drag.acc+=d;
        setTrim(drag.startT+drag.acc/4.712*2*LAB_MEL.TRIM);
      }
      else setL(mel2LofX(p.x)-drag.off);
    };
    svg.addEventListener("pointermove",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      applyDrag(svgPt(e));
    });
    const endDrag=e=>{
      if(drag&&e.pointerId===drag.id){
        if(e.type==="pointerup"){const p=svgPt(e);if(p)applyDrag(p);}
        drag=null;paint();
      }
    };
    svg.addEventListener("pointerup",endDrag);
    svg.addEventListener("pointercancel",endDrag);
  }
  const sceneBox=q("#mel2Scene");
  if(sceneBox)sceneBox.addEventListener("keydown",e=>{
    if(session.finished)return;
    /* Keyboard operation, named in the instructions: the
       vertical arrows move the selection between the power
       rocker, the pulley, the fine tension knob and the
       mass rack (the selected control carries the dashed
       teal frame), the horizontal arrows move the selected
       control by one step (0.5 cm at the pulley, 0.02
       percent at the knob, the next mass at the rack), and
       Enter on the rocker toggles the power. */
    const order=["P","L","K","M"];
    let ix=order.indexOf(b.sel);if(ix<0)ix=1;
    if(e.key==="ArrowUp"||e.key==="ArrowDown"){
      e.preventDefault();
      b.sel=order[(ix+(e.key==="ArrowDown"?1:-1)+order.length)%order.length];paintScene();return;
    }
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
      e.preventDefault();
      const d=e.key==="ArrowRight"?1:-1;
      if(b.sel==="P")togglePower();
      else if(b.sel==="L")setL(b.L+d*LAB_MEL.LSTEP);
      else if(b.sel==="K")setTrim(b.trim+d*LAB_MEL.TRIMSTEP);
      else if(b.sel==="M"){
        const mi=LAB_MEL.MASSES.indexOf(b.mass);
        const ni=Math.max(0,Math.min(LAB_MEL.MASSES.length-1,mi+d));
        setMass(LAB_MEL.MASSES[ni]);paintScene();
      }
      return;
    }
    if((e.key==="Enter"||e.key===" ")&&b.sel==="P"){e.preventDefault();togglePower();}
    if((e.key==="Enter"||e.key===" ")&&b.sel==="M"){
      e.preventDefault();
      const mi=LAB_MEL.MASSES.indexOf(b.mass);
      setMass(LAB_MEL.MASSES[(mi+1)%LAB_MEL.MASSES.length]);paintScene();
    }
  });
  const record=()=>{
    if(session.finished)return;
    if(!b.power){
      hint.textContent=T("التسجيل مستحيل الآن: الهزاز مطفأ فالوتر ساكن ولا نمط عليه أصلًا. شغّل الهزاز بلمس مفتاح الطاقة على اللوحة أو جسم الهزاز أولًا، ثم اضبط الشد الدقيق حتى يقفل النمط وسجّل.","Recording is impossible now: the vibrator is off, so the string rests still and there is no pattern on it at all. Switch the vibrator on by tapping the power rocker on the panel or the body of the vibrator first, then trim the fine tension adjust until the pattern locks and record.");
      return;
    }
    if(b.runs.length>=LAB_MEL.MAXRUNS){hint.textContent=T("بلغت الحد الأقصى للقراءات: أكمل من الرسم والاستخراج أسفل مساحة العمل، أو احذف قراءة من الجدول، أو امسح الكل وابدأ من جديد.","You reached the maximum number of runs: continue from the graph and extraction below the workspace, or delete a run from the table, or clear all and start afresh.");return;}
    const nStar=melNStar(b),det=melDetune(b);
    let cause=null;
    if(det>LAB_MEL.TOL)cause="unstable";
    const run={M:b.mass,L:b.L,n:nStar,counted:!cause,cause:cause,det:det,nTrue:nStar};
    b.runs.push(run);
    if(cause==="unstable")hint.textContent=T("سجّلت القراءة "+b.runs.length+"، لكنها مستبعدة من الاستخراج: النمط غير ثابت، فالنمط الآن خارج الرنين وحلقاته صغيرة منساقة لا عدد ثابتًا لها. المطلوب: أدر قرص الشد الدقيق ببطء، أو خطوة بخطوة بوسادتيه، حتى يقفل النمط في حلقات كبيرة ثابتة حادة المعالم، وإن لم يقفل قرّب بسحب البكرة أو بتبديل الكتلة من الرف، ثم سجّل من جديد.","You recorded run "+b.runs.length+", but it is excluded from the extraction: the pattern is unstable, for the pattern now stands off resonance and its loops are small and drifting, with no fixed count. What is required: turn the fine tension knob slowly, or step by step with its pads, until the pattern locks into large, steady, sharply defined loops, and if it does not lock, come closer by dragging the pulley or changing the mass on the rack, then record afresh.");
    else hint.textContent=T("سجّلت القراءة "+b.runs.length+": كتلة "+b.mass+" g وطول "+melFmt1(b.L)+" cm وحلقات "+nStar+" كما وقفت على الوتر الآن، وهي محسوبة في الاستخراج. أكمل قراءاتك عند كتل مختلفة من الرف حتى تجمع خمس قراءات محسوبة عند خمسة شدود مختلفة.","You recorded run "+b.runs.length+": a mass of "+b.mass+" g, a length of "+melFmt1(b.L)+" cm and "+nStar+" loops, exactly as they stand on the string now, and it counts in the extraction. Continue your runs at different masses from the rack until you have gathered five counted runs at five different tensions.");
    paint();
  };
  const redo=()=>{
    if(session.finished)return;
    b.runs=[];
    hint.textContent=T("مسحت كل القراءات وبدأت من جديد: علّق كتلة من الرف، وشغّل الهزاز، واسحب البكرة إلى طول من اختيارك، وأدر قرص الشد الدقيق حتى يقفل النمط، وسجّل، وكرر عند خمس كتل مختلفة.","You cleared all the runs and started afresh: hang a mass from the rack, switch the vibrator on, drag the pulley to a length of your choice, turn the fine tension knob until the pattern locks, record, and repeat at five different masses.");
    paint();
  };
  session._mel2Redo=redo;
  q("#mel2Redo").onclick=redo;
  q("#mel2Rec").onclick=()=>{
    if(session.finished){hint.textContent=T("انتهت التجربة وحُفظت نتيجتها.","The experiment is finished and its result is saved.");return;}
    record();
  };
  paint();
}
function paintMel2Data(session){
  const stage=document.getElementById("expStage");if(!stage)return;
  const pT=stage.querySelector("#mel2TblPanel"),pD=stage.querySelector("#mel2Data");
  if(!pT||!pD)return;
  const b=session.bench;
  const ex=melExtract(b.runs);
  const causeTxt=c=>c==="unstable"?T("مستبعد: سُجّلت والنمط خارج الرنين، نمط غير ثابت حلقاته صغيرة منساقة","Excluded: recorded with the pattern off resonance, an unstable pattern whose loops are small and drifting")
    :c==="miscount"?T("مستبعد: عدد الحلقات المدوّن يختلف عن عدد حلقات النمط الفعلي، خطأ في العدّ","Excluded: the recorded loop count differs from the actual loop count of the pattern, a miscount")
    :T("محسوب","Counted");
  const g=ex.gates;
  const gateLine=T("بوابات الاستخراج: قراءات محسوبة ","Extraction gates: counted runs ")+AR(g.counted)+T(" عند "," at ")+AR(g.distinct)+T(" من الشدود المختلفة، والمطلوب "," of the different tensions, and ")+AR(g.need)+T(" قراءات عند "," runs at ")+AR(g.need)+T(" شدود مختلفة"," different tensions are required")+(ex.ok?" ✓":"")
    +(g.unstable?T("، ويوجد قراءة مستبعدة لأن نمطها غير ثابت"," , and there is a run excluded because its pattern is unstable"):"")
    +(g.miscount?T("، ويوجد قراءة مستبعدة لخطأ في عدّ حلقاتها"," , and there is a run excluded for a miscount of its loops"):"");
  /* ----- readings table (behind the table button) ----- */
  let th=`<p class="small" style="margin:8px 0 0">${T("ثوابت المنصة المعلنة: هزاز تردده ","The stated bench constants: a vibrator of frequency ")}<b dir="ltr">f = 50 Hz</b>${T(" مكتوب على بطاقته، وعجلة جاذبية "," on its label, a gravitational acceleration of ")}<b dir="ltr">g = 9.81 m/s²</b>${T("، ومسطرة منصة خطوتها "," , a bench ruler of step ")}<b dir="ltr">0.5 cm</b>${T("، وضبط شد دقيق مداه "," , a fine tension adjust of range ")}<b dir="ltr">±0.8%</b>${T(" من الشد بخطوات "," of the tension in steps of ")}<b dir="ltr">0.02%</b>${T("، وتسامح ثبات معلن "," , and a stated steadiness tolerance of ")}<b dir="ltr">0.015</b>${T(" حلقة. كثافة الوتر الطولية مخفية حتى الاستخراج. القراءة المحسوبة هي ما سُجّل والهزاز يعمل والنمط مقفل في حدود التسامح، وكل صف يختم الكتلة والطول وعدد الحلقات كما وقفت لحظة التسجيل، والمطلوب 5 قراءات محسوبة عند 5 شدود مختلفة. كل القيم في الجدول من قراءاتك أنت."," of a loop. The linear density of the string is hidden until the extraction. A run counts when it was recorded with the vibrator on and the pattern locked within the tolerance, every row stamps the mass, the length and the loop count exactly as they stood at the moment of recording, and 5 counted runs at 5 different tensions are required. Every value in the table comes from your own readings.")}</p>`;
  if(b.runs.length){
    th+=`<table class="tt"><thead><tr><th>${T("القراءة","Run")}</th><th>${T("الكتلة M (g)","Mass M (g)")}</th><th>${T("الشد T (N)","Tension T (N)")}</th><th>${T("الحلقات n","Loops n")}</th><th>${T("الطول L (cm)","Length L (cm)")}</th><th>${T("السرعة v (m/s)","Speed v (m/s)")}</th><th>${T("مربع السرعة v²","Speed squared v²")}</th><th>${T("الحالة","Status")}</th><th></th></tr></thead><tbody>${b.runs.map((r,i)=>{
      const Tv=r.M/1000*LAB_MEL.G, vv=LAB_MEL.F*2*(r.L/100)/r.n;
      return `<tr><td dir="ltr">${i+1}</td><td dir="ltr">${r.M}</td><td dir="ltr">${Tv.toFixed(3)}</td><td dir="ltr">${r.n}</td><td dir="ltr">${melFmt1(r.L)}</td><td dir="ltr">${r.counted?melFmt2(vv):"·"}</td><td dir="ltr">${r.counted?melFmt2(vv*vv):"·"}</td><td>${r.counted?T("محسوب","Counted"):causeTxt(r.cause)}</td><td>${!session.finished?`<button type="button" class="btn ghost sm" data-delmel2="${i}">${T("حذف","Delete")}</button>`:""}</td></tr>`;}).join("")}</tbody></table>`;
  }else{
    th+=`<p class="small" style="margin:10px 0 0">${T("لا قراءات بعد: علّق كتلة من رف الكتل، وشغّل الهزاز، واسحب البكرة إلى طول من اختيارك، وأدر قرص الشد الدقيق حتى يقفل النمط في حلقات كبيرة ثابتة، وسجّل، وكرر عند خمس كتل مختلفة.","No runs yet: hang a mass from the mass rack, switch the vibrator on, drag the pulley to a length of your choice, turn the fine tension knob until the pattern locks into large, steady loops, record, and repeat at five different masses.")}</p>`;
  }
  th+=`<p class="small" style="margin:8px 0 0">${gateLine}</p>`;
  pT.innerHTML=th;
  pT.querySelectorAll("button[data-delmel2]").forEach(bt=>bt.onclick=()=>{b.runs.splice(+bt.dataset.delmel2,1);if(session._mel2Paint)session._mel2Paint();});
  /* ----- graph and extraction (below the workspace) ----- */
  let out=`<h3 style="margin:14px 0 4px">${T("الرسم والاستخراج: الكثافة الطولية هي مقلوب ميل خط مربع السرعة ضد الشد","Graph and extraction: the linear density is the reciprocal of the slope of the line of speed squared against tension")}</h3>`;
  if(ex.pts&&ex.pts.length>=1){
    const fit=ex.ok?{slope:ex.slope,inter:0}:null;
    out+=labPlot12(ex.pts.map(p=>({x:p.T,y:p.v2})),{prefix:"mel2G",aria:T("رسم مربع السرعة ضد الشد من قراءاتك","Graph of the speed squared against the tension from your readings"),xTitle:T("الشد T (N)","Tension T (N)"),yTitle:T("مربع السرعة v² (m²/s²)","Speed squared v² (m²/s²)"),fit:fit,xFmt:v=>v.toFixed(2),yFmt:v=>v.toFixed(0)});
    out+=`<p class="small" style="margin:6px 0 0">${T("كل نقطة قراءة محسوبة من قراءاتك أنت: إحداثيها الأفقي شدّها من كتلتها التي علّقتها، وإحداثيها الرأسي مربع سرعتها من تردد الهزاز وطولك وعدد حلقات نمطها المقفل، والخط هو خط القانون المار بالأصل لأن السرعة تصفر مع الشد، وميله هو مقلوب الكثافة الطولية نفسه.","Every point is a counted run from your own readings: its horizontal coordinate is its tension, from the mass you hung, and its vertical coordinate is the square of its speed, from the frequency of the vibrator, your length and the loop count of its locked pattern, and the line is the line of the law through the origin, because the speed vanishes with the tension, and its slope is the reciprocal of the linear density itself.")}</p>`;
  }
  if(!ex.ok){
    out+=`<p class="small" style="margin:8px 0 0">${T("الاستخراج يفتح بعد 5 قراءات محسوبة عند 5 شدود مختلفة: قراءاتك المحسوبة الآن ","The extraction opens after 5 counted runs at 5 different tensions: your counted runs now are ")}${AR(g.counted)}${T(" عند "," at ")}${AR(g.distinct)}${T(" من الشدود. أكمل صيد الرنين والهزاز يعمل، قفلًا للنمط بقرص الشد الدقيق ووسادتي خطوته."," of the tensions. Complete your resonance hunt with the vibrator on, locking the pattern with the fine tension knob and its two step pads.")}</p>`;
    if(g.unstable){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قراءة مستبعدة، وسبب الاستبعاد محدد ومعلن: سُجّلت والنمط خارج الرنين فهو نمط غير ثابت. خارج الرنين لا يسع الطول المهتز عددًا صحيحًا من أنصاف الأطوال الموجية، فلا تقف حلقات ثابتة أصلًا: الاهتزاز صغير مضطرب وعدّ حلقاته أي عدد كان لا يعطي طولًا موجيًا معرّفًا، وإدخاله في الخط يزيح نقطة كاملة عن قانون v تربيع تساوي T على μ فيفسد الميل. المطلوب بالضبط: لا تسجّل إلا والنمط مقفل في حلقات كبيرة ثابتة حادة المعالم داخل تسامح الثبات المعلن، بتدوير قرص الشد الدقيق ببطء حتى يقف النمط، ثم سجّل.","The honesty gate: your table holds an excluded run, and the cause of the exclusion is specific and stated: it was recorded with the pattern off resonance, so it is an unstable pattern. Off resonance the vibrating length does not hold a whole number of half wavelengths, so no steady loops stand at all: the vibration is small and messy, and counting its loops as any number gives no defined wavelength, and entering it in the line displaces a whole point from the law v squared equals T over mu and corrupts the slope. Exactly what is required: record only with the pattern locked into large, steady, sharply defined loops within the stated steadiness tolerance, turning the fine tension knob slowly until the pattern stands, then record.")}</p>`;
    }
    if(g.miscount){
      out+=`<p class="small" style="margin:8px 0 0">${T("بوابة الصدق: يوجد في جدولك قراءة قديمة مستبعدة لخطأ في العدّ من منصة سابقة: عدد حلقاتها المدوّن اختلف عن عدد حلقات نمطها الفعلي. في هذه المنصة يُختم عدد الحلقات من النمط الواقف نفسه فلا يدخل خطأ عدّ في أي صف جديد.","The honesty gate: your table holds an older run excluded for a miscount by a previous bench: its recorded loop count differed from the actual loop count of its pattern. On this bench the loop count is stamped from the standing pattern itself, so no counting error enters any new row.")}</p>`;
    }
    pD.innerHTML=out;return;
  }
  let rows="";
  ex.pts.forEach((p,pi)=>{
    rows+=`<div class="lab-xrow"><span>${T("النقطة ","Point ")}${AR(pi+1)}${T(": كتلة "," : a mass of ")}${p.M} g${T(" وطول "," and a length of ")}${melFmt1(p.L)} cm${T(" وحلقات "," and ")}${p.n}${T("، فالسرعة "," loops, so the speed is ")}${melFmt2(p.v)} m/s${T(" ومربعها "," and its square is ")}${melFmt2(p.v2)}</span><b dir="ltr">T·v² = ${melFmt2(p.T*p.v2)}, T² = ${(p.T*p.T).toFixed(4)}</b></div>`;
  });
  const errPct=ex.err;
  const score=Math.max(0,Math.min(100,Math.round(100-8*errPct)));
  out+=`<div class="lab-extract">
   ${rows}
   <div class="lab-xrow"><span>${T("مجموعا حواصل الضرب ومربعات الشد عبر نقاطك كلها","The sums of the products and of the squares of the tensions across all your points")}</span><b dir="ltr">Σ(T·v²) = ${melFmt2(ex.sTv)}, Σ(T²) = ${ex.sTT.toFixed(4)}</b></div>
   <div class="lab-xrow"><span>${T("ميل الخط المار بالأصل الملائم لنقاطك، وهو مقلوب الكثافة الطولية لأن القانون v تربيع يساوي T على μ","The slope of the line through the origin fitted to your points, which is the reciprocal of the linear density, because the law is v squared equals T over mu")}</span><b dir="ltr">slope = ${melFmt2(ex.sTv)} / ${ex.sTT.toFixed(4)} = ${melFmt2(ex.slope)}</b></div>
   <div class="lab-xrow"><span>${T("فحص مستقل: الميل من نقطتي الشد الأصغر والأكبر وحدهما، وكثافته","An independent cross-check: the slope from the lowest and highest tension points alone, and its density")}</span><b dir="ltr">slope check = ${melFmt2(ex.cross)}, μ check = ${ex.muCross.toFixed(4)} g/m</b></div>
   <div class="lab-xrow"><span>${T("الكثافة الطولية المستخرجة: مقلوب الميل","The extracted linear density: the reciprocal of the slope")}</span><b dir="ltr">μ = 1 / ${melFmt2(ex.slope)} = ${ex.mu.toFixed(4)} g/m</b></div>
   <div class="lab-xrow"><span>${T("القيمة المقبولة لكثافة هذا الوتر، ونسبة خطأ كثافتك المستخرجة عنها","The accepted value of the density of this string, and the percentage error of your extracted density against it")}</span><b dir="ltr">μ accepted = 0.60 g/m, error = ${ex.err.toFixed(2)}%</b></div>
  </div>`;
  out+=`<button class="btn primary block" id="mel2Finish" style="margin-top:12px;min-height:52px" ${session.finished?"disabled":""}>${T("إنهاء التجربة وحفظ النتيجة","Finish the experiment and save my result")}</button>`;
  pD.innerHTML=out;
  const fb=pD.querySelector("#mel2Finish");
  if(fb)fb.onclick=()=>{
    if(session.finished)return;
    session.finished=true;fb.disabled=true;
    try{const rows90=ex.pts.map(p=>[p.M,+p.T.toFixed(3),p.n,p.L,+p.v.toFixed(2),+p.v2.toFixed(2)]);window.LAB_REPORT={n:90,rows:rows90,cols:{M:["الكتلة M (g)","Mass M (g)"],T:["الشد T (N)","Tension T (N)"],n:["الحلقات n","Loops n"],L:["الطول L (cm)","Length L (cm)"],v:["السرعة v (m/s)","Speed v (m/s)"],v2:["مربع السرعة v²","Speed squared v²"]},meta:{runs:ex.gates.counted,slope:+ex.slope.toFixed(2),muCross:+ex.muCross.toFixed(4),muExt:+ex.mu.toFixed(4),muAcc:LAB_MEL.MU_G},graph:{pts:ex.pts.map(p=>[p.T,+p.v2.toFixed(2)])},result:{sym:"μ",value:+ex.mu.toFixed(4),unit:"g/m",accepted:LAB_MEL.MU_G,errPct:errPct}};}catch(e){}
    const explain=T(
      "قست الكثافة الطولية لوتر من موجاته الموقوفة بطريقة ميلدي: علّقت كتلًا من رف معلّم بلمسها فاختلف الشد من قراءة إلى قراءة، وشغّلت هزازًا تردده المعلن 50 Hz من مفتاحه المرسوم، وسحبت البكرة بيدك إلى أطوال قرأتها بعينك على مسطرة المنصة المكبرة، وأدرت قرص الشد الدقيق حتى قفل النمط في حلقات كبيرة ثابتة، فخُتمت كل قراءة بكتلتها وطولها وعدد حلقات نمطها كما وقفت، وبنيت جدول الشد T والسرعة v من قراءاتك أنت. رسمت مربع السرعة ضد الشد فجاءت نقاطك على خط يمر بالأصل ميله "+melFmt2(ex.slope)+" وهو مقلوب الكثافة، فخرجت كثافتك المستخرجة "+ex.mu.toFixed(4)+" g/m، ضد القيمة المقبولة 0.60 g/m بنسبة خطأ "+ex.err.toFixed(2)+" بالمئة، وأكّد فحص النقطتين الأقصيين كثافة قريبة "+ex.muCross.toFixed(4)+" g/m. الدرس: سرعة الموجة على وتر مشدود يحكمها الشد والكثافة وحدهما، والحلقة الواحدة نصف طول موجي، وبميل خط من عدة شدود رنانة تُقاس كثافة وتر لا تراها العين بدقة تفوق أي قراءة مفردة بمراحل.",
      "You measured the linear density of a string from its standing waves by Melde's method: you hung masses from a labelled rack by tapping them, so the tension differed from run to run, switched on a vibrator of stated frequency 50 Hz at its drawn rocker, dragged the pulley by hand to lengths you read with your eye on the magnified bench ruler, and turned the fine tension knob until the pattern locked into large, steady loops, so every run was stamped with its mass, its length and the loop count of its pattern exactly as they stood, building your table of the tension T and the speed v from your own readings. You plotted the speed squared against the tension and your points fell on a line through the origin whose slope is "+melFmt2(ex.slope)+", the reciprocal of the density, giving your extracted density of "+ex.mu.toFixed(4)+" g/m, against the accepted value of 0.60 g/m, with an error of "+ex.err.toFixed(2)+" percent, and the cross-check from the two extreme points confirmed a close density of "+ex.muCross.toFixed(4)+" g/m. The lesson: the speed of a wave on a stretched string is governed by the tension and the density alone, one loop is half a wavelength, and from the slope of a line through several resonant tensions the density of a string the eye cannot see is measured with an accuracy far beyond any single reading.");
    completeExp(session.exp,score,explain);
    if(session._mel2Paint)session._mel2Paint();
  };
}

/* ---------- W3 descriptor: Exp 90 ---------- */
Object.assign(LAB_DEFS,{
  90:{
    n:90,kind:"bench",
    formula:"v^{2} = \\dfrac{T}{\\mu} \\qquad \\lambda = \\dfrac{2L}{n} \\qquad \\mu = \\dfrac{1}{slope} \\qquad slope = \\dfrac{\\sum T\\, v^{2}}{\\sum T^{2}}",
    init(session){
      session.bench={power:false,mass:100,L:120,trim:0,runs:[],tblOpen:false,sel:"L"};
    },
    instructions:{
      ar:{
        aim:"قياس الكثافة الطولية لوتر من موجاته الموقوفة بطريقة ميلدي: وتر أفقي يبدأ من هزاز كهربائي يعمل بتردد التيار المتردد f يساوي 50 Hz مكتوبًا على بطاقة الهزاز، ويمر فوق بكرة منزلقة على المنصة إلى كتلة معلقة M تختارها بلمسها على رف الكتل المعلّمة في لوحة التحكم، فوزنها يضبط الشد T يساوي M في g. عند الشدود الرنانة يستقر الوتر في n من الحلقات المتساوية على طوله المهتز L الذي تقرؤه على مسطرة المنصة، وكل حلقة نصف طول موجي فتكون λ تساوي 2L على n، وسرعة الموجة v تساوي f في λ، ويربط القانون مربع السرعة بالشد والكثافة الطولية: v تربيع تساوي T على μ، وكثافة الوتر المقبولة 0.60 g/m تبقى مخفية عنك حتى الاستخراج. تطارد الرنين بتدوير قرص الشد الدقيق على اللوحة حتى يقفل النمط في حلقات كبيرة ثابتة حادة، وتعدّ الحلقات بعينك وتقرأ الطول بعينك وتسجل، لخمس قراءات على الأقل عند خمسة شدود مختلفة، ثم ترسم v تربيع ضد T فيخرج خط مستقيم يمر بالأصل ميله مقلوب الكثافة، فتستخرج μ من مقلوب الميل وتقارنها بالمقبول 0.60 g/m.",
        idea:"الفكرة أن الهزاز يفرض تردده على طرف الوتر، فتسري موجة مستعرضة على الوتر بسرعة يحكمها الشد والكثافة وحدها: v تساوي الجذر التربيعي لنسبة T إلى μ، فكلما اشتد الوتر أسرعت الموجة، وكلما ثقل الوتر لكل متر أبطأت. تنعكس الموجة عند البكرة وعند طرف الهزاز، فتتراكب الموجة الذاهبة والمنعكسة في موجة موقوفة: نقاط لا تتحرك أبدًا هي العقد، ونقاط تهتز بأقصى سعة هي البطون، وبين كل عقدتين متتاليتين حلقة طولها نصف الطول الموجي بالضبط. لكن الحلقات الكبيرة الثابتة لا تظهر إلا حين يسع الطول المهتز عددًا صحيحًا من أنصاف الأطوال الموجية، أي حين يكون 2Lf في جذر (μ على T) عددًا صحيحًا؛ لهذا لا يقفل النمط إلا عند شدود متقطعة بعينها: شدّ يجعل هذا العدد كسريًا يرسم اهتزازًا صغيرًا مضطربًا مهما انتظرت. وقياس عدة شدود رنانة ورسم مربع السرعة ضد الشد يحوّل الكثافة الخفية إلى ميل خط واحد يقسم خطأ قراءة نصف سنتيمتر على مدى الشدود كلها.",
        steps:[
          "علّق كتلة بلمس خليتها على رف الكتل المرسوم في لوحة التحكم أسفل المشهد (25 و50 و75 و100 و150 و200 g): اقرأ قيمة الكتلة من بطاقتها على الخلية وعلى الكتلة المعلقة في المشهد، فالشد الذي ستحسب به هو وزنها T يساوي M في g، والخلية المعلّقة تحمل إطار الرف النحاسي.",
          "شغّل الهزاز بلمس مفتاح الطاقة المرسوم على لوحة التحكم (أو بلمس جسم الهزاز نفسه في المشهد) حتى يصير «تعمل»، فبلا طاقة الوتر ساكن مستقيم ولا نمط أصلًا والتسجيل مستحيل.",
          "اضبط طول الوتر المهتز L بسحب البكرة نفسها في المشهد بيدك يمينًا ويسارًا (اسحبها من جسمها أو عربتها أو كتلتها المعلقة): تنزلق على شبكة مسطرة المنصة بخطوات 0.5 cm، والطول يُقرأ بعينك من مسطرة المنصة تحت الوتر ومن شريطها المكبر أسفلها عند العلامة الخضراء، ولا يظهر رقميًا في أي مكان، والطول الواقف عند التسجيل هو ما سيُختم على قراءتك.",
          "طارد الرنين بقرص الشد الدقيق على اللوحة: اسحبه دائريًا حول مركزه ببطء ذهابًا وإيابًا، أو دقّق خطوة بخطوة بوسادتي الخطوة المرسومتين بجانب نافذة الضبط (كل لمسة خطوة واحدة 0.02٪ من الشد تُطبق لحظة اللمس، وقيمة الضبط الحالية تقرؤها من نافذة الضبط الدقيق المضيئة على اللوحة)، وراقب النمط على الوتر: بعيدًا عن الرنين الاهتزاز صغير مضطرب، وبالاقتراب تتكوّن حلقات صغيرة تنساق، وعند القفل تقف حلقات كبيرة ثابتة حادة المعالم بعقد ساكنة بينها. إن لم يقفل النمط بمدى القرص كله (±0.8٪ من الشد)، قرّب أكثر بسحب البكرة خطوة أو بتبديل الكتلة من الرف ثم أعد الضبط الدقيق.",
          "عند القفل عدّ الحلقات n بعينك على الوتر: كل حلقة بين عقدتين متتاليتين والعقد مرسومة نقاطًا ساكنة على الوتر، وتأكد من طولك على الشريط المكبر. لا خانات كتابة في هذه المنصة: زر التسجيل يختم الكتلة والطول وعدد حلقات النمط الواقفة نفسها كما تقف لحظة الضغط.",
          "اضغط زر «تسجيل هذه القراءة»: تُحسب القراءة إن كان النمط مقفلًا في حدود تسامح الثبات المعلن 0.015 حلقة، أو تُستبعد بسبب معلن إن سجّلت والنمط خارج الرنين فيُسمّى نمطًا غير ثابت، وبإطفاء الهزاز لا نمط أصلًا فلا تسجيل ممكن.",
          "كرر عند خمس كتل مختلفة على الأقل من الرف فتختلف الشدود وتختلف أعداد الحلقات، وافتح جدول قراءاتك بزر الجدول داخل مساحة العمل لمراجعة صفوفك وحذف أي صف، ثم انزل إلى الرسم والاستخراج أسفل مساحة العمل واقرأ خطواته بأرقامك: سرعة كل قراءة من f في 2L على n، ونقاط v تربيع ضد T، ومجموعا حواصل الضرب والمربعات، والميل، والكثافة المستخرجة من مقلوبه، وفحص الميل المستقل من نقطتي الشد الأقصيين، ومقارنة كثافتك بالقيمة المقبولة التي تُكشف هناك، ثم اضغط زر «إنهاء التجربة وحفظ النتيجة». وبلوحة المفاتيح: ركّز على مساحة العمل، فالأسهم الرأسية تنقّل الاختيار بين مفتاح الطاقة والبكرة وقرص الشد الدقيق ورف الكتل (المختار يحمل إطارًا أخضر متقطعًا)، والأسهم الأفقية تحرّك المختار خطوة واحدة (0.5 cm للبكرة، 0.02٪ للقرص، الكتلة التالية أو السابقة للرف، وتبديل الطاقة عند المفتاح)، وEnter على المفتاح يبدّل الطاقة وعلى الرف يعلّق الكتلة التالية."
        ],
        extract:"من أرقامك أنت: لكل قراءة محسوبة تحسب المنصة الشد T من كتلتها التي علّقتها (T يساوي M في g)، والسرعة v من تردد الهزاز المعلن وطولك وعدد حلقات النمط المقفل الذي خُتم معها (v تساوي f في 2L على n)، ثم ترسم نقاط v تربيع ضد T. والخط الذي يفرضه القانون يمر بالأصل حتمًا لأن السرعة تصفر مع الشد، وميله هو مقلوب الكثافة الطولية 1 على μ، فالاستخراج يلائم هذا الخط بنقاطك: الميل يساوي مجموع حواصل ضرب T في v تربيع مقسومًا على مجموع مربعات T عبر نقاطك، والكثافة المستخرجة هي مقلوب هذا الميل بوحدة g/m، وتُقارن بالقيمة المقبولة 0.60 g/m. وكفحص مستقل يعرض الاستخراج أيضًا الميل من نقطتي الشد الأصغر والأكبر وحدهما وكثافته. والبوابات معلنة وصادقة: قراءة سُجّلت والنمط خارج الرنين لا تُحسب، لأن حلقاتها غير ثابتة فلا عدد حلقات صادقًا لها ولا طول موجي معرّفًا، وتسمّيها البوابة نمطًا غير ثابت؛ ولا استخراج قبل 5 قراءات محسوبة عند 5 شدود مختلفة.",
        watch:"أخطاء شائعة: التسجيل والنمط صغير مضطرب لم يقفل بعد، فالحلقات المنساقة لا عدد ثابتًا لها وتُستبعد القراءة نمطًا غير ثابت. والتسجيل من غير إعادة ضبط الشد الدقيق بعد تبديل الكتلة أو تحريك البكرة، فكل شد وطول له قفله الخاص على القرص. والظن أن الكتلة الأكبر تعطي حلقات أكثر، والحقيقة عكسها: الشد الأكبر يرفع السرعة فيطيل الطول الموجي فيقل عدد الحلقات على الطول نفسه. وقراءة الطول من صفر غير طرف الهزاز: الطول المهتز يبدأ من طرف الهزاز وينتهي عند نقطة تماس البكرة كما ترسمها العلامة الخضراء على الشريط المكبر. والظن أن خط الرسم قد يقطع محور السرعة عند قيمة موجبة، والحقيقة أنه يمر بالأصل حتمًا لأن v تربيع تصفر مع الشد، وأي إزاحة في خطك دليل خطأ ثابت في قراءاتك. ونسيان أن وسادتي الخطوة تحرّكان قرص الشد الدقيق وحده: إن أردت تحريك البكرة اسحبها هي نفسها. وحذف قراءات من الجدول حتى تسقط بوابة الاستخراج بعد اكتمالها."
      },
      en:{
        aim:"To measure the linear density of a string from its standing waves by Melde's method: a horizontal string starts at an electric vibrator working at the mains frequency f equal to 50 Hz, stated on the label of the vibrator, and passes over a pulley sliding along the bench to a hanging mass M that you choose by tapping it on the labelled mass rack of the control panel, whose weight sets the tension T equal to M times g. At the resonant tensions the string settles into n equal loops over its vibrating length L, which you read on the bench ruler, and each loop is half a wavelength, so lambda equals 2L over n, the wave speed v equals f times lambda, and the law links the square of the speed to the tension and the linear density: v squared equals T over mu, with the accepted density of the string, 0.60 g/m, hidden from you until the extraction. You hunt the resonance by turning the fine tension knob on the panel until the pattern locks into large, steady, sharply defined loops, count the loops with your eye, read the length with your eye and record, for at least five runs at five different tensions, then plot v squared against T, obtaining a straight line through the origin whose slope is the reciprocal of the density, extract mu as 1 over the slope, and compare it with the accepted 0.60 g/m.",
        idea:"The idea is that the vibrator imposes its frequency on the end of the string, and a transverse wave travels along the string at a speed governed by the tension and the density alone: v equals the square root of T over mu, so the tighter the string the faster the wave, and the heavier the string per metre the slower it is. The wave reflects at the pulley and at the end of the vibrator, and the going and reflected waves superpose into a standing wave: points that never move, the nodes, and points that swing with the greatest amplitude, the antinodes, with a loop between each two consecutive nodes whose length is exactly half a wavelength. But the large, steady loops appear only when the vibrating length holds a whole number of half wavelengths, that is when 2 L f times the square root of mu over T is a whole number; that is why the pattern locks only at discrete tensions of their own: a tension that makes this number fractional draws a small, messy vibration however long you wait. Measuring several resonant tensions and plotting the square of the speed against the tension turns the hidden density into the slope of a single line, dividing the error of one half centimetre reading over the span of all the tensions.",
        steps:[
          "Hang a mass by tapping its cell on the mass rack drawn on the control panel below the scene (25, 50, 75, 100, 150 and 200 g): read the value of the mass from its label on the cell and on the hanging mass in the scene, for the tension you will compute with is its weight, T equal to M times g, and the hung cell carries the rack's amber frame.",
          "Switch the vibrator on by tapping the power rocker drawn on the control panel (or by tapping the body of the vibrator itself in the scene) until it reads ON, for with no power the string rests straight, there is no pattern at all, and recording is impossible.",
          "Set the vibrating length L by dragging the pulley itself in the scene by hand, left and right (drag it by its body, its carriage or its hanging mass): it slides on the grid of the bench ruler in 0.5 cm steps, and the length is read with your eye from the bench ruler under the string and from its magnified strip below it at the teal mark, and it is shown digitally nowhere, and the length standing at the moment of recording is what will be stamped on your run.",
          "Hunt the resonance with the fine tension knob on the panel: drag it round its centre slowly back and forth, or fine-step it with the two step pads drawn beside the adjust window (each tap is one step of 0.02 percent of the tension, applied at the moment of the tap, and the present adjust value is read from the lit fine adjust window on the panel), watching the pattern on the string: far from resonance the vibration is small and messy, on approach small loops form and drift, and at the lock large, steady, sharply defined loops stand with still nodes between them. If the pattern does not lock over the whole range of the knob (plus or minus 0.8 percent of the tension), come closer by moving the pulley a step or by changing the mass on the rack, then trim again.",
          "At the lock, count the loops n with your eye on the string: each loop lies between two consecutive nodes and the nodes are drawn as still dots on the string, and check your length on the magnified strip. There are no typing boxes on this bench: the record button stamps the fitted mass, the standing length and the loop count of the standing pattern themselves, exactly as they stand at the moment of the press.",
          "Press the record this run button: the run is counted if the pattern is locked within the stated steadiness tolerance of 0.015 of a loop, or excluded with a stated cause if you recorded with the pattern off resonance, which is named an unstable pattern, and with the vibrator off there is no pattern at all, so recording is impossible.",
          "Repeat at at least five different masses from the rack, so the tensions differ and the loop counts differ, and open your readings table with the table button inside the workspace to review your rows and delete any row, then go down to the graph and extraction below the workspace and read its steps with your numbers: the speed of each run from f times 2L over n, the points of v squared against T, the two sums of products and squares, the slope, the extracted density from its reciprocal, the independent cross-check slope from the two extreme tension points, and the comparison of your density with the accepted value, revealed there, then press the finish the experiment and save my result button. On the keyboard: focus the workspace, the vertical arrows move the selection between the power rocker, the pulley, the fine tension knob and the mass rack (the selected control carries a dashed teal frame), the horizontal arrows move the selected control by one step (0.5 cm at the pulley, 0.02 percent at the knob, the next or previous mass at the rack, and a power toggle at the rocker), and Enter on the rocker toggles the power and on the rack hangs the next mass."
        ],
        extract:"From your own numbers: for each counted run the bench computes the tension T from the mass you hung (T equals M times g) and the speed v from the stated frequency of the vibrator, your length and the loop count of the locked pattern stamped with it (v equals f times 2L over n), then plots your points of v squared against T. The line the law imposes must pass through the origin, because the speed vanishes with the tension, and its slope is the reciprocal of the linear density, 1 over mu, so the extraction fits this line to your points: the slope equals the sum of the products of T times v squared divided by the sum of the squares of T across your points, and the extracted density is the reciprocal of this slope in g/m, compared with the accepted value of 0.60 g/m. As an independent cross-check the extraction also shows the slope from the lowest and highest tension points alone, and its density. The gates are stated and honest: a run recorded with the pattern off resonance does not count, because its loops are not steady, so it has no honest loop count and no defined wavelength, and the gate names it an unstable pattern; and there is no extraction before 5 counted runs at 5 different tensions.",
        watch:"Common mistakes: recording while the pattern is small and messy and has not locked yet, for drifting loops have no fixed count and the run is excluded as an unstable pattern. Recording without trimming the fine tension adjust again after changing the mass or moving the pulley, for every tension and length has its own lock on the knob. Thinking the larger mass gives more loops, when the truth is the opposite: the larger tension raises the speed, lengthens the wavelength and reduces the number of loops on the same length. Reading the length from a zero other than the tip of the vibrator: the vibrating length starts at the tip of the vibrator and ends at the tangent point of the pulley, as the teal mark draws it on the magnified strip. Thinking the graph line may cut the speed axis at a positive value, when in truth it must pass through the origin, because v squared vanishes with the tension, and any offset in your line is evidence of a fixed error in your readings. Forgetting that the two step pads move the fine tension knob alone: to move the pulley, drag the pulley itself. And deleting runs from the table until the extraction gate falls after it was complete."
      }
    }
  }
});
LAB_BENCH_BUILDERS[90]=buildMel2Bench;
