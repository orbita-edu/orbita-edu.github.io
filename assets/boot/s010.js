
"use strict";
/* ---- DIGITAL LAB (#30) ---- */
function startDigital(exp){
  const gates={AND:(a,b)=>a&b,OR:(a,b)=>a|b,XOR:(a,b)=>a^b,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b),NOT:(a)=>1-a};
  let inp={A:0,B:0,C:0},G1={t:"AND",i1:"A",i2:"B"},G2={t:"OR",i1:"X",i2:"C"};
  let challenge=null; // {rounds,correct,target:{A,B,C}}
  const inpOpts=(sel,extra)=>["A","B","C"].concat(extra?["X"]:[]).map(o=>`<option ${o===sel?"selected":""}>${o}</option>`).join("");
  const gateOpts=sel=>Object.keys(gates).map(g=>`<option ${g===sel?"selected":""}>${g}</option>`).join("");
  $("#expStage").innerHTML=`
   <p class="small">${T("بدّل المداخل، واختار بوابات ومداخل كل بوابة — جدول الحقيقة والمعادلة بيتبنوا لحظيًا قدامك. البوابة الأولى مخرجها X، والتانية بتاخد X كمان كمدخل ممكن.","Toggle the inputs, and choose each gate's type and inputs — the truth table and the equation build live in front of you. The first gate's output is X, and the second can also take X as an input.")}</p>
   <div class="ctlrow" style="margin-bottom:6px">
     ${["A","B","C"].map(k=>`<button class="switch" data-inp="${k}">${k} <b></b> <span>0</span></button>`).join("")}
   </div>
   <div class="card" style="box-shadow:none;margin:8px 0">
     <b>${T("البوابة ١ → X","Gate 1 → X")}</b>
     <div class="ctlrow"><select id="g1t">${gateOpts("AND")}</select><select id="g1i1">${inpOpts("A")}</select><select id="g1i2">${inpOpts("B")}</select>
     <span>${T("المخرج X:","Output X:")} <span class="led" id="ledX"></span> <b id="valX">0</b></span></div>
     <b>${T("البوابة ٢ → Y (الناتج النهائي)","Gate 2 → Y (final output)")}</b>
     <div class="ctlrow"><select id="g2t">${gateOpts("OR")}</select><select id="g2i1">${inpOpts("X",1)}</select><select id="g2i2">${inpOpts("C",1)}</select>
     <span>${T("المخرج Y:","Output Y:")} <span class="led" id="ledY"></span> <b id="valY">0</b></span></div>
     <p style="margin:8px 0 0"><b>${T("المعادلة البوليانية:","Boolean equation:")}</b> <span id="eqn" class="kbd"></span></p>
     <div class="ctlrow" style="margin-top:8px">
       <button class="gatebtn" id="presetHA">${T("تطبيق جاهز: النصف جامِع (Half Adder)","Ready application: the half adder")}</button>
       <button class="gatebtn" id="presetMaj">${T("تطبيق: كاشف الأغلبية","Application: the majority detector")}</button>
     </div>
     <p class="small" id="presetNote" style="margin:6px 0 0"></p>
   </div>
   <div class="card" style="box-shadow:none">
     <b>${T("الـEncoder (المشفّر):","The encoder:")}</b> <span class="small">${T("بيحوّل الخط النشط الوحيد لرقم ثنائي — جرّب:","It converts the single active line into a binary number — try it:")}</span>
     <div class="ctlrow" style="margin-top:6px">${[0,1,2,3].map(i=>`<button class="gatebtn" data-enc="${i}">D${i}</button>`).join("")}
     <span>${T("الخرج الثنائي:","Binary output:")} <b id="encOut" class="kbd">00</b></span></div>
   </div>
   <h3>${T("جدول الحقيقة — بيتبني لحظيًا","Truth table — built live")}</h3>
   <div style="overflow-x:auto"><table class="tt"><thead><tr><th>A</th><th>B</th><th>C</th><th>X</th><th>Y</th></tr></thead><tbody id="ttBody"></tbody></table></div>
   <div class="card" style="box-shadow:none;margin-top:12px">
     <b>${T("تحدي التوقع:","Prediction challenge:")}</b> <span class="small">${T("هنظبط مداخل عشوائية ونخبي الناتج — توقّع Y قبل الكشف. 3 جولات.","We set random inputs and hide the output — predict Y before the reveal. 3 rounds.")}</span>
     <div class="ctlrow" style="margin-top:8px">
       <button class="btn primary sm" id="chStart">${T("ابدأ التحدي","Start the challenge")}</button>
       <button class="btn sm" id="ch0" style="display:none">${T("أتوقع Y = 0","I predict Y = 0")}</button>
       <button class="btn sm" id="ch1" style="display:none">${T("أتوقع Y = 1","I predict Y = 1")}</button>
       <span id="chStat" class="small"></span>
     </div>
   </div>${feedbackBox()}`;
  function val(name,vals){return name==="X"?vals.X:vals[name];}
  function evalC(vals){
    const X=gates[G1.t](val(G1.i1,vals),val(G1.i2,vals));
    const all=Object.assign({},vals,{X});
    const Y=gates[G2.t](val(G2.i1,all),val(G2.i2,all));
    return {X,Y};
  }
  function sym(t,a,b){return t==="NOT"?("¬"+a):`(${a} ${{AND:"·",OR:"+",XOR:"⊕",NAND:"⊼",NOR:"⊽"}[t]} ${b})`;}
  function render(){
    const cur=evalC(inp);
    $$("#expStage .switch").forEach(sw=>{const k=sw.dataset.inp;sw.classList.toggle("on",!!inp[k]);sw.querySelector("span").textContent=inp[k];});
    const masked=challenge&&challenge.waiting;
    $("#ledX").className="led"+(cur.X?" on":"");$("#valX").textContent=cur.X;
    $("#ledY").className="led"+(!masked&&cur.Y?" on":"");$("#valY").textContent=masked?"؟":cur.Y;
    const xEq=sym(G1.t,G1.i1,G1.i2);
    $("#eqn").textContent="X = "+xEq+(LANG==="en"?"  ;  Y = ":"  ؛  Y = ")+sym(G2.t,G2.i1==="X"?xEq:G2.i1,G2.i2==="X"?xEq:G2.i2);
    let rows="";
    for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++){
      const v={A:a,B:b,C:c},r=evalC(v);const cur3=a===inp.A&&b===inp.B&&c===inp.C;
      rows+=`<tr ${cur3?'style="background:var(--chip);font-weight:700"':""}><td>${a}</td><td>${b}</td><td>${c}</td><td>${r.X}</td><td>${masked&&cur3?(LANG==="en"?"?":"؟"):r.Y}</td></tr>`;}
    $("#ttBody").innerHTML=rows;
  }
  $$("#expStage .switch").forEach(sw=>sw.onclick=()=>{if(challenge&&challenge.waiting)return;inp[sw.dataset.inp]^=1;render();});
  const bind=(id,fn)=>{document.getElementById(id).addEventListener("change",e=>{fn(e.target.value);render();});};
  bind("g1t",v=>G1.t=v);bind("g1i1",v=>G1.i1=v);bind("g1i2",v=>G1.i2=v);
  bind("g2t",v=>G2.t=v);bind("g2i1",v=>G2.i1=v);bind("g2i2",v=>G2.i2=v);
  $("#presetHA").onclick=()=>{G1={t:"XOR",i1:"A",i2:"B"};G2={t:"AND",i1:"A",i2:"B"};
    $("#g1t").value="XOR";$("#g2t").value="AND";$("#g2i1").value="A";$("#g2i2").value="B";
    $("#presetNote").textContent=T("النصف جامِع: X = A⊕B هو رقم الجمع (Sum)، وY = A·B هو الحمل (Carry). كده جمعنا رقمين ثنائيين من بوابتين بسيطتين — وبتكرار الوحدة دي بنبني حاسبة كاملة.","The half adder: X = A⊕B is the sum digit, and Y = A·B is the carry. We have added two binary digits from two simple gates — and by repeating this unit we build a complete calculator.");
    render();};
  $("#presetMaj").onclick=()=>{G1={t:"AND",i1:"A",i2:"B"};G2={t:"OR",i1:"X",i2:"C"};
    $("#g1t").value="AND";$("#g2t").value="OR";$("#g2i1").value="X";$("#g2i2").value="C";
    $("#presetNote").textContent=T("ملحوظة: دي دايرة (A·B)+C كمثال على التركيب — جرّب بنفسك تبني كاشف أغلبية حقيقي: Y = AB + AC + BC بثلاث بوابات AND وبوابة OR.","Note: this is a circuit (A·B)+C as an example of composition — try building a real majority detector yourself: Y = AB + AC + BC with three AND gates and one OR gate.");
    render();};
  $$("#expStage [data-enc]").forEach(b=>b.onclick=()=>{$("#encOut").textContent=(+b.dataset.enc).toString(2).padStart(2,"0");
    $$("#expStage [data-enc]").forEach(x=>x.style.outline=x===b?"2px solid var(--teal)":"");});
  $("#chStart").onclick=()=>{
    challenge={round:0,correct:0,waiting:false};$("#chStart").style.display="none";nextRound();};
  function nextRound(){
    challenge.round++;
    inp={A:ri(0,1),B:ri(0,1),C:ri(0,1)};challenge.waiting=true;
    $("#ch0").style.display="";$("#ch1").style.display="";
    $("#chStat").textContent=LANG==="en"?`Round ${AR(challenge.round)} of 3 — inputs: A=${inp.A} B=${inp.B} C=${inp.C}. The output is hidden — predict!`:`الجولة ${AR(challenge.round)} من 3 — المداخل: A=${inp.A} B=${inp.B} C=${inp.C}. الناتج مخفي، توقّع!`;
    render();
  }
  function answer(g){
    if(!challenge||!challenge.waiting)return;
    const ev=evalC(inp),Y=ev.Y,X=ev.X;challenge.waiting=false;
    if(g===Y)challenge.correct++;
    const allV=Object.assign({},inp,{X});
    const trace=`X = ${G1.t}(${G1.i1}=${val(G1.i1,inp)}${G1.t==="NOT"?"":`, ${G1.i2}=${val(G1.i2,inp)}`}) = ${X} · Y = ${G2.t}(${G2.i1}=${val(G2.i1,allV)}${G2.t==="NOT"?"":`, ${G2.i2}=${val(G2.i2,allV)}`}) = ${Y}`;
    $("#chStat").textContent=(g===Y?T("صح! ","Correct! "):T("غلط — ","Wrong — "))+(LANG==="en"?`The output was Y=${Y}. (${AR(challenge.correct)} correct of ${AR(challenge.round)})`:`الناتج كان Y=${Y}. (${AR(challenge.correct)} صح من ${AR(challenge.round)})`)+T(" — تتبّع الحساب: "," — Step-by-step: ")+trace+(g===Y?T(" — تقديرك صح لأنك حسبت البوابتين بالترتيب وعوّضت بـX في مكانها."," — your prediction was right because you evaluated the two gates in order and substituted X in its place."):T(" — راجع كل بوابة لوحدها بالترتيب: احسب X من مداخلها الأول، وبعدين عوّض بقيمته في البوابة التانية."," — recheck each gate on its own, in order: compute X from its inputs first, then substitute its value into the second gate."));
    $("#ch0").style.display="none";$("#ch1").style.display="none";render();
    if(challenge.round>=3){const sc=Math.round(challenge.correct/3*100);
      later(()=>completeExp(exp,sc,LANG==="en"?`You got ${AR(challenge.correct)} of 3 predictions right on the circuit you built yourself. The big idea: every digital application — from an alarm clock to a calculator — is simple gates composed together, and the truth table is the design contract that guarantees it works correctly.`:`أصبت ${AR(challenge.correct)} من 3 توقعات على دايرتك اللي بنيتها بنفسك. الفكرة الكبيرة: أي تطبيق رقمي — من منبّه لحاسبة — هو بوابات بسيطة متركبة، وجدول الحقيقة هو عقد التصميم اللي بيضمن إنه يشتغل صح.`),700);}
    else later(nextRound,1100);
  }
  $("#ch0").onclick=()=>answer(0);$("#ch1").onclick=()=>answer(1);
  render();
}
/* ---- GEIGER (#41): two measurements — the second changes distance or shielding ---- */
function startGeiger(exp){
  const base=ri(150,470);
  const second=[{k:"near",label:"قرّبنا العينة للنص بالظبط (من ٢٠ سم لـ١٠ سم)",labelEn:"We moved the sample to exactly half the distance (from 20 cm to 10 cm)",f:rnd(3.4,4.2),g0:900,sMax:2000,note:"قانون التربيع العكسي: نص المسافة يعني حوالي ٤ أضعاف المعدل لمصدر نقطي.",noteEn:"The inverse-square law: half the distance means about 4 times the rate for a point source."},
    {k:"shield",label:"حطينا لوح رصاص رفيع بين العينة والأنبوبة",labelEn:"We placed a thin lead sheet between the sample and the tube",f:rnd(.35,.55),g0:160,sMax:600,note:"الرصاص بيمتص جزءًا كبيرًا من الإشعاع في طريقه للأنبوبة، فالمعدل بيقلّ لكن مش بيختفي.",noteEn:"Lead absorbs a large part of the radiation on its way to the tube, so the rate falls but does not vanish."},
    {k:"far",label:"بعّدنا العينة للضعف (من ٢٠ سم لـ٤٠ سم)",labelEn:"We moved the sample to double the distance (from 20 cm to 40 cm)",f:rnd(.22,.3),g0:120,sMax:600,note:"قانون التربيع العكسي: ضعف المسافة يعني ربع المعدل تقريبًا.",noteEn:"The inverse-square law: double the distance means about a quarter of the rate."}][ri(0,2)];
  const conds=[{k:"base",label:"العينة على بعد ٢٠ سم من الأنبوبة",labelEn:"The sample is 20 cm from the tube",f:1,g0:300,sMax:600,note:"",noteEn:""},second];
  const scores=[],log=[];let idx=0,firstTrue=null;
  function renderRound(){
    const cond=conds[idx];
    const trueCount=Math.round(base*cond.f);
    let guess=null,running=false; // NO preset mark
    const bins=new Array(10).fill(0);
    $("#expStage").innerHTML=`
     <div class="row between"><span class="chip">${LANG==="en"?("Measurement "+AR(idx+1)+" of 2"):("القياس "+AR(idx+1)+" من ٢")}</span>${scores.length?`<span class="small">${T("نتيجة القياس الأول:","First measurement result:")} <b>${AR(scores[0])} / 100</b></span>`:`<span class="small">${T("قياسان لنفس العينة في ظروف مختلفة","Two measurements of the same sample under different conditions")}</span>`}</div>
     <p class="small" style="margin-top:8px"><b>${T("الظرف:","Condition:")}</b> ${(LANG==="en"&&cond.labelEn)||cond.label}. ${T("هنعدّ ١٠ ثوانٍ — قدّر إجمالي العدّات.","We will count for 10 seconds — guess the total counts.")} ${idx===0?T("تلميح: إشعاع الخلفية الطبيعي لوحده بيعمل حوالي ٣٠ عدّة في الدقيقة، والعينة دي أنشط منه بكتير.","Hint: natural background radiation alone makes about 30 counts per minute, and this sample is much more active than that."):T("قارن بالقياس الأول وفكّر: الظرف الجديد هيعمل إيه في معدل وصول الإشعاع للأنبوبة؟ الأعمدة تحت هتوريك توزيع العدّات ثانية بثانية.","Compare with the first measurement and think: what will the new condition do to the rate at which radiation reaches the tube? The bars below will show you the counts second by second.")}</p>
     ${givensPanel(idx===0?[["مسافة العينة عن الأنبوبة","Distance from sample to tube","20 cm"],["زمن العدّ","Counting time","10 s"],["إشعاع الخلفية الطبيعي","Natural background radiation","≈ 3 counts / 10 s"],["طبيعة الاضمحلال","The nature of decay",["عشوائي — المتوسط بس هو اللي بيخضع لقانون ثابت","Random — only the average obeys a fixed law"]]]:[["نتيجة القياس الأول (نفس العينة)","First measurement result (same sample)",(firstTrue!=null?firstTrue+" "+(LANG==="en"?"counts":"عدّة"):"—")],["الظرف الجديد","The new condition",[cond.label,cond.labelEn||cond.label]],["قانون التربيع العكسي","The inverse-square law",["المعدل ∝ 1 ÷ المسافة²","Rate ∝ 1 ÷ distance²"]],["زمن العدّ","Counting time","10 s"]])}
     <canvas class="sim" id="cv" width="640" height="230"></canvas>
     <label class="lbl" for="rg">${T("تقديرك لعدد العدّات في ١٠ ثوانٍ:","Your prediction of the counts in 10 seconds:")} <b id="gv"></b></label>
     <input type="range" id="rg" class="unplaced" min="0" max="${cond.sMax}" step="5" value="0">
     <button class="btn primary block" id="cf" disabled>${T("أكّد وابدأ العدّ","Confirm and start counting")}</button>
     <div class="feedback" id="roundFb"></div>${feedbackBox()}`;
    const ctx=$("#cv").getContext("2d");
    const tubeX=cond.k==="near"?218:300;
    function draw(count,flash){
      ctx.clearRect(0,0,640,230);
      ctx.fillStyle="#8a5a2b";ctx.fillRect(60,140,90,50);ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(T("عينة مشعة","Radioactive sample"),105,205);
      if(cond.k==="shield"){ctx.fillStyle="#6b7280";ctx.fillRect(238,52,16,64);ctx.fillStyle=C_INK;ctx.fillText(T("رصاص","Lead"),246,132);}
      ctx.strokeStyle=C_INK;ctx.lineWidth=3;ctx.strokeRect(tubeX,60,240,44);
      ctx.fillStyle=C_INK;ctx.fillText(T("أنبوبة جايجر","Geiger tube"),tubeX+120,130);
      if(flash){ctx.fillStyle="rgba(245,197,66,.9)";ctx.beginPath();ctx.arc(165+Math.random()*Math.max(20,tubeX-175),80+Math.random()*40,7,0,7);ctx.fill();}
      ctx.fillStyle=C_RED;ctx.font="bold 40px monospace";ctx.textAlign="center";
      ctx.fillText(count==null?(LANG==="en"?"???":"؟؟؟"):count,420,185);
      ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("العدّاد","Counter"),420,42);
      if(count!=null){ctx.fillStyle=C_TEAL;
        for(let i=0;i<10;i++){const bh=Math.min(20,bins[i]*1.1);ctx.fillRect(70+i*52,224-bh,34,bh);}
        ctx.fillStyle=C_INK;ctx.font="11px 'IBM Plex Sans Arabic',sans-serif";ctx.fillText(T("العدّات في كل ثانية — لاحظ العشوائية","Counts in each second — notice the randomness"),320,166);}
    }
    const drawT=rafCall(()=>draw(null,false));
    const upd=()=>{$("#gv").textContent=guess==null?T("اسحب على الرسم أو هنا لوضع علامتك","Drag on the scene or here to place your mark"):AR(guess)+T(" عدّة"," counts");if(guess!=null){$("#rg").classList.remove("unplaced");$("#cf").disabled=false;}drawT();};
    $("#rg").addEventListener("input",e=>{guess=+e.target.value;upd();});
    upd();
    sceneDrag($("#cv"),{get:()=>guess,set:v=>{guess=Math.round(v/5)*5;$("#rg").value=guess;upd();},min:0,max:cond.sMax,off:()=>running});
    $("#cf").onclick=()=>{
      if(running)return;running=true;setPhase("run");$("#cf").disabled=true;$("#rg").disabled=true;
      let count=0;const t0=performance.now();
      const iv=every(()=>{const p=clamp((performance.now()-t0)/3000,0,1);
        const target=Math.floor(trueCount*p);
        const stepN=Math.min(target-count,ri(1,7));count+=stepN;
        bins[Math.min(9,Math.floor(p*10))]+=stepN;
        draw(count,stepN>0);
        if(p>=1){clearInterval(iv);const sc=scoreFromErr(Math.abs(guess-trueCount)/cond.sMax);scores.push(sc);if(idx===0)firstTrue=trueCount;
          log.push("• "+(LANG==="en"?("Measurement "+AR(idx+1)+" ("+(cond.k==="base"?"original setup":"new condition")+"): the true count was <b>"+AR(trueCount)+" counts</b> — your prediction "+AR(guess)+" ("+AR(sc)+"/100)"):("القياس "+AR(idx+1)+" ("+(cond.k==="base"?"الوضع الأصلي":"الظرف الجديد")+"): العدّ الحقيقي <b>"+AR(trueCount)+" عدّة</b> — تقديرك "+AR(guess)+" ("+AR(sc)+"/100)")));
          if(idx<1){
            const fb=$("#roundFb");fb.className="feedback show "+(sc>=60?"good":"bad");
            const why1=LANG==="en"?`<p style="margin-top:6px"><b>Why?</b> Natural background alone would have made only about 3 counts in these 10 seconds, so almost all of the <b>${AR(trueCount)} counts</b> came from the sample itself — its activity, not the room, sets the number. And decay is random by nature: repeating this exact count would give a close but not identical number, with a natural fluctuation of about √${AR(trueCount)} ≈ ${AR(Math.round(Math.sqrt(trueCount)))} counts (a Poisson distribution). Your estimate was ${AR(guess)} counts.</p>`:`<p style="margin-top:6px"><b>ليه؟</b> إشعاع الخلفية الطبيعي لوحده كان هيعمل حوالي ٣ عدّات بس في الـ١٠ ثوانٍ دول، فتقريبًا كل العدّات اللي اتسجّلت (<b>${AR(trueCount)} عدّة</b>) جت من العينة نفسها — نشاطها هي اللي بيحدد الرقم، مش الغرفة. والاضمحلال عشوائي بطبيعته: لو عيدنا العدّ ده بالظبط هنلاقي رقمًا قريبًا لكن مش مطابقًا، بتذبذب طبيعي حوالين √${AR(trueCount)} ≈ ${AR(Math.round(Math.sqrt(trueCount)))} عدّة (توزيع بواسون). تقديرك كان ${AR(guess)} عدّة.</p>`;
            fb.innerHTML=LANG==="en"?`<b>Measurement result: ${AR(sc)} / 100</b> — the counter recorded <b>${AR(trueCount)} counts</b>.${why1} The next measurement: ${second.labelEn||second.label} — think what it will do to the rate before you guess.<button class="btn primary block" id="nxBtn" style="margin-top:10px">Second measurement</button>`:`<b>نتيجة القياس: ${AR(sc)} / 100</b> — العدّاد سجّل <b>${AR(trueCount)} عدّة</b>.${why1} القياس الجاي: ${second.label} — فكّر هيغيّر المعدل لإيه قبل ما تقدّر.<button class="btn primary block" id="nxBtn" style="margin-top:10px">القياس التاني</button>`;
            $("#nxBtn").onclick=()=>{idx++;renderRound();};
            fb.scrollIntoView({behavior:"smooth",block:"center"});
          }else{
            const avg=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length);
            const expN=second.k==="near"?4:second.k==="far"?0.25:0.45;
            const expCount=firstTrue!=null?Math.round(firstTrue*expN):null;
            const whyG=expCount!=null?T(`<b>ليه؟</b> من القياس الأول (${firstTrue} عدّة) وقانون الظرف الجديد، المتوقع ≈ ${expCount} عدّة — والفعلي طلع ${trueCount} عدّة، والفرق بينهما هو التقلّب الإحصائي الطبيعي للاضمحلال العشوائي (توزيع بواسون): القانون بيحدد المتوقع، والطبيعة بترسم الرقم الفعلي حواليه. تقديرك كان ${guess} عدّة.`,`<b>Why?</b> From the first measurement (${firstTrue} counts) and the new condition's law, the expectation is ≈ ${expCount} counts — the actual came out ${trueCount} counts, and the difference between them is the natural statistical fluctuation of random decay (a Poisson distribution): the law fixes the expectation, and nature draws the actual number around it. Your estimate was ${guess} counts.`):"";
            completeExp(exp,avg,log.join("<br>")+"<br>"+whyG+"<br>"+((LANG==="en"&&second.noteEn)||second.note)+(LANG==="en"?(" And notice from the bars that the counts are never regular: decay is random by nature, and only the average obeys fixed laws. Your average <b>"+AR(avg)+" / 100</b>."):(" ولاحظ من الأعمدة إن العدّات مش منتظمة أبدًا: الاضمحلال عشوائي بطبيعته، والمتوسط بس هو اللي بيخضع لقوانين ثابتة. متوسطك <b>"+AR(avg)+" / 100</b>.")));
          }}},90);};
  }
  renderRound();
}
/* ---- PHOTOELECTRIC (#33) ---- */
function startPhoto(exp){
  const metals=[["سيزيوم","Caesium",2.1],["صوديوم","Sodium",2.3],["زنك","Zinc",4.3],["بلاتين","Platinum",5.1]];
  const m=metals[ri(0,3)],phi=m[2];
  /* ONE frequency for the whole round, quantized to the exact step the
     play-zone slider and the givens display use (0.1 ×10¹⁴ Hz): the scene's
     live readout, the slider's start value and the explanation's photon
     energy are then the SAME computation — E and KE_max can never drift
     apart by a rounding step between scene and «ليه؟» again */
  const f0=Math.round(rnd(4,17)*10)/10;const E0=0.4136*f0,KE0=E0-phi,emits=KE0>0;
  let guessKE=null,photoRunning=false; // NO preset mark for the energy guess either
  $("#expStage").innerHTML=`
   <p class="small">${LANG==="en"?`A surface of <b>${m[1]}</b> — its work function is φ = ${phi} electron-volts. We will shine light of a fixed frequency on it (its colour is in front of you in the strip). Predict the maximum kinetic energy of the emitted electrons — and if your judgment is that there will be no emission at all because the photon energy is below the work function, keep your prediction at exactly zero.`:`سطح من <b>${m[0]}</b> — دالة الشغل بتاعته φ = ${phi} إلكترون فولت. هنسلّط عليه ضوء تردده ثابت (لونه قدامك في الشريط). توقّع أقصى طاقة حركة للإلكترونات المنبعثة — ولو حكمك إن مفيش انبعاث أصلًا لأن طاقة الفوتون أقل من دالة الشغل، خلّي تقديرك عند الصفر بالظبط.`}</p>
   ${givensPanel([["المعدن","Metal",[m[0],m[1]]],["دالة الشغل φ","Work function φ",phi+" eV"],["تردد الضوء f","Light frequency f",NV(f0,1)+" ×10¹⁴ Hz"],["طاقة الفوتون الواحد","Energy of one photon","E = 0.4136 × f eV"],["معادلة أينشتاين","Einstein's equation","KE_max = E − φ"]])}
   <canvas class="sim" id="cv" width="640" height="230"></canvas>
   <label class="lbl" for="rg">${T("أقصى طاقة حركة للإلكترونات:","Maximum kinetic energy of the electrons:")} <b id="gv"></b></label>
   <input type="range" id="rg" class="unplaced" min="0" max="5" step="0.05" value="0">
   <button class="btn primary block" id="cf" disabled>${T("أكّد وسلّط الضوء","Confirm and shine the light")}</button>
   <div id="playZone" style="display:none;margin-top:14px">
     <h3>${T("العب بالمحاكاة دلوقتي:","Now play with the simulation:")}</h3>
     <label class="lbl" for="fRg">${T("تردد الضوء (×10¹⁴ هرتز):","Light frequency (×10¹⁴ Hz):")} <b id="fV"></b></label>
     <input type="range" id="fRg" min="2" max="20" step="0.2" value="${f0.toFixed(1)}">
     <label class="lbl" for="iRg">${T("شدة الضوء:","Light intensity:")} <b id="iV"></b></label>
     <input type="range" id="iRg" min="1" max="10" step="1" value="5">
     <p class="small" id="liveOut"></p>
   </div>${feedbackBox()}`;
  const ctx=$("#cv").getContext("2d");
  function fColor(f){/* the beam's colour IS its wavelength: λ(nm) = 3000/f(10¹⁴ Hz) —
     red ≈4.3–4.8, orange 4.8–5.1, yellow 5.1–5.4, green 5.4–6.0, blue 6.0–6.6,
     violet 6.6–7.5 (×10¹⁴ Hz); below that infrared (drawn deep dull red) and
     above it ultraviolet (drawn faint violet-grey — the eye cannot see it). */
    return f<4.3?"#7a2a22":f<4.8?"#e0483c":f<5.1?"#e07b00":f<5.4?"#d9b81f":f<6.0?"#3fae5a":f<6.6?"#1d6fd1":f<7.5?"#7a4fd0":"#9a8fb5";}
  function draw(f,inten,t,on){
    ctx.clearRect(0,0,640,230);
    ctx.fillStyle="#5b6d77";ctx.fillRect(430,30,26,170);
    ctx.fillStyle=C_INK;ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";ctx.fillText(m[0],443,218);
    ctx.strokeStyle=fColor(f);ctx.lineWidth=3;
    const nPh=on?inten:4;
    for(let i=0;i<nPh;i++){const y=45+i*(150/Math.max(nPh-1,1));
      ctx.beginPath();for(let x=40;x<425;x+=8){const yy=y+Math.sin((x+t*160+i*40)/16)*5;x===40?ctx.moveTo(x,yy):ctx.lineTo(x,yy);}ctx.stroke();}
    const E=0.4136*f,KE=E-phi;
    if(on&&KE>0){ctx.fillStyle=C_TEAL;const sp=1+KE;
      for(let i=0;i<inten;i++){const ex=425-((t*90*sp+i*53)%360);const ey=50+i*(140/Math.max(inten-1,1))+Math.sin(t*3+i)*6;
        ctx.beginPath();ctx.arc(ex,ey,5,0,7);ctx.fill();}}
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    ctx.fillText(T("تردد الضوء = ","Light frequency = ")+f.toFixed(1)+T(" ×10¹⁴ هرتز — بص على لون الشعاع"," ×10¹⁴ Hz — look at the beam's colour"),632,20);
  }
  draw(f0,4,0,false);
  const upd=()=>{$("#gv").textContent=guessKE==null?T("اسحب على الرسم أو هنا لوضع علامتك","Drag on the scene or here to place your mark"):guessKE.toFixed(2)+" eV";if(guessKE!=null)$("#rg").classList.remove("unplaced");if(!photoRunning)$("#cf").disabled=guessKE==null;};
  $("#rg").addEventListener("input",e=>{guessKE=+e.target.value;upd();});upd();
  sceneDrag($("#cv"),{get:()=>guessKE,set:v=>{guessKE=Math.round(v/0.05)*0.05;$("#rg").value=guessKE;upd();},min:0,max:5,off:()=>photoRunning});

  $("#cf").onclick=()=>{
    if(photoRunning)return;photoRunning=true;
    guessKE=+guessKE.toFixed(2); /* the value shown is the value scored: the readout prints toFixed(2) */
    $("#cf").disabled=true;$("#rg").disabled=true;setPhase("run");
    $$("#expStage .opt").forEach(x=>{x.disabled=true;});
    $("#playZone").style.display="block";
    let f=+$("#fRg").value,it=+$("#iRg").value;
    const live=()=>{const E=0.4136*f,KE=E-phi;
      $("#fV").textContent=f.toFixed(1);$("#iV").textContent=AR(it);
      $("#liveOut").innerHTML=KE>0?(LANG==="en"?`The photon energy ${E.toFixed(2)} eV is greater than the work function — electrons are emitted with a maximum kinetic energy of <b>${KE.toFixed(2)} eV</b>. Raise the intensity: the number of electrons increases, but their energy does not.`:`طاقة الفوتون ${E.toFixed(2)} eV أكبر من دالة الشغل — الإلكترونات بتنبعث بأقصى طاقة حركة <b>${KE.toFixed(2)} eV</b>. زوّد الشدة: عدد الإلكترونات بيزيد لكن طاقتها لا.`):
      (LANG==="en"?`The photon energy ${E.toFixed(2)} eV is less than the work function ${phi} eV — no emission, however much you raise the intensity. The only solution: a higher frequency.`:`طاقة الفوتون ${E.toFixed(2)} eV أقل من دالة الشغل ${phi} eV — مفيش انبعاث مهما زودت الشدة. الحل الوحيد: تردد أعلى.`);};
    const liveT=rafCall(live);
    $("#fRg").addEventListener("input",e=>{f=+e.target.value;liveT();});
    $("#iRg").addEventListener("input",e=>{it=+e.target.value;liveT();});
    live();
    const t0=performance.now();
    const step=t=>{draw(f,it,(t-t0)/1000,true);if(t-t0<2200)window.__raf=requestAnimationFrame(step);};
    window.__raf=requestAnimationFrame(step);
    // The emission verdict itself is read from the KE guess: predicting KE = 0 IS
    // predicting "no emission" — one continuous prediction, no separate choice question.
    let sc;
    if(emits)sc=scoreFromErr(Math.abs(guessKE-KE0)/5);
    else sc=(guessKE<=0.4?100:guessKE<=1?55:15);
    const dirP=emits?(guessKE>KE0+0.6?T("تقديرك كان أكبر من الحقيقة — غالبًا نسيت تطرح دالة الشغل كاملة: الفوتون بيدفع φ ثمنًا لتحرير الإلكترون، والفائض بس هو اللي بيبقى طاقة حركة.","Your estimate was higher than the truth — you probably forgot to subtract the full work function: the photon pays φ to free the electron, and only the surplus becomes kinetic energy."):guessKE<KE0-0.6?T("تقديرك كان أصغر من الحقيقة — طاقة الفوتون كانت أعلى من دالة الشغل بفرق واضح، والفرق كله بيتحول لأقصى طاقة حركة للإلكترونات.","Your estimate was lower than the truth — the photon energy was clearly above the work function, and the entire difference becomes the electrons' maximum kinetic energy."):T("تقديرك قريب — طبّقت معادلة أينشتاين صح: KE = E − φ.","Your estimate was close — you applied Einstein's equation correctly: KE = E − φ.")):(guessKE>0.4?T("أنت توقعت انبعاثًا، لكن طاقة الفوتون أقل من دالة الشغل — والشدة مهما علت لا تعوّض نقص التردد، فالإجابة الصحيحة كانت صفرًا بالظبط.","You predicted emission, but the photon energy is below the work function — and no intensity, however high, compensates for a missing frequency, so the correct answer was exactly zero."):T("وحكمك صح: لا انبعاث لأن E < φ — الشدة لا تصنع انبعاثًا من غير تردد كافٍ.","And your judgment was right: no emission because E < φ — intensity cannot create emission without a sufficient frequency."));
    /* the result panel carries the same explicit «ليه؟ / Why?» heading as every
       other experiment, and the directional explanation (dirP) is appended in
       BOTH branches — the verdict ternary is parenthesised so it can no longer
       swallow dirP in the emission branch */
    later(()=>completeExp(exp,sc,("<b>"+(LANG==="en"?"Why?":"ليه؟")+"</b> ")+(emits?
      (LANG==="en"?`Electrons really were emitted: the photon energy was ${E0.toFixed(2)} eV and the work function ${phi} eV, so the maximum kinetic energy = the difference = <b>${KE0.toFixed(2)} eV</b> (Einstein's equation). Your estimate was ${guessKE.toFixed(2)} eV.`:`انبعثت إلكترونات فعلًا: طاقة الفوتون كانت ${E0.toFixed(2)} eV، ودالة الشغل ${phi} eV، فأقصى طاقة حركة = الفرق = <b>${KE0.toFixed(2)} eV</b> (معادلة أينشتاين). تقديرك كان ${guessKE.toFixed(2)} eV.`):
      (LANG==="en"?`No emission: the photon energy ${E0.toFixed(2)} eV is less than the work function ${phi} eV. This is the point that overturned physics in 1905: intensity, however high, never compensates for a missing frequency.`:`مفيش انبعاث: طاقة الفوتون ${E0.toFixed(2)} eV أقل من دالة الشغل ${phi} eV. دي النقطة اللي قلبت الفيزياء سنة 1905: الشدة مهما علت مش بتعوّض تردد ناقص.`))+dirP),2400);};
}
/* ---- FRINGE follow-up questions (30% of the score) + finish ---- */
const FRINGE_FU={
 thin:{q:"غشاء صابون بقى رقيق جدًا جدًا (سُمكه يقرب من الصفر) قبل ما يفرقع على طول — لونه بيبقى إيه؟",opts:["أحمر واضح","أسود تقريبًا","أزرق واضح"],ans:1,ex:"عند سُمك يقارب الصفر، الانعكاس من السطح الأمامي بيقلب الطور والخلفي لا، فيحصل تداخل هدام لكل الألوان تقريبًا وبيبان الغشاء أسود قبل ما يفرقع."},
 oil:{q:"ألوان بقعة الزيت بتتغير من نقطة للتانية على نفس البقعة. السبب المباشر؟",opts:["سُمك الغشاء بيختلف من نقطة للتانية","لون الزيت نفسه متدرج","الضوء بيضعف على الأطراف"],ans:0,ex:"كل سُمك بيقوّي لونًا معينًا بالتداخل البناء وبيطفي غيره، فاختلاف السُمك عبر البقعة بيرسم خريطة ألوان."},
 double:{q:"ضاعفنا المسافة بين الشقين وسيبنا كل حاجة تانية ثابتة. عرض الهدبة (المسافة بين هدبتين مضيئتين متتاليتين) هيبقى؟",opts:["أكبر","أصغر","زي ما هو"],ans:1,ex:"عرض الهدبة يتناسب عكسيًا مع المسافة بين الشقين: شقان أبعد = هدب أضيق وأقرب لبعضها."},
 grating:{q:"استخدمنا محززًا بعدد شقوق أكتر في السنتيمتر الواحد. خطوط الطيف هتبقى؟",opts:["أعرض وأخفت","أحدّ وأسطع","مش هتتغير"],ans:1,ex:"شقوق أكتر = تداخل أحدّ، والطاقة بتتركز في قمم أضيق وأسطع — وده سر قدرة المحزز على فصل الأطوال الموجية القريبة."},
 xrd:{q:"استخدمنا أشعة سينية بطول موجي أطول على نفس البلورة. أول قمة حيود هتتحرك لفين؟",opts:["لزاوية أصغر","لزاوية أكبر","هتفضل مكانها"],ans:1,ex:"قانون براج: sinθ = λ/(2d) — λ أكبر يعني θ أكبر لنفس المستويات البلورية."},
 photon:{q:"قفلنا شقًا من الشقين وسيبنا الفوتونات تعدي من شق واحد بس. النمط المتراكم على الشاشة هيبقى؟",opts:["نفس نمط التداخل بالظبط","توزيع الشق الواحد العريض من غير هدب تداخل","نقطة صغيرة في النص"],ans:1,ex:"من غير مسارين بديلين مفيش تداخل ذاتي — بيتبقى حيود الشق الواحد: بقعة عريضة بتخفت على الجوانب."},
 electron:{q:"سرّعنا الإلكترونات أكتر (زخم أكبر) على نفس البلورة. حلقات الحيود هتتغير إزاي؟",opts:["هتبعد عن المركز (أوسع)","هتقرب من المركز (أضيق)","هتفضل زي ما هي"],ans:1,ex:"من دي برولي λ = h/p: زخم أكبر = طول موجي أصغر = زوايا حيود أصغر، فالحلقات بتنكمش ناحية المركز."}};
