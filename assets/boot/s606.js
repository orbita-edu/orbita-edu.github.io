
"use strict";
/* ===== Room fill: zoom/pan, portrait live data, rotate pill ===== */
(function(){
  function L(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
  function enhance(shell){
    if(!shell||shell.dataset.orbDev1)return;
    var scene=shell.querySelector(".ww-scene");
    if(!scene)return;
    shell.dataset.orbDev1="1";
    var state={z:1,x:0,y:0};
    var portrait=window.matchMedia("(max-width:1023px) and (orientation:portrait)").matches;
    if(portrait)state.z=1;
    function svg(){return scene.querySelector("svg");}
    function apply(){
      var s=svg();if(!s)return;
      state.z=Math.max(1,Math.min(3,state.z));
      var r=scene.getBoundingClientRect();
      var mx=(state.z-1)*r.width/2+40,my=(state.z-1)*r.height/2+40;
      state.x=Math.max(-mx,Math.min(mx,state.x));
      state.y=Math.max(-my,Math.min(my,state.y));
      s.style.transform="translate("+state.x+"px,"+state.y+"px) scale("+state.z+")";
    }
    var ctl=document.createElement("div");ctl.className="ww-zoomctl";
    ctl.innerHTML='<button type="button" data-z="in" aria-label="'+L("تكبير الجهاز","Zoom in")+'">+</button>'+
      '<button type="button" data-z="out" aria-label="'+L("تصغير","Zoom out")+'">−</button>'+
      '<button type="button" data-z="reset" aria-label="'+L("إعادة الحجم","Reset zoom")+'">⟲</button>';
    scene.appendChild(ctl);
    ctl.addEventListener("click",function(e){
      var b=e.target.closest("button");if(!b)return;
      if(b.dataset.z==="in")state.z*=1.25;
      else if(b.dataset.z==="out")state.z/=1.25;
      else{state.z=1;state.x=0;state.y=0;}
      if(state.z<=1.01){state.z=1;state.x=0;state.y=0;}
      apply();
    });
    /* pan by dragging the room background; pinch to zoom.
       Apparatus drag handles keep their own targets: anything with a
       pointer/grab cursor, a button, or an input is never stolen. */
    var pointers={},pan=null,pinch=null;
    scene.addEventListener("pointerdown",function(e){
      if(e.target.closest(".ww-zoomctl,button,input,select,textarea"))return;
      pointers[e.pointerId]={x:e.clientX,y:e.clientY};
      var ids=Object.keys(pointers);
      if(ids.length===2){
        var a=pointers[ids[0]],b=pointers[ids[1]];
        pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:state.z};pan=null;return;
      }
      if(state.z<=1.01)return;
      var cur="";try{cur=getComputedStyle(e.target).cursor||"";}catch(err){}
      if(/pointer|grab|move|ew-resize|ns-resize/.test(cur))return;
      pan={id:e.pointerId,x:e.clientX,y:e.clientY,sx:state.x,sy:state.y};
    },true);
    scene.addEventListener("pointermove",function(e){
      if(pointers[e.pointerId])pointers[e.pointerId]={x:e.clientX,y:e.clientY};
      if(pinch){
        var ids=Object.keys(pointers);
        if(ids.length===2){
          var a=pointers[ids[0]],b=pointers[ids[1]];
          var d=Math.hypot(a.x-b.x,a.y-b.y);
          if(pinch.d>10){state.z=pinch.z*d/pinch.d;apply();}
        }
        return;
      }
      if(pan&&e.pointerId===pan.id){
        state.x=pan.sx+(e.clientX-pan.x);state.y=pan.sy+(e.clientY-pan.y);apply();
      }
    },true);
    function up(e){delete pointers[e.pointerId];if(pan&&e.pointerId===pan.id)pan=null;if(Object.keys(pointers).length<2)pinch=null;}
    scene.addEventListener("pointerup",up,true);
    scene.addEventListener("pointercancel",up,true);
    /* portrait live data panel under the apparatus */
    var centre=shell.querySelector(".ww-centre");
    var pdata=document.createElement("div");pdata.className="ww-pdata";
    pdata.innerHTML='<div class="ww-pdata-head"><span class="grow">'+L("قراءاتك ورسمك مباشرة","Your readings and graph, live")+'</span>'+
      '<button type="button" data-pd="table">'+L("الجدول","Table")+'</button>'+
      '<button type="button" data-pd="graph">'+L("الرسم","Graph")+'</button></div>'+
      '<div class="ww-pdata-body"><div class="ww-pdata-empty">'+
      L("سجّل أول قراءة من الجهاز وهتظهر هنا في جدولك ورسمك على طول.","Record your first reading on the apparatus and it appears here in your table and graph.")+
      '</div></div>';
    if(centre)centre.appendChild(pdata);
    pdata.addEventListener("click",function(e){
      var b=e.target.closest("button[data-pd]");if(!b)return;
      var tool=shell.querySelector('.ww-tool[data-ww="'+b.dataset.pd+'"]');
      if(tool)tool.click();
    });
    var lastSig="";
    function sync(){
      if(!document.body.contains(shell)){clearInterval(timer);return;}
      if(!window.matchMedia("(max-width:1023px) and (orientation:portrait)").matches)return;
      var body=pdata.querySelector(".ww-pdata-body");if(!body)return;
      var drawers=shell.querySelectorAll(".ww-drawer");
      var table=null,graphCv=null;
      drawers.forEach(function(d){
        var t=d.querySelector("table");if(t&&!table)table=t;
        var c=d.querySelector("canvas");if(c&&c.width>40)graphCv=c;
      });
      var sig=(table?table.innerHTML.length+":"+table.querySelectorAll("tbody tr").length:"0")+
        "|"+(graphCv?graphCv.width+"x"+graphCv.height:"0");
      /* graph redraws in place: refresh its copy every tick, table on change */
      if(sig!==lastSig){
        lastSig=sig;
        body.innerHTML="";
        var has=false;
        if(table){
          var rows=table.querySelectorAll("tbody tr");
          var real=0;rows.forEach(function(tr){var td=tr.querySelector("td");if(td&&td.colSpan<=1)real++;});
          if(real>0){body.appendChild(table.cloneNode(true));has=true;}
        }
        if(graphCv){
          var cv=document.createElement("canvas");
          cv.width=graphCv.width;cv.height=graphCv.height;cv.dataset.pdGraph="1";
          body.appendChild(cv);has=true;
        }
        if(!has)body.innerHTML='<div class="ww-pdata-empty">'+
          L("سجّل أول قراءة من الجهاز وهتظهر هنا في جدولك ورسمك على طول.","Record your first reading on the apparatus and it appears here in your table and graph.")+'</div>';
      }
      var mine=body.querySelector("canvas[data-pd-graph]");
      if(mine&&graphCv){
        if(mine.width!==graphCv.width||mine.height!==graphCv.height){mine.width=graphCv.width;mine.height=graphCv.height;}
        try{mine.getContext("2d").drawImage(graphCv,0,0);}catch(err){}
      }
    }
    var timer=setInterval(sync,900);sync();
    /* rotate pill auto-dismisses; portrait is a full workspace now */
    var rot=shell.querySelector(".ww-rotate");
    if(rot){
      var seen=false;
      var iv=setInterval(function(){
        if(!document.body.contains(shell)){clearInterval(iv);return;}
        if(rot.classList.contains("open")&&!seen){
          seen=true;
          setTimeout(function(){rot.classList.remove("open");},7000);
        }
      },600);
    }
    setTimeout(apply,350);setTimeout(apply,1200);
    window.addEventListener("resize",apply);
  }
  new MutationObserver(function(){
    var shell=document.querySelector(".ww-shell");
    if(shell)enhance(shell);
  }).observe(document.body,{childList:true,subtree:true});
  var s0=document.querySelector(".ww-shell");if(s0)enhance(s0);
})();

