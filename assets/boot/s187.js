
"use strict";
/* ================= OWNER NOTIFICATIONS (إشعارات المالك) =================
   Owner-only hub for the server notifications written by the server
   helper insert_owner_notification into the SAME notifications table
   the gift inbox and the promotion-result reader already use: kinds
   platform_certificate, all_experiments, tier_legendary,
   course_first_completion and promotion_request, addressed to the
   owner's own user id. This block is purely additive: it builds its
   dashboard card and its scr-owner-notif screen in the DOM and chains
   the platform's existing showScreen / applyLang / sbEnterWithSession
   hooks. Owner notifications NEVER pop up here: the gift popup reader
   only ever consumes gift kinds, and this block adds no popup at all.
   Boot-probe discipline: the card renders only for an owner server
   session AND after a probe read that selects the dedupe_key column
   succeeds; a failed probe (missing column or failed read) hides the
   card for good, a thrown timeout retries on a later dashboard entry.
   Guests, students and teachers never see the card or the screen. */
(function(){
if(window.__ownInit)return;window.__ownInit=true;
var OWN={on:false,booted:false,booting:false,tryAt:0,rows:[],unread:0,loadedAt:0};
var OWN_KINDS=["platform_certificate","all_experiments","tier_legendary","course_first_completion","promotion_request"];
function ownIsOwner(){try{return (typeof isOwnerSession==="function")&&isOwnerSession();}catch(e){return false;}}
function ownServer(){try{return ownIsOwner()&&(typeof sbServerSession==="function")&&sbServerSession();}catch(e){return false;}}
function ownWhen(ts){try{if(typeof promoWhen==="function")return promoWhen(ts);}catch(e){}try{return new Date(ts).toLocaleString(LANG==="en"?"en-GB":"ar-EG",{dateStyle:"medium",timeStyle:"short"});}catch(e){return "";}}
function ownParsePl(n){var pl=n&&n.payload;if(typeof pl==="string"){try{pl=JSON.parse(pl);}catch(e){pl={};}}if(!pl||typeof pl!=="object")pl={};return pl;}
var OWN_ICONS={
 platform_certificate:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="14.5" r="5.5"/><path d="M8.6 9.9L5.5 3.5h4L12 7.2l2.5-3.7h4l-3.1 6.4"/></svg>',
 all_experiments:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
 tier_legendary:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 18.5h15"/><path d="M5.5 18.5L3.8 8l5.2 3.8L12 6l3 5.8L20.2 8l-1.7 10.5z"/></svg>',
 course_first_completion:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 12.5l2 2 4-4.5"/></svg>',
 promotion_request:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>'};
function ownKindLabel(k){switch(k){
 case "platform_certificate":return T("شهادة منصة جديدة","New platform certificate");
 case "all_experiments":return T("شهادة منصة جديدة","New platform certificate");
 case "tier_legendary":return T("وصول للمستوى الأسطوري","Reached the legendary tier");
 case "course_first_completion":return T("أول إكمال لكورس","First course completion");
 case "promotion_request":return T("طلب ترقية جديد","New upgrade request");
 }return T("إشعار للمالك","Owner notification");}
function ownDetail(n){
 var pl=n._pl||{};
 var nm=pl.student_name||pl.user_name||pl.requester_name||pl.display_name||pl.name||pl.byName||"";
 var tt=pl.course_title||pl.course_name||pl.title||"";
 if(n.kind==="platform_certificate"||n.kind==="all_experiments"){
   if(!tt&&(pl.cert_title||pl.certificate))tt=pl.cert_title||pl.certificate||"";
   if(!tt){
     var ck=pl.cert_kind||pl.pc_kind||null,rf=pl.cert_ref||pl.ref||null;
     if(rf&&!ck)ck=(rf==="all")?"all60":((rf==="easy"||rf==="medium"||rf==="advanced")?"level":"tier");
     try{if(ck&&rf&&typeof PCERT!=="undefined"&&PCERT.defMap&&typeof pcDefName==="function"){var d=PCERT.defMap[ck+":"+rf];if(d)tt=pcDefName(d);}}catch(e){}
   }
 }
 if(n.kind==="promotion_request"&&!tt){
   if(pl.req_kind==="org")tt=T("طلب حساب منظمة","Organization account request");
   else if(pl.req_kind==="teacher")tt=T("طلب ترقية لمعلم","Teacher upgrade request");
   else if(pl.subject)tt=pl.subject;
 }
 var parts=[];
 if(nm)parts.push(String(nm));
 if(tt&&String(tt)!==String(nm))parts.push(String(tt));
 return parts.join(" · ");
}
/* ----- DOM: dashboard card inside the owner hub grid + list screen ----- */
function ownBuild(){
 if(!document.getElementById("ownNotifCard")){
   var grid=document.querySelector("#scr-owner .hubgrid");
   if(grid){
     var card=document.createElement("button");
     card.className="hubcard";card.id="ownNotifCard";card.style.display="none";
     card.innerHTML='<span class="hic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg></span>'
       +'<span class="grow"><b id="ownCardT"></b> <span class="own-badge" id="ownCardBadge" style="display:none"></span><span class="small" id="ownCardD" style="display:block"></span></span>'
       +'<svg class="hubchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
     var promo=grid.querySelector('[data-nav="scr-owner-promo"]');
     if(promo&&promo.nextSibling)grid.insertBefore(card,promo.nextSibling);else grid.appendChild(card);
     card.addEventListener("click",function(){showScreen("scr-owner-notif");});
   }
 }
 if(!document.getElementById("scr-owner-notif")){
   var sec=document.createElement("section");
   sec.className="screen";sec.id="scr-owner-notif";
   sec.innerHTML='<div class="wrap"><div class="subhead"><button class="btn sm" id="ownBack"></button><h1 id="ownScrT"></h1></div>'
     +'<div class="card"><p class="small" id="ownScrD" style="margin-top:0"></p>'
     +'<div class="row" style="margin-bottom:6px"><button class="btn sm" id="ownMarkAll"></button></div>'
     +'<div id="ownList"></div></div></div>';
   document.body.appendChild(sec);
   sec.querySelector("#ownBack").onclick=function(){showScreen("scr-owner");};
   sec.querySelector("#ownMarkAll").onclick=function(){ownMarkAll();};
 }
}
function ownSet(id,txt){var el=document.getElementById(id);if(el)el.textContent=txt;}
function ownRenderCard(){
 ownBuild();
 var card=document.getElementById("ownNotifCard");if(!card)return;
 var show=OWN.on&&ownIsOwner();
 card.style.display=show?"":"none";
 if(!show)return;
 ownSet("ownCardT",T("إشعارات المالك","Owner notifications"));
 ownSet("ownCardD",T("شهادات المنصة وأول إكمالات الكورسات وطلبات الترقية والمستوى الأسطوري","Platform certificates, first course completions, upgrade requests and the legendary tier"));
 var b=document.getElementById("ownCardBadge");
 if(b){if(OWN.unread>0){b.style.display="";b.textContent=AR(OWN.unread);}else b.style.display="none";}
}
function ownRenderList(){
 ownBuild();
 ownSet("ownBack",T("→ رجوع للوحة المالك","→ Back to the owner panel"));
 ownSet("ownScrT",T("إشعارات المالك","Owner notifications"));
 ownSet("ownScrD",T("أحداث المنصة المهمة اللي محتاجة انتباهك، الأحدث أولًا. الضغط على أي إشعار بيعلّمه كمقروء، وإشعارات الترقية والكورسات بتفتح مكانها على طول.","The platform events that need your attention, newest first. Tapping a notification marks it as read, and upgrade and course notifications open their place directly."));
 var ma=document.getElementById("ownMarkAll");
 if(ma){ma.textContent=T("تحديد الكل كمقروء","Mark all as read");ma.style.display=OWN.rows.some(function(r){return !r.is_read;})?"":"none";}
 var box=document.getElementById("ownList");if(!box)return;
 if(!OWN.rows.length){box.innerHTML='<p class="small">'+T("لا توجد إشعارات بعد، أي حدث جديد هيظهر هنا فور حدوثه.","No notifications yet, any new event appears here as soon as it happens.")+'</p>';return;}
 box.innerHTML=OWN.rows.map(function(n,i){
   var det=ownDetail(n);
   return '<button type="button" class="own-row'+(n.is_read?"":" unread")+'" data-ownrow="'+i+'">'
     +'<span class="own-ic">'+(OWN_ICONS[n.kind]||OWN_ICONS.promotion_request)+'</span>'
     +'<span class="grow"><b>'+escHTML(ownKindLabel(n.kind))+'</b>'
     +(n.is_read?"":' <span class="chip l1">'+T("جديد","New")+'</span>')
     +(det?'<div style="margin-top:2px">'+escHTML(det)+'</div>':"")
     +'<div class="small" style="margin-top:2px">'+escHTML(ownWhen(n.created_at))+'</div></span>'
     +(n.is_read?"":'<span class="own-dot" aria-hidden="true"></span>')
     +'</button>';
 }).join("");
 box.querySelectorAll("[data-ownrow]").forEach(function(b){b.onclick=function(){ownOpen(+b.getAttribute("data-ownrow"));};});
}
/* ----- server access: the existing notifications patterns only ----- */
async function ownProbe(){
 try{
   var r=await sbCall(SB.from("notifications").select("id,dedupe_key").eq("user_id",SESSION.uid).in("kind",OWN_KINDS).limit(1));
   if(r&&r.error)return "missing";
   return "ok";
 }catch(e){return "retry";}
}
async function ownLoad(){
 if(!ownServer())return;
 try{
   var r=await sbCall(SB.from("notifications").select("id,kind,payload,is_read,created_at,dedupe_key").eq("user_id",SESSION.uid).in("kind",OWN_KINDS).order("created_at",{ascending:false}).limit(100));
   if(r&&!r.error&&Array.isArray(r.data)){
     OWN.rows=r.data.map(function(n){var c={};for(var k in n)c[k]=n[k];c._pl=ownParsePl(n);return c;});
     OWN.loadedAt=Date.now();
   }
   var c=await sbCall(SB.from("notifications").select("id",{count:"exact",head:true}).eq("user_id",SESSION.uid).in("kind",OWN_KINDS).eq("is_read",false));
   if(c&&!c.error&&typeof c.count==="number")OWN.unread=c.count;
   else OWN.unread=OWN.rows.filter(function(n){return !n.is_read;}).length;
 }catch(e){/* display only: a failed refresh keeps the last good list */}
 ownRenderCard();
 if(typeof currentScreen!=="undefined"&&currentScreen==="scr-owner-notif")ownRenderList();
}
async function ownBoot(){
 if(OWN.booted||OWN.booting)return;
 if(!ownServer()){ownRenderCard();return;}
 if(OWN.tryAt&&Date.now()-OWN.tryAt<15000)return;
 OWN.tryAt=Date.now();OWN.booting=true;
 try{
   var v=await ownProbe();
   if(v==="ok"){OWN.on=true;OWN.booted=true;await ownLoad();}
   else if(v==="missing"){OWN.on=false;OWN.booted=true;}
   /* "retry": OWN.booted stays false, so a later dashboard entry or
      session-ready chain probes again once the session settles. */
 }catch(e){}
 OWN.booting=false;ownRenderCard();
}
async function ownMarkRead(n){
 if(!n||n.is_read)return;
 n.is_read=true;
 if(OWN.unread>0)OWN.unread--;
 ownRenderCard();ownRenderList();
 try{await sbCall(SB.from("notifications").update({is_read:true}).eq("id",n.id));}catch(e){}
}
async function ownMarkAll(){
 var ids=OWN.rows.filter(function(r){return !r.is_read;}).map(function(r){return r.id;});
 if(!ids.length)return;
 OWN.rows.forEach(function(r){r.is_read=true;});
 OWN.unread=0;ownRenderCard();ownRenderList();
 try{await sbCall(SB.from("notifications").update({is_read:true}).in("id",ids));}catch(e){}
}
function ownOpenCourse(pl){
 var ref=(pl&&(pl.course_id||pl.courseId||pl.course))||null;
 if(ref==null||ref==="")return false;
 var cs=[];try{cs=visibleCourses();}catch(e){}
 var c=null;
 for(var i=0;i<cs.length;i++){var x=cs[i];if((x.sid&&String(x.sid)===String(ref))||String(x.id)===String(ref)){c=x;break;}}
 if(!c)return false;
 showScreen("scr-teacher");
 try{renderTeacherSpace(c.id);}catch(e){}
 return true;
}
async function ownOpen(i){
 var n=OWN.rows[i];if(!n)return;
 await ownMarkRead(n);
 if(n.kind==="promotion_request"){showScreen("scr-owner-promo");return;}
 if(n.kind==="course_first_completion"){ownOpenCourse(n._pl||{});}
}
/* ----- wiring: session, screen and language hooks ----- */
if(typeof sbEnterWithSession==="function"){
 var _enOwn=sbEnterWithSession;
 sbEnterWithSession=async function(s){await _enOwn(s);try{OWN.booted=false;OWN.on=false;OWN.tryAt=0;await ownBoot();}catch(e){}};
}
if(typeof showScreen==="function"){
 var _ssOwn=showScreen;
 showScreen=function(id){
   _ssOwn(id);
   try{
     if(id==="scr-owner"){ownBoot();if(OWN.on&&Date.now()-OWN.loadedAt>20000)ownLoad();}
     if(id==="scr-owner-notif"){if(OWN.on){ownLoad();ownRenderList();}}
   }catch(e){}
 };
}
if(typeof applyLang==="function"){
 var _alOwn=applyLang;
 applyLang=function(l){var r=_alOwn.apply(this,arguments);try{ownRenderCard();if(typeof currentScreen!=="undefined"&&currentScreen==="scr-owner-notif")ownRenderList();}catch(e){}return r;};
}
try{ownBuild();ownRenderCard();}catch(e){}
})();