function fringeFinish(exp,posSc,baseEx,kind){
  const fu=(LANG==="en"&&FRINGE_FU_EN[kind])||FRINGE_FU[kind],zone=document.getElementById("fuZone");
  if(!fu||!zone){completeExp(exp,posSc,baseEx);return;}
  const order=fu.opts.map((_,i)=>i).sort(()=>Math.random()-.5);
  const sOpts=order.map(i=>fu.opts[i]),sAns=order.indexOf(fu.ans);
  zone.innerHTML=`<h3 style="margin-top:14px">${T("سؤال متابعة — ٣٠٪ من نتيجتك:","Follow-up question — 30% of your score:")}</h3><p style="margin-bottom:8px">${fu.q}</p>
  <div class="opts">${sOpts.map((o,i)=>`<button class="opt" data-i="${i}"><span>${(LANG==="en"?["A","B","C"]:["أ","ب","ج"])[i]} —</span> ${o}</button>`).join("")}</div>`;
  zone.scrollIntoView({behavior:"smooth",block:"center"});
  zone.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    const ok=+b.dataset.i===sAns;
    zone.querySelectorAll(".opt").forEach(x=>{const i=+x.dataset.i;if(i===sAns)x.classList.add("right");else if(x===b)x.classList.add("wrong");x.disabled=true;});
    const sc=Math.round(posSc*.7+(ok?100:15)*.3);
    later(()=>completeExp(exp,sc,baseEx+`<br><b>${T("سؤال المتابعة:","Follow-up question:")}</b> ${ok?T("أجبته صح.","You answered it correctly."):T("الإجابة الصح: ","The correct answer: ")+sOpts[sAns]+"."} ${fu.ex}`),700);
  });
}
/* ---- FRINGE apparatus diagrams: every diffraction/interference lab shows its
   OWN setup inside the lab — source, slits/film/crystal and screen, with the
   ray paths drawn — above the pattern screen, so the student reasons from the
   actual apparatus, not from a bare pattern. ---- */
