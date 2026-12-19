
"use strict";
/* ============================================================
   LAB MODULE LOADER: one loader for all 100 experiments.
   Each bench lives in its own module, assets/labs/expN.v1.js
   (the artifact serves only index.html + assets/, so that copy
   is tried first and no 404 precedes every bench), with
   labs/expN.v1.js as the standalone-deployment fallback. A module
   marks itself loaded as window.ORB_LAB_N and registers its
   builder in LAB_BENCH_BUILDERS. startBenchLab is wrapped
   once here: entering an experiment whose module is not yet
   loaded shows the loading card, fetches the module, then
   hands over to the original entry; a failed fetch shows a
   bilingual retry card and affects nothing else.
   ============================================================ */
(function(){
  var state={},queue={},tries={},pending={};
  var origStartBenchLab=startBenchLab;
  function stage(html){var st=document.getElementById("expStage");if(st)st.innerHTML=html;}
  function flush(n,ok){var q=queue[n]||[];queue[n]=[];q.forEach(function(f){f(ok);});}
  function ensureLab(n,done){
    if(window["ORB_LAB_"+n]){done(true);return;}
    (queue[n]=queue[n]||[]).push(done);
    if(state[n]==="loading")return;
    state[n]="loading";tries[n]=(tries[n]||0)+1;
    function attempt(src,fallback){
      var el=document.createElement("script");
      el.src=src+(tries[n]>1?("?retry="+tries[n]):"");el.async=true;
      el.onload=function(){
        if(window["ORB_LAB_"+n]){state[n]="loaded";flush(n,true);}
        else if(fallback)attempt(fallback,null);
        else{state[n]="failed";flush(n,false);}
      };
      el.onerror=function(){
        if(fallback)attempt(fallback,null);
        else{state[n]="failed";flush(n,false);}
      };
      document.head.appendChild(el);
    }
    var lv=(n===2)?"20261219a":(n===11||n===41||n===63)?"20261216t":"20261216e"; /* core-specialty tour: meter label, typed Geiger count */
    attempt("assets/labs/exp"+n+".v1.js?v="+lv,"labs/exp"+n+".v1.js?v="+lv);
  }
  window.__orbEnsureLab=ensureLab;
  startBenchLab=function(exp){
    if(!exp||typeof exp.n!=="number"||exp.n<1||exp.n>100||window["ORB_LAB_"+exp.n])
      return origStartBenchLab.apply(this,arguments);
    pending[exp.n]=exp;
    stage('<div style="padding:30px 18px;text-align:center"><p style="font-size:1.05rem;font-weight:700;margin:0 0 6px">'
      +T("جارٍ تحميل منصة تجربة "+exp.n+"…","Loading the Experiment "+exp.n+" bench…")
      +'</p><p class="small" style="margin:0">'
      +T("لحظة واحدة، تُجلب وحدة التجربة عند الطلب.","One moment, the experiment module is fetched on demand.")
      +"</p></div>");
    ensureLab(exp.n,function(ok){
      if(ok){pending[exp.n]=null;origStartBenchLab(exp);return;}
      stage('<div style="padding:30px 18px;text-align:center"><p style="font-size:1.05rem;font-weight:700;margin:0 0 8px">'
        +T("تعذّر تحميل وحدة تجربة "+exp.n,"The Experiment "+exp.n+" module could not be loaded")
        +'</p><p class="small" style="margin:0 auto 14px;max-width:520px">'
        +T("يبدو أن الاتصال انقطع أثناء جلب ملف التجربة. بقية المنصة تعمل كالمعتاد، ويمكنك إعادة المحاولة الآن.","The connection seems to have dropped while fetching the experiment file. The rest of the platform works as usual, and you can retry now.")
        +'</p><button type="button" class="btn primary" id="orbLabRetry" style="min-height:52px">'
        +T("إعادة المحاولة","Retry")+"</button></div>");
      var b=document.getElementById("orbLabRetry");
      if(b)b.onclick=function(){if(pending[exp.n])startBenchLab(pending[exp.n]);};
    });
  };
})();
