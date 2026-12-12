
/* ================= LAB NOTEBOOK + ACCURACY + SPECIALTY CERTS =================
   (1) Lab notebook PDF: built ONLY from the learner's own stored report
       (S.reports[n], captured in completeExp from window.LAB_REPORT when a
       bench provides one) and rendered through the same html2canvas + jsPDF
       staging as the certificate PDFs.
   (2) Scientific accuracy profile on the progress screen: computed from
       the same stored reports (closeness of the extracted constant to the
       accepted value). Experiments with no accepted-value comparison are
       silently excluded.
   (3) Specialty certificates: 12 cards from SPECIALTIES, issued through
       the existing platform certificate RPC with kind "specialty" and
       ref = the specialty key, viewed and downloaded through the existing
       platform certificate viewer. */
Object.assign(I18N,{
"prog_acc_h":["دقّتك العلمية ودفاتر المختبر","Your scientific accuracy and lab notebooks"],
"certs_spec_h":["شهادات التخصصات","Specialty certificates"],
"certs_spec_d":["شهادة لكل تخصص من تخصصات المختبر الاثني عشر: أكمل كل تجارب التخصص ويظهر لك زرار طلب الشهادة، فتُصدر بنفس نظام شهادات المنصة وبكود تحقق خاص بها.","One certificate for each of the laboratory's twelve specialties: complete every experiment of a specialty and its claim button appears, issued through the same platform certificate system with its own verification code."]});

/* ---------- shared helpers ---------- */
function nbExpTitle(n){
  const e=(typeof CATALOG!=="undefined")?CATALOG.find(x=>x.n===n):null;
  if(!e)return T("تجربة ","Experiment ")+AR(n);
  return (LANG==="en"?(EN_T[n]||e.t):e.t);
}
function nbHolderName(){
  try{const a=(typeof curAccount==="function")?curAccount():null;if(a)return (LANG==="en"?(a.nameEn||a.name):a.name)||"";}catch(e){}
  try{if(typeof pcHolderName==="function")return pcHolderName();}catch(e){}
  return "";
}
function nbReports(){return (typeof S!=="undefined"&&S&&S.reports&&typeof S.reports==="object")?S.reports:{};}
function accEntries(){
  const out=[],reps=nbReports();
  Object.keys(reps).forEach(k=>{
    const r=reps[k];
    if(r&&r.result&&typeof r.result.errPct==="number"&&isFinite(r.result.errPct)&&r.result.accepted!=null)
      out.push({n:+k,err:r.result.errPct,rep:r});
  });
  return out;
}
window.__accTest={entries:accEntries};

