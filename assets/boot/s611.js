
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
/* Book-internal benches load lazily on first use (s631): 116
   lesson benches that live only inside their book course and
   are never registered with the 120 core experiments. */
try{if(typeof S!=="undefined"){if(!S.bookPass||typeof S.bookPass!=="object")S.bookPass={};window.__ORB_BOOK_PASS=S.bookPass;
 if(!S.bookBench||typeof S.bookBench!=="object")S.bookBench={};window.__ORB_BOOK_BENCH_STATE=S.bookBench;}}catch(e){}
window.__ORB_BOOK_PASS=window.__ORB_BOOK_PASS||{};
window.__ORB_BOOK_BENCH_STATE=window.__ORB_BOOK_BENCH_STATE||{};
/* One save path for ALL book progress (unit exams + lesson benches):
   account snapshot on this device + auth metadata on the server, so
   progress returns on the next sign-in and on other devices. */
window.__ORB_SAVE_BOOK_PROGRESS=function(){
  try{if(typeof S!=="undefined"){S.bookPass=window.__ORB_BOOK_PASS;S.bookBench=window.__ORB_BOOK_BENCH_STATE;}}catch(e){}
  try{if(typeof saveCurrentAccount==="function")saveCurrentAccount();}catch(e){}
  try{if(typeof sbServerSession==="function"&&sbServerSession()&&typeof SB!=="undefined"&&SB)
    SB.auth.updateUser({data:{book_pass:window.__ORB_BOOK_PASS,book_bench:window.__ORB_BOOK_BENCH_STATE}}).catch(function(){});}catch(e){}
  try{if(window.__ORB_BOOK_GATE_REFRESH)window.__ORB_BOOK_GATE_REFRESH();}catch(e){}
};
window.__ORB_LOAD_BOOK_BENCH=function(){
  if(window.__ORB_BOOK_BENCH)return Promise.resolve(true);
  if(window.__orbBookBenchP)return window.__orbBookBenchP;
  window.__orbBookBenchP=new Promise(function(resolve){
    var sc=document.createElement("script");
    sc.src="assets/boot/s631.js?v=20261213n";
    sc.onload=function(){resolve(!!window.__ORB_BOOK_BENCH);};
    sc.onerror=function(){window.__orbBookBenchP=null;resolve(false);};
    document.head.appendChild(sc);
  });
  return window.__orbBookBenchP;
};
function expTitle(n){
  try{var e=(typeof CATALOG!=="undefined")?CATALOG.find(function(x){return x.n===n;}):null;
    if(e)return (typeof LANG!=="undefined"&&LANG==="en"&&typeof EN_T!=="undefined"&&EN_T[n])?EN_T[n]:e.t;}catch(err){}
  return "";
}
function expChips(nums){
  if(!nums||!nums.length)return "";
  return '<div class="expchips">'+nums.map(function(n){
    return '<button type="button" data-openexp="'+n+'">'+L("تجربة ","Experiment ")+n+" · "+expTitle(n)+'</button>';
  }).join("")+'</div>';
}
function quizHTML(uid,quiz){
  return '<div class="quiz" data-quiz="'+uid+'"><h4>'+L("امتحان الوحدة القصير","Unit quick exam")+'</h4>'+
   quiz.map(function(q,qi){
     return '<div class="q"><p>'+(qi+1)+'. '+q.q+'</p>'+
       q.o.map(function(o,oi){
         return '<label><input type="radio" name="'+uid+'q'+qi+'" value="'+oi+'"> '+o+'</label>';
       }).join("")+'<div class="why">'+q.why+'</div></div>';
   }).join("")+
   '<button type="button" data-checkquiz="'+uid+'">'+L("صحّح الامتحان","Check exam")+'</button> '+
   '<span data-quizscore="'+uid+'" style="font-weight:800"></span></div>';
}
function wireQuiz(root,units,prefix){
  root.querySelectorAll("[data-checkquiz]").forEach(function(btn){
    btn.onclick=function(){
      var uid=btn.dataset.checkquiz;
      var unit=units.find(function(u,i){return prefix+i===uid;});
      if(!unit)return;
      var box=root.querySelector('[data-quiz="'+uid+'"]'),score=0;
      unit.quiz.forEach(function(q,qi){
        var sel=box.querySelector('input[name="'+uid+'q'+qi+'"]:checked');
        var labels=box.querySelectorAll('.q')[qi].querySelectorAll("label");
        labels.forEach(function(lb,oi){
          lb.classList.toggle("ok",oi===q.a);
          lb.classList.toggle("no",!!sel&&+sel.value===oi&&oi!==q.a);
        });
        box.querySelectorAll(".why")[qi].classList.add("show");
        if(sel&&+sel.value===q.a)score++;
      });
      var el=root.querySelector('[data-quizscore="'+uid+'"]');
      var need=Math.ceil(unit.quiz.length*0.75);
      var passed=score>=need;
      el.textContent=L("نتيجتك: ","Your score: ")+score+" / "+unit.quiz.length+
        (passed
          ?L(" — نجحت، والوحدة التالية مفتوحة الآن. المهارة المكتسبة: "," — passed, and the next unit is now open. Skill learned: ")+unit.t
          :L(" — تحتاج "+need+" على الأقل لفتح الوحدة التالية. راجع الشرح تحت كل سؤال ثم أعد المحاولة",
              " — you need at least "+need+" to open the next unit. Read the explanation under each question, then retry"));
      if(passed){
        window.__ORB_BOOK_PASS[uid]=true;
        /* persist with the account: progress snapshot + server metadata,
           so a passed unit stays open on the next sign-in / device */
        try{if(typeof S!=="undefined"){if(!S.bookPass||typeof S.bookPass!=="object")S.bookPass={};S.bookPass[uid]=true;window.__ORB_BOOK_PASS=S.bookPass;}}catch(e){}
        if(window.__ORB_SAVE_BOOK_PROGRESS)window.__ORB_SAVE_BOOK_PROGRESS();
        var badge=root.querySelector('[data-unitdone="'+uid+'"]');
        if(badge)badge.textContent=" ✓ "+L("مكتملة","Complete");
      }
    };
  });
}
function wireExps(root){
  root.querySelectorAll("[data-openexp]").forEach(function(b){
    b.onclick=function(){if(typeof openExp==="function")openExp(+b.dataset.openexp);};
  });
}
/* Generic book world: cover + flow + units (lessons, reading, platform experiments, exam) */
function bookWorld(screenId,cfg){
  var scr=W2.makeScreen(screenId);
  scr.innerHTML='<div class="w2-wrap">'+W2.head(cfg.title,cfg.sub)+
   '<div class="bookrow">'+W2.bookCover(cfg.cls,cfg.kicker,cfg.book,cfg.bookSub,cfg.author)+
   '<div class="bookinfo"><h3>'+cfg.book+'</h3><p>'+cfg.about+'</p>'+
   '<div class="flowsteps"><span>'+L("١ اقرأ الوحدة","1 Read the unit")+'</span><span class="flowarrow">←</span>'+
   '<span>'+L("٢ طبّق في التجارب","2 Apply in experiments")+'</span><span class="flowarrow">←</span>'+
   '<span>'+L("٣ امتحن نفسك","3 Test yourself")+'</span><span class="flowarrow">←</span>'+
   '<span>'+L("٤ انتقل للوحدة التالية","4 Next unit")+'</span></div>'+
   '<p class="small">'+cfg.note+'</p>'+
   '<button type="button" class="btn" data-bookpdf="1" style="min-height:48px;margin-top:8px">'+
   L("نزّل PDF نظريات دروس الكتاب (بدون أسئلة الامتحان)","Download book lesson-theories PDF (no exam questions)")+'</button></div></div>'+
   '<div class="w2-sec"><h3>'+L("وحدات الكتاب","Book units")+'</h3>'+
   cfg.units.map(function(u,i){
     return '<div class="b-lab" data-unit-card="1" data-book-screen="'+screenId+'" data-unit-index="'+i+'" data-quiz-uid="'+cfg.prefix+i+'" style="margin-bottom:14px"><h4>'+L("الوحدة ","Unit ")+(i+1)+": "+u.t+
       '<span class="unitdone" data-unitdone="'+cfg.prefix+i+'"></span></h4>'+
       '<div class="src">'+u.ch+'</div><p>'+u.read+'</p>'+
       '<ul class="lessons">'+u.lessons.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ul>'+
       '<button type="button" class="btn" data-chpdf="'+i+'" style="min-height:44px;margin:8px 0">'+
       L("نزّل PDF نظريات دروس الوحدة (بدون الأسئلة)","Download unit lesson-theories PDF (no questions)")+'</button>'+
       quizHTML(cfg.prefix+i,u.quiz)+'</div>';
   }).join("")+'</div>'+
   (cfg.simHTML?('<div class="w2-sec"><h3>'+L("العالم الحر في نهاية الكتاب","The free world at the end of the book")+'</h3>'+
     ''+
     cfg.simHTML+'</div>'):"")+
   '</div>';
  W2.wireBack(scr);wireExps(scr);wireQuiz(scr,cfg.units,cfg.prefix);
  scr.querySelectorAll("[data-bookpdf]").forEach(function(b){
    b.onclick=function(){window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
      if(ok)window.__ORB_BOOK_BENCH.printBook(screenId,null,cfg.book);});};
  });
  scr.querySelectorAll("[data-chpdf]").forEach(function(b){
    b.onclick=function(){var i=+b.dataset.chpdf,u=cfg.units[i];
      window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
        if(ok)window.__ORB_BOOK_BENCH.printBook(screenId,i,cfg.book,u?u.t:"");});};
  });
  if(cfg.onBuild)cfg.onBuild(scr);
  return scr;
}
W2.bookWorld=bookWorld;W2.expChips=expChips;W2.wireExps=wireExps;
W2.quizHTML=quizHTML;W2.wireQuiz=wireQuiz;
})();