/* ===== Orbi to the max: live screen context + detailed teaching ===== */
(function(){
  if(typeof brainFetch!=="function")return;
  var prev=brainFetch;
  try{ORBI_CONF_THRESHOLD=0.8;}catch(e){}
  brainFetch=function(body,timeoutMs){
    try{
      if(body&&typeof body.message==="string"&&body.mode!=="tts"&&body.message.indexOf("[سياق أوربيتا]")<0){
        var ctx=[];
        try{
          if(typeof curExp!=="undefined"&&curExp&&(typeof currentScreen==="undefined"||currentScreen==="scr-exp")){
            ctx.push("التجربة الحالية: "+curExp.n+" — "+curExp.t);
            if(curExp.goal)ctx.push("هدفها: "+String(curExp.goal).slice(0,300));
          }else if(typeof currentScreen!=="undefined"&&currentScreen){
            ctx.push("الشاشة الحالية: "+currentScreen);
          }
          var step=document.querySelector(".ww-step");
          if(step&&step.textContent.trim())ctx.push("الخطوة الحالية في الغرفة: "+step.textContent.trim().slice(0,160));
          var prog=document.querySelector(".ww-prog");
          if(prog&&prog.textContent.trim())ctx.push("تقدم القراءات: "+prog.textContent.trim());
          var tbl=document.querySelector(".ww-drawer table");
          if(tbl){
            var rows=[];tbl.querySelectorAll("tbody tr").forEach(function(tr){
              var cells=[];tr.querySelectorAll("td").forEach(function(td){cells.push(td.textContent.trim());});
              if(cells.length&&cells.join("").length)rows.push(cells.join(" | "));
            });
            if(rows.length)ctx.push("قراءات الطالب المسجلة حتى الآن:\n"+rows.slice(-8).join("\n"));
          }
        }catch(e){}
        body.message=body.message+"\n\n[سياق أوربيتا]\n"+(ctx.length?ctx.join("\n")+"\n":"")+
          "تعليمات الرد: إنت أوربي، معلم أوربيتا. جاوب بالتفصيل وبأسلوب تعليمي واضح: الفكرة أولًا بلغة بسيطة، "+
          "ثم القانون أو العلاقة بصيغة رياضية عند الحاجة، ثم مثال عددي قصير، ثم ربط بما يفعله الطالب الآن على الشاشة إن وجد، "+
          "واختم بسؤال صغير يتحقق من فهمه أو خطوة عملية تالية. تقدر تجاوب في كل العلوم (فيزياء وكيمياء وأحياء ورياضيات وفلك وهندسة) "+
          "بعمق ودقة، ولو السؤال خارج العلم أعد توجيهه بلطف للتعلم. لا تنفذ خطوات التجربة بدل الطالب ولا تكشف القيم المخفية أو الإجابات النهائية للامتحان؛ وجّهه ليصل بنفسه.";
        body.detail="full";body.context=ctx.join("\n");
      }
    }catch(e){}
    return prev(body,timeoutMs||40000);
  };
})();