/* ---------- (2) accuracy profile ---------- */
function renderAccuracy(){
  const box=document.getElementById("progAccuracy");if(!box)return;
  const reps=nbReports(),repKeys=Object.keys(reps).map(Number).filter(n=>reps[n]).sort((a,b)=>a-b);
  const es=accEntries();
  let h="";
  if(!es.length){
    h+=`<p class="small">${T("لسه مفيش نتائج استخراج محفوظة عندك: لما تكمّل تجربة فيها مقارنة بقيمة مقبولة، هتتحسب دقّتك هنا من نتيجتك الفعلية أنت، وتقدر تنزّل دفتر مختبر رسمي لكل تجربة كمّلتها.","No saved extraction results yet: once you complete an experiment that compares against an accepted value, your accuracy will be computed here from your own actual result, and you can download an official lab notebook for every experiment you complete.")}</p>`;
  }else{
    const overall=es.reduce((sm,e)=>sm+(100-e.err),0)/es.length;
    const best=es.reduce((a,b)=>b.err<a.err?b:a),worst=es.reduce((a,b)=>b.err>a.err?b:a);
    h+=`<div class="row between"><span>${T("دقّتك الإجمالية","Your overall accuracy")}</span><b style="font-size:1.25rem">${AR(overall.toFixed(1))}${LANG==="en"?"%":"٪"}</b></div>
    <div class="pbar" style="margin:6px 0 4px"><i style="width:${Math.max(0,Math.min(100,overall)).toFixed(1)}%"></i></div>
    <p class="small">${T("محسوبة من قرب الثوابت اللي استخرجتها بنفسك من القيم المقبولة في ","Computed from how close the constants you extracted yourself came to the accepted values across ")}${AR(es.length)}${T(" تجربة."," experiments.")}</p>`;
    const bySpec={};
    es.forEach(e=>{const sp=(typeof EXP_SPEC!=="undefined")?EXP_SPEC[e.n]:null;if(!sp)return;(bySpec[sp.id]=bySpec[sp.id]||{sp:sp,list:[]}).list.push(e);});
    const specRows=Object.keys(bySpec).map(id=>bySpec[id]).sort((a,b)=>a.sp.ar.localeCompare(b.sp.ar));
    if(specRows.length){
      h+=`<h3 style="margin:14px 0 6px;font-size:1rem">${T("دقّتك في كل تخصص","Your accuracy in each specialty")}</h3>`;
      specRows.forEach(g=>{
        const avg=g.list.reduce((sm,e)=>sm+(100-e.err),0)/g.list.length;
        h+=`<div class="row between" style="margin-top:8px"><span class="small" style="font-weight:700">${escHTML(specName(g.sp))}</span><b>${AR(avg.toFixed(1))}${LANG==="en"?"%":"٪"}</b></div><div class="pbar" style="margin-top:3px"><i style="width:${Math.max(0,Math.min(100,avg)).toFixed(1)}%"></i></div>`;
      });
    }
    h+=`<div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">
      <span class="chip l0">🏆 ${T("الأدق:","Most accurate:")} ${escHTML(nbExpTitle(best.n))} (${AR(best.err.toFixed(2))}${LANG==="en"?"%":"٪"} ${T("خطأ","error")})</span>
      <span class="chip l0">🎯 ${T("الأقل دقة:","Least accurate:")} ${escHTML(nbExpTitle(worst.n))} (${AR(worst.err.toFixed(2))}${LANG==="en"?"%":"٪"} ${T("خطأ","error")})</span>
    </div>`;
  }
  if(repKeys.length){
    h+=`<h3 style="margin:16px 0 6px;font-size:1rem">📓 ${T("دفاتر المختبر الرسمية","Official lab notebooks")}</h3>`;
    h+=repKeys.map(n=>{
      const r=reps[n];
      const d=r&&r.t?escHTML(qzDateStr(new Date(r.t).toISOString())):"";
      return `<div class="row between" style="padding:8px 0;border-top:1px solid var(--line)"><span><b>${AR(n)}. ${escHTML(nbExpTitle(n))}</b>${d?`<br><span class="small">${d}</span>`:""}</span><button class="btn sm" data-nbpdf="${n}">${T("📓 تنزيل الدفتر PDF","📓 Download notebook PDF")}</button></div>`;
    }).join("");
  }
  box.innerHTML=h;
  box.querySelectorAll("[data-nbpdf]").forEach(b=>{b.onclick=()=>nbDownloadPdf(+b.dataset.nbpdf);});
}
const _rpNb=renderProgress;
renderProgress=function(){_rpNb();try{renderAccuracy();}catch(e){}};

