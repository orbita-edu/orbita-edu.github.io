
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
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
      el.textContent=L("نتيجتك: ","Your score: ")+score+" / "+unit.quiz.length+
        (score===unit.quiz.length
          ?L(" — أحسنت، الوحدة اكتملت. المهارة المكتسبة: "," — excellent, unit complete. Skill learned: ")+unit.t
          :L(" — راجع الشرح تحت كل سؤال ثم أعد المحاولة"," — read the explanation under each question, then retry"));
      if(score===unit.quiz.length){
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
   L("نزّل الكتاب كاملًا PDF (نظريات وحداته)","Download the full book PDF (its units' theories)")+'</button></div></div>'+
   '<div class="w2-sec"><h3>'+L("وحدات الكتاب","Book units")+'</h3>'+
   '<p>'+L("كل وحدة مرتبطة بتجارب المنصة نفسها: تقرأ الفكرة من الكتاب، تطبقها بيدك في التجربة، ثم تمتحن نفسك قبل الانتقال.",
            "Every unit is tied to the platform experiments themselves: read the idea from the book, apply it with your hands, then test yourself before moving on.")+'</p>'+
   cfg.units.map(function(u,i){
     return '<div class="b-lab" style="margin-bottom:14px"><h4>'+L("الوحدة ","Unit ")+(i+1)+": "+u.t+
       '<span class="unitdone" data-unitdone="'+cfg.prefix+i+'"></span></h4>'+
       '<div class="src">'+u.ch+'</div><p>'+u.read+'</p>'+
       '<ul class="lessons">'+u.lessons.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ul>'+
       expChips(u.exps)+
       '<button type="button" class="btn" data-chpdf="'+i+'" style="min-height:44px;margin:8px 0">'+
       L("نزّل فصل الوحدة PDF","Download this chapter PDF")+'</button>'+
       quizHTML(cfg.prefix+i,u.quiz)+'</div>';
   }).join("")+'</div>'+
   (cfg.simHTML?('<div class="w2-sec"><h3>'+L("العالم الحر في نهاية الكتاب","The free world at the end of the book")+'</h3>'+
     '<p>'+L("بعد إكمال وحدات الكتاب وامتحاناتها، هذا عالمك الحر: غيّر كل شيء بيدك ولاحظ القانون يعمل أمامك بلا خطوات مفروضة.",
             "After the book units and their exams, this is your free world: change everything by hand and watch the law work with no imposed steps.")+'</p>'+
     cfg.simHTML+'</div>'):"")+
   '</div>';
  W2.wireBack(scr);wireExps(scr);wireQuiz(scr,cfg.units,cfg.prefix);
  function pdfOf(nums){
    try{
      var seen={},list=[];
      nums.forEach(function(n){if(seen[n])return;seen[n]=1;
        var e=(typeof CATALOG!=="undefined")?CATALOG.find(function(x){return x.n===n;}):null;
        if(e)list.push(e);});
      if(list.length&&typeof openPrint==="function")openPrint(list);
    }catch(err){}
  }
  scr.querySelectorAll("[data-bookpdf]").forEach(function(b){
    b.onclick=function(){var nums=[];cfg.units.forEach(function(u){nums=nums.concat(u.exps||[]);});pdfOf(nums);};
  });
  scr.querySelectorAll("[data-chpdf]").forEach(function(b){
    b.onclick=function(){var u=cfg.units[+b.dataset.chpdf];if(u)pdfOf(u.exps||[]);};
  });
  if(cfg.onBuild)cfg.onBuild(scr);
  return scr;
}
W2.bookWorld=bookWorld;W2.expChips=expChips;W2.wireExps=wireExps;
W2.quizHTML=quizHTML;W2.wireQuiz=wireQuiz;
})();
