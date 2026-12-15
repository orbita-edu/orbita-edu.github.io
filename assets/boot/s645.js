"use strict";
/* =====================================================================
   ARENA PASS: ORBI (2026-12-15, Mohamed: "طبق Arena على جزء الموقع
   التالي", performance and formatting high on mobile and computer,
   mobile and computer versions separated, same server).
   Parts already done: book courses, core experiments, home+courses,
   my account+appearance+profile. Orbi is the last main tab without
   the standard. Internal bracket, three finalists:
   A) identity strip scene like the account doors. Lost: Orbi himself
      is the identity, a strip above him duplicates the character.
   B) chat-first minimal, rig shrunk to an avatar. Lost: kills the
      character Mohamed built poses, states and a holo for.
   C) WINNER, Orbi's room: the stage becomes a deep lab room with
      orbit rings and a floor glow, a live state chip naming what
      Orbi is doing right now (read from the rig's own data-state,
      never invented), a facts row of what he can reach, and the
      three-step road of how he works (ask, he understands and
      searches the platform, he explains and opens the experiment).
      Settings rows gain mechanism captions like the account doors.
      Desktop gets two columns (room beside chat), mobile one calm
      column whose rig steps back once the conversation starts.
   No Orbi logic is touched: no routing, voice, scope, Gemini/Groq,
   holo or settings code. This layer only paints and observes
   data-state. Presentation lives in the two device shells, each
   scoped to its own data-device, so mobile edits cannot reach
   desktop and the reverse. Arabic and English, RTL safe, reduced
   motion honoured in the shells, no new images or requests.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}

var STATES={
 idle:["جاهز يسمعك","Ready to listen"],
 greeting:["بيحييك","Saying hello"],
 thinking:["بيفكر في سؤالك","Thinking about your question"],
 talking:["بيشرح لك","Explaining to you"],
 explaining:["بيشرح على الشاشة","Explaining on the holo"],
 laughing:["بيضحك معاك","Laughing with you"],
 surprised:["اتفاجئ","Surprised"],
 celebrating:["بيحتفل بيك","Celebrating you"]
};
var FACTS=[
 ["120 أساسية + 10 إضافية","120 core + 10 extra labs"],
 ["5 كورسات كتب","5 book courses"],
 ["صوت وكتابة وصورة","Voice, text and photo"]
];
var ROAD=[
 ["اسأل","Ask","بصوتك أو كتابة أو صورة من مسألتك","By voice, text, or a photo of your problem"],
 ["أوربي يفهم ويدوّر","Orbi understands","يصنّف سؤالك ويدوّر في المنصة الأول","He classifies your question and searches the platform first"],
 ["يشرح ويفتح","He explains and opens","إجابة بخطوات، ويفتح لك التجربة بنفسه","A stepped answer, and he opens the experiment for you"]
];
var SETCAPS={
 orbiSetVoiceL:["يقرأ إجاباته بصوت عالٍ","Reads his answers aloud"],
 orbiSetVGenderL:["الصوت اللي هتسمعه منه","The voice you will hear"],
 orbiSetScopeL:["منصة بس، أو دردشة عامة كمان","Platform only, or general chat too"],
 orbiSetDetailL:["إجابة سريعة أو شرح كامل","A quick answer or the full explanation"],
 orbiSetStyleL:["مباشر، أو خطوة خطوة","Direct, or step by step"],
 orbiSetFabL:["زرّه العائم فوق كل الشاشات","His floating button over every screen"],
 orbiSetPosL:["يرجع الزر لمكانه الأصلي","Returns the button to its place"]
};
var ORBITS='<svg viewBox="0 0 320 240" aria-hidden="true">'
 +'<g fill="none" stroke="rgba(94,234,160,.5)" stroke-width="1.4">'
 +'<ellipse cx="160" cy="118" rx="142" ry="46"/>'
 +'<ellipse cx="160" cy="118" rx="142" ry="46" transform="rotate(38 160 118)" opacity=".55"/>'
 +'<ellipse cx="160" cy="118" rx="142" ry="46" transform="rotate(-38 160 118)" opacity=".55"/>'
 +'</g><g fill="#8ff5b6">'
 +'<circle cx="302" cy="118" r="4"/><circle cx="52" cy="52" r="3.2"/>'
 +'<circle cx="262" cy="196" r="3.2"/><circle cx="160" cy="72" r="2.6"/>'
 +'</g><ellipse cx="160" cy="216" rx="104" ry="13" fill="rgba(46,230,120,.16)"/>'
 +'</svg>';

function chip(rig,host){
 if(!rig||!host)return;
 var el=host.querySelector(".ob-state");
 if(!el){
  el=document.createElement("span");el.className="ob-state";
  el.setAttribute("aria-live","polite");
  host.appendChild(el);
 }
 var st=STATES[rig.dataset.state]||STATES.idle;
 var txt=L(st[0],st[1]);
 if(el.textContent!==txt)el.textContent=txt;
 el.dataset.state=rig.dataset.state||"idle";
}
function factsRow(head){
 if(!head||head.querySelector(".ob-facts"))return;
 var row=document.createElement("div");row.className="ob-facts";
 head.appendChild(row);
}
function paintFacts(head){
 var row=head?head.querySelector(".ob-facts"):null;if(!row)return;
 var html=FACTS.map(function(f){return "<span>"+L(f[0],f[1])+"</span>";}).join("");
 if(row.innerHTML!==html)row.innerHTML=html;
}
function road(stage){
 if(!stage||document.getElementById("obRoad"))return;
 var el=document.createElement("div");el.className="ob-road";el.id="obRoad";
 stage.parentNode.insertBefore(el,stage.nextSibling);
}
function paintRoad(){
 var el=document.getElementById("obRoad");if(!el)return;
 var nums=EN()?["1","2","3"]:["١","٢","٣"];
 var html=ROAD.map(function(s,i){
  return '<div class="ob-step"><b><i>'+nums[i]+"</i>"+L(s[0],s[1])+"</b><span>"+L(s[2],s[3])+"</span></div>";
 }).join("");
 if(el.innerHTML!==html)el.innerHTML=html;
}
function orbits(stage){
 if(!stage||stage.querySelector(":scope > .ob-orbits"))return;
 var el=document.createElement("div");el.className="ob-orbits";
 el.setAttribute("aria-hidden","true");el.innerHTML=ORBITS;
 stage.insertBefore(el,stage.firstChild);
}
function setCaps(){
 Object.keys(SETCAPS).forEach(function(id){
  var lab=document.getElementById(id);if(!lab)return;
  var cap=lab.querySelector(".ob-cap");
  if(!cap){cap=document.createElement("small");cap.className="ob-cap";lab.appendChild(cap);}
  var txt=L(SETCAPS[id][0],SETCAPS[id][1]);
  if(cap.textContent!==txt)cap.textContent=txt;
 });
}
function decorate(){
 var scr=document.getElementById("scr-orbi");if(!scr)return;
 var head=scr.querySelector(".orbi-page-head");
 var pid=scr.querySelector(".orbi-pid");
 var stage=document.getElementById("orbiStageP");
 factsRow(head);paintFacts(head);
 orbits(stage);road(stage);paintRoad();
 chip(document.getElementById("orbiRigP"),pid);
 chip(document.getElementById("orbiRig"),document.querySelector("#orbiPanel .orbi-pid"));
 setCaps();
}
/* live state: observe the rigs' own data-state, repaint the chip */
["orbiRigP","orbiRig"].forEach(function(id){
 var rig=document.getElementById(id);if(!rig)return;
 try{
  new MutationObserver(function(){decorate();})
   .observe(rig,{attributes:true,attributeFilter:["data-state"]});
 }catch(e){}
});
if(typeof showScreen==="function"){
 var ss0=showScreen;
 showScreen=function(id){
  var r=ss0.apply(this,arguments);
  if(id==="scr-orbi"){try{requestAnimationFrame(decorate);}catch(e){decorate();}}
  return r;
 };
}
try{
 new MutationObserver(function(){decorate();})
  .observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir","data-theme"]});
}catch(e){}
decorate();
window.__orbArenaOrbi={decorate:decorate};
})();
