"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
/* Book courses (2026-12-15, Mohamed): every book is locked for a
   normal user and opens for 500 gems, one book at a time. The owner
   is exempt. A server account pays only through the existing atomic
   buy_item RPC (item_key "book:<key>", price enforced on the server)
   and ownership is read back from the purchases rows, so a tampered
   local flag never opens a book for a server account. A purely local
   registered account pays from its local gem balance and keeps the
   unlock in its saved progress. Guests cannot buy.
   Book-internal benches load lazily on first use (s631): one bench
   per lesson title, never registered with the core experiments.
   The owner can add experiments to any book (form on the book page
   + __ORB_BOOK_GATE.addExperiment); added experiments are published
   to every student through the public site_config table, the same
   channel as the home announcement. */
var BOOK_PRICE=500;
var BOOKS_META={
 "scr-serway":{key:"serway",cls:"bk-serway",units:10,lessons:40,benches:41,free:true,book:"Physics for Scientists and Engineers",author:"Serway & Jewett",tAr:"أساسيات الفيزياء",tEn:"Physics Fundamentals"},
 "scr-floyd":{key:"floyd",cls:"bk-floyd",units:8,lessons:32,benches:33,free:true,book:"Electronic Devices",author:"Thomas L. Floyd",tAr:"الدوائر والإلكترونيات",tEn:"Circuits and Electronics"},
 "scr-arduino":{key:"arduino",cls:"bk-arduino",units:6,lessons:18,benches:19,free:true,book:"Programming Arduino",author:"Simon Monk",tAr:"أردوينو والروبوتات",tEn:"Arduino and Robotics"},
 "scr-hecht":{key:"hecht",cls:"bk-measure",units:8,lessons:32,benches:33,free:true,book:"Optics",author:"Eugene Hecht",tAr:"البصريات",tEn:"Optics"},
 "scr-cengel":{key:"cengel",cls:"bk-rashid",units:8,lessons:32,benches:33,free:true,book:"Thermodynamics: An Engineering Approach",author:"Yunus A. Cengel · Michael A. Boles",tAr:"الديناميكا الحرارية",tEn:"Thermodynamics"}
};
var BOOK_SCREENS=Object.keys(BOOKS_META);
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){
 return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function isOwner(){try{return typeof isOwnerSession==="function"&&isOwnerSession();}catch(e){return false;}}
function serverSession(){try{return typeof sbServerSession==="function"&&sbServerSession()&&typeof SB!=="undefined"&&SB;}catch(e){return false;}}
function sessionMode(){try{return (typeof SESSION!=="undefined"&&SESSION&&SESSION.mode)||"none";}catch(e){return "none";}}
try{if(typeof S!=="undefined"){
 if(!S.bookPass||typeof S.bookPass!=="object")S.bookPass={};window.__ORB_BOOK_PASS=S.bookPass;
 if(!S.bookBench||typeof S.bookBench!=="object")S.bookBench={};window.__ORB_BOOK_BENCH_STATE=S.bookBench;
 if(!S.bookUnlocks||typeof S.bookUnlocks!=="object")S.bookUnlocks={};
 if(!S.bookCustom||typeof S.bookCustom!=="object")S.bookCustom={};
 if(!S.bookQuiz||typeof S.bookQuiz!=="object")S.bookQuiz={};window.__ORB_BOOK_QUIZ=S.bookQuiz;
 /* The free-world bench moved from unit 6 to unit 9 on 2026-12-15
    and unit 6 lesson 1 is a real lesson bench in Hecht, Cengel and
    Floyd, so no saved entry is migrated or deleted here: deleting
    scr+":6:0" on load would wipe that lesson's saved grade. */
}}catch(e){}
window.__ORB_BOOK_PASS=window.__ORB_BOOK_PASS||{};
window.__ORB_BOOK_QUIZ=window.__ORB_BOOK_QUIZ||{};
window.__ORB_BOOK_BENCH_STATE=window.__ORB_BOOK_BENCH_STATE||{};
window.__ORB_BOOK_CUSTOM=window.__ORB_BOOK_CUSTOM||{};
BOOK_SCREENS.forEach(function(scr){
 if(!Array.isArray(window.__ORB_BOOK_CUSTOM[scr]))window.__ORB_BOOK_CUSTOM[scr]=[];
 try{
  var local=(typeof S!=="undefined"&&S.bookCustom&&Array.isArray(S.bookCustom[scr]))?S.bookCustom[scr]:[];
  local.forEach(function(d){mergeCustom(scr,d);});
 }catch(e){}
});
function sanitizeCustom(scr,d){
 if(!d||typeof d!=="object"||!BOOKS_META[scr])return null;
 var set=(Array.isArray(d.set)?d.set:[]).map(Number).filter(function(v){return isFinite(v);});
 set=set.filter(function(v,i){return set.indexOf(v)===i;}).sort(function(a,b){return a-b;});
 if(set.length<6)return null;
 var a=+d.a;if(!isFinite(a)||a===0)return null;
 if(d.model==="inv"&&set.some(function(v){return v===0;}))return null;
 if(d.model==="sqrt"&&set.some(function(v){return v<0;}))return null;
 var models=["lin","sq","inv","sqrt","cos","cos2","log","expdecay","expris"];
 var scenes=["mech","wave","circuit","optics","thermo","arduino","modern"];
 function txt(v,max){return String(v==null?"":v).slice(0,max||90);}
 var title=txt(d.tAr||d.tEn,90);if(!title)return null;
 return {id:txt(d.id,60)||("custom-"+Date.now().toString(36)),
  u:Math.max(0,Math.min(19,parseInt(d.u,10)||0)),
  l:Math.max(50,Math.min(99,parseInt(d.l,10)||50)),
  tAr:title,tEn:txt(d.tEn||title,90),
  scene:scenes.indexOf(d.scene)>=0?d.scene:"mech",
  kind:txt(d.kind,40)||"custom",
  xAr:txt(d.xAr||d.xEn,60)||"x",xEn:txt(d.xEn||d.xAr,60)||"x",xu:txt(d.xu,16),
  set:set.slice(0,9),
  yAr:txt(d.yAr||d.yEn,60)||"y",yEn:txt(d.yEn||d.yAr,60)||"y",yu:txt(d.yu,16),
  model:models.indexOf(d.model)>=0?d.model:"lin",a:a,
  formula:txt(d.formula,90)||"y = a·f(x)",
  lawAr:txt(d.lawAr||d.lawEn,320),lawEn:txt(d.lawEn||d.lawAr,320),
  extAr:txt(d.extAr||d.extEn,60)||"a",extEn:txt(d.extEn||d.extAr,60)||"a",
  custom:true};
}
function mergeCustom(scr,d){
 var clean=sanitizeCustom(scr,d);if(!clean)return null;
 var list=window.__ORB_BOOK_CUSTOM[scr];
 var old=list.findIndex(function(x){return x.id===clean.id||(x.u===clean.u&&x.l===clean.l);});
 if(old>=0)list[old]=clean;else list.push(clean);
 return clean;
}
function customSnapshot(){
 var out={};BOOK_SCREENS.forEach(function(scr){out[scr]=window.__ORB_BOOK_CUSTOM[scr].slice();});
 return out;
}
/* One save path for ALL book progress (unit exams + lesson benches +
   local unlocks + locally added experiments): account snapshot on
   this device + auth metadata on the server.
   Server writes are serialized and coalesced: every recorded row used
   to fire its own updateUser, so a slower earlier write could land
   after a later one and regress the saved table, and a student who
   finished a bench and signed out at once lost the grade entirely
   because sign-out revoked the session while the write was still in
   flight (verified 2026-12-16, book-bench tour 2). The payload is
   snapshotted at save time, never read back from live state at send
   time, because sign-out wipes live state before the queue drains.
   __ORB_FLUSH_BOOK_PROGRESS resolves once the latest snapshot is on
   the server; the sign-out path in s040 awaits it before signing the
   server session out. */
var bookSaveBusy=false,bookSavePending=null,bookSaveWaiters=[],bookSaveTries=0;
function bookSaveSettle(ok){
  var w=bookSaveWaiters;bookSaveWaiters=[];
  w.forEach(function(r){r(ok);});
}
function bookSavePump(){
  if(bookSaveBusy||!bookSavePending)return;
  var payload=bookSavePending;bookSavePending=null;bookSaveBusy=true;
  var p;
  try{p=SB.auth.updateUser({data:payload});}catch(e){p=Promise.reject(e);}
  Promise.resolve(p).then(function(r){
    if(r&&r.error)throw r.error;
    bookSaveBusy=false;bookSaveTries=0;
    if(bookSavePending)bookSavePump();
    else bookSaveSettle(true);
  },function(){
    bookSaveBusy=false;
    /* a newer snapshot supersedes the failed one; otherwise keep the
       failed snapshot and retry it a few times before giving up, so a
       transient failure at sign-out does not drop the grade */
    if(!bookSavePending)bookSavePending=payload;
    if(++bookSaveTries<3){setTimeout(bookSavePump,600);}
    else{bookSaveTries=0;bookSaveSettle(false);}
  });
}
window.__ORB_FLUSH_BOOK_PROGRESS=function(){
  if(!bookSaveBusy&&!bookSavePending)return Promise.resolve(true);
  return new Promise(function(res){bookSaveWaiters.push(res);bookSavePump();});
};
window.__ORB_SAVE_BOOK_PROGRESS=function(){
  try{if(typeof S!=="undefined"){S.bookPass=window.__ORB_BOOK_PASS;S.bookBench=window.__ORB_BOOK_BENCH_STATE;
    S.bookQuiz=window.__ORB_BOOK_QUIZ||{};
    if(!S.bookUnlocks||typeof S.bookUnlocks!=="object")S.bookUnlocks={};
    S.bookCustom=customSnapshot();}}catch(e){}
  try{if(typeof saveCurrentAccount==="function")saveCurrentAccount();}catch(e){}
  try{if(serverSession()){
    bookSavePending=JSON.parse(JSON.stringify({book_pass:window.__ORB_BOOK_PASS||{},
      book_bench:window.__ORB_BOOK_BENCH_STATE||{},
      book_quiz:window.__ORB_BOOK_QUIZ||{},
      book_unlocks:(typeof S!=="undefined"?S.bookUnlocks:{}),book_custom:customSnapshot()}));
    bookSavePump();
  }}catch(e){}
  try{if(window.__ORB_BOOK_GATE_REFRESH)window.__ORB_BOOK_GATE_REFRESH();}catch(e){}
  try{decorateBooks();}catch(e){}
};
window.__ORB_LOAD_BOOK_BENCH=function(){
  var css=(typeof window.__orbEnsureLabCss==="function")?window.__orbEnsureLabCss():Promise.resolve(true);
  if(window.__ORB_BOOK_BENCH)return css.then(function(){return true;});
  if(window.__orbBookBenchP)return window.__orbBookBenchP;
  window.__orbBookBenchP=css.then(function(){return new Promise(function(resolve){
    var sc=document.createElement("script");
    sc.src="assets/boot/s631.js?v=20261216n";
    /* 2026-12-16 Arena: 3D apparatus layer rides with the book
       benches; its guard makes a second load a no-op. */
    if(!window.__ORB_3D_BENCH){
      var sc3=document.createElement("script");
      sc3.src="assets/boot/s654.js?v=20261216n";
      document.head.appendChild(sc3);
    }
    sc.onload=function(){resolve(!!window.__ORB_BOOK_BENCH);};
    sc.onerror=function(){window.__orbBookBenchP=null;resolve(false);};
    document.head.appendChild(sc);
  });});
  return window.__orbBookBenchP;
};
/* ---------- ownership + the 500-gem gate ---------- */
function purchased(scr){
 var key=BOOKS_META[scr].key;
 try{
  var rows=(typeof SB_PURCHASES!=="undefined"&&Array.isArray(SB_PURCHASES))?SB_PURCHASES:[];
  return rows.some(function(r){return r&&r.item_key==="book:"+key;});
 }catch(e){return false;}
}
function isUnlocked(scr){
 if(!BOOKS_META[scr])return true;
 if(isOwner())return true;
 if(purchased(scr))return true;
 /* local unlocks count only off-server: a server account's truth is
    its purchases rows, never a local flag */
 if(!serverSession()&&typeof S!=="undefined"&&S.bookUnlocks&&S.bookUnlocks[BOOKS_META[scr].key])return true;
 return false;
}
function gemBalance(){try{return (typeof S!=="undefined"&&typeof S.gems==="number")?S.gems:0;}catch(e){return 0;}}
function refreshGems(){
 try{if(typeof refreshGemUI==="function")refreshGemUI();}catch(e){}
 try{var gc=document.getElementById("gemsChip");if(gc)gc.textContent=gemBalance();}catch(e){}
}
function syncBalance(){
 if(!serverSession())return Promise.resolve(gemBalance());
 return Promise.resolve()
  .then(function(){return (typeof sbCall==="function")
    ?sbCall(SB.from("gems_ledger").select("amount").eq("user_id",SESSION.uid).limit(4000))
    :SB.from("gems_ledger").select("amount").eq("user_id",SESSION.uid).limit(4000);})
  .then(function(r){
    if(r&&!r.error&&Array.isArray(r.data)){
      S.gems=r.data.reduce(function(s,x){return s+((x&&+x.amount)||0);},0);refreshGems();
    }
    return gemBalance();
  }).catch(function(){return gemBalance();});
}
function syncOwnership(scr){
 if(!serverSession()||isOwner())return Promise.resolve(isUnlocked(scr));
 var q=SB.from("purchases").select("item_key").eq("user_id",SESSION.uid).limit(4000);
 var call=(typeof sbCall==="function")?sbCall(q):q;
 return Promise.resolve(call).then(function(r){
   if(r&&!r.error&&Array.isArray(r.data)){
     try{SB_PURCHASES=r.data;}catch(e){}
   }
   return isUnlocked(scr);
 }).catch(function(){return isUnlocked(scr);});
}
function bookProgress(scr){
 var m=BOOKS_META[scr],st=window.__ORB_BOOK_BENCH_STATE||{},done=0,started=0;
 Object.keys(st).forEach(function(k){
   if(k.indexOf(scr+":")!==0)return;
   if(scr!=="scr-serway"&&k===scr+":9:0")return;
   var e=st[k];if(!e)return;
   if(typeof e.best==="number")done++;
   else if(e.rows&&e.rows.length)started++;
 });
 return {done:Math.min(done,m.lessons),started:started,total:m.lessons};
}
var gateEl=null,gateBusy=false,gateScr=null,gateLastFocus=null;
function closeGate(){
 if(gateEl){gateEl.remove();gateEl=null;}
 gateScr=null;document.body.style.overflow="";
 if(gateLastFocus&&document.body.contains(gateLastFocus)){
   try{gateLastFocus.focus({preventScroll:true});}catch(e){}
 }
 gateLastFocus=null;
}
function gateHTML(scr,msg,balance){
 var m=BOOKS_META[scr];
 var mode=sessionMode();
 var canBuy=mode==="user"||mode==="owner";
 var enough=balance>=BOOK_PRICE;
 var missing=Math.max(0,BOOK_PRICE-balance);
 var pct=Math.max(0,Math.min(100,Math.round(balance/BOOK_PRICE*100)));
 var state=gateBusy?L("جارٍ تأكيد الفتح مع حسابك…","Confirming the unlock with your account…")
  :!canBuy?L("سجّل الدخول أولًا عشان الفتح يتربط بحسابك ويفضل معاك على أي جهاز.","Sign in first so the unlock is tied to your account and stays with you on any device.")
  :enough?L("رصيدك يكفي. الفتح مرة واحدة، وبعدها الكتاب كله مفتوح لحسابك.","Your balance covers it. Unlock once and the whole book stays open for your account.")
  :L("لسه ناقصك "+missing+" جوهرة. كمّل تجارب ومهام، وارجع افتح الكتاب من نفس المكان.","You still need "+missing+" gems. Finish experiments and tasks, then return here to unlock it.");
 return '<div class="book-gate-card" role="dialog" aria-modal="true" aria-labelledby="bookGateTitle">'
  +'<button type="button" class="book-gate-x" data-gate-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button>'
  +'<div class="book-gate-cover '+m.cls+'" aria-hidden="true"><span class="bgc-k">Orbita Book Course</span>'
  +'<strong dir="ltr">'+esc(m.book)+'</strong><small dir="ltr">'+esc(m.author)+'</small>'
  +'<span class="bgc-lock"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span></div>'
  +'<div class="book-gate-main"><p class="book-gate-eyebrow">'+L("كورس كتاب مقفول","Locked book course")+'</p>'
  +'<h3 id="bookGateTitle">'+esc(L(m.tAr,m.tEn))+'</h3>'
  +'<p class="book-gate-book" dir="ltr">'+esc(m.book)+' · '+esc(m.author)+'</p>'
  +'<div class="book-gate-stats"><span>'+m.units+' '+L("وحدات","units")+'</span><span>'+m.lessons+' '+L("درسًا","lessons")+'</span>'
  +'<span>'+m.benches+' '+L("تجربة داخل الكتاب","book benches")+'</span><span>'+L("امتحان لكل وحدة","Exam per unit")+'</span>'
  +(m.free?'<span>'+L("عالم حر ختامي","Final free world")+'</span>':"")+'</div>'
  +'<ul class="book-gate-includes"><li>'+L("تجربة قياس متحركة لكل عنوان درس، بنفس ورشة التجارب العادية.","An animated measurement bench for every lesson title, in the same workspace as the core experiments.")+'</li>'
  +'<li>'+L("قراءة تكتبها بنفسك، جدول ورسم واستخراج ودرجة من 100.","Readings you type yourself, with table, graph, extraction and a grade out of 100.")+'</li>'
  +'<li>'+L("تقدمك ودرجاتك محفوظة مع حسابك، والفتح لا يتجدد ولا ينتهي.","Progress and grades saved with your account; the unlock never expires or renews.")+'</li></ul>'
  +'<div class="book-gate-price"><div><span>'+L("سعر فتح الكتاب","Book unlock price")+'</span><b>'+BOOK_PRICE+' '+L("جوهرة","gems")+'</b></div>'
  +'<div><span>'+L("رصيدك الآن","Your balance")+'</span><b data-gate-balance>'+balance+' '+L("جوهرة","gems")+'</b></div></div>'
  +(canBuy?'<div class="book-gate-meter" aria-hidden="true"><i style="width:'+pct+'%"></i></div>':"")
  +'<p class="book-gate-state" role="status">'+esc(state)+'</p>'
  +(msg?'<p class="book-gate-msg" role="alert">'+esc(msg)+'</p>':"")
  +'<div class="book-gate-btns">'
  +(!canBuy
    ?'<button type="button" class="btn primary" data-gate-login>'+L("سجّل الدخول لفتح الكتاب","Sign in to unlock")+'</button>'
    :enough
      ?'<button type="button" class="btn primary" data-gate-buy '+(gateBusy?"disabled":"")+'>'
        +(gateBusy?L("جارٍ الفتح…","Unlocking…"):L("افتح الكتاب بـ"+BOOK_PRICE+" جوهرة","Unlock for "+BOOK_PRICE+" gems"))+'</button>'
      :'<button type="button" class="btn primary" data-gate-earn>'+L("اجمع جواهر من التجارب","Earn gems in experiments")+'</button>')
  +'<button type="button" class="btn" data-gate-close '+(gateBusy?"disabled":"")+'>'+L("مش دلوقتي","Not now")+'</button>'
  +'</div></div></div>';
}
function openGate(scr,msg){
 var replacing=!!gateEl;
 if(!replacing){
   gateLastFocus=document.activeElement;
   gateEl=document.createElement("div");
   gateEl.id="bookGate";gateEl.className="book-gate";
   document.body.appendChild(gateEl);
   document.body.style.overflow="hidden";
   gateEl.addEventListener("click",function(e){
     if(e.target===gateEl&&!gateBusy)closeGate();
     var c=e.target.closest?e.target.closest("[data-gate-close]"):null;
     if(c&&!gateBusy){closeGate();return;}
     var login=e.target.closest?e.target.closest("[data-gate-login]"):null;
     if(login){closeGate();if(typeof showScreen==="function")showScreen("scr-login");return;}
     var earn=e.target.closest?e.target.closest("[data-gate-earn]"):null;
     if(earn){closeGate();if(typeof showScreen==="function")showScreen("scr-exps");return;}
     var buy=e.target.closest?e.target.closest("[data-gate-buy]"):null;
     if(buy&&!buy.disabled)buyBook(gateScr);
   });
   gateEl.addEventListener("keydown",function(e){
     if(e.key==="Escape"&&!gateBusy){e.preventDefault();closeGate();return;}
     if(e.key!=="Tab")return;
     var f=Array.from(gateEl.querySelectorAll("button:not([disabled])"));
     if(!f.length)return;
     var first=f[0],last=f[f.length-1];
     if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
     else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
   });
 }
 gateScr=scr;
 gateEl.innerHTML=gateHTML(scr,msg||"",gemBalance());
 var focusBtn=gateEl.querySelector("[data-gate-buy],[data-gate-login],[data-gate-earn],[data-gate-close]");
 if(focusBtn&&!replacing){try{focusBtn.focus({preventScroll:true});}catch(e){}}
 Promise.all([syncBalance(),syncOwnership(scr)]).then(function(vals){
   if(!gateEl||gateScr!==scr||gateBusy)return;
   if(vals[1]){
     closeGate();decorateBooks();
     if(typeof showScreen==="function")showScreen(scr);
     return;
   }
   gateEl.innerHTML=gateHTML(scr,msg||"",vals[0]);
 });
}
function buyBook(scr){
 if(gateBusy)return;
 var m=BOOKS_META[scr];if(!m)return;
 if(isUnlocked(scr)){closeGate();if(typeof showScreen==="function")showScreen(scr);return;}
 var mode=sessionMode();
 if(mode!=="user"&&mode!=="owner"){openGate(scr,L("سجّل الدخول بحسابك الأول، عشان الفتح يتربط بحسابك ويفضل معاك.","Sign in with your account first, so the unlock stays tied to your account."));return;}
 gateBusy=true;openGate(scr,"");
 syncOwnership(scr).then(function(owned){
   if(owned){gateBusy=false;closeGate();decorateBooks();if(typeof showScreen==="function")showScreen(scr);return null;}
   return syncBalance();
 }).then(function(bal){
   if(bal===null||bal===undefined)return;
   if(bal<BOOK_PRICE){
     gateBusy=false;
     openGate(scr,L("رصيدك "+bal+" جوهرة، والكتاب محتاج "+BOOK_PRICE+". كمّل تجارب ومهام يومية واجمع جواهر وارجع افتحه.",
       "Your balance is "+bal+" gems and the book needs "+BOOK_PRICE+". Finish experiments and daily tasks, collect gems, then come back."));
     return;
   }
   if(serverSession()){
     var call=(typeof sbCall==="function")
       ?sbCall(SB.rpc("buy_item",{p_item:"book:"+m.key,p_target:null}))
       :SB.rpc("buy_item",{p_item:"book:"+m.key,p_target:null});
     return Promise.resolve(call).then(function(r){
       if(r&&r.error)throw r.error;
       if(r&&typeof r.data==="number")S.gems=r.data;
       if(r&&Array.isArray(r.data)&&r.data.length&&typeof r.data[0].new_balance==="number")S.gems=r.data[0].new_balance;
       try{
         if(typeof SB_PURCHASES!=="undefined"&&Array.isArray(SB_PURCHASES)&&!purchased(scr))
           SB_PURCHASES.push({item_key:"book:"+m.key,price:BOOK_PRICE,created_at:new Date().toISOString()});
       }catch(e){}
       try{if(typeof S!=="undefined"){if(!S.bookUnlocks)S.bookUnlocks={};S.bookUnlocks[m.key]=true;}}catch(e){}
       gateBusy=false;refreshGems();window.__ORB_SAVE_BOOK_PROGRESS();
       closeGate();
       if(typeof showScreen==="function")showScreen(scr);
     }).catch(function(err){
       gateBusy=false;
       var text=String((err&&err.message)||err||"");
       var msg=/insufficient/i.test(text)
         ?L("الجواهر مش كفاية على السيرفر. راجع رصيدك وارجع.","Not enough gems on the server. Check your balance and come back.")
         :L("تعذّر إتمام الفتح دلوقتي، والكتاب لسه مقفول وما اتخصمش منك حاجة. حاول مرة تانية بعد قليل.",
             "The unlock could not be completed just now. The book is still locked and nothing was deducted. Try again shortly.");
       openGate(scr,msg);
     });
   }
   /* local registered account: pay from the local balance */
   S.gems=bal-BOOK_PRICE;
   if(!S.bookUnlocks)S.bookUnlocks={};
   S.bookUnlocks[m.key]=true;
   gateBusy=false;refreshGems();window.__ORB_SAVE_BOOK_PROGRESS();
   closeGate();
   if(typeof showScreen==="function")showScreen(scr);
 });
}
/* the gate rides showScreen itself: cards, home shortcuts, Orbi and
   any direct call all meet the same lock */
function installGate(){
 if(window.__orbBookGateInstalled||typeof showScreen!=="function")return;
 window.__orbBookGateInstalled=true;
 var prev=showScreen;
 showScreen=function(id){
   if(BOOKS_META[id]&&!isUnlocked(id)){openGate(id,"");return;}
   return prev.apply(this,arguments);
 };
}
/* ---------- added experiments: public load + owner publish ---------- */
var customLoaded=false;
function loadCustomPublic(){
 if(customLoaded||!serverSession())return;
 customLoaded=true;
 var call=(typeof sbCall==="function")
   ?sbCall(SB.from("site_config").select("key,value").eq("key","book_custom_experiments"))
   :SB.from("site_config").select("key,value").eq("key","book_custom_experiments");
 Promise.resolve(call).then(function(r){
   if(!r||r.error||!Array.isArray(r.data)||!r.data.length)return;
   var raw=r.data[0].value,data=null;
   try{data=typeof raw==="string"?JSON.parse(raw):raw;}catch(e){}
   if(!data||typeof data!=="object")return;
   BOOK_SCREENS.forEach(function(scr){
     (Array.isArray(data[scr])?data[scr]:[]).forEach(function(d){mergeCustom(scr,d);});
   });
   decorateBooks();
 }).catch(function(){customLoaded=false;});
}
function publishCustom(){
 var snap=customSnapshot();
 try{if(typeof S!=="undefined")S.bookCustom=snap;}catch(e){}
 window.__ORB_SAVE_BOOK_PROGRESS();
 if(!(isOwner()&&serverSession()))
   return Promise.resolve(L("اتحفظت التجربة في حسابك. النشر لكل الطلاب بيتم من حساب المالك الأونلاين.",
     "Saved to your account. Publishing to every student happens from the online owner account."));
 var call=(typeof sbCall==="function")
   ?sbCall(SB.from("site_config").upsert({key:"book_custom_experiments",value:JSON.stringify(snap)},{onConflict:"key"}))
   :SB.from("site_config").upsert({key:"book_custom_experiments",value:JSON.stringify(snap)},{onConflict:"key"});
 return Promise.resolve(call).then(function(r){
   if(r&&r.error)throw r.error;
   return L("اتنشرت التجربة لكل الطلاب ✓","Published to every student ✓");
 }).catch(function(){
   return L("اتحفظت في حسابك، لكن النشر على السيرفر ما تمش. جرّب تاني من حساب المالك الأونلاين.",
     "Saved to your account, but the server publish did not complete. Retry from the online owner account.");
 });
}
function addExperiment(scr,def){
 if(!isOwner())return Promise.reject(new Error("owner-only"));
 if(!BOOKS_META[scr])return Promise.reject(new Error("unknown-book"));
 var d=Object.assign({},def||{});
 var unit=Math.max(0,parseInt(d.u,10)||0);
 var used=window.__ORB_BOOK_CUSTOM[scr].filter(function(x){return x.u===unit;}).length;
 if(used>=49)return Promise.reject(new Error("unit-full"));
 d.u=unit;d.l=50+used;
 d.id=d.id||("custom-"+Date.now().toString(36)+"-"+used);
 var clean=mergeCustom(scr,d);
 if(!clean)return Promise.reject(new Error("invalid-experiment"));
 decorateBooks();
 return publishCustom().then(function(msg){return {experiment:clean,message:msg};});
}
/* ---------- decoration: lock chips, custom rows, owner form ---------- */
function ensureStyle(){
 if(document.getElementById("bookGateStyle"))return;
 var st=document.createElement("style");st.id="bookGateStyle";
 st.textContent=
  ".book-gate{position:fixed;inset:0;z-index:2900;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,9,11,.66);backdrop-filter:blur(5px)}"
  +".book-gate-card{position:relative;display:grid;grid-template-columns:190px minmax(0,1fr);width:min(760px,96vw);max-height:94dvh;overflow-y:auto;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:22px;box-shadow:0 28px 70px rgba(0,0,0,.5);text-align:start}"
  +".book-gate-cover{position:relative;display:flex;flex-direction:column;gap:10px;padding:26px 22px;color:#eafff6;min-height:100%}"
  +".book-gate-cover .bgc-k{font-size:.68rem;font-weight:800;letter-spacing:.15em;text-transform:uppercase;opacity:.85}"
  +".book-gate-cover strong{font-family:Georgia,serif;font-size:1.35rem;line-height:1.35;overflow-wrap:anywhere}"
  +".book-gate-cover small{font-size:.82rem;line-height:1.6;opacity:.92}"
  +".book-gate-cover .bgc-lock{margin-top:auto;width:48px;height:48px;border:1px solid rgba(255,255,255,.45);border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.18)}"
  +".book-gate-main{padding:26px 26px 24px;min-width:0}"
  +".book-gate-eyebrow{margin:0 44px 4px 0;color:var(--amber);font-weight:800;font-size:.86rem}"
  +"html[dir=rtl] .book-gate-eyebrow{margin:0 0 4px 44px}"
  +".book-gate-main h3{margin:0;font-size:1.55rem;line-height:1.4;color:var(--teal-d)}"
  +".book-gate-book{color:var(--muted);font-weight:700;line-height:1.6;margin:4px 0 12px;overflow-wrap:anywhere}"
  +".book-gate-stats{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}"
  +".book-gate-stats span{background:var(--chip);border:1px solid var(--line);border-radius:999px;padding:5px 10px;font-size:.82rem;font-weight:800;line-height:1.5}"
  +".book-gate-includes{margin:0 0 16px;padding-inline-start:20px;line-height:1.75;color:var(--ink)}"
  +".book-gate-includes li{margin:0 0 5px}"
  +".book-gate-price{display:grid;grid-template-columns:1fr 1fr;gap:10px}"
  +".book-gate-price div{background:var(--chip);border:1px solid var(--line);border-radius:14px;padding:11px 13px}"
  +".book-gate-price span{display:block;color:var(--muted);font-size:.82rem;font-weight:700;line-height:1.5}"
  +".book-gate-price b{font-size:1.08rem;line-height:1.5}"
  +".book-gate-meter{height:8px;border-radius:99px;background:var(--surface2,var(--chip));overflow:hidden;margin-top:10px}"
  +".book-gate-meter i{display:block;height:100%;border-radius:99px;background:var(--teal)}"
  +".book-gate-state{line-height:1.8;margin:12px 0 0;color:var(--muted)}"
  +".book-gate-msg{font-weight:800;color:var(--amber);line-height:1.8;margin:10px 0 0}"
  +".book-gate-x{position:absolute;top:12px;inset-inline-end:12px;z-index:2;width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font-size:1.3rem;cursor:pointer}"
  +".book-gate-btns{display:flex;gap:9px;flex-wrap:wrap;margin-top:18px}"
  +".book-gate-btns .btn{min-height:54px;padding:11px 20px;flex:1 1 190px}"
  +"@media(max-width:640px){.book-gate{align-items:flex-end;padding:0}.book-gate-card{grid-template-columns:1fr;width:100%;max-height:96dvh;border-radius:22px 22px 0 0}.book-gate-cover{min-height:0;padding:20px 22px 16px}.book-gate-cover strong{font-size:1.12rem;max-width:78%}.book-gate-cover .bgc-lock{position:absolute;inset-inline-end:18px;bottom:16px;margin:0}.book-gate-main{padding:20px 18px calc(20px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))}.book-gate-main h3{font-size:1.32rem}.book-gate-price{grid-template-columns:1fr 1fr}}"
  +".book-lock-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:999px;border:1px solid var(--line);background:var(--chip);color:var(--ink);font-size:.82rem;font-weight:800;line-height:1.5;white-space:nowrap}"
  +".book-lock-chip.open{color:var(--good,#17762e)}"
  +".book-add-exp{margin:22px 0 0;padding:0;border:1px dashed var(--line);border-radius:16px;background:var(--surface);overflow:hidden}"
  +".book-add-exp summary{cursor:pointer;padding:16px 18px;font-weight:800;color:var(--teal-d);line-height:1.6}"
  +".book-add-exp .book-add-body{padding:0 18px 18px}"
  +".book-add-exp h3{margin:0 0 6px}.book-add-exp label{display:block;font-weight:700;margin:10px 0 4px}"
  +".book-add-exp input,.book-add-exp select,.book-add-exp textarea{width:100%;min-height:48px;padding:9px 11px;border:1px solid var(--line);border-radius:11px;background:var(--surface2,var(--surface));color:var(--ink);font:inherit}"
  +".book-add-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:560px){.book-add-grid{grid-template-columns:1fr}}"
  +".book-custom-lessons{margin-top:12px}.book-custom-lessons h5{margin:0 0 8px;font-size:1rem}"
  +".book-custom-row{display:flex;width:100%;min-height:52px;align-items:center;gap:8px;text-align:start;padding:10px 13px;margin-bottom:8px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit;font-weight:700;cursor:pointer;line-height:1.6}";
 document.head.appendChild(st);
}
function lockChipHTML(scr){
 if(isOwner())return '<span class="book-lock-chip open">✓ '+L("مفتوح للمالك","Open for the owner")+'</span>';
 if(isUnlocked(scr))return '<span class="book-lock-chip open">✓ '+L("مفتوح لحسابك","Unlocked for your account")+'</span>';
 return '<span class="book-lock-chip">'+L("مقفول · ","Locked · ")+BOOK_PRICE+' '+L("جوهرة","gems")+'</span>';
}
function decorateCards(){
 BOOK_SCREENS.forEach(function(scr){
   var chip=document.querySelector("#"+scr+" .bookinfo .book-lock-chip");
   if(chip){
     var html=lockChipHTML(scr);
     if(chip.outerHTML!==html){
       var holder=document.createElement("span");holder.innerHTML=html;
       chip.replaceWith(holder.firstChild);
     }
   }
   var prog=bookProgress(scr);
   var ptxt=prog.done?L("أكملت ","Completed ")+prog.done+" / "+prog.total+L(" درسًا"," lessons")
     :prog.started?L("بدأت ","Started ")+prog.started+L(" درسًا"," lesson(s)")
     :isUnlocked(scr)?L("جاهز للبدء من الوحدة الأولى","Ready to start at unit one")
     :L("يفتح مرة واحدة ويبقى لحسابك","Unlock once, yours for good");
   document.querySelectorAll("#"+scr+" [data-book-progress-text]").forEach(function(el){
     if(el.textContent!==ptxt)el.textContent=ptxt;
   });
   document.querySelectorAll("#"+scr+" [data-book-progress-bar]").forEach(function(el){
     el.style.width=Math.round(prog.done/prog.total*100)+"%";
   });
 });
 document.querySelectorAll("[data-world]").forEach(function(el){
   var scr=el.dataset.world;if(!BOOKS_META[scr])return;
   var chip=el.querySelector("[data-book-status]")||el.querySelector(":scope .book-lock-chip");
   var html=lockChipHTML(scr);
   if(chip){
     var tmp=document.createElement("span");tmp.innerHTML=html;
     var fresh=tmp.firstChild;
     if(chip.hasAttribute("data-book-status"))fresh.setAttribute("data-book-status","");
     if(chip.outerHTML!==fresh.outerHTML)chip.replaceWith(fresh);
   }
   var prog=bookProgress(scr),unlocked=isUnlocked(scr);
   var pEl=el.querySelector("[data-book-progress]");
   if(pEl){
     var ptxt=prog.done?L("تقدمك: ","Progress: ")+prog.done+" / "+prog.total
       :prog.started?L("بدأت ","Started ")+prog.started+L(" درسًا"," lesson(s)")
       :unlocked?L("جاهز للبدء","Ready to start"):L("فتح دائم لحسابك","Permanent unlock");
     if(pEl.textContent!==ptxt)pEl.textContent=ptxt;
   }
   var cta=el.querySelector("[data-book-cta]");
   if(cta){
     var ctxt=!unlocked?L("عرض وفتح الكتاب","View and unlock")
       :prog.done||prog.started?L("كمّل الكورس","Continue course"):L("ابدأ الكورس","Start course");
     if(cta.textContent!==ctxt)cta.textContent=ctxt;
   }
   el.classList.toggle("is-unlocked",unlocked);
   el.classList.toggle("is-locked",!unlocked);
 });
 document.querySelectorAll("[data-book-balance]").forEach(function(el){
   var txt=L("رصيدك: ","Your balance: ")+gemBalance()+" "+L("جوهرة","gems");
   if(el.textContent!==txt)el.textContent=txt;
 });
}
function decorateCustomRows(){
 BOOK_SCREENS.forEach(function(scr){
   var list=window.__ORB_BOOK_CUSTOM[scr];if(!list.length)return;
   document.querySelectorAll("#"+scr+" [data-unit-card]").forEach(function(card){
     var unit=+card.dataset.unitIndex||0;
     var mine=list.filter(function(d){return d.u===unit;});
     var box=card.querySelector(":scope .book-custom-lessons");
     if(!mine.length){if(box)box.remove();return;}
     var sig=mine.map(function(d){return d.id;}).join(",");
     if(box&&box.dataset.sig===sig)return;
     if(!box){box=document.createElement("div");box.className="book-custom-lessons";card.appendChild(box);}
     box.dataset.sig=sig;
     box.innerHTML='<h5>'+L("تجارب مضافة للوحدة","Added unit experiments")+'</h5>'
      +mine.map(function(d){
        return '<button type="button" class="book-custom-row" data-book-lesson="'+scr+":"+d.u+":"+d.l+'">'
         +esc(L(d.tAr,d.tEn))+'<span class="lesson-badge" data-lesson-badge="'+scr+":"+d.u+":"+d.l+'"></span></button>';
      }).join("");
     box.querySelectorAll("[data-book-lesson]").forEach(function(b){
       b.onclick=function(){
         var parts=b.dataset.bookLesson.split(":");
         b.disabled=true;
         window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
           b.disabled=false;
           if(ok)window.__ORB_BOOK_BENCH.open(parts[0],+parts[1],+parts[2]);
         });
       };
     });
   });
 });
}
function ownerFormHTML(scr){
 var units=document.querySelectorAll("#"+scr+" [data-unit-card]").length||1;
 var opts="";for(var i=0;i<units;i++)opts+='<option value="'+i+'">'+L("الوحدة ","Unit ")+(i+1)+'</option>';
 return '<h3>'+L("إضافة تجربة للكتاب","Add an experiment to this book")+'</h3>'
  +'<p class="small" style="line-height:1.85">'+L("للمالك بس. التجربة هتظهر في وحدتها بنفس workspace التجارب العادية، بجدول ورسم واستخراج ودرجة، وتتنشر لكل الطلاب.",
      "Owner only. The experiment appears in its unit with the same workspace as the core experiments: table, graph, extraction and grade, published to every student.")+'</p>'
  +'<form data-book-add="'+scr+'"><div class="book-add-grid">'
  +'<div><label>'+L("الوحدة","Unit")+'</label><select name="u">'+opts+'</select></div>'
  +'<div><label>'+L("عنوان التجربة","Experiment title")+'</label><input name="title" required maxlength="90"></div>'
  +'<div><label>'+L("المشهد","Scene")+'</label><select name="scene">'
  +'<option value="mech">'+L("ميكانيكا","Mechanics")+'</option><option value="wave">'+L("موجات","Waves")+'</option>'
  +'<option value="circuit">'+L("دوائر","Circuits")+'</option><option value="optics">'+L("بصريات","Optics")+'</option>'
  +'<option value="thermo">'+L("حرارة","Heat")+'</option><option value="arduino">Arduino</option>'
  +'<option value="modern">'+L("فيزياء حديثة","Modern")+'</option></select></div>'
  +'<div><label>'+L("النموذج y = a·f(x)","Model y = a·f(x)")+'</label><select name="model">'
  +'<option value="lin">f(x)=x</option><option value="sq">f(x)=x²</option><option value="inv">f(x)=1/x</option>'
  +'<option value="sqrt">f(x)=√x</option><option value="cos">f(x)=cos x°</option><option value="cos2">f(x)=cos²x°</option>'
  +'<option value="log">f(x)=log₁₀x</option><option value="expris">f(x)=1−e^(−x/0.55)</option>'
  +'<option value="expdecay">f(x)=e^(−x/2.2)</option></select></div>'
  +'<div><label>'+L("المتغير المضبوط x","Set variable x")+'</label><input name="xLabel" required maxlength="60"></div>'
  +'<div><label>'+L("وحدة x","x unit")+'</label><input name="xu" maxlength="16"></div>'
  +'<div><label>'+L("الدرجات، ستة على الأقل بفواصل","Settings, at least six, comma separated")+'</label><input name="set" required dir="ltr" placeholder="1, 2, 3, 4, 5, 6, 7"></div>'
  +'<div><label>'+L("القراءة المقاسة y","Measured reading y")+'</label><input name="yLabel" required maxlength="60"></div>'
  +'<div><label>'+L("وحدة y","y unit")+'</label><input name="yu" maxlength="16"></div>'
  +'<div><label>'+L("المعامل المخفي a","Hidden coefficient a")+'</label><input name="a" required dir="ltr" inputmode="decimal"></div>'
  +'<div><label>'+L("اسم المستخرج","Extracted quantity")+'</label><input name="ext" maxlength="60"></div>'
  +'<div><label>'+L("القانون","Formula")+'</label><input name="formula" dir="ltr" maxlength="90" placeholder="y = a x"></div>'
  +'</div><label>'+L("شرح القانون","Law explanation")+'</label><textarea name="law" rows="3" maxlength="320"></textarea>'
  +'<button type="submit" class="btn primary" style="min-height:52px;margin-top:12px">'+L("أضف التجربة وانشرها","Add and publish the experiment")+'</button>'
  +'<p class="small" data-book-add-msg role="status" style="line-height:1.85"></p></form>';
}
function decorateOwnerForms(){
 if(!isOwner())return;
 BOOK_SCREENS.forEach(function(scr){
   var wrap=document.querySelector("#"+scr+" .w2-wrap");if(!wrap)return;
   if(wrap.querySelector(":scope > .book-add-exp"))return;
   var box=document.createElement("details");box.className="book-add-exp";
   box.innerHTML='<summary>'+L("أدوات المالك: إضافة تجربة للكتاب","Owner tools: add a book experiment")+'</summary><div class="book-add-body">'+ownerFormHTML(scr)+'</div>';
   wrap.appendChild(box);
   var form=box.querySelector("form");
   form.onsubmit=function(e){
     e.preventDefault();
     var fd=new FormData(form);
     var msg=box.querySelector("[data-book-add-msg]");
     var set=String(fd.get("set")||"").split(/[,\s]+/).filter(Boolean).map(Number);
     var title=String(fd.get("title")||"").trim();
     addExperiment(scr,{
       u:+fd.get("u"),title:title,tAr:title,tEn:title,
       scene:String(fd.get("scene")),model:String(fd.get("model")),
       xAr:String(fd.get("xLabel")||""),xEn:String(fd.get("xLabel")||""),xu:String(fd.get("xu")||""),
       set:set,yAr:String(fd.get("yLabel")||""),yEn:String(fd.get("yLabel")||""),yu:String(fd.get("yu")||""),
       a:+fd.get("a"),extAr:String(fd.get("ext")||"a"),extEn:String(fd.get("ext")||"a"),
       formula:String(fd.get("formula")||""),lawAr:String(fd.get("law")||""),lawEn:String(fd.get("law")||"")
     }).then(function(res){
       msg.textContent=res.message+" "+L("التجربة ظهرت في وحدتها تحت.","The experiment now appears in its unit below.");
       form.reset();
     }).catch(function(){
       msg.textContent=L("راجع البيانات: ست درجات مختلفة على الأقل، ومعامل a غير صفري.",
         "Check the data: at least six distinct settings and a non-zero coefficient a.");
     });
   };
 });
}
function decorateBooks(){
 ensureStyle();installGate();loadCustomPublic();
 decorateCards();decorateCustomRows();decorateOwnerForms();
}
window.__ORB_BOOK_GATE={price:BOOK_PRICE,books:BOOKS_META,isUnlocked:isUnlocked,
 openGate:openGate,buy:buyBook,addExperiment:addExperiment,decorate:decorateBooks,
 custom:function(){return customSnapshot();}};
