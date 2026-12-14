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
 "scr-serway":{key:"serway",book:"Physics for Scientists and Engineers",author:"Serway & Jewett",tAr:"أساسيات الفيزياء",tEn:"Physics Fundamentals"},
 "scr-floyd":{key:"floyd",book:"Electronic Devices",author:"Thomas L. Floyd",tAr:"الدوائر والإلكترونيات",tEn:"Circuits and Electronics"},
 "scr-arduino":{key:"arduino",book:"Programming Arduino",author:"Simon Monk",tAr:"أردوينو والروبوتات",tEn:"Arduino and Robotics"},
 "scr-hecht":{key:"hecht",book:"Optics",author:"Eugene Hecht",tAr:"البصريات",tEn:"Optics"},
 "scr-cengel":{key:"cengel",book:"Thermodynamics",author:"Cengel & Boles",tAr:"الديناميكا الحرارية",tEn:"Thermodynamics"}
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
}}catch(e){}
window.__ORB_BOOK_PASS=window.__ORB_BOOK_PASS||{};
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
   this device + auth metadata on the server. */
window.__ORB_SAVE_BOOK_PROGRESS=function(){
  try{if(typeof S!=="undefined"){S.bookPass=window.__ORB_BOOK_PASS;S.bookBench=window.__ORB_BOOK_BENCH_STATE;
    if(!S.bookUnlocks||typeof S.bookUnlocks!=="object")S.bookUnlocks={};
    S.bookCustom=customSnapshot();}}catch(e){}
  try{if(typeof saveCurrentAccount==="function")saveCurrentAccount();}catch(e){}
  try{if(serverSession())
    SB.auth.updateUser({data:{book_pass:window.__ORB_BOOK_PASS,book_bench:window.__ORB_BOOK_BENCH_STATE,
      book_unlocks:(typeof S!=="undefined"?S.bookUnlocks:{}),book_custom:customSnapshot()}}).catch(function(){});}catch(e){}
  try{if(window.__ORB_BOOK_GATE_REFRESH)window.__ORB_BOOK_GATE_REFRESH();}catch(e){}
  try{decorateBooks();}catch(e){}
};
window.__ORB_LOAD_BOOK_BENCH=function(){
  var css=(typeof window.__orbEnsureLabCss==="function")?window.__orbEnsureLabCss():Promise.resolve(true);
  if(window.__ORB_BOOK_BENCH)return css.then(function(){return true;});
  if(window.__orbBookBenchP)return window.__orbBookBenchP;
  window.__orbBookBenchP=css.then(function(){return new Promise(function(resolve){
    var sc=document.createElement("script");
    sc.src="assets/boot/s631.js?v=20261215c";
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
var gateEl=null,gateBusy=false;
function closeGate(){if(gateEl){gateEl.remove();gateEl=null;}}
function gateHTML(scr,msg,balance){
 var m=BOOKS_META[scr];
 var mode=sessionMode();
 var canBuy=mode==="user"||mode==="owner";
 return '<div class="book-gate-card" role="dialog" aria-modal="true" aria-label="'+esc(L("كورس كتاب مقفول","Locked book course"))+'">'
  +'<button type="button" class="book-gate-x" data-gate-close aria-label="'+esc(L("إغلاق","Close"))+'">×</button>'
  +'<div class="book-gate-lock" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></div>'
  +'<h3>'+esc(L(m.tAr,m.tEn))+'</h3>'
  +'<p class="book-gate-book" dir="ltr">'+esc(m.book)+' — '+esc(m.author)+'</p>'
  +'<p>'+L("كورس الكتاب ده مقفول للمستخدم العادي. افتح الكتاب ده لوحده بـ","This book course is locked for a normal user. Unlock this one book for")
  +' <b>'+BOOK_PRICE+' '+L("جوهرة","gems")+'</b> '
  +L("وهيفضل مفتوح لحسابك على طول: وحداته ودروسه وتجاربه وامتحاناته.","and it stays open for your account for good: its units, lessons, experiments and exams.")+'</p>'
  +'<p class="book-gate-bal">'+L("رصيدك دلوقتي: ","Your balance now: ")+'<b>'+balance+' '+L("جوهرة","gems")+'</b></p>'
  +(msg?'<p class="book-gate-msg" role="status">'+esc(msg)+'</p>':"")
  +'<div class="book-gate-btns">'
  +(canBuy
    ?'<button type="button" class="btn primary" data-gate-buy '+(gateBusy?"disabled":"")+'>'
      +(gateBusy?L("جارٍ الفتح…","Unlocking…"):L("افتح الكتاب بـ"+BOOK_PRICE+" جوهرة","Unlock the book for "+BOOK_PRICE+" gems"))+'</button>'
    :'<button type="button" class="btn primary" data-gate-login>'+L("سجّل الدخول الأول","Sign in first")+'</button>')
  +'<button type="button" class="btn" data-gate-close>'+L("مش دلوقتي","Not now")+'</button></div></div>';
}
function openGate(scr,msg){
 closeGate();
 gateEl=document.createElement("div");
 gateEl.id="bookGate";gateEl.className="book-gate";
 gateEl.innerHTML=gateHTML(scr,msg||"",gemBalance());
 document.body.appendChild(gateEl);
 gateEl.addEventListener("click",function(e){
   if(e.target===gateEl)closeGate();
   var c=e.target.closest?e.target.closest("[data-gate-close]"):null;
   if(c){closeGate();return;}
   var login=e.target.closest?e.target.closest("[data-gate-login]"):null;
   if(login){closeGate();if(typeof showScreen==="function")showScreen("scr-login");return;}
   var buy=e.target.closest?e.target.closest("[data-gate-buy]"):null;
   if(buy)buyBook(scr);
 });
 syncBalance().then(function(bal){
   if(gateEl&&!gateBusy)gateEl.innerHTML=gateHTML(scr,msg||"",bal),wireGateAgain(scr);
 });
}
function wireGateAgain(scr){/* innerHTML swap keeps the delegated listener on gateEl */}
function buyBook(scr){
 if(gateBusy)return;
 var m=BOOKS_META[scr];if(!m)return;
 if(isUnlocked(scr)){closeGate();if(typeof showScreen==="function")showScreen(scr);return;}
 var mode=sessionMode();
 if(mode!=="user"&&mode!=="owner"){openGate(scr,L("سجّل الدخول بحسابك الأول، عشان الفتح يتربط بحسابك ويفضل معاك.","Sign in with your account first, so the unlock stays tied to your account."));return;}
 gateBusy=true;openGate(scr,"");
 syncBalance().then(function(bal){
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
         :L("الخصم ما تمش، فالكتاب لسه مقفول وما اتخصمش منك حاجة. لو المشكلة فضلت، يبقى صنف الكتاب لسه مش مفعّل في كتالوج السيرفر.",
             "The charge did not go through, so the book is still locked and nothing was deducted. If this persists, the book item is not enabled in the server catalogue yet.");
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
  ".book-gate{position:fixed;inset:0;z-index:2900;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(3,9,11,.62)}"
  +".book-gate-card{position:relative;width:min(460px,94vw);max-height:92dvh;overflow-y:auto;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:20px;padding:24px 22px;box-shadow:0 24px 60px rgba(0,0,0,.45);text-align:center}"
  +".book-gate-card h3{margin:8px 0 4px;font-size:1.25rem;line-height:1.5}"
  +".book-gate-card p{line-height:1.9;margin:8px 0}"
  +".book-gate-book{color:var(--muted);font-weight:700}"
  +".book-gate-lock{width:58px;height:58px;margin:0 auto;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--chip);border:1px solid var(--line);color:var(--teal-d)}"
  +".book-gate-x{position:absolute;top:10px;inset-inline-end:10px;width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--ink);font-size:1.3rem;cursor:pointer}"
  +".book-gate-bal{background:var(--chip);border:1px solid var(--line);border-radius:12px;padding:8px 12px}"
  +".book-gate-msg{font-weight:700;color:var(--amber,#b97a1a)}"
  +".book-gate-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:14px}"
  +".book-gate-btns .btn{min-height:52px;padding:10px 18px}"
  +".book-lock-chip{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:5px 12px;border-radius:999px;border:1px solid var(--line);background:var(--chip);color:var(--ink);font-size:.86rem;font-weight:800;line-height:1.6}"
  +".book-lock-chip.open{color:var(--good,#17762e)}"
  +".book-add-exp{margin:16px 0;padding:16px;border:1px dashed var(--line);border-radius:16px;background:var(--surface)}"
  +".book-add-exp h3{margin:0 0 6px}.book-add-exp label{display:block;font-weight:700;margin:10px 0 4px}"
  +".book-add-exp input,.book-add-exp select,.book-add-exp textarea{width:100%;min-height:48px;padding:9px 11px;border:1px solid var(--line);border-radius:11px;background:var(--surface2,var(--surface));color:var(--ink);font:inherit}"
  +".book-add-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:560px){.book-add-grid{grid-template-columns:1fr}}"
  +".book-custom-lessons{margin-top:12px}.book-custom-lessons h5{margin:0 0 8px;font-size:1rem}"
  +".book-custom-row{display:flex;width:100%;min-height:50px;align-items:center;gap:8px;text-align:start;padding:9px 12px;margin-bottom:8px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}";
 document.head.appendChild(st);
}
function lockChipHTML(scr){
 if(isOwner())return '<span class="book-lock-chip open">✓ '+L("مفتوح للمالك","Open for the owner")+'</span>';
 if(isUnlocked(scr))return '<span class="book-lock-chip open">✓ '+L("مفتوح لحسابك","Unlocked for your account")+'</span>';
 return '<span class="book-lock-chip">'+BOOK_PRICE+' '+L("جوهرة للفتح","gems to unlock")+'</span>';
}
function decorateCards(){
 BOOK_SCREENS.forEach(function(scr){
   var chip=document.querySelector("#"+scr+" .bookinfo .book-lock-chip");
   if(!chip)return;
   var html=lockChipHTML(scr);
   if(chip.outerHTML!==html){
     var holder=document.createElement("span");holder.innerHTML=html;
     chip.replaceWith(holder.firstChild);
   }
 });
 document.querySelectorAll("[data-world]").forEach(function(el){
   var scr=el.dataset.world;if(!BOOKS_META[scr])return;
   var chip=el.querySelector(":scope .book-lock-chip");
   var html=lockChipHTML(scr);
   if(!chip){
     var holder=document.createElement("span");holder.innerHTML=html;
     chip=holder.firstChild;
     var meta=el.querySelector(".meta");
     if(meta)meta.appendChild(chip);else el.appendChild(chip);
   }else if(chip.outerHTML!==html){
     var h2=document.createElement("span");h2.innerHTML=html;chip.replaceWith(h2.firstChild);
   }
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
   var box=document.createElement("div");box.className="book-add-exp";
   box.innerHTML=ownerFormHTML(scr);
   var row=wrap.querySelector(":scope > .bookrow");
   if(row&&row.nextSibling)wrap.insertBefore(box,row.nextSibling);else wrap.appendChild(box);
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
   '<p class="small">'+cfg.note+'</p>'+lockChipHTML(screenId)+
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
  return scr;
}
W2.bookWorld=bookWorld;W2.expChips=expChips;W2.wireExps=wireExps;
W2.quizHTML=quizHTML;W2.wireQuiz=wireQuiz;
})();