function drawFringeDiagram(ctx,kind){
  const W=640,H=190;ctx.clearRect(0,0,W,H);
  const L=(x1,y1,x2,y2,c,w2)=>{ctx.strokeStyle=c||C_INK;ctx.lineWidth=w2||2;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();};
  const TX=(t,x,y,a,sz,b)=>{ctx.fillStyle=C_INK;ctx.font=(b?"bold ":"")+(sz||12)+"px sans-serif";ctx.textAlign=a||"center";ctx.fillText(t,x,y);};
  const BX=(x,y,w,h,c)=>{ctx.strokeStyle=c||C_INK;ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);};
  const SCR=(x)=>{L(x,26,x,164,"#5b6d77",3);TX(T("شاشة","Screen"),x,180);};
  const SLITS=(x)=>{ctx.strokeStyle=C_INK;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,26);ctx.lineTo(x,72);ctx.moveTo(x,84);ctx.lineTo(x,106);ctx.moveTo(x,118);ctx.lineTo(x,164);ctx.stroke();};
  if(kind==="double"||kind==="photon"){
    ctx.fillStyle=C_RED;ctx.fillRect(52,80,46,30);TX(T("ليزر","Laser"),75,72);
    if(kind==="photon"){ctx.fillStyle=C_AMBER;for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(120+i*26,95,3.4,0,7);ctx.fill();}
      TX(T("فوتونات واحد واحد","Single photons, one by one"),190,72,"center",11);}
    else L(98,95,300,95,C_RED,2.5);
    SLITS(300);TX(T("شقّان","Two slits"),300,180);
    L(300,78,566,58,C_TEAL,1.6);L(300,78,566,95,C_TEAL,1.6);L(300,112,566,95,C_TEAL,1.6);L(300,112,566,132,C_TEAL,1.6);
    SCR(570);
    ctx.fillStyle=C_GOOD;ctx.beginPath();ctx.arc(570,95,5,0,7);ctx.fill();
    TX(kind==="photon"?T("مصدر ← شقّان ← شاشة: كل فوتون بيعدّي وبيسيب نقطة، والنمط بيتراكم","Source → two slits → screen: each photon leaves one dot, and the pattern accumulates"):T("مصدر ← شقّان ← شاشة: من كل شق شعاع، وعلى الشاشة بيتداخلوا","Source → two slits → screen: a ray from each slit, interfering on the screen"),320,16,"center",12,1);
  }else if(kind==="thin"||kind==="oil"){
    L(90,26,240,84,C_AMBER,2.5);TX(T("ضوء ساقط","Incoming light"),110,20,"center",11);
    if(kind==="thin"){L(200,84,560,84,C_INK,2);L(200,98,560,98,C_INK,2);
      L(240,84,330,26,C_TEAL,2);L(252,98,352,32,C_BLUE,2);
      TX(T("منعكس من السطح الأمامي","Reflected from the front surface"),420,20,"center",11);
      TX(T("غشاء رقيق — سطحان متوازيان","A thin film — two parallel surfaces"),380,124);
      TX(T("السطح الخلفي","Back surface"),380,140,"center",11);}
    else{ctx.beginPath();ctx.moveTo(200,78);ctx.quadraticCurveTo(380,70,560,96);ctx.lineTo(560,108);ctx.quadraticCurveTo(380,88,200,94);ctx.closePath();ctx.fillStyle="rgba(232,185,60,.3)";ctx.fill();ctx.strokeStyle=C_INK;ctx.stroke();
      L(240,80,320,26,C_TEAL,2);L(258,92,344,34,C_BLUE,2);
      TX(T("بقعة زيت: السُمك بيقل من المركز للحافة، وكل سُمك بيلوّن لونًا","An oil spot: the thickness falls from centre to edge, and each thickness colours one colour"),320,150,"center",12,1);
      TX(T("منعكس من السطحين","Reflected from both surfaces"),430,20,"center",11);}
    TX(T("الشعاعان المنعكسان من السطحين بيتداخلوا","The two rays reflected from the two surfaces interfere"),320,176,"center",12,1);
  }else if(kind==="grating"){
    ctx.fillStyle=C_AMBER;ctx.beginPath();ctx.arc(70,95,13,0,7);ctx.fill();TX(T("ضوء أبيض","White light"),70,130);
    L(86,88,300,80,C_INK,1.6);L(86,95,300,95,C_INK,1.6);L(86,102,300,110,C_INK,1.6);
    ctx.strokeStyle=C_INK;ctx.lineWidth=2;for(let i=0;i<9;i++)L(308,34+i*15,332,34+i*15,C_INK,2);
    TX(T("محزّز حيود","Diffraction grating"),320,180);
    [["#d3382c",44],["#e08a00",70],["#3fae5a",95],["#1d6fd1",120],["#7a4fd0",146]].forEach(a=>{L(334,95,566,a[1],a[0],2.4);});
    SCR(570);
    TX(T("المحزّز بيفكّك الضوء لألوانه — كل لون بزاويته","The grating splits light into its colours — each colour at its own angle"),320,16,"center",12,1);
  }else if(kind==="xrd"){
    ctx.fillStyle="#37474f";ctx.fillRect(46,74,58,42);TX(T("أنبوبة أشعة سينية","X-ray tube"),75,66,"center",11);
    L(104,88,300,92,C_AMBER,2.5);L(104,102,300,98,C_AMBER,2.5);TX("λ = 0.154 nm",200,76,"center",11,1);
    ctx.fillStyle=C_TEAL;for(let r=0;r<4;r++)for(let c=0;c<4;c++){ctx.beginPath();ctx.arc(312+c*13,72+r*13,3,0,7);ctx.fill();}
    BX(304,62,54,56,"#0b766e");TX(T("بلورة","Crystal"),331,136);
    L(336,84,540,34,C_RED,2.5);
    ctx.strokeStyle=C_RED;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(331,95,120,0.32,0.62);ctx.stroke();TX("2θ",472,52,"center",13,1);
    ctx.fillStyle=C_RED;ctx.beginPath();ctx.arc(540,34,7,0,7);ctx.fill();TX(T("كاشف","Detector"),540,20);
    TX(T("قانون براج: 2d·sinθ = nλ — القمة بتظهر لما فرق المسار = طول موجة كامل","Bragg's law: 2d·sinθ = nλ — the peak appears when the path difference is a whole wavelength"),320,176,"center",12,1);
  }else if(kind==="electron"){
    ctx.fillStyle="#37474f";ctx.fillRect(46,70,54,50);ctx.strokeStyle=C_RED;ctx.lineWidth=2.5;ctx.beginPath();let zx=56;ctx.moveTo(zx,108);for(let i=0;i<4;i++){ctx.lineTo(zx+6,108+(i%2?-9:0));zx+=12;}ctx.stroke();
    TX(T("مدفع إلكترونات","Electron gun"),73,60,"center",11);
    ctx.save();ctx.setLineDash([6,5]);L(102,95,318,95,C_BLUE,2.5);ctx.restore();TX("e⁻",210,84,"center",13,1);
    ctx.fillStyle=C_TEAL;for(let r=0;r<4;r++)for(let c=0;c<2;c++){ctx.beginPath();ctx.arc(326+c*11,72+r*13,3,0,7);ctx.fill();}
    BX(320,62,24,66,"#0b766e");TX(T("بلورة جرافيت","Graphite crystal"),332,146,"center",11);
    L(346,95,470,95,C_BLUE,1.6);
    [16,32,50].forEach(r=>{ctx.strokeStyle="rgba(29,111,209,.75)";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(492,95,r,0,7);ctx.stroke();});
    SCR(492);
    TX(T("شعاع إلكترونات ← بلورة ← حلقات حيود على الشاشة","An electron beam → a crystal → diffraction rings on the screen"),320,176,"center",12,1);
  }
}
/* ---- FRINGE engine ---- */
function startFringe(exp){
  const kind=exp.kind;
  const cfg={thin:{min:380,max:700,unit:"نانومتر",label:"الطول الموجي للون التداخل الأبرز"},
    oil:{min:0,max:100,unit:"٪ عبر البقعة",label:"موضع لون الرتبة التانية على البقعة"},
    double:{min:0,max:100,unit:"٪ عبر الشاشة",label:"موضع الهدبة المضيئة التانية"},
    grating:{min:380,max:700,unit:"نانومتر",label:"الطول الموجي لخط الطيف"},
    xrd:{min:10,max:80,unit:"درجة (2θ)",label:"زاوية براج لأول قمة حيود"},
    photon:{min:0,max:100,unit:"٪ عبر الشاشة",label:"موضع أول قمة جانبية في النمط المتراكم"},
    electron:{min:0,max:40,unit:"مم",label:"نصف قطر أول حلقة حيود"}}[kind];
  if(LANG==="en")cfg.label={thin:"Wavelength of the most prominent interference colour",oil:"Position of the second-order colour across the spot",double:"Position of the second bright fringe",grating:"Wavelength of the spectral line",xrd:"Bragg angle of the first diffraction peak",photon:"Position of the first side peak in the accumulated pattern",electron:"Radius of the first diffraction ring"}[kind]||cfg.label;
  /* PHYSICAL MODELS per kind: the givens are drawn first, and the truth is the
     law applied to them — double/photon: the fringe spacing Δy = λL/d sets both
     the drawn pattern's period (fFr) and the peak positions; thin: λ = 4nt/3 for
     the first constructive order; oil: the 2nd-order green thickness sits where
     the linearly-thinning film reaches it; grating: λ = d·sinθ; xrd: Bragg;
     electron: λ = 12.27/√V Å, then Bragg, then r = L·tan(2θ). */
  let fFr=0;const sideFr=Math.random()<.5?-1:1;
  let truePct,fringeGivens=[],fringeWhy=null;
  if(kind==="double"||kind==="photon"){
    const lam=pk([480,520,560,600,640]),Ld=pk([0.9,1.0,1.1,1.2]),dyT=pk([3.6,4.2,4.8,5.4]);
    const d=Math.round(lam*Ld/dyT*1e-3*100)/100; // slit separation, mm — displayed, and Δy is recomputed from it
    const dy=lam*1e-6*(Ld*1000)/d,W=30,frac=dy/W;fFr=2/frac;
    const ord=kind==="double"?2:1;
    truePct=clamp(.5+sideFr*ord*frac,.06,.94);
    fringeGivens=[["الطول الموجي λ","Wavelength λ",lam+" nm"],["المسافة بين الشقين d","Slit separation d",NV(d)+" mm"],["بعد الشاشة عن الشقين L","Distance from slits to screen L",NV(Ld,1)+" m"],["عرض الشاشة","Screen width",W+" mm"]];
    fringeWhy=g=>{const mirPct=(1-truePct)*100;
      const core=kind==="photon"
        ?T(`تباعد الهدب Δy = λL/d = ${NV(dy)} مم. النمط متماثل حول القمة المركزية، فأول قمة جانبية على بُعد Δy منها على أيٍّ من الجانبين — يعني عند ${NV(truePct*100,1)}٪ أو ${NV(mirPct,1)}٪ من عرض الشاشة؛ الجهتان متكافئتان فيزيائيًا، وتقديرك بيتحسب ضد أقرب قمة أولى منهما. تقديرك كان ${NV(g,1)}٪.`,`The fringe spacing Δy = λL/d = ${NV(dy)} mm. The pattern is symmetric about the central peak, so the first side peak stands Δy away from it on EITHER side — at ${NV(truePct*100,1)}% or ${NV(mirPct,1)}% of the screen's width; the two sides are physically equivalent, and your prediction is scored against the nearer first peak. Your estimate was ${NV(g,1)}%.`)
        :T(`تباعد الهدب Δy = λL/d = ${NV(dy)} مم. الهدبة المضيئة التانية على بُعد 2Δy = ${NV(2*dy)} مم من الهدبة المركزية — يعني عند ${NV(truePct*100,1)}٪ من عرض الشاشة. دي الحقيقة، وتقديرك ${NV(g,1)}٪.`,`The fringe spacing Δy = λL/d = ${NV(dy)} mm. The second bright fringe is 2Δy = ${NV(2*dy)} mm from the central fringe — that is, at ${NV(truePct*100,1)}% of the screen's width. That is the truth, and your prediction was ${NV(g,1)}%.`);
      const dir=(kind==="photon"?Math.min(Math.abs(g-truePct*100),Math.abs(g-mirPct)):Math.abs(g-truePct*100))<=6?T("تقديرك قريب — قدّرت تباعد الهدب من λ وd وL تقديرًا صحيحًا.","Your estimate was close — you sized up the fringe spacing from λ, d and L correctly."):T("التباعد بيتناسب طرديًا مع λL وعكسيًا مع d: شقان أقرب أو طول موجي أكبر يعني هدبًا أوسع — اربط القمة بترتيبها من المركز دايمًا (الأولى عند Δy والتانية عند 2Δy).","The spacing is proportional to λL and inversely proportional to d: closer slits or a longer wavelength mean wider fringes — always tie a peak to its order from the centre (the first at Δy, the second at 2Δy).");
      return core+" "+dir;};
  }else if(kind==="thin"){
    const n=1.33,t=pk([290,310,330,350,370,390]);const lam=Math.round(4*n*t/3);truePct=(lam-380)/320;
    fringeGivens=[["معامل انكسار الغشاء n","Film refractive index n","1.33"],["سُمك الغشاء t","Film thickness t",t+" nm"],["رتبة التداخل البنّاء m","Constructive interference order m","1"],["انعكاس الطور","Phase change",["انعكاس واحد بانقلاب طور (من السطح الأعلى)","One reflection with a phase flip (from the top surface)"]]];
    fringeWhy=g=>{const core=T(`للتداخل البنّاء مع انعكاس واحد مقلوب الطور: 2nt = (m+½)λ، فعند m=1: λ = 4nt/3 = 4 × 1.33 × ${t} ÷ 3 = ${lam} نانومتر — ده اللون الأبرز، وتقديرك ${NV(g)} نانومتر.`,`For constructive interference with one phase-flipped reflection: 2nt = (m+½)λ, so at m=1: λ = 4nt/3 = 4 × 1.33 × ${t} ÷ 3 = ${lam} nm — that is the most prominent colour, and your prediction was ${NV(g)} nm.`);
      const dir=g>lam+40?T("تقديرك أطول موجيًا (أحمر) من الحقيقة: اللون بيتبع السُمك مباشرة — غشاء أرق يعني لونًا أقصر موجيًا.","Your estimate was longer in wavelength (redder) than the truth: the colour follows the thickness directly — a thinner film means a shorter-wavelength colour."):g<lam-40?T("تقديرك أقصر موجيًا من الحقيقة: بسُمك "+t+" نانومتر، الرتبة الأولى البنّاءة بتقع في "+lam+" نانومتر — اربط السُمك باللون بالقانون مش بالمظهر بس.","Your estimate was shorter in wavelength than the truth: at a thickness of "+t+" nm, the first constructive order falls at "+lam+" nm — link thickness to colour through the law, not by appearance alone."):T("تقديرك قريب — ربطت سُمك الغشاء بلونه ربطًا صحيحًا.","Your estimate was close — you linked the film's thickness to its colour correctly.");
      return core+" "+dir;};
  }else if(kind==="oil"){
    const n=1.46,t2=Math.round(2.5*550/(2*n)),t0=pk([800,950,1100,1250,1400]);const rho=1-t2/t0;const across=Math.round((1+rho)/2*1000)/10;truePct=across/100;
    fringeGivens=[["معامل انكسار الزيت n","Oil refractive index n","1.46"],["سُمك الغشاء عند مركز البقعة","Film thickness at the spot's centre",t0+" nm"],["تدرّج السُمك","Thickness profile",["بيقل خطيًا من المركز للصفر عند الحافة","Decreases linearly from the centre to zero at the edge"]],["اللون المرصود","The observed colour",["أخضر — 550 nm","Green — 550 nm"]]];
    fringeWhy=g=>{const core=T(`سُمك الرتبة التانية للون الأخضر من 2nt = (2+½)λ: ‏t₂ = 2.5 × 550 ÷ (2 × 1.46) = ${t2} نانومتر. والسُمك بينزل خطيًا من ${t0} نانومتر عند المركز، فالمكان اللي سُمكه ${t2} على بُعد ${NV(rho*100,1)}٪ من نصف القطر — يعني عند ${NV(across,1)}٪ عبر البقعة. دي الحقيقة، وتقديرك ${NV(g,1)}٪.`,`The second-order thickness for green, from 2nt = (2+½)λ: t₂ = 2.5 × 550 ÷ (2 × 1.46) = ${t2} nm. The thickness falls linearly from ${t0} nm at the centre, so the place where it equals ${t2} nm is ${NV(rho*100,1)}% of the radius out — that is, at ${NV(across,1)}% across the spot. That is the truth, and your prediction was ${NV(g,1)}%.`);
      const dir=Math.abs(g-across)<=7?T("تقديرك قريب — تتبعت تدرّج السُمك عبر البقعة صح.","Your estimate was close — you tracked the thickness gradient across the spot correctly."):T("الألوان الأعلى رتبة بتظهر في الأماكن الأسمك (قرب المركز)، وكل ما اتجهت للحافة والسُمك قلّ نزلت الرتب — موضع أي لون هو خريطة السُمك نفسه.","Higher-order colours appear in the thicker places (near the centre), and as you move towards the edge and the film thins, the orders drop — the position of any colour is a map of the thickness itself.");
      return core+" "+dir;};
  }else if(kind==="grating"){
    const dnm=Math.round(1e6/600),th=pk([14,16,18,20,22,24]);const lam=Math.round(dnm*Math.sin(th*Math.PI/180));truePct=(lam-380)/320;
    fringeGivens=[["عدد خطوط المحزز","Grating lines","600 lines/mm"],["المسافة بين الشقوق d","Grating spacing d",dnm+" nm"],["رتبة الحيود m","Diffraction order m","1"],["زاوية حيود الخط المقاسة θ","Measured diffraction angle of the line θ",th+"°"]];
    fringeWhy=g=>{const core=T(`من معادلة المحزز: λ = d·sinθ = ${dnm} × sin(${th}°) = ${lam} نانومتر — ده طول موجة الخط، وتقديرك ${NV(g)} نانومتر.`,`From the grating equation: λ = d·sinθ = ${dnm} × sin(${th}°) = ${lam} nm — that is the line's wavelength, and your prediction was ${NV(g)} nm.`);
      const dir=g>lam+40?T("تقديرك أطول من الحقيقة: الزاوية هنا صغيرة نسبيًا، وλ = d·sinθ أقل من d بكتير — الخط أقرب للأزرق/الأخضر منه للأحمر.","Your estimate was longer than the truth: the angle here is relatively small, and λ = d·sinθ is well below d — the line is closer to blue/green than to red."):g<lam-40?T("تقديرك أقصر من الحقيقة: sin("+th+"°) ≈ "+NV(Math.sin(th*Math.PI/180))+"، فالطول الموجي = "+NV(Math.sin(th*Math.PI/180)*100)+"% من d تقريبًا — مش كسرًا صغيرًا منه.","Your estimate was shorter than the truth: sin("+th+"°) ≈ "+NV(Math.sin(th*Math.PI/180))+", so the wavelength is about "+NV(Math.sin(th*Math.PI/180)*100)+"% of d — not a small fraction of it."):T("تقديرك قريب — طبّقت معادلة المحزز صح.","Your estimate was close — you applied the grating equation correctly.");
      return core+" "+dir;};
  }else if(kind==="xrd"){
    const lamX=0.154,d=pk([0.20,0.24,0.28,0.32,0.36,0.40]);const twoTh=Math.round(2*Math.asin(lamX/(2*d))*180/Math.PI*10)/10;truePct=(twoTh-10)/70;
    fringeGivens=[["طول موجة الأشعة السينية λ (Cu Kα)","X-ray wavelength λ (Cu Kα)","0.154 nm"],["المسافة بين المستويات البلورية d","Crystal plane spacing d",NV(d)+" nm"],["رتبة الحيود n","Diffraction order n","1"]];
    fringeWhy=g=>{const core=T(`بقانون براج 2d·sinθ = nλ: ‏sinθ = 0.154 ÷ (2 × ${NV(d)}) = ${NV(lamX/(2*d),3)}، فـθ = ${NV(twoTh/2,1)}° وزاوية الحيود 2θ = ${NV(twoTh,1)}° — دي أول قمة، وتقديرك ${NV(g,1)}°.`,`By Bragg's law 2d·sinθ = nλ: sinθ = 0.154 ÷ (2 × ${NV(d)}) = ${NV(lamX/(2*d),3)}, so θ = ${NV(twoTh/2,1)}° and the diffraction angle 2θ = ${NV(twoTh,1)}° — that is the first peak, and your prediction was ${NV(g,1)}°.`);
      const dir=g>twoTh+6?T("تقديرك أكبر: λ أصغر من 2d بفرق واضح، فـsinθ كسر صغير والزاوية متواضعة — قمم براج الأولى للبلورات الشائعة بتقع في 20–50°.","Your estimate was larger: λ is well below 2d, so sinθ is a small fraction and the angle is modest — first Bragg peaks of common crystals fall in the 20–50° range."):g<twoTh-6?T("تقديرك أصغر: المسافة d هنا صغيرة نسبيًا، فالنسبة λ/(2d) أكبر وزاوية براج أوسع مما يوحي به صغر الأشعة السينية.","Your estimate was smaller: the spacing d here is relatively small, so the ratio λ/(2d) is larger and the Bragg angle wider than the X-rays' smallness suggests."):T("تقديرك قريب — طبّقت قانون براج تطبيقًا صحيحًا.","Your estimate was close — you applied Bragg's law correctly.");
      return core+" "+dir;};
  }else if(kind==="electron"){
    const V=pk([100,150,200,250,300,400]);const lamA=12.27/Math.sqrt(V),lamNm=lamA/10,d=0.335;const thB=Math.asin(lamNm/(2*d));const r=Math.round(100*Math.tan(2*thB)*10)/10;truePct=r/40;
    fringeGivens=[["جهد تعجيل الإلكترونات V","Electron accelerating voltage V",V+" V"],["المسافة بين مستويات الجرافيت d","Graphite plane spacing d","0.335 nm"],["بعد الشاشة عن البلورة L","Crystal-to-screen distance L","100 mm"],["طول موجة دي برولي","The de Broglie wavelength",["λ(Å) = 12.27 ÷ √V","λ(Å) = 12.27 ÷ √V"]]];
    fringeWhy=g=>{const core=T(`طول موجة دي برولي λ = 12.27 ÷ √${V} = ${NV(lamA)} Å. وبقانون براج sinθ = λ/(2d) بتطلع 2θ = ${NV(2*thB*180/Math.PI,1)}°، فنصف قطر أول حلقة r = L·tan(2θ) = ${NV(r,1)} مم — دي الحقيقة، وتقديرك ${NV(g,1)} مم.`,`The de Broglie wavelength λ = 12.27 ÷ √${V} = ${NV(lamA)} Å. By Bragg's law sinθ = λ/(2d), giving 2θ = ${NV(2*thB*180/Math.PI,1)}°, so the first ring's radius r = L·tan(2θ) = ${NV(r,1)} mm — that is the truth, and your prediction was ${NV(g,1)} mm.`);
      const dir=g>r*1.3?T("تقديرك أكبر: جهد التعجيل عالٍ فطول الموجة قصير وزوايا الحيود صغيرة — الحلقات بتقرب من المركز كل ما الإلكترونات تسرع.","Your estimate was larger: the accelerating voltage is high, so the wavelength is short and the diffraction angles small — the rings close in towards the centre the faster the electrons go."):g<r*0.7?T("تقديرك أصغر: حتى عند الجهود العالية، λ للإلكترون من مرتبة أجزاء الأنجستروم، وزاوية براج على مستويات الجرافيت بتدي حلقة بعيدة عن المركز بعدة سنتيمترات على شاشة قريبة.","Your estimate was smaller: even at high voltages, the electron's λ is of the order of fractions of an ångström, and the Bragg angle on graphite planes gives a ring centimetres from the centre on a nearby screen."):T("تقديرك قريب — ربطت طول موجة دي برولي بهندسة الحيود ربطًا صحيحًا.","Your estimate was close — you linked the de Broglie wavelength to the diffraction geometry correctly.");
      return core+" "+dir;};
  }
  const trueVal=cfg.min+truePct*(cfg.max-cfg.min);
  let guessPct=null,running=false; // NO preset mark
  $("#expStage").innerHTML=`
   <p class="small">${(LANG==="en"&&CUE_EN[exp.n])||exp.cue||T("بص على النمط اللي هيتكوّن واسحب العلامة لمكان القمة المتوقعة.","Watch the pattern that will form and drag the marker to where you expect the peak.")}</p>
   ${givensPanel(fringeGivens)}
   <canvas class="sim" id="frCv" width="640" height="190"></canvas>
   <canvas class="sim" id="cv" width="640" height="270" style="background:#10161c"></canvas>
   <label class="lbl" for="rg">${cfg.label}: <b id="gv"></b></label>
   <input type="range" id="rg" class="unplaced" min="0" max="1000" value="0">
   <button class="btn primary block" id="cf" disabled>${T("أكّد وشغّل التجربة","Confirm and run the experiment")}</button><div id="fuZone"></div>${feedbackBox()}`;
  const ctx=$("#cv").getContext("2d");
  const _fc=document.getElementById("frCv");if(_fc){try{drawFringeDiagram(_fc.getContext("2d"),kind);}catch(e){}}
  function intensity(x){ // x 0..1
    if(kind==="xrd")return Math.exp(-Math.pow((x-truePct)*9,2))+.6*Math.exp(-Math.pow((x-truePct-.22)*11,2))+.05;
    if(kind==="electron")return Math.exp(-Math.pow((x-truePct)*8,2))+.5*Math.exp(-Math.pow((x-truePct-.25)*10,2))+.04;
    if(kind==="photon")return Math.pow(Math.cos((x-.5)*Math.PI*fFr),2)*Math.exp(-Math.pow((x-.5)*1.6,2))+.03;
    if(kind==="double")return Math.pow(Math.cos((x-.5)*Math.PI*fFr),2)*Math.exp(-Math.pow((x-.5)*1.6,2))+.03;
    return Math.pow(Math.abs(Math.sin((x)*Math.PI*3+truePct*2)),1.5)*.8+.15;
  }
  function draw(prog,reveal){
    ctx.clearRect(0,0,640,270);
    ctx.fillStyle="#10161c";ctx.fillRect(0,0,640,270);
    // screen strip
    for(let x=30;x<610;x+=3){const p=(x-30)/580;const I=intensity(p)*(reveal?1:.25);
      const hue=kind==="thin"||kind==="grating"? (1-p)*270 : 45; // طيف حقيقي: p=0 بنفسجي 380nm (hue 270) وp=1 أحمر 700nm (hue 0) — لون القمة عند truePct هو لون الطول الموجي المطلوب بالضبط
      ctx.fillStyle=kind==="xrd"||kind==="electron"||kind==="photon"?`rgba(120,200,255,${I})`:`hsla(${hue},85%,55%,${I})`;
      ctx.fillRect(x,36,3,64);}
    ctx.strokeStyle="#5b6d77";ctx.strokeRect(30,36,580,64);
    // intensity curve
    ctx.strokeStyle="#7fd4ff";ctx.lineWidth=2;ctx.beginPath();
    for(let x=30;x<=610;x+=4){const p=(x-30)/580;const y=235-intensity(p)*95*(reveal?prog:0.25);x===30?ctx.moveTo(x,y):ctx.lineTo(x,y);}
    ctx.stroke();
    ctx.fillStyle="#9db3ba";ctx.font="12px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="center";
    ctx.fillText(T("شاشة الرصد","Detection screen"),320,24);ctx.fillText(T("منحنى الشدة","Intensity curve"),320,258);
    if(kind==="photon"&&reveal){ctx.fillStyle="#ffe9a8";
      const nDots=Math.floor(prog*260);
      let seed=7;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
      for(let i=0;i<nDots;i++){let x=rand();if(rand()>intensity(x))continue;
        ctx.fillRect(30+x*580,40+rand()*56,2.4,2.4);}}
    // axis
    const y=150;
    ctx.save();ctx.translate(0,0);
    drawAxisF(ctx,y,guessPct,reveal?truePct:null,cfg);
    /* photon (#53): the mirror first side peak is every bit as true — mark it too */
    if(kind==="photon"&&reveal){const mx=38+(602-38)*(1-truePct);ctx.fillStyle=C_GOOD;ctx.beginPath();ctx.moveTo(mx,104);ctx.lineTo(mx-7,92);ctx.lineTo(mx+7,92);ctx.fill();}
    ctx.restore();
  }
  function drawAxisF(c,y,gp,tp,cfg2){
    const x0=38,x1=602;const yy=118;
    c.strokeStyle=C_INK;c.lineWidth=2;c.beginPath();c.moveTo(x0,yy);c.lineTo(x1,yy);c.stroke();
    c.fillStyle="#9db3ba";c.font="11px 'IBM Plex Sans Arabic',sans-serif";c.textAlign="center";
    for(let i=0;i<=4;i++){const x=x0+(x1-x0)*i/4;c.fillText(fmtVal(cfg2.min+(cfg2.max-cfg2.min)*i/4,cfg2.unit),x,yy+16);}
    if(gp!=null){const gx=x0+(x1-x0)*gp;c.fillStyle=C_BLUE;c.beginPath();c.moveTo(gx,yy-14);c.lineTo(gx-7,yy-26);c.lineTo(gx+7,yy-26);c.fill();c.fillText(T("تقديرك","Your prediction"),gx,yy-30);}
    if(tp!=null){const tx=x0+(x1-x0)*tp;c.fillStyle=C_GOOD;c.beginPath();c.moveTo(tx,yy-14);c.lineTo(tx-7,yy-26);c.lineTo(tx+7,yy-26);c.fill();c.fillText(T("الحقيقة","The truth"),tx,yy-30);}
  }
  const upd=()=>{$("#gv").textContent=guessPct==null?T("اسحب على الرسم أو هنا لوضع علامتك","Drag on the scene or here to place your mark"):fmtVal(cfg.min+guessPct*(cfg.max-cfg.min),cfg.unit);if(guessPct!=null){$("#rg").classList.remove("unplaced");$("#cf").disabled=false;}draw(0,false);};
  $("#rg").addEventListener("input",e=>{guessPct=e.target.value/1000;upd();});
  upd();
  sceneDrag($("#cv"),{get:()=>guessPct,set:v=>{guessPct=v;$("#rg").value=Math.round(v*1000);upd();},min:0,max:1,off:()=>running});
  $("#cf").onclick=()=>{
    if(running)return;running=true;setPhase("run");$("#cf").disabled=true;$("#rg").disabled=true;
    const t0=performance.now();
    const step=t=>{const a=clamp((t-t0)/(kind==="photon"?2600:1600),0,1);draw(a,true);
      if(a<1)window.__raf=requestAnimationFrame(step);
      else{const guessVal=qVal(cfg.min+guessPct*(cfg.max-cfg.min),cfg.unit);
        /* photon (#53): the accumulated pattern is symmetric about the centre,
           so the first side peak stands at Δy on BOTH sides — the prediction is
           scored against whichever first side peak it is closer to */
        const errVal=kind==="photon"?Math.min(Math.abs(guessVal-trueVal),Math.abs(guessVal-(cfg.min+cfg.max-trueVal))):Math.abs(guessVal-trueVal);
        const sc=scoreFromErr(errVal/(cfg.max-cfg.min));
        fringeFinish(exp,sc,(fringeWhy?("<b>"+(LANG==="en"?"Why?":"ليه؟")+"</b> "+fringeWhy(guessVal)):(LANG==="en"?`The true peak is at <b>${fmtVal(trueVal,cfg.unit)}</b> and your prediction was ${fmtVal(guessVal,cfg.unit)}. The pattern drawn is this experiment's signature — your eye will learn to read it.`:`القمة الحقيقية عند <b>${fmtVal(trueVal,cfg.unit)}</b> وتقديرك كان ${fmtVal(guessVal,cfg.unit)}. النمط اللي اترسم هو توقيع التجربة دي — عينك هتتعلم تقرأه.`)),kind);}};
    window.__raf=requestAnimationFrame(step);};
}
/* ---- DECAY finish: position guess (70%) + follow-up question (30%) ---- */
function decayFinish(exp,posSc,baseEx,carbon,remainPct){
  let q,opts,ans,ex;
  if(carbon){
    q="سؤال متابعة — ٣٠٪ من نتيجتك: عينة تانية متبقي فيها ٢٥٪ بالظبط من الكربون-14. عمرها كام سنة؟";
    opts=["٥٧٣٠ سنة","١١٤٦٠ سنة","١٧١٩٠ سنة"];ans=1;
    ex="٢٥٪ يعني ربع الكمية الأصلية = عمرا نصفٍ كاملان مرّا عليها: ٢ × ٥٧٣٠ = ١١٤٦٠ سنة.";
  }else{
    const h2=Math.max(1,Math.round(remainPct/2));
    q="سؤال متابعة — ٣٠٪ من نتيجتك: لو سيبنا نفس العينة عمرَ نصفٍ كمان من دلوقتي، النسبة المتبقية هتبقى كام؟";
    opts=[h2+"٪",Math.round(remainPct)+"٪ (زي ما هي)",Math.round(remainPct*.75)+"٪"];ans=0;
    ex="كل عمر نصف بيقسم المتبقي على اتنين مهما كان عدده: "+remainPct.toFixed(0)+"٪ هتبقى "+h2+"٪.";
  }
  if(LANG==="en"){
    if(carbon){q="Follow-up question — 30% of your score: another sample has exactly 25% of its carbon-14 remaining. How old is it?";opts=["5730 years","11,460 years","17,190 years"];ans=1;ex="25% means a quarter of the original amount = two complete half-lives have passed: 2 × 5730 = 11,460 years.";}
    else{q="Follow-up question — 30% of your score: if we leave the same sample for one more half-life from now, what will the remaining percentage be?";opts=[h2+"%",Math.round(remainPct)+"% (unchanged)",Math.round(remainPct*.75)+"%"];ans=0;ex="Every half-life divides what remains by two, whatever its amount: "+remainPct.toFixed(0)+"% will become "+h2+"%.";}
  }
  const zone=document.getElementById("fuZone");
  if(!zone){completeExp(exp,posSc,baseEx);return;}
  const order=opts.map((_,i)=>i).sort(()=>Math.random()-.5);
  const sOpts=order.map(i=>opts[i]),sAns=order.indexOf(ans);
  zone.innerHTML=`<h3 style="margin-top:14px">${q}</h3>
  <div class="opts">${sOpts.map((o,i)=>`<button class="opt" data-i="${i}"><span>${(LANG==="en"?["A","B","C"]:["أ","ب","ج"])[i]} —</span> ${o}</button>`).join("")}</div>`;
  zone.scrollIntoView({behavior:"smooth",block:"center"});
  zone.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    const ok=+b.dataset.i===sAns;
    zone.querySelectorAll(".opt").forEach(x=>{const i=+x.dataset.i;if(i===sAns)x.classList.add("right");else if(x===b)x.classList.add("wrong");x.disabled=true;});
    const sc=Math.round(posSc*.7+(ok?100:15)*.3);
    later(()=>completeExp(exp,sc,baseEx+`<br><b>سؤال المتابعة:</b> ${ok?"أجبته صح.":"الإجابة الصح: "+sOpts[sAns]+"."} ${ex}`),700);
  });
}
/* ---- DECAY engine (#42,#52) ---- */
function startDecay(exp){
  const carbon=exp.half===5730;
  let trueVal,remainPct,cueText,axis,hlCount=0;
  if(carbon){trueVal=ri(900,23500);remainPct=100*Math.pow(.5,trueVal/5730);
    axis={min:0,max:30000,unit:"سنة",label:T("تقديرك لعمر القطعة","Your prediction of the artefact's age")};
    cueText=T("قطعة خشب من مقبرة أثرية. نسبة الكربون-14 المتبقية فيها مقاسة معمليًا وموجودة في المعطيات (والشريط اللي تحت بيعرضها بصريًا). عمر النصف للكربون-14 هو ٥٧٣٠ سنة: عدّ كام عمر نصف يطابق النسبة المتبقية (النص = عمر نصف، الربع = عمرين، التمن = تلاتة...) واضرب في ٥٧٣٠. قدّر عمرها.","A piece of wood from an ancient tomb. The percentage of carbon-14 remaining in it has been measured in the lab and is in the givens (and the bar below displays it visually). The half-life of carbon-14 is 5730 years: count how many half-lives match the remaining fraction (a half = one half-life, a quarter = two, an eighth = three…) and multiply by 5730. Guess its age.");}
  else{hlCount=Math.round(rnd(.7,2.6)*10)/10;const hl=hlCount;trueVal=100*Math.pow(.5,hl);remainPct=trueVal; // hl is rounded FIRST: the half-lives count shown to the learner is exactly the value the remaining percentage is computed from
    axis={min:0,max:100,unit:"٪",label:T("تقديرك للنسبة المتبقية","Your prediction of the remaining percentage")};
    cueText=LANG==="en"?`A radioactive sample with a known half-life, and a time equal to ${hl.toFixed(1)} half-lives has passed. The dots below are the sample's atoms — guess what percentage of them has not decayed yet.`:`عينة مشعة عمر نصفها معلوم، وعدّى عليها زمن يساوي ${hl.toFixed(1)} عمر نصف. النقاط تحت هي ذرات العينة — قدّر كام في المية منها لسه ما اضمحلش.`;}
  let guessPct=null,running=false; // NO preset mark
  const truePct=carbon?trueVal/30000:remainPct/100;
  $("#expStage").innerHTML=`
   <p class="small">${cueText}</p>
   ${givensPanel(carbon?[["عمر نصف الكربون-14","Half-life of carbon-14","5730 "+(LANG==="en"?"years":"سنة")],["نسبة الكربون-14 المتبقية (مقاسة معمليًا)","Remaining carbon-14 fraction (lab-measured)",remainPct.toFixed(1)+"%"],["مرجع العينة الحية","Living-sample reference","100%"]]:[["الكمية الابتدائية","Initial amount","100%"],["الزمن المنقضي","Elapsed time",[NV(hlCount,1)+" عمر نصف",NV(hlCount,1)+" half-lives"]],["قاعدة الاضمحلال","The decay rule",["كل عمر نصف بينصّف المتبقي مهما كان","Each half-life halves what remains, whatever it is"]]])}
   <canvas class="sim" id="cv" width="640" height="250"></canvas>
   <label class="lbl" for="rg">${axis.label}: <b id="gv"></b></label>
   <input type="range" id="rg" class="unplaced" min="0" max="1000" value="0">
   <button class="btn primary block" id="cf" disabled>${T("أكّد وابدأ الاضمحلال","Confirm and start the decay")}</button><div id="fuZone"></div>${feedbackBox()}`;
  const ctx=$("#cv").getContext("2d");
  const atoms=[];{let seed=13;const rr=()=>{seed=(seed*48271)%2147483647;return seed/2147483647;};
    for(let i=0;i<120;i++)atoms.push({x:40+rr()*560,y:30+rr()*110,r:rr()});}
  function draw(prog,reveal){
    ctx.clearRect(0,0,640,250);
    const remainNow=reveal?100+(remainPct-100)*prog:100;
    atoms.forEach(a=>{const alive=a.r*100<remainNow;
      ctx.fillStyle=alive?C_AMBER:"#54656e";ctx.beginPath();ctx.arc(a.x,a.y,4.5,0,7);ctx.fill();});
    ctx.fillStyle=C_INK;ctx.font="13px 'IBM Plex Sans Arabic',sans-serif";ctx.textAlign="right";
    ctx.fillText(reveal?(LANG==="en"?`Remaining now: ${remainNow.toFixed(0)}% of the atoms`:`المتبقي الآن: ${remainNow.toFixed(0)}٪ من الذرات`):T("ذرات العينة — البرتقالي = لسه عايشة","The sample's atoms — orange = still alive"),632,20);
    if(carbon){ctx.fillStyle=C_INK;ctx.fillText(T("نسبة الكربون-14 المتبقية (الشريط):","Remaining carbon-14 percentage (the bar):"),632,150);
      ctx.fillStyle="rgba(29,111,209,.3)";ctx.fillRect(38,158,564,14);
      ctx.fillStyle=C_BLUE;ctx.fillRect(38,158,564*remainPct/100,14);}
    const fake={min:axis.min,max:axis.max,unit:axis.unit};
    ctx.save();ctx.translate(0,44);drawAxis(ctx,640,206,axis.min,axis.max,axis.unit,guessPct,reveal?truePct:null);ctx.restore();
  }
  const upd=()=>{if(guessPct==null){$("#gv").textContent=T("اسحب على الرسم أو هنا لوضع علامتك","Drag on the scene or here to place your mark");}else{const gv=axis.min+guessPct*(axis.max-axis.min);$("#gv").textContent=fmtVal(gv,axis.unit);$("#rg").classList.remove("unplaced");$("#cf").disabled=false;}draw(0,false);};
  $("#rg").addEventListener("input",e=>{guessPct=e.target.value/1000;upd();});
  upd();
  sceneDrag($("#cv"),{get:()=>guessPct,set:v=>{guessPct=v;$("#rg").value=Math.round(v*1000);upd();},min:0,max:1,off:()=>running});
  $("#cf").onclick=()=>{
    if(running)return;running=true;setPhase("run");$("#cf").disabled=true;$("#rg").disabled=true;
    const t0=performance.now();
    const step=t=>{const a=clamp((t-t0)/2200,0,1);draw(a,true);
      if(a<1)window.__raf=requestAnimationFrame(step);
      else{const guessVal=qVal(axis.min+guessPct*(axis.max-axis.min),axis.unit);
        const sc=scoreFromErr(Math.abs(guessVal-trueVal)/(axis.max-axis.min));
        decayFinish(exp,sc,carbon?
          (LANG==="en"?`The artefact's true age ≈ <b>${AR(trueVal)} years</b>. <b>Why?</b> The remaining carbon-14 is ${remainPct.toFixed(1)}% of the living level, and the number of half-lives in that fraction is log₂(100 ÷ ${remainPct.toFixed(1)}) = ${NV(Math.log2(100/remainPct))}, so the age = 5730 × ${NV(Math.log2(100/remainPct))} ≈ ${AR(trueVal)} years. Your estimate was ${fmtVal(guessVal,axis.unit)}${guessVal>trueVal*1.15?` — an age that large would have required only ${NV(100*Math.pow(.5,guessVal/5730),1)}% remaining, less than the measured ${remainPct.toFixed(1)}%, so the true age had to be younger`:guessVal<trueVal*0.85?` — an age that small would have left ${NV(100*Math.pow(.5,guessVal/5730),1)}% remaining, more than the measured ${remainPct.toFixed(1)}%, so the true age had to be older`:` — very close: you counted the halvings correctly`}.`:`عمر القطعة الحقيقي ≈ <b>${AR(trueVal)} سنة</b>. <b>ليه؟</b> الكربون-14 المتبقي ${remainPct.toFixed(1)}٪ من مستوى العينة الحية، وعدد أعمار النصف اللي في النسبة دي = log₂(100 ÷ ${remainPct.toFixed(1)}) = ${NV(Math.log2(100/remainPct))}، فالعمر = 5730 × ${NV(Math.log2(100/remainPct))} ≈ ${AR(trueVal)} سنة. تقديرك كان ${fmtVal(guessVal,axis.unit)}${guessVal>trueVal*1.15?` — وعمر بالحجم ده كان هيتطلب متبقي ${NV(100*Math.pow(.5,guessVal/5730),1)}٪ بس، أقل من المقاس ${remainPct.toFixed(1)}٪، فالعمر الحقيقي لازم يكون أصغر`:guessVal<trueVal*0.85?` — وعمر بالحجم ده كان هيسيب متبقي ${NV(100*Math.pow(.5,guessVal/5730),1)}٪، أكتر من المقاس ${remainPct.toFixed(1)}٪، فالعمر الحقيقي لازم يكون أكبر`:` — قريب جدًا: عدّيت التنصيفات صح`}.`):
          (LANG==="en"?`The true remaining amount is <b>${remainPct.toFixed(0)}%</b> and your prediction was ${fmtVal(guessVal,axis.unit)}. <b>Why?</b> After ${NV(hlCount,1)} half-lives the remaining fraction = (1/2)^${NV(hlCount,1)} = ${NV(remainPct,1)}% — every half-life halves what remains; this is an exponential curve, not a straight line${guessVal>remainPct*1.2?`, and your higher estimate suggests linear thinking: decay does not subtract a fixed amount each period, it halves`:guessVal<remainPct*0.8?`, and your lower estimate overshot the halving: even after several half-lives a real fraction always remains — it never reaches zero`:` — and your estimate tracked the halvings correctly`}.`:`المتبقي الحقيقي <b>${remainPct.toFixed(0)}٪</b> وتقديرك ${fmtVal(guessVal,axis.unit)}. <b>ليه؟</b> بعد ${NV(hlCount,1)} عمر نصف النسبة المتبقية = (1/2)^${NV(hlCount,1)} = ${NV(remainPct,1)}٪ — كل عمر نصف بينصّف المتبقي مهما كان؛ ده منحنى أسي مش خطي${guessVal>remainPct*1.2?`، وتقديرك الأعلى بيوحي بتفكير خطي: الاضمحلال لا يطرح مقدارًا ثابتًا كل فترة، بل يُنصّف`:guessVal<remainPct*0.8?`، وتقديرك الأقل بالغ في التنصيف: حتى بعد أعمار نصف كتير بيتبقى كسر حقيقي دايمًا — لا يصل لصفر أبدًا`:`، وتقديرك تتبع التنصيفات صح`}.`),carbon,remainPct);}};
    window.__raf=requestAnimationFrame(step);};
}
/* ---- DISPATCH: خطوتان منفصلتان — (١) الهدف والنظرية (٢) المعمل التفاعلي ---- */
let curExp=null,inLab=false;
function showExpStep(step){
  inLab=(step==="lab");
  $("#expPrep").style.display=inLab?"none":"block";
  $("#expLab").style.display=inLab?"block":"none";
  $$("#expSteps div").forEach(d=>d.classList.toggle("on",d.dataset.step===step));
}
function startLab(exp){
  stopTimers();setPhase("predict");
  /* Is this run today's daily challenge (first completion of the seeded
     experiment today)? Then the day's modifier is IN FORCE for the whole
     run: a banner names it above the stage, the no-givens modifier hides
     the givens panels, and the scoring/timing/rounds funnels consult
     ACTIVE_DAILY. Any other run clears it. */
  ACTIVE_DAILY=null;document.body.classList.remove("daily-nogivens");
  {const bn=document.getElementById("dailyModBanner");
   try{
     const dc=dailyChallenge();
     if(dc.exp.n===exp.n&&(S.dailyDay!==localDayNum()||(typeof DAILY_EXTRA_RUN!=="undefined"&&DAILY_EXTRA_RUN))){
       ACTIVE_DAILY={mod:dc.mod.k};
       if(dc.mod.k==="nogivens")document.body.classList.add("daily-nogivens");
       if(bn){bn.style.display="block";bn.innerHTML="<b>"+T("تحدي اليوم — المعدِّل الفعّال: ","Daily challenge — modifier in force: ")+dailyModName(dc.mod)+"</b> — "+dailyModDesc(dc.mod)+((typeof DAILY_EXTRA_RUN!=="undefined"&&DAILY_EXTRA_RUN)?T(" — محاولة إضافية 🎯 (من غير XP)"," — extra attempt 🎯 (no XP)"):"");}
     }else if(bn){bn.style.display="none";}
     if(dc.exp.n!==exp.n)DAILY_EXTRA_RUN=false;
   }catch(e){if(bn)bn.style.display="none";}}
  /* A (re)start wipes the previous result box completely — its buttons and
     summary belong to the finished run, and leaving them under the fresh lab
     is exactly the "stuck finished state" students reported on Retry. */
  const _fb=document.getElementById("expFeedback");
  if(_fb){_fb.className="feedback";_fb.innerHTML="";}
  /* LAB ENGINE (descriptor-driven benches): an experiment present in LAB_DEFS
     runs on the new hands-on bench instead of the legacy per-type starter.
     Everything above (daily modifier setup, feedback wipe) still applies,
     and completion still flows through completeExp unchanged. If the bench
     ever fails to build, the legacy starter below runs as before. */
  const _pbL=document.getElementById("phaseBar");
  if(typeof LAB_DEFS!=="undefined"&&LAB_DEFS[exp.n]&&typeof startBenchLab==="function"){
    if(_pbL)_pbL.style.display="none";
    const _msL=document.getElementById("labMission");if(_msL)_msL.style.display="none";
    try{startBenchLab(exp);return;}catch(err){if(window.console&&console.error)console.error("Bench init failed:",err);if(_pbL)_pbL.style.display="";}
  }
  if(_pbL)_pbL.style.display="";
  try{
    ({units:startUnits,heat:startHeat,marker:startMarker,choice:startChoice,circuit:startCircuit,
      digital:startDigital,geiger:startGeiger,photo:startPhoto,fringe:startFringe,decay:startDecay}[exp.type]||startMarker)(exp);
  }catch(err){
    /* Never fail silently: the learner is already on the lab screen — say so there
       and offer a working retry instead of a dead, empty stage. */
    if(window.console&&console.error)console.error("Lab init failed:",err);
    const st=document.getElementById("expStage");
    if(st){st.innerHTML=`<div class="notice"><b>${T("حصلت مشكلة أثناء تجهيز المعمل التفاعلي لهذه التجربة.","Something went wrong while preparing this experiment's interactive lab.")}</b><br>${T("تقدر تحاول مرة تانية — ولو المشكلة اتكررت ارجع للنظرية وادخل المعمل من جديد.","You can try again — if it keeps happening, go back to the theory and enter the lab once more.")}</div><button class="btn primary block" id="labRetry">${T("حاول تاني — افتح المعمل","Try again — open the lab")}</button>${feedbackBox()}`;
      const rb=document.getElementById("labRetry");if(rb)rb.onclick=()=>startLab(exp);}
  }
}
function enterLab(){
  if(!curExp)return;
  let toast="";
  try{
    if(!(S.theoryRead&&typeof S.theoryRead.has==="function"))S.theoryRead=(typeof theoryReadSet==="function")?theoryReadSet(S.theoryRead):new Set();
    if(!S.theoryRead.has(curExp.n)){S.theoryRead.add(curExp.n);gainXP(10,"theory");toast=T("+10 XP — قرأت النظرية كاملة وفتحت المعمل (مرة واحدة لكل تجربة)","+10 XP — you read the full theory and opened the lab (once per experiment)");}
  }catch(e){/* the XP bookkeeping must never block entering the lab */}
  showExpStep("lab");startLab(curExp);
  /* XP TOAST RULE: the theory-read award is announced by the transient
     toast only, exactly like the sign-in toast; nothing about the award
     stays sitting in the page. */
  if(toast)showXpToast(toast);
  window.scrollTo(0,0);
}
function openExp(n){
  stopTimers();
  ACTIVE_DAILY=null;document.body.classList.remove("daily-nogivens");{const bn=document.getElementById("dailyModBanner");if(bn)bn.style.display="none";}
  const exp=CATALOG.find(e=>e.n===n);if(!exp)return;
  if(!expVisible(n)){showScreen("scr-exps");return;}
  curExp=exp;S.lastExp=n;
  $("#expTitle").textContent=T("تجربة ","Experiment ")+AR(exp.n)+": "+(LANG==="en"?(EN_T[exp.n]||exp.t):exp.t);
  /* the specialty chip is painted ONCE, by visExpSpecChip() on the
     scr-exp show hook — it must not also be templated in here, or the
     instructions screen shows the classification chip twice */
  $("#expMeta").innerHTML=`<span class="chip l${exp.lvl}">${LVL[exp.lvl]}</span> <span class="tag">${LANG==="en"?(LAB_EN[exp.lab]||exp.lab):exp.lab}</span><span class="tag">${expTypeTag(exp)}</span>`;
  $("#expGoal").textContent=LANG==="en"?(EN_G[exp.n]||exp.goal):exp.goal;
  $("#expTheory").innerHTML=exp.theory.map(t=>`<li>${topicL(t)}</li>`).join("");
  $("#expTheoryBtn").onclick=()=>openPrint([exp]);
  showExpStep("prep");
  showScreen("scr-exp");
}
$("#enterLabBtn").onclick=enterLab;
$("#backToTheoryBtn").onclick=()=>{stopTimers();showExpStep("prep");window.scrollTo(0,0);};
/* The two step pills at the top of the experiment screen are real
   navigation, not just indicators: tapping the theory pill returns to
   the goal and theory (the exact Back button action), and tapping the
   lab pill enters the lab through the Enter button itself, so every
   wrapped behaviour of that button (theory XP, bench start) applies. */
$$("#expSteps div").forEach(d=>{
  d.style.cursor="pointer";
  d.setAttribute("role","button");
  d.onclick=()=>{
    if(d.dataset.step==="prep"){if(inLab)$("#backToTheoryBtn").click();}
    else if(d.dataset.step==="lab"){if(!inLab)$("#enterLabBtn").click();}
  };
});
$("#expBack").onclick=()=>{if(currentScreen==="scr-exp"&&inLab){stopTimers();showExpStep("prep");window.scrollTo(0,0);}else showScreen("scr-exps");};
renderHome();