/* ===== Certificate: student writes their English name, PDF uses it ===== */
(function(){
  function L(ar,en){return (typeof LANG!=="undefined"&&LANG==="en")?en:ar;}
  function enhance(){
    var card=document.getElementById("certCardEl");
    if(!card||document.getElementById("certNameEn"))return;
    var nameEl=card.querySelector(".certname");if(!nameEl)return;
    var wrap=document.createElement("div");
    wrap.className="card";wrap.style.marginTop="12px";
    wrap.innerHTML='<label class="fldlbl" for="certNameEn">'+
      L("اسمك بالإنجليزية كما سيظهر على الشهادة","Your name in English, as it will appear on the certificate")+'</label>'+
      '<input class="fld" id="certNameEn" type="text" dir="ltr" maxlength="60" autocomplete="name" placeholder="e.g. Mohamed Nader Lotfy">'+
      '<p class="small" style="margin-top:6px">'+
      L("اكتبه هنا وهيتحدّث على الشهادة فورًا قبل تنزيل الـPDF.","Type it here and the certificate updates instantly before you download the PDF.")+'</p>';
    card.parentNode.insertBefore(wrap,card.nextSibling);
    var inp=wrap.querySelector("#certNameEn");
    var cur=(nameEl.textContent||"").trim();
    if(/^[A-Za-z]/.test(cur))inp.value=cur;
    inp.addEventListener("input",function(){
      var v=inp.value.trim();
      if(v)nameEl.textContent=v;
      try{
        if(typeof curAccount==="function"){var a=curAccount();if(a&&v)a.nameEn=v;}
        if(typeof CURRENT_USER!=="undefined"&&v)CURRENT_USER.nameEn=v;
      }catch(e){}
    });
  }
  new MutationObserver(function(){enhance();}).observe(document.body,{childList:true,subtree:true});
})();

