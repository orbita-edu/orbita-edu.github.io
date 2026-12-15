"use strict";
/* =====================================================================
   ARENA PASS: FRIENDS + INVITES, SMOOTH LAYER (2026-12-15, Mohamed:
   simplicity is beautiful, and simplicity does not stop developing;
   develop normally, overall smooth like the big platforms).
   The calm layout lives in the two device shells. This layer adds
   the smoothness a big platform has, without touching any logic:
   no friend, invite, code, limit, reward or server code is changed.
   - The add-friend field formats itself (IL-XXXXXX), and pasting a
     whole invite link or sentence extracts the code from it.
   - A quiet hint under the field says when the code looks ready.
   - Tapping my own code copies it, mouse, touch or keyboard.
   - Removing a friend asks once inline (tap again to confirm),
     instead of deleting on the first accidental tap.
   - The friends heading carries the real count, and a search field
     appears only when the list is long enough to need one.
   - Invites show five calm dots for the five invite slots, read
     from the existing used-count label, never invented.
   - Copy and share buttons flash their success state, readonly
     link fields select their text on focus, and status messages
     are announced politely to assistive tech.
   Arabic and English, RTL safe, no new images or requests.
   ===================================================================== */
(function(){
function EN(){return typeof LANG!=="undefined"&&LANG==="en";}
function L(ar,en){return EN()?en:ar;}
function $(id){return document.getElementById(id);}
var CODE_RE=/IL-[A-Z0-9]{6}/;

/* ---------- status messages announced politely ---------- */
["frMsg","frOk","invMsg"].forEach(function(id){
  var el=$(id);if(el){el.setAttribute("aria-live","polite");el.setAttribute("role","status");}
});

/* ---------- add a friend: self-formatting field + ready hint ---------- */
var frCode=$("frCode"),frHint=null;
function formatCode(raw){
  var s=String(raw||"").toUpperCase();
  var m=s.match(CODE_RE);
  if(m)return m[0];
  s=s.replace(/[^A-Z0-9]/g,"");
  if(s.indexOf("IL")===0&&s.length>2)return "IL-"+s.slice(2,8);
  return s.slice(0,9);
}
function paintHint(){
  if(!frCode||!frHint)return;
  var ready=CODE_RE.test(frCode.value);
  frHint.textContent=ready?L("المعرف جاهز، اضغط إضافة ✓","That ID looks ready, tap Add ✓")
    :L("شكل المعرف: IL-XXXXXX، وتقدر تلصق رابط الدعوة كله وهنطلع الكود منه","An ID looks like IL-XXXXXX, or paste the whole invite link and we will pull the code out");
  frHint.classList.toggle("fi-ready",ready);
  frCode.classList.toggle("fi-ready",ready);
}
if(frCode){
  frHint=document.createElement("p");
  frHint.className="small fi-hint";
  frCode.insertAdjacentElement("afterend",frHint);
  frCode.addEventListener("input",function(){
    var v=formatCode(frCode.value);
    if(v!==frCode.value)frCode.value=v;
    paintHint();
  });
  frCode.addEventListener("paste",function(){
    setTimeout(function(){frCode.value=formatCode(frCode.value);paintHint();},0);
  });
  paintHint();
}

/* ---------- tap my code to copy it ---------- */
function tapToCopy(codeId,btnId){
  var code=$(codeId),btn=$(btnId);
  if(!code||!btn)return;
  code.classList.add("fi-tapcopy");
  code.setAttribute("tabindex","0");
  code.setAttribute("role","button");
  function label(){code.setAttribute("aria-label",L("انسخ معرفي","Copy my ID"));}
  label();
  code.addEventListener("click",function(){btn.click();});
  code.addEventListener("keydown",function(e){
    if(e.key==="Enter"||e.key===" "){e.preventDefault();btn.click();}
  });
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
}
tapToCopy("frMyCode","frCopyCode");
tapToCopy("myCodeOut","myCopyCode");

/* ---------- copy/share success flash, read from the button text ---------- */
["frCopyCode","myCopyCode","myCopyLink","myShare","invCopyLink","invCopyCode"].forEach(function(id){
  var b=$(id);if(!b)return;
  new MutationObserver(function(){
    if(b.textContent.indexOf("✓")>-1){
      b.classList.add("fi-copied");
      setTimeout(function(){b.classList.remove("fi-copied");},1700);
    }
  }).observe(b,{childList:true,characterData:true,subtree:true});
});

/* ---------- readonly link fields select on focus ---------- */
["myLinkOut","invLinkOut","invCodeOut"].forEach(function(id){
  var el=$(id);if(!el)return;
  el.addEventListener("focus",function(){try{el.select();}catch(e){}});
});

/* ---------- remove a friend: one inline confirm, then the real delete ---------- */
var armedBtn=null,armedTimer=null,armedText="";
function disarm(){
  if(armedBtn){armedBtn.textContent=armedText;armedBtn.classList.remove("fi-danger");}
  armedBtn=null;if(armedTimer)clearTimeout(armedTimer);armedTimer=null;
}
document.addEventListener("click",function(e){
  var b=e.target&&e.target.closest?e.target.closest("[data-frdel]"):null;
  if(!b){if(armedBtn)disarm();return;}
  if(b===armedBtn){disarm();return;} /* second tap: let the existing handler run */
  e.preventDefault();e.stopPropagation();
  disarm();
  armedBtn=b;armedText=b.textContent;
  b.textContent=L("متأكد؟ احذف","Sure? Remove");
  b.classList.add("fi-danger");
  armedTimer=setTimeout(disarm,3200);
},true);

/* ---------- friends count + search when the list grows ---------- */
var frList=$("frList"),frCount=null,frSearch=null,frNoRes=null;
function friendRows(){return frList?Array.prototype.slice.call(frList.querySelectorAll(".owrow")):[];}
function applySearch(){
  if(!frSearch)return;
  var q=frSearch.value.trim().toLowerCase(),shown=0;
  friendRows().forEach(function(r){
    var hit=!q||r.textContent.toLowerCase().indexOf(q)>-1;
    r.style.display=hit?"":"none";if(hit)shown++;
  });
  if(frNoRes){
    frNoRes.style.display=(q&&shown===0)?"block":"none";
    frNoRes.textContent=L("مفيش صديق بالاسم ده.","No friend with that name.");
  }
}
function paintFriends(){
  if(!frList)return;
  var rows=friendRows();
  var card=frList.closest(".card");
  var head=card?card.querySelector("h2"):null;
  if(head&&!frCount){
    frCount=document.createElement("span");
    frCount.className="fi-count";
    head.appendChild(frCount);
  }
  if(frCount){
    frCount.textContent=rows.length?String(rows.length):"";
    frCount.style.display=rows.length?"":"none";
  }
  if(rows.length>=6&&!frSearch){
    frSearch=document.createElement("input");
    frSearch.type="search";frSearch.className="fld fi-search";frSearch.dir="auto";
    frSearch.setAttribute("aria-label",L("ابحث في أصدقائك","Search your friends"));
    frNoRes=document.createElement("p");
    frNoRes.className="small fi-nores";frNoRes.style.display="none";
    frList.insertAdjacentElement("beforebegin",frSearch);
    frList.insertAdjacentElement("afterend",frNoRes);
    frSearch.addEventListener("input",applySearch);
  }
  if(frSearch){
    frSearch.placeholder=L("ابحث في أصدقائك…","Search your friends…");
    frSearch.style.display=rows.length>=6?"":"none";
    if(rows.length<6&&frSearch.value){frSearch.value="";}
    applySearch();
  }
  var p=frList.querySelector("p.small");
  if(p)p.classList.toggle("fi-loading",/جارٍ|Loading/.test(p.textContent));
}
if(frList){
  new MutationObserver(paintFriends).observe(frList,{childList:true});
  paintFriends();
}

/* ---------- invites: five calm dots from the existing used label ---------- */
var invUsed=$("invUsedLbl"),invDots=null;
function paintDots(){
  if(!invUsed)return;
  var row=invUsed.closest(".invrow");
  if(!row)return;
  if(!invDots){
    invDots=document.createElement("div");
    invDots.className="fi-dots";invDots.setAttribute("role","img");
    row.insertAdjacentElement("afterend",invDots);
  }
  var digits=invUsed.textContent.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d);});
  var m=digits.match(/(\d+)\s*(?:من|of)\s*5/);
  var used=m?Math.min(5,parseInt(m[1],10)):0;
  var html="";
  for(var i=0;i<5;i++)html+='<i class="'+(i<used?"on":"")+'"></i>';
  if(invDots.innerHTML!==html)invDots.innerHTML=html;
  invDots.setAttribute("aria-label",L("دعوات مستخدمة: ","Invites used: ")+used+L(" من 5"," of 5"));
}
if(invUsed){
  new MutationObserver(paintDots).observe(invUsed,{childList:true,characterData:true,subtree:true});
  paintDots();
}

/* ---------- language switch refreshes every inserted text ---------- */
new MutationObserver(function(){
  paintHint();paintFriends();paintDots();
}).observe(document.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
})();