setInterval(decorateBooks,1600);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",decorateBooks);
else decorateBooks();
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
   '<span data-quizscore="'+uid+'" role="status" aria-live="polite" style="font-weight:800"></span></div>';
}
function wireQuiz(root,units,prefix){
  root.querySelectorAll("[data-checkquiz]").forEach(function(btn){
    btn.onclick=function(){
      var uid=btn.dataset.checkquiz;
      var unit=units.find(function(u,i){return prefix+i===uid;});
      if(!unit)return;
      var box=root.querySelector('[data-quiz="'+uid+'"]'),score=0;
      var extra=Array.from(box.querySelectorAll("[data-xq]"));
      var totalQ=unit.quiz.length+extra.length;
      var unanswered=unit.quiz.some(function(q,qi){
        return !box.querySelector('input[name="'+uid+'q'+qi+'"]:checked');})
        ||extra.some(function(qEl){
          return !qEl.querySelector("input:checked");});
      if(unanswered){
        root.querySelector('[data-quizscore="'+uid+'"]').textContent=
          L("جاوب كل الأسئلة الأول، وبعدين صحّح عشان تشوف الصح وشرحه.","Answer every question first, then check to see the correct answers and explanations.");
        return;
      }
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
      extra.forEach(function(qEl){
        var ans=+qEl.dataset.xq,sel=qEl.querySelector("input:checked");
        qEl.querySelectorAll("label").forEach(function(lb,oi){
          lb.classList.toggle("ok",oi===ans);
          lb.classList.toggle("no",!!sel&&+sel.value===oi&&oi!==ans);
        });
        var why=qEl.querySelector(".why");if(why)why.classList.add("show");
        if(sel&&+sel.value===ans)score++;
      });
      var el=root.querySelector('[data-quizscore="'+uid+'"]');
      var need=Math.ceil(totalQ*0.75);
      var passed=score>=need;
      /* the score itself is saved with the account, not only the pass
         flag, so course grades aggregate from real exam results */
      try{
        if(!window.__ORB_BOOK_QUIZ||typeof window.__ORB_BOOK_QUIZ!=="object")window.__ORB_BOOK_QUIZ={};
        var prevQ=window.__ORB_BOOK_QUIZ[uid]||null;
        var prevPct=prevQ&&prevQ.bestTotal?prevQ.best/prevQ.bestTotal:-1;
        var pct=totalQ?score/totalQ:0;
        window.__ORB_BOOK_QUIZ[uid]={score:score,total:totalQ,
          best:pct>=prevPct?score:(prevQ?prevQ.best:score),
          bestTotal:pct>=prevPct?totalQ:(prevQ?prevQ.bestTotal:totalQ),
          passed:!!(passed||(prevQ&&prevQ.passed)),t:Date.now()};
        if(typeof S!=="undefined")S.bookQuiz=window.__ORB_BOOK_QUIZ;
        if(window.__ORB_SAVE_BOOK_PROGRESS)window.__ORB_SAVE_BOOK_PROGRESS();
      }catch(e){}
      el.textContent=L("نتيجتك: ","Your score: ")+score+" / "+totalQ+
        (passed
          ?L(": نجحت، والوحدة التالية مفتوحة الآن. المهارة المكتسبة: ",": passed, and the next unit is now open. Skill learned: ")+unit.t
          :L(": تحتاج "+need+" على الأقل لفتح الوحدة التالية. راجع الشرح تحت كل سؤال ثم أعد المحاولة",
              ": you need at least "+need+" to open the next unit. Read the explanation under each question, then retry"));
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
  var m=BOOKS_META[screenId]||{units:cfg.units.length,lessons:cfg.units.length*4,benches:cfg.units.length*4,free:!!cfg.simHTML};
  scr.innerHTML='<div class="w2-wrap book-world">'+W2.head(cfg.title,cfg.sub)+
   '<section class="book-hero">'+W2.bookCover(cfg.cls,cfg.kicker,cfg.book,cfg.bookSub,cfg.author)+
   '<div class="bookinfo"><p class="book-hero-eyebrow">'+L("كورس كتاب كامل داخل أوربيتا","A complete book course inside Orbita")+'</p>'
   +'<h3 dir="ltr">'+cfg.book+'</h3><p class="book-hero-author" dir="ltr">'+cfg.author+'</p><p>'+cfg.about+'</p>'
   +'<div class="book-hero-stats"><span>'+m.units+' '+L("وحدات","units")+'</span><span>'+m.lessons+' '+L("درسًا","lessons")+'</span>'
   +'<span>'+m.benches+' '+L("تجربة قياس","measurement benches")+'</span><span>'+L("امتحان لكل وحدة","Exam per unit")+'</span>'
   +(m.free?'<span>'+L("عالم حر ختامي","Final free world")+'</span>':"")+'</div>'
   +'<div class="book-hero-progress"><div><span data-book-progress-text></span>'+lockChipHTML(screenId)+'</div>'
   +'<div class="book-progress-meter" aria-hidden="true"><i data-book-progress-bar></i></div></div>'
   +'<div class="book-hero-actions"><button type="button" class="btn primary" data-book-continue>'+
     L("ابدأ أو كمّل من مكانك","Start or continue where you left off")+'</button>'
   +'<button type="button" class="btn" data-bookpdf="1">'+
     L("PDF نظريات الدروس","Lesson theories PDF")+'</button></div>'
   +'<p class="small book-hero-note">'+cfg.note+' '+L("الوحدة التالية تفتح بعد اجتياز امتحان الوحدة الحالية بنسبة 75% على الأقل.","The next unit opens after passing the current unit exam with at least 75%.")+'</p>'
   +'</div></section>'
   +'<div class="w2-sec book-units-sec"><div class="book-sec-head"><div><h3>'+L("مسار الكتاب","Book path")+'</h3>'
   +'<p>'+L("افتح الوحدة، ادخل تجربة كل درس وقِس بنفسك، ثم اجتز امتحان الوحدة لتنتقل للي بعدها.","Open a unit, measure in every lesson bench yourself, then pass the unit exam to move on.")+'</p></div>'
   +'<div class="flowsteps"><span>'+L("١ اقرأ","1 Read")+'</span><span>'+L("٢ قِس","2 Measure")+'</span><span>'+L("٣ ارسم واستخرج","3 Plot and extract")+'</span><span>'+L("٤ امتحن وانتقل","4 Test and advance")+'</span></div></div>'
   +cfg.units.map(function(u,i){
     return '<div class="b-lab book-unit" data-unit-card="1" data-book-screen="'+screenId+'" data-unit-index="'+i+'" data-quiz-uid="'+cfg.prefix+i+'"><h4>'+L("الوحدة ","Unit ")+(i+1)+": "+u.t+
       '<span class="unitdone" data-unitdone="'+cfg.prefix+i+'"></span></h4>'+
       '<div class="src">'+u.ch+'</div><p>'+u.read+'</p>'+
       '<ul class="lessons">'+u.lessons.map(function(x){return "<li>"+x+"</li>";}).join("")+'</ul>'+
       '<button type="button" class="btn book-unit-pdf" data-chpdf="'+i+'">'+
       L("PDF نظريات دروس الوحدة","Unit lesson-theories PDF")+'</button>'+
       quizHTML(cfg.prefix+i,u.quiz)+'</div>';
   }).join("")+'</div>'+
   (cfg.simHTML?('<div class="w2-sec book-free-sec"><h3>'+(m.free?L("العالم الحر في نهاية الكتاب","The free world at the end of the book"):L("مختبر تفاعلي في نهاية الكتاب","Interactive lab at the end of the book"))+'</h3>'+
     cfg.simHTML+'</div>'):"")+
   '</div>';
  W2.wireBack(scr);wireExps(scr);wireQuiz(scr,cfg.units,cfg.prefix);
  var cont=scr.querySelector("[data-book-continue]");
  if(cont)cont.onclick=function(){
    if(!isUnlocked(screenId)){openGate(screenId,"");return;}
    var st=window.__ORB_BOOK_BENCH_STATE||{},target=null;
    scr.querySelectorAll("[data-book-lesson]").forEach(function(b){
      if(target)return;
      var card=b.closest("[data-unit-card]");
      if(card&&card.classList.contains("unit-locked"))return;
      var e=st[b.dataset.bookLesson];
      if(!e||typeof e.best!=="number")target=b;
    });
    if(target){
      var card=target.closest("[data-unit-card]");
      if(card)card.classList.add("unit-open");
      var det=target.closest(".lesson-detail");
      if(det)det.classList.add("show");
      (det||target).scrollIntoView({behavior:"smooth",block:"center"});
      return;
    }
    var free=scr.querySelector(".book-free-sec");
    if(free)free.scrollIntoView({behavior:"smooth",block:"start"});
  };
  scr.querySelectorAll("[data-bookpdf]").forEach(function(b){
    b.onclick=function(){if(!isUnlocked(screenId)){openGate(screenId,"");return;}window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
      if(ok)window.__ORB_BOOK_BENCH.printBook(screenId,null,cfg.book);});};
  });
  scr.querySelectorAll("[data-chpdf]").forEach(function(b){
    b.onclick=function(){var i=+b.dataset.chpdf,u=cfg.units[i];
      if(!isUnlocked(screenId)){openGate(screenId,"");return;}
      window.__ORB_LOAD_BOOK_BENCH().then(function(ok){
        if(ok)window.__ORB_BOOK_BENCH.printBook(screenId,i,cfg.book,u?u.t:"");});};
  });
  if(cfg.onBuild)cfg.onBuild(scr);
  decorateBooks();
  return scr;
}
W2.bookWorld=bookWorld;W2.expChips=expChips;W2.wireExps=wireExps;
W2.quizHTML=quizHTML;W2.wireQuiz=wireQuiz;
})();