/* ---------- (1) lab notebook PDF ---------- */
function nbGraphSVG(rep){
  const pts=(rep&&rep.graph&&Array.isArray(rep.graph.pts))?rep.graph.pts.filter(p=>p&&isFinite(+p[0])&&isFinite(+p[1])):[];
  if(pts.length<2)return "";
  const W=660,H=300,PL=64,PR=16,PT=16,PB=44;
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  pts.forEach(p=>{x0=Math.min(x0,+p[0]);x1=Math.max(x1,+p[0]);y0=Math.min(y0,+p[1]);y1=Math.max(y1,+p[1]);});
  if(x1<=x0)x1=x0+1;if(y1<=y0)y1=y0+1;
  const padY=(y1-y0)*0.08;y0-=padY;y1+=padY;
  const X=v=>PL+(v-x0)/(x1-x0)*(W-PL-PR),Y=v=>PT+(y1-v)/(y1-y0)*(H-PT-PB);
  let grid="";
  for(let i=0;i<=4;i++){
    const yv=y0+(y1-y0)*i/4,y=Y(yv);
    grid+=`<line x1="${PL}" y1="${y.toFixed(1)}" x2="${W-PR}" y2="${y.toFixed(1)}" stroke="#e3e8e3" stroke-width="1"/><text x="${PL-8}" y="${(y+4).toFixed(1)}" font-size="11" fill="#555" text-anchor="end">${yv.toFixed(1)}</text>`;
    const xv=x0+(x1-x0)*i/4,x=X(xv);
    grid+=`<text x="${x.toFixed(1)}" y="${H-PB+20}" font-size="11" fill="#555" text-anchor="middle">${Math.round(xv)}</text>`;
  }
  const line=pts.map(p=>X(+p[0]).toFixed(1)+","+Y(+p[1]).toFixed(1)).join(" ");
  const dots=pts.map(p=>`<circle cx="${X(+p[0]).toFixed(1)}" cy="${Y(+p[1]).toFixed(1)}" r="3" fill="#0b766e"/>`).join("");
  const ca=(rep.cols&&rep.cols.a)?(LANG==="en"?rep.cols.a[1]:rep.cols.a[0]):"x";
  const cb=(rep.cols&&rep.cols.b)?(LANG==="en"?rep.cols.b[1]:rep.cols.b[0]):"y";
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" dir="ltr">
    ${grid}
    <line x1="${PL}" y1="${PT}" x2="${PL}" y2="${H-PB}" stroke="#999" stroke-width="1.2"/>
    <line x1="${PL}" y1="${H-PB}" x2="${W-PR}" y2="${H-PB}" stroke="#999" stroke-width="1.2"/>
    <polyline points="${line}" fill="none" stroke="#0b766e" stroke-width="2.2"/>${dots}
    <text x="${(W/2).toFixed(0)}" y="${H-6}" font-size="12" fill="#333" text-anchor="middle">${escHTML(ca)}</text>
    <text x="16" y="${(H/2).toFixed(0)}" font-size="12" fill="#333" text-anchor="middle" transform="rotate(-90 16 ${(H/2).toFixed(0)})">${escHTML(cb)}</text>
  </svg>`;
}
function nbCardHTML(n){
  const rep=nbReports()[n];if(!rep)return "";
  const sp=(typeof EXP_SPEC!=="undefined")?EXP_SPEC[n]:null;
  const def=(typeof LAB_DEFS!=="undefined")?LAB_DEFS[n]:null;
  const goal=def?(LANG==="en"?(def.goalEn||def.goal):def.goal):"";
  const ca=(rep.cols&&rep.cols.a)?(LANG==="en"?rep.cols.a[1]:rep.cols.a[0]):"x";
  const cb=(rep.cols&&rep.cols.b)?(LANG==="en"?rep.cols.b[1]:rep.cols.b[0]):"y";
  const metaLbl={m:["كتلة قرص النحاس m","Brass disc mass m"],d:["قطر القرصين d","Diameter of the discs d"],L:["سُمك القرص الرديء L","Thickness of the poor disc L"],Tr:["حرارة الغرفة","Room temperature"],T1:["حرارة البخار T_1","Steam temperature T_1"],T2:["حرارة الاستقرار T_2","Steady temperature T_2"]};
  const metaUnit={m:"g",d:"mm",L:"mm",Tr:"°C",T1:"°C",T2:"°C"};
  let metaHTML="";
  if(rep.meta){
    const rows=Object.keys(rep.meta).filter(k=>rep.meta[k]!=null&&metaLbl[k]).map(k=>`<div class="nb-xrow"><span>${escHTML(LANG==="en"?metaLbl[k][1]:metaLbl[k][0])}</span><b dir="ltr">${(+rep.meta[k]).toFixed(2)} ${metaUnit[k]||""}</b></div>`).join("");
    if(rows)metaHTML=`<h3 class="nb-h">${T("قياساتك الأولية","Your initial measurements")}</h3><div class="nb-xbox">${rows}</div>`;
  }
  let tableHTML="";
  if(Array.isArray(rep.rows)&&rep.rows.length){
    tableHTML=`<h3 class="nb-h">${T("جدول قراءاتك","Your readings table")}</h3><table class="nb-table" dir="ltr"><thead><tr><th>#</th><th>${escHTML(ca)}</th><th>${escHTML(cb)}</th></tr></thead><tbody>${
      rep.rows.map((r,i)=>`<tr><td>${i+1}</td><td>${r&&r[0]!=null?r[0]:""}</td><td>${r&&r[1]!=null?r[1]:""}</td></tr>`).join("")
    }</tbody></table>`;
  }
  const graph=nbGraphSVG(rep);
  const graphHTML=graph?`<h3 class="nb-h">${T("رسمك البياني من بياناتك","Your graph, from your data")}</h3><div class="nb-graph">${graph}</div>`:"";
  let resHTML="";
  if(rep.result){
    const rs=rep.result;
    resHTML=`<h3 class="nb-h">${T("الاستخراج والنتيجة","Extraction and result")}</h3><div class="nb-xbox">
      <div class="nb-xrow"><span>${T("الثابت المستخرج","Extracted constant")} ${escHTML(rs.sym||"")}</span><b dir="ltr">${typeof rs.value==="number"?rs.value.toFixed(3):escHTML(String(rs.value||""))} ${escHTML(rs.unit||"")}</b></div>
      ${rs.accepted!=null?`<div class="nb-xrow"><span>${T("القيمة المقبولة","Accepted value")}</span><b dir="ltr">${rs.accepted} ${escHTML(rs.unit||"")}</b></div>`:""}
      ${typeof rs.errPct==="number"?`<div class="nb-xrow"><span>${T("نسبة الخطأ","Percentage error")}</span><b dir="ltr">${rs.errPct.toFixed(2)}%</b></div>`:""}
      ${typeof rep.sc==="number"?`<div class="nb-xrow"><span>${T("درجة التجربة","Experiment score")}</span><b dir="ltr">${rep.sc} / 100</b></div>`:""}
    </div>`;
  }
  return `<div class="nbcard" id="nbCardEl" dir="${LANG==="en"?"ltr":"rtl"}">
    <div class="nb-head"><img src="${ORB_LOGO_L}" alt="" style="height:54px;width:auto"><div><b style="font-size:1.05rem">${T("أوربيتا","Orbita")}</b><div class="small">${T("مختبر الحدس الفيزيائي","Physics Intuition Lab")}</div></div></div>
    <h2 class="nb-title">📓 ${T("دفتر المختبر الرسمي","Official Lab Notebook")}</h2>
    <div class="nb-xbox">
      <div class="nb-xrow"><span>${T("التجربة","Experiment")}</span><b>${n}. ${escHTML(nbExpTitle(n))}</b></div>
      ${sp?`<div class="nb-xrow"><span>${T("التخصص","Specialty")}</span><b>${escHTML(specName(sp))}</b></div>`:""}
      <div class="nb-xrow"><span>${T("اسم المتعلم","Learner name")}</span><b>${escHTML(nbHolderName()||T("الطالب","The student"))}</b></div>
      <div class="nb-xrow"><span>${T("التاريخ","Date")}</span><b>${escHTML(qzDateStr(new Date(rep.t||Date.now()).toISOString()))}</b></div>
    </div>
    ${goal?`<h3 class="nb-h">${T("هدف التجربة","Aim of the experiment")}</h3><p class="nb-p">${escHTML(goal)}</p>`:""}
    ${metaHTML}${tableHTML}${graphHTML}${resHTML}
    <p class="small" style="margin-top:14px;text-align:center">${T("هذا الدفتر مولّد من قراءات المتعلم ونتائجه الفعلية داخل المنصة.","This notebook is generated from the learner's own readings and actual results inside the platform.")}</p>
  </div>`;
}
async function nbDownloadPdf(n){
  const html=nbCardHTML(n);
  if(!html){if(typeof toast==="function")toast(T("لسه مفيش دفتر محفوظ للتجربة دي.","No saved notebook for this experiment yet."));return;}
  try{
    if(!(window.html2canvas&&window.jspdf&&window.jspdf.jsPDF)){
      await new Promise(res=>{
        let c=0;const done=()=>{if(++c>=2)res();};
        const s1=document.createElement("script");s1.src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js";s1.onload=done;s1.onerror=done;document.head.appendChild(s1);
        const s2=document.createElement("script");s2.src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";s2.onload=done;s2.onerror=done;document.head.appendChild(s2);
        setTimeout(res,8000);
      });
    }
    if(!(window.html2canvas&&window.jspdf&&window.jspdf.jsPDF)){
      if(typeof toast==="function")toast(T("تعذّر تجهيز مكوّنات إنشاء ملف PDF، أعد تحميل الصفحة وحاول مرة أخرى.","The PDF components could not be prepared, reload the page and try again."));
      return;
    }
    if(typeof toast==="function")toast(T("جارٍ تجهيز دفتر المختبر PDF…","Preparing your lab notebook PDF…"),true);
    let st=document.getElementById("pdfStage");
    if(!st){st=document.createElement("div");st.id="pdfStage";document.body.appendChild(st);}
    st.setAttribute("dir",LANG==="en"?"ltr":"rtl");
    st.innerHTML=`<section class="pdf-exp nb-sec">${html}</section>`;
    const sec=st.querySelector(".pdf-exp");
    const canvas=await html2canvas(sec,{scale:2,backgroundColor:"#ffffff",useCORS:true,logging:false});
    const doc=new window.jspdf.jsPDF({unit:"mm",format:"a4",orientation:"portrait",compress:true});
    const M=12,PW=210-2*M,PH=297-2*M;
    const pxPerMm=canvas.width/PW;
    const pagePx=Math.floor(PH*pxPerMm);
    let y=0,pages=0;
    while(y<canvas.height){
      const sliceH=Math.min(pagePx,canvas.height-y);
      const part=document.createElement("canvas");part.width=canvas.width;part.height=sliceH;
      part.getContext("2d").drawImage(canvas,0,y,canvas.width,sliceH,0,0,canvas.width,sliceH);
      if(pages>0)doc.addPage();
      doc.addImage(part.toDataURL("image/jpeg",0.96),"JPEG",M,M,PW,sliceH/pxPerMm);
      y+=sliceH;pages++;
    }
    doc.save("orbita-lab-notebook-"+n+".pdf");
    st.innerHTML="";
    if(typeof toast==="function")toast(T("تم تنزيل دفتر المختبر PDF ✓","Your lab notebook PDF has been downloaded ✓"));
  }catch(e){
    if(typeof toast==="function")toast(T("حدثت مشكلة أثناء توليد ملف PDF، حاول مرة أخرى.","Something went wrong while generating the PDF, please try again."));
  }
}

/* ---------- (3) specialty certificates ---------- */
const SPEC_VIS={measure:{c:"#0e7c9c",i:"target"},mech:{c:"#b45309",i:"flask"},matter:{c:"#7c3aed",i:"atom"},fluids:{c:"#0284c7",i:"grid"},heat:{c:"#dc2626",i:"flask"},elec:{c:"#b8860b",i:"star"},mag:{c:"#4f46e5",i:"atom"},waves:{c:"#059669",i:"target"},optics:{c:"#0891b2",i:"diamond"},electronics:{c:"#9333ea",i:"grid"},modern:{c:"#a87408",i:"crown"},nuclear:{c:"#b3352c",i:"medal"}};
window.SPEC_VIS=SPEC_VIS;
const SP_CERT_DEFS=(typeof SPECIALTIES!=="undefined"?SPECIALTIES:[]).map(sp=>{
  const v=SPEC_VIS[sp.id]||{};
  return {kind:"specialty",ref:sp.id,icon:v.i||"flask",color:v.c||"#0b766e",sp:sp,
    tAr:"شهادة تخصص "+sp.ar,tEn:sp.en+" Specialty Certificate",
    rAr:"أكملت كل تجارب تخصص "+sp.ar+" ("+sp.exps.length+" تجارب)",
    rEn:"Completed every experiment of the "+sp.en+" specialty ("+sp.exps.length+" experiments)"};
});
SP_CERT_DEFS.forEach(d=>{PCERT.defMap["specialty:"+d.ref]=d;});
function spCertProgress(def){
  let c=0;def.sp.exps.forEach(n=>{if(typeof S!=="undefined"&&S.done&&S.done.has(n))c++;});
  const total=def.sp.exps.length;
  return {cur:c,total:total,eligible:c>=total,label:AR(c)+" / "+AR(total)+" "+T("تجربة","experiments")};
}
function spCertCardHTML(def){
  const key="specialty:"+def.ref;
  const cert=PCERT.mine[key]||null;
  const pr=spCertProgress(def);
  const pct=pr.total?Math.max(0,Math.min(100,Math.round(100*pr.cur/pr.total))):0;
  let foot="";
  if(cert){
    foot=`<p class="small" style="margin-top:8px">${T("كود الشهادة:","Certificate code:")} <b dir="ltr">${escHTML(cert.code||"")}</b><br>${T("تاريخ الإصدار:","Issued:")} ${escHTML(qzDateStr(cert.issued_at))}</p>
    <div class="row" style="gap:8px;margin-top:8px"><button class="btn primary sm grow" data-pcview="${key}">${T("عرض الشهادة","View certificate")}</button><button class="btn sm grow" data-pcpdf="${key}">${T("تحميل PDF","Download PDF")}</button></div>`;
  }else if(!PCERT.loaded){
    foot=`<p class="small" style="margin-top:8px">${T("جارٍ التحقق من شهاداتك من السيرفر…","Checking your certificates with the server…")}</p>`;
  }else if(pr.eligible){
    foot=`<button class="btn primary block" data-pcissue="${key}" style="margin-top:10px">${T("اطلب شهادة التخصص","Claim the specialty certificate")}</button><p class="small" id="pcMsg-specialty-${def.ref}" style="color:var(--red);font-weight:700;margin-top:6px;min-height:1em"></p>`;
  }else{
    foot=`<p class="small" style="margin-top:8px">${T("كمّل كل تجارب هذا التخصص وهتتفتح لك شهادته.","Complete every experiment of this specialty and its certificate unlocks.")}</p>`;
  }
  return `<div class="pccard${cert?" issued":""}${PCERT.justIssued===key?" just":""}">
    <div class="row" style="align-items:flex-start;gap:10px">
      <span class="pcic" style="color:${def.color}">${PC_ICONS[def.icon]||""}</span>
      <div class="grow" style="min-width:0"><b>${escHTML(pcDefName(def))}</b><div class="small">${escHTML(specName(def.sp))}</div></div>
      ${cert?`<span class="chip l0" style="flex:0 0 auto">${T("مُصدرة ✓","Issued ✓")}</span>`:""}
    </div>
    <div class="row between" style="margin-top:10px"><span class="small">${T("إتمام التخصص","Specialty completion")}</span><b>${pr.label}</b></div>
    <div class="pbar" style="margin-top:4px"><i style="width:${pct}%"></i></div>
    ${foot}
  </div>`;
}
function renderSpecGrid(){
  const grid=document.getElementById("pcSpecGrid");if(!grid)return;
  grid.innerHTML=SP_CERT_DEFS.map(spCertCardHTML).join("");
  grid.querySelectorAll("[data-pcissue]").forEach(b=>{b.onclick=()=>pcIssue(b.dataset.pcissue,b);});
  grid.querySelectorAll("[data-pcview]").forEach(b=>{b.onclick=()=>{PCERT.view=b.dataset.pcview;renderCerts();window.scrollTo(0,0);};});
  grid.querySelectorAll("[data-pcpdf]").forEach(b=>{b.onclick=()=>pcPdfFromCard(b.dataset.pcpdf);});
  if(!PCERT.loaded&&typeof pcLoad==="function"){pcLoad().then(()=>{try{renderSpecGrid();}catch(e){}});}
}
const _rcNb2=renderCerts;
renderCerts=function(){
  _rcNb2();
  try{
    const main=document.getElementById("certsMain");
    if(main&&main.style.display!=="none"&&!PCERT.view)renderSpecGrid();
  }catch(e){}
};
window.__spCertTest={defs:SP_CERT_DEFS,progress:spCertProgress};
try{applyLang(LANG);}catch(e){}