/* ===== Stronger aims: the shortest goals gain count + benefit ===== */
(function(){
  var ADD={
    10:[" بجمع ست قراءات على الأقل موزعة على مدى الحجم كله، فتتحقق بنفسك أن حاصل ضرب الضغط في الحجم ثابت، وهي العلاقة التي تُبنى عليها فكرة الغاز المثالي كلها.",
        " Collect at least six readings spread over the whole volume range, and verify with your own numbers that pressure times volume stays constant, the relation the whole ideal-gas idea stands on."],
    13:[" بست قيم للتيار على الأقل، فتثبت أن المجال حول السلك يتناسب مع التيار وتقيس مركبة مجال الأرض الأفقية من ميل خطك أنت.",
        " Use at least six currents, prove the field around the wire is proportional to the current, and measure the Earth's horizontal field component from the slope of your own line."],
    5:[" عند ست درجات حرارة على الأقل، فتستخرج معامل التمدد الطولي من ميل خطك وتقارنه بالقيمة المقبولة للمعدن.",
       " At at least six temperatures, extract the linear expansion coefficient from your slope and compare it with the accepted value for the metal."],
    44:[" بقراءات متكررة لكل ماصّ، فتميز بنفسك بين قدرة اختراق ألفا وبيتا وجاما وتستخرج سُمك النصف لجاما من ميل خطك.",
        " With repeated counts for each absorber, distinguish the penetrating power of alpha, beta and gamma yourself and extract gamma's half-value thickness from your slope."],
    42:[" على فترات متساوية كافية لرسم خط مستقيم واضح، فتستخرج ثابت الاضمحلال وعمر النصف من ميل خطك أنت لا من قيمة جاهزة.",
        " Over enough equal intervals to draw a clear straight line, extract the decay constant and half-life from your own slope, not from a ready-made value."],
    38:[" بست درجات لتيار القاعدة على الأقل، فتقيس معامل تكبير التيار β من ميل خطك وتفهم كيف يتحكم تيار صغير في تيار أكبر منه بعشرات المرات.",
        " With at least six base-current steps, measure the current gain beta from your slope and see how a small current controls one tens of times larger."],
    31:[" عند زوايا متدرجة حول الحد الأدنى، فتحدد زاوية الإطفاء بدقة وتستخرج سُمك الغشاء من شرط التداخل المعلن.",
        " At stepped angles around the minimum, locate the extinction angle precisely and extract the film thickness from the stated interference condition."],
    36:[" عند ست زوايا على الأقل، فتختبر قانون رذرفورد نفسه: ميل خطك يجب أن يقترب من سالب أربعة، وهو الدليل الذي قلب صورة الذرة.",
        " At at least six angles, test Rutherford's law itself: your slope must approach minus four, the evidence that overturned the picture of the atom."],
    41:[" عند ست مسافات على الأقل، فتتحقق من قانون التربيع العكسي للإشعاع وتستخرج ثابت المصدر من ميل خطك.",
        " At at least six distances, verify the inverse-square law for radiation and extract the source constant from your slope."],
    19:[" عند ستة جهود على الأقل، فتستخرج مقاومة المصباح من ميل خطك وتحسب قدرته عند جهده المقنن، وهي نفس حسابات فاتورة الكهرباء.",
        " At at least six voltages, extract the lamp's resistance from your slope and compute its power at its rated voltage, the same arithmetic behind the electricity bill."],
    29:[" بدرجات دقيقة حول جهد الركبة، فترسم خاصية الدايود كاملة بيدك وتستخرج جهد الركبة والمقاومة الديناميكية من مماس الفرع الحاد.",
        " In fine steps around the knee, draw the diode's full characteristic by hand and extract the knee voltage and dynamic resistance from the steep-branch tangent."],
    43:[" لثماني نويات على الأقل من الخفيف إلى الثقيل، فترسم منحنى الاستقرار النووي بنفسك وتحدد أكثر النويات استقرارًا عند قمته.",
        " For at least eight nuclei from light to heavy, draw the nuclear stability curve yourself and identify the most stable nucleus at its peak."]
  };
  try{
    if(typeof CATALOG!=="undefined")CATALOG.forEach(function(e){
      var a=ADD[e.n];if(!a||e._aimDev1)return;e._aimDev1=1;
      if(e.goal&&e.goal.indexOf(a[0].slice(0,24))<0)e.goal=e.goal.replace(/\s+$/,"")+a[0];
    });
    if(typeof EN_G!=="undefined")Object.keys(ADD).forEach(function(k){
      if(EN_G[k]&&EN_G[k].indexOf(ADD[k][1].slice(0,24))<0)EN_G[k]=EN_G[k].replace(/\s+$/,"")+ADD[k][1];
    });
  }catch(e){}
})();
