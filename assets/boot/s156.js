
"use strict";
/* ================= ORBI: page + panel chat, one shared conversation =================
   Orbi lives on two surfaces sharing one conversation and one state:
   the Orbi slot in the bottom bar opens Orbi's own full page (large
   character, full chat, and Orbi's settings inside the page), while the
   floating button opens a Messenger-style panel over the other screens;
   closing the panel returns the learner to the exact screen and scroll
   position they were on. The answer engine is local first and free: it
   indexes the whole platform content once (every experiment title, aim,
   all five instruction parts and full theory in Arabic and English,
   every instrument data sheet, and expanded platform help) and matches
   with Arabic-aware normalization, synonyms and intent patterns, each
   match carrying a numeric confidence. A smart router keeps confident
   platform answers local and sends only weak matches, open questions
   and images to the server brain (the orbi-brain edge function), with
   the local engine as the always-on fallback. */
(function(){
var rig=document.getElementById("orbiRig"),stage=document.getElementById("orbiStage"),
chat=document.getElementById("orbiChat"),chipsBox=document.getElementById("orbiChips"),
input=document.getElementById("orbiInput"),fab=document.getElementById("orbiFab"),
panel=document.getElementById("orbiPanel"),shade=document.getElementById("orbiShade"),
closeBtn=document.getElementById("orbiClose"),
holo=document.getElementById("orbiHolo"),holoBtn=document.getElementById("orbiHoloBtn");
if(!rig||!chat||!panel)return;
var rigP=document.getElementById("orbiRigP"),stageP=document.getElementById("orbiStageP"),
chatP=document.getElementById("orbiChatP"),chipsP=document.getElementById("orbiChipsP"),
inputP=document.getElementById("orbiInputP"),micP=document.getElementById("orbiMicP"),
listenP=document.getElementById("orbiListenP"),listenTxtP=document.getElementById("orbiListenTxtP"),
holoBtnP=document.getElementById("orbiHoloBtnP"),ctxScreen="scr-home";
var stateTimer=null,reactionIdx=0,ctxExp=null,holoExp=null,busy=false,panelOpen=false,panelOpenedAt=0;

function learnerKey(){try{var e=(typeof SESSION!=="undefined"&&SESSION&&SESSION.email)?SESSION.email:"guest";return "orbi_cfg_"+e;}catch(err){return "orbi_cfg_guest";}}
var CFG={voice:false,vgender:"male",arNote:false,scope:"all",detail:"brief",style:"simple",fab:true,fabPos:null,welcomed:false};
function loadCfg(){try{var raw=localStorage.getItem(learnerKey());if(raw){var p=JSON.parse(raw);for(var k in CFG)if(p[k]!==undefined)CFG[k]=p[k];}}catch(e){}}
function saveCfg(){try{localStorage.setItem(learnerKey(),JSON.stringify(CFG));}catch(e){}}
loadCfg();

function L(ar,en){return (typeof T==="function")?T(ar,en):((typeof LANG!=="undefined"&&LANG==="en")?en:ar);}
function isEn(){return typeof LANG!=="undefined"&&LANG==="en";}
function num(n){return (typeof AR==="function")?AR(n):String(n);}
function setState(s,holdMs){
  rig.dataset.state=s;if(rigP)rigP.dataset.state=s;
  stage.classList.toggle("explaining",s==="explaining");
  if(stageP)stageP.classList.toggle("explaining",s==="explaining");
  if(stateTimer){clearTimeout(stateTimer);stateTimer=null;}
  if(holdMs){stateTimer=setTimeout(function(){if(rig.dataset.state===s)setState("idle");},holdMs);}
}
function confetti(){
  var colors=["#2ee66e","#60a5fa","#fbbf24","#f472b6","#a78bfa","#34d399"];
  [document.getElementById("orbiConfetti"),document.getElementById("orbiConfettiP")].forEach(function(box){
    if(!box)return;box.innerHTML="";
    for(var i=0;i<26;i++){var sp=document.createElement("i");var a=Math.random()*Math.PI*2,d=90+Math.random()*150;
      sp.style.background=colors[i%colors.length];sp.style.left=(42+Math.random()*16)+"%";
      sp.style.setProperty("--cx",Math.cos(a)*d+"px");sp.style.setProperty("--cy",(Math.sin(a)*d+120)+"px");
      sp.style.animationDelay=(Math.random()*.15)+"s";box.appendChild(sp);}
    setTimeout(function(){box.innerHTML="";},1600);
  });
}
function react(){
  var seq=["laughing","surprised","greeting"];var s=seq[reactionIdx%seq.length];reactionIdx++;
  if(s==="laughing"){setState("laughing",1250);}
  else if(s==="surprised"){setState("surprised",900);}
  else{setState("greeting",1600);}
}
rig.addEventListener("click",react);
rig.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();react();}});
if(rigP){rigP.addEventListener("click",react);rigP.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();react();}});}

/* ---------- speech: spoken replies and voice input ---------- */
var speakingBtn=null,speakingText=null,speakSeq=0;
function setSpkBtn(btn,on){
  if(!btn)return;
  btn.textContent=on?"⏹":"🔊";
  btn.classList.toggle("speaking",!!on);
}
function stopSpeak(){
  speakSeq++;
  srvStopAudio();
  try{if("speechSynthesis" in window)window.speechSynthesis.cancel();}catch(e){}
  if(speakingBtn)setSpkBtn(speakingBtn,false);
  speakingBtn=null;speakingText=null;
}
/* ----- smart voice choice, fluency first -----
   Candidates are scored: exact language match, then natural vendor
   voices (Google first, Microsoft next, with Google's Arabic voice
   preferred for Arabic wherever it exists because it is the most
   fluent on Android), then the requested gender from known voice
   names. Novelty and robotic voices are excluded. If no voice matches
   the requested gender for a language, the best voice of that language
   is used so speech never stalls. */
var VOICE_FEMALE=["zira","samantha","victoria","karen","moira","fiona","tessa","veena","catherine","allison","ava","susan","hazel","aria","jenny","jane","sara","michelle","ana","emma","libby","maisie","serena","kate","laura","elena","carla","bianca","salma","laila","amira","nour","mariam","fatima","huda","yasmin","dina","female"];
var VOICE_MALE=["david","mark","george","ryan","guy","davis","tony","christopher","eric","roger","steffan","thomas","daniel","alex","jorge","diego","pablo","hamed","ali","omar","karim","tarek","youssef","ahmed","mohamed","majed","fahad","shakir","male"];
var VOICE_NOVELTY=["albert","bad news","bahh","bells","boing","bubbles","cellos","deranged","good news","hysterical","pipe organ","trinoids","whisper","zarvox","junior","ralph","compact","fred","novelty","robot"];
var voiceCache=[];
function refreshVoices(){try{voiceCache=window.speechSynthesis.getVoices()||[];}catch(e){voiceCache=[];}return voiceCache;}
if("speechSynthesis" in window){refreshVoices();try{window.speechSynthesis.onvoiceschanged=refreshVoices;}catch(e){}}
function voiceGender(name){
  var n=String(name||"").toLowerCase(),i;
  for(i=0;i<VOICE_FEMALE.length;i++)if(n.indexOf(VOICE_FEMALE[i])>=0)return "female";
  for(i=0;i<VOICE_MALE.length;i++)if(n.indexOf(VOICE_MALE[i])>=0)return "male";
  return "";
}
function voiceIsNovelty(name){var n=String(name||"").toLowerCase();for(var i=0;i<VOICE_NOVELTY.length;i++)if(n.indexOf(VOICE_NOVELTY[i])>=0)return true;return false;}
function pickVoice(langBase,gender){
  var vs=refreshVoices();if(!vs.length)return null;
  var best=null,bestScore=-1e9;
  for(var i=0;i<vs.length;i++){
    var v=vs[i];if(!v||voiceIsNovelty(v.name))continue;
    var vl=String(v.lang||"").toLowerCase();
    if(vl.indexOf(langBase)!==0)continue;
    var n=String(v.name||"").toLowerCase(),sc=100;
    if(n.indexOf("google")>=0)sc+=(langBase==="ar"?70:30);
    else if(n.indexOf("microsoft")>=0)sc+=25;
    if(n.indexOf("natural")>=0||n.indexOf("neural")>=0||n.indexOf("premium")>=0||n.indexOf("enhanced")>=0)sc+=15;
    var g=voiceGender(v.name);
    if(g&&gender)sc+=(g===gender?40:-150);
    if(v.default)sc+=4;
    if(sc>bestScore){bestScore=sc;best=v;}
  }
  return best;
}
function hasVoiceFor(langBase){var vs=refreshVoices();for(var i=0;i<vs.length;i++){if(vs[i]&&String(vs[i].lang||"").toLowerCase().indexOf(langBase)===0)return true;}return false;}
/* ----- spoken-form text preparation -----
   Clean markup away, expand common units and abbreviations into words
   a voice can say smoothly, split the answer into Arabic and Latin
   runs so each is read by its own language's voice, then cut each run
   into short sentence chunks. All chunks go into the native speech
   queue at once, so they follow each other with no silence gaps, at a
   natural rate of 1.0 that is never slowed down. */
function cleanForSpeech(t){
  var s=String(t||"");
  s=s.replace(/<[^>]*>/g," ");
  s=s.replace(/https?:\/\/\S+/g," ");
  s=s.replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]/g," ");
  s=s.replace(/[\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u2190-\u21FF]/g," ");
  s=s.replace(/\(([^()]*)\)/g,function(m,inner){
    if(/[\u0600-\u06FF]/.test(inner))return m;
    if(/^[A-Za-z0-9\s.,_\u00B7\u00D7.*\/^=+-]{1,12}$/.test(inner)&&/[^A-Za-z0-9\s]/.test(inner)&&!/\s/.test(inner))return " ";
    return m;
  });
  s=s.replace(/[*_#`>~\u2022\u00b7\u2013\u2014]/g," ");
  s=s.replace(/[\\{}^]/g," ");
  s=s.replace(/\s+/g," ").trim();
  return s;
}
function normalizeSpoken(s,lang){
  var ar=(lang==="ar");
  s=s.replace(/\be\.g\./gi,ar?"يعني مثلًا":"for example");
  s=s.replace(/\bi\.e\./gi,ar?"يعني":"that is");
  s=s.replace(/\betc\./gi,ar?"وحاجات تانية":"and so on");
  s=s.replace(/(\d)\s*\+\s*(\d)/g,"$1 "+(ar?"زائد":"plus")+" $2");
  s=s.replace(/\s*=\s*/g,ar?" يساوي ":" equals ");
  s=s.replace(/\s*\/\s*/g,", ");
  return s;
}
/* units are expanded on the whole text before the language split, in
   the language of the words just before each number, so a unit never
   breaks away from its number into the other language's run */
function expandUnitsGlobal(s){
  var UNITS=[["km/h","كيلومتر في الساعة","kilometers per hour"],["m/s","متر لكل ثانية","meters per second"],["°C","درجة مئوية","degrees Celsius"],["°F","درجة فهرنهايت","degrees Fahrenheit"],["cm","سنتيمتر","centimeters"],["mm","مليمتر","millimeters"],["km","كيلومتر","kilometers"],["kg","كيلوجرام","kilograms"],["kHz","كيلوهرتز","kilohertz"],["Hz","هرتز","hertz"],["kW","كيلوواط","kilowatts"],["W","واط","watts"],["m","متر","meters"],["g","جرام","grams"],["s","ثانية","seconds"],["%","في المية","percent"]];
  function langNear(idx){
    for(var i=idx-1;i>=0&&i>idx-60;i--){
      var c=s.charCodeAt(i);
      if(c>=0x0600&&c<=0x06FF)return "ar";
      if((c>=0x41&&c<=0x5A)||(c>=0x61&&c<=0x7A))return "en";
    }
    return isEn()?"en":"ar";
  }
  return s.replace(/(\d+(?:[.,]\d+)?)\s*(km\/h|m\/s|°C|°F|cm|mm|km|kg|kHz|Hz|kW|W|m|g|s|%)(?![A-Za-z])/g,function(m,num,unit,offset){
    var lang=langNear(offset);
    for(var i=0;i<UNITS.length;i++)if(UNITS[i][0]===unit)return num+" "+(lang==="ar"?UNITS[i][1]:UNITS[i][2]);
    return m;
  });
}
function splitLangRuns(s){
  function cls(ch){
    var c=ch.charCodeAt(0);
    if((c>=0x0600&&c<=0x06FF)||(c>=0x0750&&c<=0x077F)||(c>=0x08A0&&c<=0x08FF)||(c>=0xFB50&&c<=0xFDFF)||(c>=0xFE70&&c<=0xFEFF))return "ar";
    if((c>=0x41&&c<=0x5A)||(c>=0x61&&c<=0x7A)||(c>=0xC0&&c<=0x24F))return "en";
    return "";
  }
  var runs=[],cur="",curLang=null;
  for(var i=0;i<s.length;i++){
    var ch=s[i],cl=cls(ch);
    if(cl&&curLang&&cl!==curLang){runs.push({t:cur,l:curLang});cur="";curLang=null;}
    if(cl)curLang=cl;
    cur+=ch;
  }
  if(cur.trim())runs.push({t:cur,l:curLang||(isEn()?"en":"ar")});
  return runs.filter(function(r){return /[\u0600-\u06FFA-Za-z]/.test(r.t);});
}
function chunkRun(t){
  var sents=[],cur="";
  for(var i=0;i<t.length;i++){
    var ch=t[i];cur+=ch;
    var ender=(ch==="!"||ch==="?"||ch==="؟"||ch==="…"||ch==="\n"||(ch==="."&&!(/\d/.test(t[i-1]||"")&&/\d/.test(t[i+1]||""))));
    if(ender){sents.push(cur);cur="";}
  }
  if(cur)sents.push(cur);
  var out=[];
  sents.forEach(function(sn){
    sn=sn.trim();if(!sn)return;
    while(sn.length>180){
      var cut=sn.lastIndexOf(" ",180);
      if(cut<60)cut=180;
      out.push(sn.slice(0,cut).trim());sn=sn.slice(cut).trim();
    }
    if(sn)out.push(sn);
  });
  return out.filter(function(x){return /[\u0600-\u06FFA-Za-z0-9]/.test(x);});
}
function speakDevice(text,btn){
  try{
    if(!("speechSynthesis" in window))return;
    var tx=String(text);
    var cleaned=expandUnitsGlobal(cleanForSpeech(tx));
    if(!cleaned)return;
    var gender=(CFG.vgender==="female")?"female":"male";
    var runs=splitLangRuns(cleaned);
    if(!runs.length)return;
    var needsAr=runs.some(function(r){return r.l==="ar";});
    if(needsAr&&!hasVoiceFor("ar")&&!CFG.arNote){
      CFG.arNote=true;saveCfg();
      setTimeout(function(){try{addMsg("bot",L("ملحوظة صغيرة: جهازك مفيهوش صوت عربي مثبّت، فهتسمع الردود العربية بأقرب صوت متاح ولهجته ممكن تختلف. لو حابب نطق عربي أنضف وأسلس، ثبّت أصوات جوجل العربية من إعدادات جهازك في قسم تحويل النص إلى كلام، وارجع جرّب.","A small note: your device has no Arabic voice installed, so Arabic replies will be read with the closest available voice and its accent may differ. For cleaner, smoother Arabic speech, install Google's Arabic voices from your device settings in the text-to-speech section, then try again."));}catch(e){}},500);
    }
    var chunks=[];
    runs.forEach(function(r){
      var norm=normalizeSpoken(r.t,r.l);
      chunkRun(norm).forEach(function(c){chunks.push({t:c,l:r.l});});
    });
    if(!chunks.length)return;
    var mySeq=++speakSeq;
    speakingText=tx;speakingBtn=btn||null;
    if(speakingBtn)setSpkBtn(speakingBtn,true);
    var lastIdx=chunks.length-1;
    chunks.forEach(function(c,idx){
      var u=new SpeechSynthesisUtterance(c.t);
      var v=pickVoice(c.l,gender);
      if(v)u.voice=v;
      u.lang=(c.l==="ar")?"ar-EG":"en-US";
      u.rate=1;
      /* on devices with a single Arabic voice the pitch shift is the
         only audible difference between the two gender choices */
      u.pitch=(gender==="female")?1.15:0.88;
      if(idx===lastIdx){
        u.onend=function(){if(mySeq===speakSeq){if(speakingBtn)setSpkBtn(speakingBtn,false);speakingBtn=null;speakingText=null;}};
        u.onerror=function(){if(mySeq===speakSeq){if(speakingBtn)setSpkBtn(speakingBtn,false);speakingBtn=null;speakingText=null;}};
      }
      window.speechSynthesis.speak(u);
    });
  }catch(e){}
}
/* ---------- the server brain: chat, vision and neural voice ----------
   One edge function (orbi-brain) on the app's own Supabase project,
   called with the public anon key and, when signed in, the session
   access token. Every failure here is silent to the learner: chat
   falls back to the local engine and voice falls back to the device. */
function sbToken(){
  return new Promise(function(resolve){
    try{
      if(typeof SB!=="undefined"&&SB&&SB.auth&&typeof SB.auth.getSession==="function"){
        SB.auth.getSession().then(function(r){
          resolve((r&&r.data&&r.data.session&&r.data.session.access_token)||null);
        }).catch(function(){resolve(null);});
      }else resolve(null);
    }catch(e){resolve(null);}
  });
}
function brainFetch(body,timeoutMs){
  return sbToken().then(function(tok){
    return new Promise(function(resolve,reject){
      var done=false;
      var ctl=("AbortController" in window)?new AbortController():null;
      var to=setTimeout(function(){
        if(done)return;done=true;
        if(ctl)try{ctl.abort();}catch(e){}
        reject(new Error("timeout"));
      },timeoutMs||25000);
      var opt={method:"POST",
        headers:{"Content-Type":"application/json","apikey":SB_ANON,"Authorization":"Bearer "+(tok||SB_ANON)},
        body:JSON.stringify(body)};
      if(ctl)opt.signal=ctl.signal;
      fetch(SB_URL+"/functions/v1/orbi-brain",opt).then(function(r){
        return r.json().then(function(j){return {ok:r.ok,j:j};}).catch(function(){return {ok:r.ok,j:null};});
      }).then(function(res){
        if(done)return;done=true;clearTimeout(to);
        if(res.ok&&res.j)resolve(res.j);else reject(new Error("brain"));
      }).catch(function(err){
        if(done)return;done=true;clearTimeout(to);reject(err);
      });
    });
  });
}
/* ----- neural voice playback: server PCM wrapped in a WAV header ----- */
var srvAudio=null,srvUrl=null;
function srvStopAudio(){
  if(srvAudio){try{srvAudio.pause();}catch(e){}srvAudio=null;}
  if(srvUrl){try{URL.revokeObjectURL(srvUrl);}catch(e){}srvUrl=null;}
}
function pcmWavUrl(b64){
  var bin=atob(b64),pcm=new Uint8Array(bin.length),i;
  for(i=0;i<bin.length;i++)pcm[i]=bin.charCodeAt(i);
  var rate=24000,hdr=new ArrayBuffer(44),v=new DataView(hdr);
  function ws(off,s){for(var j=0;j<s.length;j++)v.setUint8(off+j,s.charCodeAt(j));}
  ws(0,"RIFF");v.setUint32(4,36+pcm.length,true);ws(8,"WAVE");ws(12,"fmt ");
  v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);
  ws(36,"data");v.setUint32(40,pcm.length,true);
  return URL.createObjectURL(new Blob([hdr,pcm],{type:"audio/wav"}));
}
function ttsChunks(t){
  var s=String(t||"").replace(/\s+/g," ").trim();
  if(!s)return [];
  var parts=s.match(/[^.!?؟…\n]+[.!?؟…]*\s*/g)||[s],out=[],cur="";
  parts.forEach(function(p){
    if((cur+p).length>800){
      if(cur.trim())out.push(cur.trim());
      while(p.length>800){out.push(p.slice(0,800));p=p.slice(800);}
      cur=p;
    }else cur+=p;
  });
  if(cur.trim())out.push(cur.trim());
  return out;
}
function speakServer(text,btn){
  var tx=String(text),mySeq=speakSeq;
  speakingText=tx;speakingBtn=btn||null;
  if(speakingBtn)setSpkBtn(speakingBtn,true);
  var chunks=ttsChunks(cleanForSpeech(tx));
  var voice=(CFG.vgender==="female")?"female":"male";
  var idx=0,failed=false,played=false;
  function finish(){
    if(mySeq!==speakSeq)return;
    if(failed){
      /* fall back to the device voice only when nothing was heard yet;
         if part of the reply already played in the neural voice, stop
         quietly instead of replaying the whole text in the phone voice */
      if(!played){speakDevice(tx,btn);return;}
      if(speakingBtn)setSpkBtn(speakingBtn,false);
      if(speakingText===tx){speakingBtn=null;speakingText=null;}
      return;
    }
    if(speakingBtn)setSpkBtn(speakingBtn,false);
    if(speakingText===tx){speakingBtn=null;speakingText=null;}
  }
  function next(){
    if(mySeq!==speakSeq)return;
    if(idx>=chunks.length){finish();return;}
    var chunk=chunks[idx++];
    brainFetch({mode:"tts",text:chunk,voice:voice},30000).then(function(r){
      if(mySeq!==speakSeq)return;
      if(!r||!r.audio){failed=true;finish();return;}
      try{
        srvStopAudio();
        srvUrl=pcmWavUrl(r.audio);
        var a=new Audio(srvUrl);srvAudio=a;
        a.onended=function(){if(srvAudio===a)srvAudio=null;next();};
        a.onerror=function(){if(mySeq===speakSeq){failed=true;finish();}};
        var p=a.play();
        if(p&&typeof p.then==="function"){p.then(function(){played=true;},function(){if(mySeq===speakSeq){failed=true;finish();}});}
        else played=true;
      }catch(e){failed=true;finish();}
    }).catch(function(){if(mySeq===speakSeq){failed=true;finish();}});
  }
  if(!chunks.length){finish();return;}
  next();
}
/* playback entry point: every spoken reply, automatic or from the
   listen button, goes to the server neural voice first, in the gender
   chosen in Orbi's settings; the device voice is only the silent
   fallback when the server voice cannot be reached. The settings
   toggle (CFG.voice) decides only whether replies are spoken
   automatically, never which voice is used. */
function speak(text,btn){
  var tx=String(text);
  if(speakingText===tx&&(btn&&btn===speakingBtn)){stopSpeak();return;}
  stopSpeak();
  speakServer(tx,btn);
}
var SR=window.SpeechRecognition||window.webkitSpeechRecognition||null;
var mic=document.getElementById("orbiMic"),recog=null,
    listenEl=document.getElementById("orbiListen"),listenTxt=document.getElementById("orbiListenTxt");
function setListening(on){
  [mic,micP].forEach(function(m){if(m)m.classList.toggle("rec",!!on);});
  [listenEl,listenP].forEach(function(el){if(el)el.classList.toggle("on",!!on);});
  if(on)[listenTxt,listenTxtP].forEach(function(t){if(t)t.textContent=L("بيستمع… اتكلم دلوقتي","Listening… speak now");});
}
function stopRecog(){if(recog){try{recog.stop();}catch(e){}}}
if(mic){
  mic.addEventListener("click",function(){
    if(recog){stopRecog();return;}
    if(!SR){
      addMsg("bot",L("معلش، المتصفح ده مش بيدعم الإدخال الصوتي، فمش هقدر أسمعك. اكتب سؤالك وأنا أجاوبك على طول.","Sorry, this browser does not support voice input, so I cannot hear you. Type your question and I will answer right away."));
      setState("talking");
      stateTimer=setTimeout(function(){if(rig.dataset.state==="talking")setState("idle");},3200);
      return;
    }
    try{
      recog=new SR();recog.lang=(isEn()?"en-US":"ar-EG");
      recog.interimResults=true;recog.continuous=false;
      setListening(true);
      recog.onresult=function(ev){
        var fin="",inter="";
        for(var i=ev.resultIndex;i<ev.results.length;i++){
          if(ev.results[i].isFinal)fin+=ev.results[i][0].transcript;
          else inter+=ev.results[i][0].transcript;
        }
        var _v=(fin||inter);input.value=_v;if(inputP)inputP.value=_v;
      };
      recog.onend=function(){recog=null;setListening(false);try{var _inp=(typeof currentScreen!=="undefined"&&currentScreen==="scr-orbi"&&inputP)?inputP:input;_inp.focus({preventScroll:true});}catch(e){}};
      recog.onerror=function(ev){
        recog=null;setListening(false);
        if(ev&&ev.error==="not-allowed")addMsg("bot",L("المتصفح منع الوصول للمايك. فعّل إذن الميكروفون من إعدادات المتصفح وحاول تاني، أو اكتب سؤالك.","The browser blocked microphone access. Allow the microphone in your browser settings and try again, or type your question."));
      };
      recog.start();
    }catch(e){recog=null;setListening(false);}
  });
}

if(micP)micP.addEventListener("click",function(){if(mic)mic.click();});

/* ---------- panel open and close ---------- */
function captureCtx(){
  try{if(typeof currentScreen!=="undefined"&&currentScreen==="scr-exp"&&(typeof curExp!=="undefined")&&curExp)ctxExp=curExp.n;}catch(e){}
}
function ensureWelcome(){
  if(CFG.welcomed)return true;
  CFG.welcomed=true;saveCfg();
  setState("greeting",1800);
  addMsg("bot",L("أهلا بيك، أنا أوربي. اسألني عن أي تجربة أو قانون أو نتيجة، وأشرح لك على قد ما تحتاج.","Welcome, I am Orbi. Ask me about any experiment, law or result, and I will explain as much as you need."));
  renderChips();
  return true;
}
function openPanel(){
  if(panelOpen)return;
  captureCtx();
  try{buildIndex();}catch(e){}
  panelOpen=true;panelOpenedAt=Date.now();
  panel.removeAttribute("inert");
  panel.classList.add("open");shade.classList.add("open");
  renderChips();updateFab();scrollChat();
  try{if(typeof orbiLookSync==="function")orbiLookSync();}catch(e){}
  if(!ensureWelcome())setState("greeting",900);
  setTimeout(function(){try{input.focus({preventScroll:true});}catch(e){}},400);
}
function closePanel(){
  if(!panelOpen)return;
  stopSpeak();stopRecog();setListening(false);
  panelOpen=false;
  panel.classList.remove("open");shade.classList.remove("open");
  panel.setAttribute("inert","");
  setState("idle");
  updateFab();
}
if(shade)shade.addEventListener("click",function(){if(Date.now()-panelOpenedAt>400)closePanel();});
if(closeBtn)closeBtn.addEventListener("click",closePanel);
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&panelOpen)closePanel();});
/* any navigation triggered from inside an answer closes the panel first */
function navTo(fn){closePanel();setTimeout(function(){try{fn();}catch(e){}},140);}

/* ---------- chat rendering ---------- */
function scrollChat(){chat.scrollTop=chat.scrollHeight;if(chatP)chatP.scrollTop=chatP.scrollHeight;}
function addMsg(who,text,opts){
  opts=opts||{};
  var d=buildMsg(who,text,opts);
  chat.appendChild(d);
  if(chatP)chatP.appendChild(buildMsg(who,text,opts));
  scrollChat();
  return d;
}
/* Inline formatting inside one line of an answer: **bold**, *italic*,
   `code` and tappable links, on escaped text only. Block structure
   (headings, bullets, numbered steps, the law box) is built by
   fillMsgBody below, so every Orbi answer — local or from the smart
   brain — arrives formatted the same way. */
function richHTML(t){
  var s=String(t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  return s.replace(/https?:\/\/[^\s<]+/g,function(u){return "<a href=\""+u+"\" target=\"_blank\" rel=\"noopener\">"+u+"</a>";})
    .replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>")
    .replace(/(^|[^*])\*([^\s*][^*]*[^\s*]|[^\s*])\*(?![*])/g,"$1<i>$2</i>")
    .replace(/`([^`]+)`/g,"<code>$1</code>");
}
/* ---------- LaTeX rendering inside chat messages ----------
   Bot and user message text passes through splitMath: $$...$$ and
   \[...\] become display math, \(...\) and $...$ become inline math,
   and every math segment is typeset by the page's own KaTeX into real
   math (fractions, roots, powers) while the Arabic text around it
   keeps its direction and line order. A message with no math is
   rendered exactly as before, byte for byte. The single-$ form is
   guarded: a $...$ span is treated as math only when its content
   really looks like math (a LaTeX command, braces/superscripts, or
   letters combined with operators), so prices like $5 — or a price
   range like $5 to $10 — stay plain text. If KaTeX has not loaded
   yet when a message arrives, the segment is kept as its raw source
   text and typeset as soon as KaTeX appears; the message is never
   lost and never broken. */
function looksMath(c){
  if(!c||c.length>200)return false;
  if(/^\s|\s$/.test(c))return false;
  if(c.indexOf("\n")>=0)return false;
  if(/\\[a-zA-Z]+/.test(c))return true;
  if(/[\^_{}]/.test(c)&&/[a-zA-Z0-9]/.test(c))return true;
  if(/[a-zA-Zα-ωΑ-Ω]/.test(c)&&/[=+*\/<>]/.test(c))return true;
  if(/[∀-⋿Δπ√∫∑∞≤≥≠±×÷]/.test(c))return true;
  return false;
}
function splitMath(text){
  var s=String(text||""),segs=[],buf="",i=0,n=s.length;
  function pushBuf(){if(buf){segs.push({text:buf});buf="";}}
  while(i<n){
    var c=s[i],j=-1;
    if(c==="$"&&s[i+1]==="$"){
      j=s.indexOf("$$",i+2);
      if(j>i+2){pushBuf();segs.push({math:1,display:1,tex:s.slice(i+2,j),raw:s.slice(i,j+2)});i=j+2;continue;}
    }else if(c==="\\"&&s[i+1]==="["){
      j=s.indexOf("\\]",i+2);
      if(j>i+2){pushBuf();segs.push({math:1,display:1,tex:s.slice(i+2,j),raw:s.slice(i,j+2)});i=j+2;continue;}
    }else if(c==="\\"&&s[i+1]==="("){
      j=s.indexOf("\\)",i+2);
      if(j>i+2){pushBuf();segs.push({math:1,tex:s.slice(i+2,j),raw:s.slice(i,j+2)});i=j+2;continue;}
    }else if(c==="\\"&&s[i+1]==="$"){
      buf+="$";i+=2;continue;
    }else if(c==="$"){
      j=s.indexOf("$",i+1);
      if(j>i+1&&looksMath(s.slice(i+1,j))){
        pushBuf();segs.push({math:1,tex:s.slice(i+1,j),raw:s.slice(i,j+1)});i=j+1;continue;
      }
    }
    buf+=c;i++;
  }
  pushBuf();
  return segs;
}
var orbiMathPending=[],orbiMathTimer=null;
function orbiMathFlush(){
  if(!window.katex||typeof katex.render!=="function")return;
  var list=orbiMathPending;orbiMathPending=[];
  list.forEach(function(p){
    if(p.el&&p.el.isConnected){
      try{katex.render(p.tex,p.el,{displayMode:!!p.display,throwOnError:false,strict:false});}
      catch(e){p.el.textContent=p.raw;}
    }
  });
}
function orbiMathWatch(){
  if(orbiMathTimer)return;
  var tries=0;
  orbiMathTimer=setInterval(function(){
    tries++;
    if(window.katex&&typeof katex.render==="function"){
      clearInterval(orbiMathTimer);orbiMathTimer=null;orbiMathFlush();
    }else if(tries>=60){clearInterval(orbiMathTimer);orbiMathTimer=null;}
  },250);
}
function renderMathInto(w,seg){
  if(window.katex&&typeof katex.render==="function"){
    try{katex.render(seg.tex,w,{displayMode:!!seg.display,throwOnError:false,strict:false});return;}
    catch(e){}
  }
  w.textContent=seg.raw;
  orbiMathPending.push({el:w,tex:seg.tex,display:seg.display,raw:seg.raw});
  orbiMathWatch();
}
function fillInline(parent,text){
  splitMath(text).forEach(function(sg){
    if(!sg.math){
      var sp=document.createElement("span");sp.innerHTML=richHTML(sg.text);parent.appendChild(sp);
    }else{
      var w=document.createElement("span");
      w.className="orbi-math"+(sg.display?" disp":"");
      w.setAttribute("dir","ltr");
      renderMathInto(w,sg);
      parent.appendChild(w);
    }
  });
}
/* Formatted answers (Mohamed 2026-12-13): a bot answer is typeset,
   not dumped as one block of text. Lines become paragraphs, a short
   line ending in a colon or wrapped in ** becomes a heading,
   "-"/"•" lines become a bullet list, "1."/"١." lines become
   numbered steps with number badges, "القانون: ..." becomes a
   highlighted law box, and "الهدف: ..." keeps its label bold.
   The learner's own message stays exactly as typed. */
function fillMsgBody(body,text,rich){
  if(!rich){
    var segs=splitMath(text),hasMath=false,i;
    for(i=0;i<segs.length;i++)if(segs[i].math){hasMath=true;break;}
    if(!hasMath){body.textContent=text;return;}
    segs.forEach(function(sg){
      if(!sg.math)body.appendChild(document.createTextNode(sg.text));
      else{
        var w=document.createElement("span");
        w.className="orbi-math"+(sg.display?" disp":"");
        w.setAttribute("dir","ltr");
        renderMathInto(w,sg);
        body.appendChild(w);
      }
    });
    return;
  }
  var lines=String(text||"").split(/\n+/),list=null,listKind="";
  function closeList(){list=null;listKind="";}
  function openList(kind){
    if(list&&listKind===kind)return list;
    list=document.createElement(kind==="num"?"ol":"ul");
    list.className="orbi-list"+(kind==="num"?" num":"");
    listKind=kind;body.appendChild(list);return list;
  }
  function addBlock(tag,cls,txt){
    closeList();
    var el=document.createElement(tag);if(cls)el.className=cls;
    fillInline(el,txt);body.appendChild(el);return el;
  }
  lines.forEach(function(raw){
    var line=String(raw||"").trim();
    if(!line){closeList();return;}
    var m;
    if(/^-{3,}$/.test(line)){closeList();body.appendChild(document.createElement("hr"));return;}
    m=line.match(/^#{1,3}\s+(.+)$/);
    if(m){addBlock("h4","orbi-h",m[1]);return;}
    m=line.match(/^[-\u2022*]\s+(.+)$/);
    if(m){
      var li=document.createElement("li");fillInline(li,m[1]);
      openList("bul").appendChild(li);return;
    }
    m=line.match(/^([0-9\u0660-\u0669]+)[.)]\s+(.+)$/);
    if(m){
      var ni=document.createElement("li");
      var badge=document.createElement("span");badge.className="orbi-stepn";badge.textContent=m[1];
      ni.appendChild(badge);
      var tx=document.createElement("span");fillInline(tx,m[2]);ni.appendChild(tx);
      openList("num").appendChild(ni);return;
    }
    m=line.match(/^(القانون[^:\uFF1A]*|The (?:key )?law[^:\uFF1A]*)[:\uFF1A]\s*(.+)$/i);
    if(m){
      closeList();
      var box=document.createElement("div");box.className="orbi-lawbox";
      var lb=document.createElement("span");lb.className="orbi-lawlbl";lb.textContent=m[1];
      var lv=document.createElement("span");lv.className="orbi-lawval";fillInline(lv,m[2]);
      box.appendChild(lb);box.appendChild(lv);body.appendChild(box);return;
    }
    m=line.match(/^>\s+(.+)$/);
    if(m){addBlock("blockquote","orbi-quote",m[1]);return;}
    m=line.match(/^\*\*([^*]+)\*\*[:\uFF1A]?\s*(.*)$/);
    if(m&&!m[2]){addBlock("h4","orbi-h",m[1]);return;}
    if(m&&m[2]){
      closeList();
      var bp=document.createElement("p");
      var bb=document.createElement("b");bb.className="orbi-lbl";bb.textContent=m[1]+": ";
      bp.appendChild(bb);fillInline(bp,m[2]);body.appendChild(bp);return;
    }
    m=line.match(/^(.{2,64})[:\uFF1A]$/);
    if(m&&m[1].split(/\s+/).length<=12&&!/[\u061F?!.]/.test(m[1])){
      addBlock("h4","orbi-h",m[1]);return;
    }
    m=line.match(/^([^:\uFF1A]{2,42})[:\uFF1A]\s+(.{3,})$/);
    if(m&&m[1].split(/\s+/).length<=5&&!/[\u061F?!.\u060C,\u061B;()\u00AB\u00BB"0-9\u0660-\u0669]/.test(m[1])&&m[1].indexOf("http")<0){
      closeList();
      var lp=document.createElement("p");
      var ll=document.createElement("b");ll.className="orbi-lbl";ll.textContent=m[1]+": ";
      lp.appendChild(ll);fillInline(lp,m[2]);body.appendChild(lp);return;
    }
    addBlock("p","",line);
  });
}
function buildMsg(who,text,opts){
  opts=opts||{};
  var d=document.createElement("div");d.className="orbi-msg "+(who==="me"?"me":"bot");
  if(opts.img){var im=document.createElement("img");im.className="orbi-img";im.src=opts.img;im.alt=L("صورة مرفقة","Attached image");d.appendChild(im);}
  var body=document.createElement("div");body.className="orbi-body";
  fillMsgBody(body,text,who==="bot"||!!opts.rich);
  d.appendChild(body);
  if(who==="bot"){
    var sp=document.createElement("button");sp.className="orbi-spk";sp.type="button";sp.textContent="🔊";
    sp.setAttribute("aria-label",L("اسمع الرد","Listen to the reply"));
    sp.addEventListener("click",function(){speak(text,sp);});
    d.appendChild(document.createTextNode(" "));d.appendChild(sp);
  }
  if(opts.source){var s=document.createElement("span");s.className="orbi-src";s.textContent=opts.source;d.appendChild(s);}
  if(opts.actions&&opts.actions.length){
    var row=document.createElement("div");row.className="orbi-acts";
    opts.actions.forEach(function(a){
      var b=document.createElement("button");b.type="button";b.className="orbi-act";b.textContent=a.label;
      b.addEventListener("click",function(){a.fn();});
      row.appendChild(b);
    });
    d.appendChild(row);
  }
  return d;
}
/* ---------- the unified action system ----------
   Every answer Orbi composes can carry real, working actions built
   by these factories only: open an experiment's bench, open its
   instructions view, open its theory, open any main screen, open a
   specific course. The theory action reads the app's own
   THEORY_LINKS registry — the exact values the experiment screens
   use for their theory buttons — in the current language first.
   Orbi never invents a URL: when the registry holds no file for an
   experiment, the theory action opens the experiment's own theory
   step inside the app instead. */
function theoryLinkFor(n){
  try{
    if(typeof THEORY_LINKS==="undefined"||!THEORY_LINKS[n])return null;
    var e=THEORY_LINKS[n];
    return (isEn()?(e.en||e.ar):(e.ar||e.en))||null;
  }catch(err){return null;}
}
function expActions(n){
  var acts=[
    {label:L("افتح التجربة","Open the experiment"),fn:function(){setState("celebrating",900);confetti();navTo(function(){if(typeof openExp==="function")openExp(n);});}},
    {label:L("افتح تعليمات التجربة","Open the experiment instructions"),fn:function(){navTo(function(){
      if(typeof openExp==="function")openExp(n);
      setTimeout(function(){
        try{
          if(typeof enterLab==="function")enterLab();
          setTimeout(function(){try{if(typeof LAB_SESSION!=="undefined"&&LAB_SESSION&&typeof renderLabInstructions==="function")renderLabInstructions(LAB_SESSION,true);}catch(e){}},420);
        }catch(e){}
      },80);
    });}},
    {label:L("افتح نظرية التجربة","Open the experiment theory"),fn:function(){
      var url=theoryLinkFor(n);
      if(url){closePanel();window.open(url,"_blank","noopener");}
      else navTo(function(){if(typeof openExp==="function"){openExp(n);if(typeof showExpStep==="function")showExpStep("prep");}});
    }}
  ];
  return acts;
}
function screenAction(label,scr){return {label:label,fn:function(){navTo(function(){showScreen(scr);});}};}
function insActions(key){
  var acts=[];
  if(typeof openInstrumentSheet==="function"){
    acts.push({label:L("افتح بطاقة الأداة","Open the data sheet"),fn:function(){navTo(function(){openInstrumentSheet(key);});}});
  }
  acts.push(screenAction(L("كل الأدوات","All instruments"),"scr-instruments"));
  return acts;
}

/* ================= ORBI PIPELINE — composition layer =================
   The engine runs as one clean pipeline, the way large platforms
   build their assistants: (1) CLASSIFY the question (conversational
   intents, the about-the-platform intent, follow-ups bound to the
   conversation topic memory, contextual bench intents, instruction
   intents, personalization intents, course intent, then the scored
   identification), (2) RETRIEVE only from the platform's own
   structured index — identity cards, the instructions knowledge
   layer, the theory registry, the learner's real account data,
   (3) COMPOSE a rich answer: a short opening line, structured
   blocks, the law as KaTeX-rendered math, a source line, a row of
   real actions and 2-3 contextual follow-up suggestions, and
   (4) ROUTE by the unchanged strict rule: identified and present in
   our references at confidence → local; not understood or not in
   the references → the server brain; never a nearest experiment for
   an unidentified question. The functions of this layer live here;
   the verified gates of the stages around them are untouched. */

/* ---------- follow-up suggestion composers ---------- */
function expSugg(e,iv){
  var t=expTitle(e),out=[];
  if(!iv.theory&&!iv.thlink)out.push({label:L("قانونها؟","Its law?"),q:L("قانون تجربة ","The law of experiment ")+t});
  if(!iv.steps)out.push({label:L("خطوات تنفيذها؟","Its steps?"),q:L("خطوات تجربة ","Steps of experiment ")+t});
  if(!iv.theory&&!iv.thlink)out.push({label:L("ابعتلي نظريتها","Send me its theory"),q:L("ابعتلي نظرية تجربة ","Send me the theory of experiment ")+t});
  else out.push({label:L("ازاي أستخرج نتيجتها؟","How do I extract its result?"),q:L("ازاي استخرج نتيجة تجربة ","How do I extract the result of experiment ")+t});
  return out.slice(0,3);
}
function insPartSugg(rec,part,enQ){
  var e=rec.e;
  var t=enQ?(((typeof EN_T!=="undefined")&&EN_T[e.n])||e.t):e.t;
  function L2(ar,en){return enQ?en:ar;}
  var out=[];
  if(part!=="steps")out.push({label:L2("خطوات تنفيذها؟","Its steps?"),q:L2("خطوات تجربة ","Steps of experiment ")+t});
  if(part!=="bench")out.push({label:L2("أدواتها وبتقيس ايه؟","Its instruments?"),q:L2("ايه ادوات تجربة ","What are the instruments of experiment ")+t});
  out.push({label:L2("ابعتلي نظريتها","Send me its theory"),q:L2("ابعتلي نظرية تجربة ","Send me the theory of experiment ")+t});
  return out.slice(0,3);
}
function platformSugg(){
  return [
    {label:L("ازاي أكسب جواهر؟","How do I earn gems?"),q:L("ازاي اكسب جواهر","How do I earn gems")},
    {label:L("رشحلي تجربة أكمل بيها","Recommend an experiment for me"),q:L("رشحلي تجربة اكمل بيها","Recommend an experiment for me to continue with")},
    {label:L("ايه هي الكورسات؟","What are the courses?"),q:L("ايه هي الكورسات","What are the courses")}
  ];
}
function personalSugg(kind){
  var items={
    rec:{label:L("رشحلي تجربة أكمل بيها","Recommend an experiment to continue with"),q:L("رشحلي تجربة اكمل بيها","Recommend an experiment for me to continue with")},
    weak:{label:L("أنا ضعيف في ايه؟","What am I weak at?"),q:L("انا ضعيف في ايه","What am I weak at")},
    prog:{label:L("أنا وصلت لفين؟","How far have I got?"),q:L("انا وصلت لفين في تقدمي","How far have I got in my progress")},
    xp:{label:L("ازاي أكسب XP؟","How do I earn XP?"),q:L("ازاي اكسب نقاط الخبرة XP","How do I earn XP points")}
  };
  if(kind==="progress")return [items.rec,items.weak];
  if(kind==="weak")return [items.rec,items.prog];
  if(kind==="next")return [items.weak,items.prog];
  return [items.prog,items.rec];
}

/* ---------- personalization: the learner's real data ----------
   For signed-in learners only, read live from the app's own state:
   completed and remaining experiments (visible ones), XP and tier,
   the login streak, the gem balance, and the scientific accuracy
   profile (per-skill mastery from the real attempt history, using
   the platform's own rule that a skill is judged firmly only from
   four attempts up). Guests get an honest answer that invites them
   to register — never invented numbers. */
function learnerProfile(){
  var signed=false;
  try{signed=(typeof SESSION!=="undefined"&&SESSION&&(SESSION.mode==="user"||SESSION.mode==="owner"));}catch(e){}
  if(!signed||typeof S==="undefined"||!S)return null;
  var vis=[];
  try{vis=(typeof visibleExps==="function")?visibleExps():((typeof CATALOG!=="undefined")?CATALOG.slice():[]);}catch(e){vis=[];}
  if(!vis.length)return null;
  var done=[],left=[];
  vis.forEach(function(e){if(S.done&&typeof S.done.has==="function"&&S.done.has(e.n))done.push(e);else left.push(e);});
  var rk=null;try{if(typeof rankOf==="function")rk=rankOf(S.xp||0);}catch(e){}
  var acc=null;try{if(typeof accuracy==="function")acc=accuracy();}catch(e){}
  var hist=(Array.isArray(S.hist)?S.hist:[]).filter(function(h){return h&&typeof h.sc==="number";});
  var skills=[];
  try{
    if(typeof SKILL_DEFS!=="undefined"){
      SKILL_DEFS.forEach(function(sd){
        var hs=hist.filter(function(h){return sd.exps.indexOf(h.n)>=0;});
        if(!hs.length){skills.push({sd:sd,n:0,m:null});return;}
        /* the platform's own mastery weighting: exponential decay
           0.8 per step back, so recent attempts weigh more */
        var ws=0,sm=0;
        for(var i=0;i<hs.length;i++){var w=Math.pow(0.8,hs.length-1-i);sm+=w*hs[i].sc;ws+=w;}
        skills.push({sd:sd,n:hs.length,m:ws?Math.round(sm/ws):null});
      });
    }
  }catch(e){skills=[];}
  var streak=0;try{streak=(S.streak&&typeof S.streak.count==="number")?S.streak.count:0;}catch(e){}
  /* the next logical step: the catalogue successor of the last
     experiment touched, inside the learner's frontier (levels up to
     one past the highest level completed); otherwise the first
     unfinished experiment of the lowest unfinished level */
  var next=null;
  try{
    var frontier=0;
    done.forEach(function(e){if(e.lvl>frontier)frontier=e.lvl;});
    var pool=left.filter(function(e){return e.lvl<=frontier+1;});
    if(!pool.length)pool=left;
    var succ=null,lastN=S.lastExp||0;
    if(lastN)pool.forEach(function(e){if(e.n>lastN&&(!succ||e.n<succ.n))succ=e;});
    next=succ||pool.slice().sort(function(a,b){return (a.lvl-b.lvl)||(a.n-b.n);})[0]||null;
  }catch(e){next=null;}
  return {done:done,left:left,total:vis.length,xp:S.xp||0,rk:rk,acc:acc,
    attempts:S.attempts||0,gems:(typeof S.gems==="number"?S.gems:0),streak:streak,
    skills:skills,next:next,theoryRead:(S.theoryRead&&typeof S.theoryRead.size==="number")?S.theoryRead.size:0};
}
function guestPersonal(){
  return {text:L("دي معلومات من حسابك الشخصي، وانت دلوقتي داخل كزائر، فمعنديش حساب أقرا منه تقدمك الحقيقي — ومش هخترع لك أرقام. سجّل دخولك أو اعمل حساب، وكل تجربة تنفّذها هتتسجل عندك: تقدمك ونقاطك ورتبتك وسلسلتك ونقاط ضعفك. ساعتها اسألني «أنا وصلت لفين؟» أو «رشحلي تجربة» أو «أنا ضعيف في ايه؟» وهجاوبك من بياناتك الفعلية نفسها.","This is information from your personal account, and you are browsing as a guest right now, so I have no account to read your real progress from — and I will not invent numbers for you. Sign in or create an account, and every experiment you run will be recorded: your progress, points, tier, streak and weak points. Then ask me \"how far have I got?\", \"recommend an experiment\" or \"what am I weak at?\" and I will answer from your actual data."),
    source:L("المصدر: حالة حسابك","Source: your account state"),
    actions:[screenAction(L("تسجيل الدخول / إنشاء حساب","Sign in / create account"),"scr-login"),screenAction(L("افتح المختبر","Open the laboratory"),"scr-exps")],
    sugg:[{label:L("ايه هي المنصة دي؟","What is this platform?"),q:L("ايه هي المنصه دي","What is this platform")}],state:"talking"};
}
function personalAnswer(q){
  var kind=null;
  if(/وصلت لفين|تقدمي|خلصت ايه|انجزت ايه|ايه اللي خلصته|my progress|how far (have|did) i|what have i (done|completed|finished)/.test(q))kind="progress";
  else if(/نقاط ضعفي|اضعف مهاره|اضعف حاجه عندي|my weakness|weakest|what am i weak|where am i weak/.test(q)||(/ضعيف/.test(q)&&/(^|\s)(انا|عندي|ليا)(\s|$)|my |i am|i'm/.test(q)))kind="weak";
  else if(/رشح|اقترح|اكمل بايه|ابدا بايه|اشتغل علي ايه|العب ايه|اجرب ايه|recommend|suggest|what (should|shall) i (do|try|play|study|learn)|which experiment (should|next)|next experiment/.test(q))kind="next";
  else if(/نقاطي|رتبتي|مستواي|my xp|my points|my rank|my tier|my level|سلسلتي|my streak|جواهري|رصيدي|my gems|my balance|عندي كام/.test(q))kind="stats";
  if(!kind)return null;
  lastConf=1;
  var P=learnerProfile();
  if(!P)return guestPersonal();
  var src=L("المصدر: بيانات حسابك وتقدمك الفعلي","Source: your account data and actual progress");
  if(kind==="progress"){
    var parts=[];
    parts.push("**"+L("ملخص تقدمك الحقيقي","Your real progress summary")+"**");
    parts.push("- "+L("أنجزت ","You have completed ")+num(P.done.length)+L(" تجربة من "," experiments out of ")+num(P.total)+L("، وفاضل لك "," , with ")+num(P.left.length)+L(" تجربة لسه."," experiments still to go."));
    if(P.rk)parts.push("- "+L("نقاط خبرتك ","Your XP is ")+num(P.xp)+L("، ورتبتك دلوقتي «"," , and your current tier is \"")+P.rk.cur[0]+"\""+(P.rk.next?L("، وفاضل لك "," , with ")+num(Math.max(0,P.rk.next[1]-P.xp))+L(" XP وتوصل لرتبة «"," XP to reach \"")+P.rk.next[0]+"\""+L(".","."):L(" — ودي أعلى رتبة في المنصة."," — and that is the top tier on the platform.")));
    if(P.attempts)parts.push("- "+L("عملت ","You have made ")+num(P.attempts)+L(" محاولة"," attempts")+(P.acc!=null?L("، ومتوسط دقتك "," , and your average accuracy is ")+num(P.acc)+L("٪","%"):"")+L("، وقرأت نظرية "," , and you have read the theory of ")+num(P.theoryRead)+L(" تجربة."," experiments."));
    else parts.push("- "+L("لسه معملتش محاولات مسجلة، وقرأت نظرية ","You have no recorded attempts yet, and you have read the theory of ")+num(P.theoryRead)+L(" تجربة."," experiments."));
    parts.push("- "+L("سلسلة دخولك الحالية ","Your current login streak is ")+num(P.streak)+L(" يوم، ورصيد جواهرك "," days, and your gem balance is ")+num(P.gems)+L(".","."));
    if(P.next)parts.push("- "+L("وتقدر تكمل بـ: ","You can continue with: ")+expTitle(P.next)+L(" — لسه مخلّصتهاش."," — you have not finished it yet."));
    return {text:parts.join("\n"),source:src,
      actions:[screenAction(L("افتح تقدمي","Open my progress"),"scr-progress"),screenAction(L("افتح الترتيب","Open the leaderboard"),"scr-rank")],
      sugg:personalSugg("progress"),state:"talking"};
  }
  if(kind==="stats"){
    var sp=[];
    sp.push("**"+L("أرقامك من حسابك دلوقتي","Your numbers from your account right now")+"**");
    sp.push("- XP: "+num(P.xp)+(P.rk?L(" — رتبتك «"," — your tier is \"")+P.rk.cur[0]+"\"":""));
    if(P.rk&&P.rk.next)sp.push("- "+L("الرتبة الجاية «","Next tier \"")+P.rk.next[0]+L("» على بعد ","\" is ")+num(Math.max(0,P.rk.next[1]-P.xp))+L(" XP."," XP away."));
    sp.push("- "+L("الجواهر: ","Gems: ")+num(P.gems)+L(" — سلسلة الدخول: "," — login streak: ")+num(P.streak)+L(" يوم — التجارب المنجزة: "," days — completed experiments: ")+num(P.done.length)+L(" من "," of ")+num(P.total)+(P.acc!=null?L(" — متوسط الدقة: "," — average accuracy: ")+num(P.acc)+L("٪","%"):"")+L(".","."));
    return {text:sp.join("\n"),source:src,
      actions:[screenAction(L("افتح تقدمي","Open my progress"),"scr-progress"),screenAction(L("افتح الترتيب","Open the leaderboard"),"scr-rank")],
      sugg:personalSugg("stats"),state:"talking"};
  }
  if(kind==="weak"){
    var withData=P.skills.filter(function(s){return s.n>0&&s.m!=null;});
    if(!P.attempts||!withData.length){
      return {text:L("لسه معنديش بيانات كافية أحكم بيها على نقاط ضعفك: نفّذ كام تجربة الأول، وكل محاولة بتتسجل في ملف دقّتك، وبعدها أقدر أقولك بالظبط أنت ضعيف في ايه — من أرقامك الحقيقية، مش تخمين.","I do not have enough data yet to judge your weak points: run a few experiments first — every attempt is recorded in your accuracy profile — and then I can tell you exactly what you are weak at, from your real numbers, not a guess."),
        source:src,actions:[screenAction(L("افتح المختبر","Open the laboratory"),"scr-exps"),screenAction(L("افتح تقدمي","Open my progress"),"scr-progress")],
        sugg:personalSugg("weak"),state:"talking"};
    }
    var firm=withData.filter(function(s){return s.n>=4;});
    var pool=firm.length?firm:withData;
    var worst=pool.slice().sort(function(a,b){return a.m-b.m;})[0];
    var best=pool.slice().sort(function(a,b){return b.m-a.m;})[0];
    var wp=[];
    if(firm.length)wp.push(L("من ملف دقّتك الحقيقي، أضعف مهارة عندك هي «","From your real accuracy profile, your weakest skill is \"")+(isEn()?worst.sd.en:worst.sd.ar)+L("» بإتقان ","\" with a mastery of ")+num(worst.m)+L("٪ من ","% across ")+num(worst.n)+L(" محاولة."," attempts."));
    else wp.push(L("بياناتك لسه قليلة (أقل من ٤ محاولات في المهارة الواحدة)، فده مؤشر أولي مش حكم نهائي: أضعف مهارة ظهرت عندك لحد دلوقتي هي «","Your data is still thin (fewer than 4 attempts in any one skill), so this is an early indicator, not a final judgment: the weakest skill showing so far is \"")+(isEn()?worst.sd.en:worst.sd.ar)+L("» بإتقان ","\" with a mastery of ")+num(worst.m)+L("٪ من ","% across ")+num(worst.n)+L(" محاولة."," attempts."));
    if(best&&best.sd!==worst.sd)wp.push(L("وأقوى مهارة عندك «","And your strongest skill is \"")+(isEn()?best.sd.en:best.sd.ar)+L("» بإتقان ","\" at ")+num(best.m)+L("٪.","%."));
    try{
      if(typeof accEntries==="function"){
        var es=accEntries();
        if(es.length){
          var we=es.reduce(function(a,b){return b.err>a.err?b:a;});
          var weExp=null;if(typeof CATALOG!=="undefined")CATALOG.forEach(function(e){if(e.n===we.n)weExp=e;});
          if(weExp)wp.push(L("وأقل تجربة دقّة في استخراجك الفعلي: ","And your least accurate actual extraction: ")+expTitle(weExp)+L(" (خطأ "," (error ")+num(Math.round(we.err*10)/10)+L("٪ من القيمة المقبولة).","% from the accepted value)."));
        }
      }
    }catch(e){}
    var acts=[screenAction(L("افتح تقدمي","Open my progress"),"scr-progress")];
    var prac=null;
    try{
      if(typeof CATALOG!=="undefined"){
        var inSkill=function(e){return worst.sd.exps.indexOf(e.n)>=0&&!(S.done&&S.done.has(e.n))&&expVisible(e.n);};
        /* the practice pick must train the weak skill itself: prefer
           an unfinished experiment whose own specialty is that skill's
           home territory (Estimation & Measurement trains on a genuine
           measurement experiment, not on the simple pendulum, which is
           a mechanics experiment that only borrows a stopwatch); fall
           back to any unfinished experiment of the skill only when no
           home-territory one remains */
        var HOME_SPEC=["measure","heat|matter|fluids","elec|mag","electronics","nuclear|modern","optics|waves|modern"];
        var skIdx=(typeof SKILL_DEFS!=="undefined")?SKILL_DEFS.indexOf(worst.sd):-1;
        var home=(skIdx>=0&&HOME_SPEC[skIdx])?HOME_SPEC[skIdx].split("|"):[];
        if(home.length&&typeof EXP_SPEC!=="undefined")CATALOG.forEach(function(e){if(!prac&&inSkill(e)&&EXP_SPEC[e.n]&&home.indexOf(EXP_SPEC[e.n].id)>=0)prac=e;});
        if(!prac)CATALOG.forEach(function(e){if(!prac&&inSkill(e))prac=e;});
      }
    }catch(e){}
    if(prac)acts.push({label:L("اتدرب: ","Practise: ")+expTitle(prac),fn:function(){navTo(function(){if(typeof openExp==="function")openExp(prac.n);});}});
    return {text:wp.join("\n"),source:src,actions:acts,sugg:personalSugg("weak"),state:"talking"};
  }
  /* kind === "next": one concrete recommendation from real progress */
  if(!P.left.length){
    return {text:L("أنت أنجزت كل تجارب المختبر الظاهرة لك — مفيش تجربة لسه فاضلة أرشحها. تقدر تعيد أي تجربة عشان تكسر رقمك القياسي فيها، أو تخوض تحدي اليوم.","You have completed every experiment visible to you in the laboratory — there is nothing left to recommend. You can replay any experiment to beat your personal best in it, or take on the daily challenge."),
      source:src,actions:[screenAction(L("افتح الترتيب","Open the leaderboard"),"scr-rank"),screenAction(L("افتح شهاداتي","Open my certificates"),"scr-certs")],
      sugg:personalSugg("next"),state:"celebrating"};
  }
  var nx=P.next;
  ORBI_LAST.exp=nx.n;ORBI_LAST.alt=0;
  var lvlName="";try{lvlName=isEn()?(((typeof LVL_EN!=="undefined")&&LVL_EN[nx.lvl])||""):(((typeof LVL!=="undefined")&&LVL[nx.lvl])||"");}catch(e){}
  var np=[];
  np.push(L("أرشح لك تكمل بـ: ","I recommend you continue with: ")+expTitle(nx)+L(" (تجربة "," (experiment ")+num(nx.n)+(lvlName?L("، مستوى "," , level ")+lvlName:"")+L(").",")"));
  np.push(L("هدفها: ","Its aim: ")+expGoal(nx));
  np.push((S.lastExp&&nx.n>S.lastExp)?L("اخترتها لك لأنها الخطوة الطبيعية الجاية بعد آخر تجربة وصلت لها في ترتيب المختبر، ولسه مخلّصتهاش، ومستواها مناسب للي أنجزته لحد دلوقتي.","I picked it because it is the natural next step after the last experiment you reached in the laboratory order, you have not finished it yet, and its level fits what you have completed so far.")
    :L("اخترتها لك لأنها لسه مخلّصتهاش ومستواها مناسب للي أنجزته لحد دلوقتي — بداية مظبوطة من مكانك الحالي.","I picked it because you have not finished it yet and its level fits what you have completed so far — a sound start from where you stand."));
  return {text:np.join("\n"),source:src,actions:expActions(nx.n),
    sugg:[{label:L("ابعتلي نظريتها","Send me its theory"),q:L("ابعتلي نظرية تجربة ","Send me the theory of experiment ")+expTitle(nx)},personalSugg("next")[0]],state:"talking"};
}

/* ---------- open a specific course by name ----------
   A question that names one of the platform's courses with an
   opening intent gets that course's real facts (title, author,
   experiment count, the learner's own completed count inside it)
   and a working action that opens the course screen itself. */
function courseAnswer(q){
  if(!/كورس|course/.test(q))return null;
  var list=[];try{if(typeof czAll==="function")list=czAll();}catch(e){}
  if(!list.length)return null;
  var open=/افتح|ادخل|روح|ابدأ|ابدا|open|enter|go to|start/.test(q);
  var qw={};q.split(" ").forEach(function(w){if(w)qw[w]=1;});
  var best=null,bestScore=0;
  list.forEach(function(c){
    var t=norm(c.title||"");if(t.length<3)return;
    var sc=0;
    if(q.indexOf(t)>=0)sc=100;
    else t.split(" ").forEach(function(w){if(w.length>=3&&qw[w])sc++;});
    if(sc>bestScore){bestScore=sc;best=c;}
  });
  if(!best||!(bestScore>=100||bestScore>=3||(open&&bestScore>=2)))return null;
  lastConf=1;
  var cnt=(best.exps||[]).length,dn=0,key="";
  try{if(typeof czDoneCount==="function")dn=czDoneCount(best);}catch(e){}
  try{if(typeof czKey==="function")key=czKey(best);}catch(e){}
  var acts=[];
  if(key&&typeof openCourse==="function")acts.push({label:L("افتح الكورس","Open the course"),fn:function(){navTo(function(){try{openCourse(key);}catch(e){try{showScreen("scr-courses");}catch(_){}}});}});
  acts.push(screenAction(L("كل الكورسات","All courses"),"scr-courses"));
  ORBI_LAST.feat="course";
  return {text:L("الكورس اللي قصدك عليه: ","The course you mean: ")+"«"+(best.title||"")+"»"+(best.byName?L(" — من إعداد "," — by ")+best.byName:"")+L(". فيه ",". It has ")+num(cnt)+L(" تجربة"," experiments")+(dn?L("، وأنت أنجزت منها "," , and you have completed ")+num(dn)+L("."," of them."):L(".",".")),
    source:L("المصدر: كورسات المنصة","Source: platform courses"),actions:acts,state:"talking"};
}

/* ---------- Arabic-aware normalization, synonyms, intents ---------- */
function norm(s){
  return String(s||"").toLowerCase()
    .replace(/[ً-ٰٟـ]/g,"")
    .replace(/[إأآٱ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ئ/g,"ي").replace(/ؤ/g,"و")
    .replace(/[٠-٩]/g,function(c){return "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(c)];})
    .replace(/[؟،؛٪٫٬]/g," ").replace(/[^؀-ۿa-z0-9\s]/g," ").replace(/\s+/g," ").trim();
}
function stripAl(w){
  /* إلكترون and its family carry ال as root letters, not as the
     definite article: stripping it forges a different token
     (كترون) that rarity weighting then rewards by mistake */
  if(/^الكترون/.test(w))return w;
  if(w.length>4&&w.indexOf("ال")===0)return w.slice(2);
  return w;
}
var STOP={"ايه":1,"ما":1,"هو":1,"هي":1,"في":1,"من":1,"علي":1,"الى":1,"ان":1,"لو":1,"بس":1,"كده":1,"ازاي":1,"ازاى":1,"كيف":1,"يعني":1,"بكام":1,"فين":1,"امتي":1,"متى":1,"لماذا":1,"ليه":1,"what":1,"is":1,"the":1,"a":1,"an":1,"how":1,"do":1,"does":1,"can":1,"i":1,"me":1,"my":1,"in":1,"of":1,"to":1,"please":1,"tell":1,"about":1,"اريد":1,"عايز":1,"عاوز":1,"محتاج":1,"اشرح":1,"اشرحلي":1,"قولي":1,"قول":1,"عرفني":1,"بيقول":1,"تقول":1,"say":1,"says":1,"عشان":1,"علشان":1,"دلوقتي":1,"كمان":1,"جدا":1,"دي":1,"ده":1,"دا":1,"دول":1,"ذاك":1,"تلك":1,"هذا":1,"هذه":1,"بتتعمل":1,"بيتعمل":1,"بتتعملوا":1,"بتتكلم":1,"بتقيس":1,"بيقيس":1,"تقيس":1,"يقيس":1,"انفذ":1,"اشغل":1,"بتشتغل":1,"بيشتغل":1};
/* zero-identity words: pure grammar and platform nouns. They can
   never carry identification weight for any experiment, in any path:
   "دي" is the Egyptian demonstrative "this" (its collision with
   "دي برولي", de Broglie, once let a platform question summon
   electron diffraction), and "المنصة/الموقع/التطبيق" and their
   English counterparts name the platform itself or, inside bench
   texts, a bench surface; neither can ever identify an experiment.
   "لي" is the same trap in the other direction: it is the pure
   grammar preposition "for me" of every "اشرح لي" question, and its
   collision with "لي" (Lee) in the Lee's disc title once let any
   "explain to me" question at all summon that one experiment, the
   rarest identity token in the whole index (it sits in a single
   identity card) outscoring the question's real subject. A surname
   a grammar word happens to spell can never identify an experiment
   either; Lee's disc is still identified by the rest of its card
   (قرص, التوصيل الحراري, نيوتن للتبريد) whenever a question truly
   names it. */
var ORBI_GENERIC0={"دي":1,"ده":1,"دا":1,"دول":1,"لي":1,"منصه":1,"موقع":1,"تطبيق":1,"ابليكيشن":1,"platform":1,"website":1,"site":1,"app":1,"orbita":1,"اوربيتا":1};
/* question-frame words: they frame the ask ("نظرية كذا", "انهي تجربة")
   and are not content evidence for or against any topic, so the
   coverage gate never counts them as unknown content */
var ORBI_FRAME_Q={"نظريه":1,"نظري":1,"انهي":1,"انهو":1,"theory":1};
var EXPAND={
  "جواهر":["جيم","gems","gem"],"جيم":["جواهر","gems"],"gems":["جواهر","جيم"],
  "تجربه":["معمل","مختبر","experiment"],"معمل":["مختبر","تجربه","lab"],"مختبر":["معمل","تجربه","lab"],"experiment":["تجربه"],
  "نقاط":["جواهر"],"دوره":["كورس","كورسات"],
  "كورس":["كورسات","course"],"كورسات":["كورس","courses"],"course":["كورس","كورسات"],"courses":["كورسات","كورس"],
  "سعر":["بكام","ثمن","price"],"اسعار":["سعر","prices"],"بكام":["سعر","price"],"price":["سعر","بكام"],"cost":["سعر","بكام"],
  "فرجار":["فيرنير","vernier","caliper"],"فيرنير":["فرجار","vernier"],"vernier":["فرجار","فيرنير"],
  "ميكرومتر":["micrometer"],"micrometer":["ميكرومتر"],
  "ترمومتر":["thermometer","حراره"],"thermometer":["ترمومتر"],
  "مسطره":["ruler"],"ruler":["مسطره"],
  "ميزان":["balance"],"balance":["ميزان"],
  "ادوات":["اداه","instruments"],"instruments":["ادوات"],
  "شهاده":["شهادات","certificate"],"شهادات":["شهاده","certificates"],"certificate":["شهاده"],"certificates":["شهادات"],
  "اصدقاء":["صديق","friends"],"friends":["اصدقاء"],
  "دعوه":["دعوات","invite"],"invite":["دعوه"],"invites":["دعوات"],
  "ترتيب":["متصدرين","leaderboard","rank"],"leaderboard":["ترتيب"],"rank":["ترتيب"],
  "متجر":["store","shop"],"store":["متجر"],"shop":["متجر"],
  "حزم":["حزمه","bundles"],"bundles":["حزم"],
  "مؤشر":["index"],"index":["مؤشر"],
  "سلسله":["streak"],"streak":["سلسله"],
};
function toks(s){
  var out=[],seen={};
  norm(s).split(" ").forEach(function(w){
    if(w.length<2)return;
    /* the same spelling variants as rawToks (titleVariants), so the
       token stream of a question and of any text agree everywhere:
       للإلكترون must become الإلكترون here too, not only in the
       title matcher */
    titleVariants(w).forEach(function(v){
      if(v.length<2||STOP[v]||STOP[w])return;
      if(!seen[v]){seen[v]=1;out.push(v);}
      var ex=EXPAND[v]||EXPAND[w];
      if(ex)ex.forEach(function(x){if(!seen[x]){seen[x]=1;out.push(x);}});
    });
  });
  return out;
}
/* raw tokens: whole words only, normalized and stripped like toks()
   but with NO synonym expansion. Identification scoring runs on raw
   tokens only, so a generic word and its synonyms can never stack
   into fake evidence, and a Latin word can only ever match the same
   whole word, never a substring inside a longer word. */
function rawToks(s){
  var out=[],seen={};
  norm(s).split(" ").forEach(function(w){
    if(w.length<2)return;
    /* the same spelling variants the title matcher uses (ال aside,
       the conjunction و aside, the plural ات aside), so a token is
       the same token in a question, a title and a goal */
    titleVariants(w).forEach(function(v){
      if(v.length<2||STOP[v]||STOP[w])return;
      if(!seen[v]){seen[v]=1;out.push(v);}
    });
  });
  return out;
}
function fieldOf(text,w){
  var set={},arr=toks(text);
  arr.forEach(function(t){set[t]=1;});
  var raw={},arrR=rawToks(text);
  arrR.forEach(function(t){raw[t]=1;});
  return {w:w,set:set,raw:raw,text:norm(text)};
}
function scoreFields(fields,qt,q){
  var s=0;
  qt.forEach(function(t){
    fields.forEach(function(f){
      if(f.raw&&f.raw[t])s+=f.w;
    });
  });
  return s;
}
function anchorOf(fields,qt,q,minW){
  return scoreFields(fields.filter(function(f){return f.w>=minW;}),qt,q);
}
function intents(q){
  return {
    steps:/خطوات|ازاي اعمل|ازاي انفذ|انفذها ازاي|بتتعمل|تتعمل|اعمل ايه|steps|how to (do|run|perform|carry out)|how is .* done/.test(q)||((/ازاي|كيف|how/.test(q))&&/تجرب|experiment|اعمل|انفذ|اشغل/.test(q)),
    theory:/نظري|معادل|اشتقاق|theory|equation|formula/.test(q)||((/قانون|law/.test(q))&&!/هدف|aim|goal/.test(q)),
    thlink:/(ابعت|ابعتي|هات|ارسل|اديني|عايز|عاوز|محتاج|send|give me|share).{0,24}(نظري|theory|لينك|رابط|link|pdf|file)|(لينك|رابط|link|url).{0,16}(نظري|theory)|(نظري|theory).{0,16}(لينك|رابط|ملف|pdf|link|url|file)/.test(q),
    aim:/هدف|غرض|مطلوب|aim|goal|purpose|objective/.test(q),
    extract:/استخرج|استخراج|اطلع النتيجه|طلع النتيجه|extract|work out the result|get the result|derive the result/.test(q),
    watch:/اخلي بالي|خلي بالي|اخد بالي|انتبه|احذر|اخطاء|غلطات|watch out|be careful|careful|mistake|avoid|caution/.test(q),
    idea:/فكره|الفكره|idea|in brief/.test(q),
    reject:/اترفض|اترفضت|ترفض|يرفض|مرفوض|رفضت|استبعد|مستبعد|مش راضي|مش راضيه|مش بيسجل|مش بتتسجل|مش بيقبل|مش نافع|reject|refus|excluded|discarded/.test(q),
    bench:/بيقيس|تقيس|يقيس|ادوات|اداه|instrument|measures|measuring|which tool|what tool/.test(q),
    values:/قيم معلنه|القيم المعلنه|ارقام معلنه|stated value|stated values/.test(q),
    price:/بكام|سعر|اسعار|ثمن|تكلف|يكلف|price|cost|how much/.test(q),
    where:/فين|اين|where|مكان/.test(q),
    howmany:/كام|عدد|how many|how much/.test(q),
    when:/امتي|متي|when/.test(q),
    whereami:/انا فين|فين انا|وصلت لفين|واقف فين|انا واقف|where am i|which step am i|what step am i/.test(q),
    nextstep:/اعمل ايه دلوقتي|اعمل ايه بعد|الخطوه (الجايه|التاليه)|ايه اللي جاي|اكمل ازاي|اكمل منين|what (do i do|should i do) (now|next)|what'?s next|what next|what now/.test(q),
    valcheck:/القيمه دي صح|الرقم ده صح|القراءه دي صح|صح ولا غلط|is (this|that|the) (value|number|reading|result) (right|correct|ok)|المفروض (اطلع|تطلع|يطلع|تكون) كام|اطلع كام|كام تقريبا|expected (value|result|reading)|what should (i get|the result be|it be)/.test(q),
    wrongdiag:/غلطان في ايه|ايه غلطتي|غلطتي ايه|ايه اللي غلط|بعمل ايه غلط|انا غلطان|what am i doing wrong|what('s| is) wrong|where (did i|am i) go wrong/.test(q)
  };
}

/* ---------- full platform index ---------- */
function pickLang(o){
  if(o==null)return "";
  if(typeof o==="string")return o;
  return (isEn()?(o.en||o.ar):(o.ar||o.en))||"";
}
function insParts(n){
  try{
    if(typeof LAB_DEFS==="undefined"||!LAB_DEFS[n]||!LAB_DEFS[n].instructions)return null;
    var ins=LAB_DEFS[n].instructions;
    return isEn()?(ins.en||ins.ar):(ins.ar||ins.en);
  }catch(e){return null;}
}
function theoryOf(n){
  var th=null,te=null;
  try{if(typeof THEORY!=="undefined")th=THEORY[n];}catch(e){}
  try{if(typeof THEORY_EN!=="undefined")te=THEORY_EN[n];}catch(e){}
  return isEn()?(te||th):(th||te);
}
function lawOf(n){
  var t=theoryOf(n);if(!t)return null;
  var law=t.fp||t.fx||null;
  if(!law){try{if(typeof THEORY!=="undefined"&&THEORY[n])law=THEORY[n].fp||THEORY[n].fx||null;}catch(e){}}
  if(!law)return null;
  return {law:String(law),der:t.der||"",s:t.s||"",d:t.d||""};
}
function expTitle(e){return (isEn()&&(typeof EN_T!=="undefined"&&EN_T[e.n]))?EN_T[e.n]:e.t;}
function expGoal(e){return (isEn()&&(typeof EN_G!=="undefined"&&EN_G[e.n]))?EN_G[e.n]:e.goal;}
var INDEX=null;
/* router confidence: every local answer carries a numeric confidence in
   lastConf; at or above this single threshold the router answers locally
   and never calls the server brain */
var ORBI_CONF_THRESHOLD=0.55,lastConf=0;
function buildIndex(){
  if(INDEX)return INDEX;
  INDEX={exps:[],inss:[],help:[]};
  if(typeof CATALOG!=="undefined"){
    CATALOG.forEach(function(e){
      var th=null,te=null;
      try{th=(typeof THEORY!=="undefined")?THEORY[e.n]:null;}catch(err){}
      try{te=(typeof THEORY_EN!=="undefined")?THEORY_EN[e.n]:null;}catch(err){}
      var ins=insParts(e.n);
      var insAll="";
      try{
        if(typeof LAB_DEFS!=="undefined"&&LAB_DEFS[e.n]&&LAB_DEFS[e.n].instructions){
          var ia=LAB_DEFS[e.n].instructions;
          [ia.ar,ia.en].forEach(function(p){
            if(!p)return;
            insAll+=" "+(p.aim||"")+" "+(p.idea||"")+" "+(p.works||"")+" "+(p.moves||"")+" "+((p.steps||[]).join(" "))+" "+(p.extract||"")+" "+(p.watch||"");
          });
        }
      }catch(err){}
      var thAll=((th?[th.s,th.der,th.d,th.fp].join(" "):"")+" "+(te?[te.s,te.der,te.d,te.fp||te.fx].join(" "):""));
      INDEX.exps.push({e:e,fields:[
        fieldOf(e.t+" "+((typeof EN_T!=="undefined"&&EN_T[e.n])||""),10),
        fieldOf(e.goal+" "+((typeof EN_G!=="undefined"&&EN_G[e.n])||""),4),
        fieldOf((e.theory||[]).join(" "),4),
        fieldOf(thAll,1.2),
        fieldOf(insAll,1.2)
      ]});
    });
  }
  if(typeof INSTRUMENT_SHEETS!=="undefined"&&typeof INSTRUMENT_ORDER!=="undefined"){
    INSTRUMENT_ORDER.forEach(function(key){
      var sh=INSTRUMENT_SHEETS[key];if(!sh)return;
      var nm=(sh.name?((sh.name.ar||"")+" "+(sh.name.en||"")):"");
      var specs=[sh.qty,sh.unit,sh.lc,sh.range].map(function(x){return x?((x.ar||"")+" "+(x.en||"")):"";}).join(" ");
      var body=((sh.works?((sh.works.ar||"")+" "+(sh.works.en||"")):"")+" "+
        (sh.steps?(((sh.steps.ar||[]).join(" ")+" "+(sh.steps.en||[]).join(" "))):"")+" "+
        (sh.errors?(((sh.errors.ar||[]).join(" ")+" "+(sh.errors.en||[]).join(" "))):""));
      INDEX.inss.push({key:key,sh:sh,fields:[fieldOf(nm+" "+key,10),fieldOf(specs,5),fieldOf(body,1.2)]});
    });
  }
  /* identity cards: for every experiment, the raw tokens of its
     identity (Arabic and English title, Arabic and English goal, and
     its theory topics) plus a document frequency for each token
     across all experiments. A token found in many experiments is
     generic and carries no identifying weight; a token found in one
     or two is distinctive. Local delivery of an experiment answer is
     gated on this identity evidence, never on scattered matches in
     long explanation or instruction texts. */
  var idf={};
  INDEX.exps.forEach(function(d){
    var seen={};
    rawToks(d.e.t+" "+(((typeof EN_T!=="undefined")&&EN_T[d.e.n])||"")+" "+d.e.goal+" "+(((typeof EN_G!=="undefined")&&EN_G[d.e.n])||"")+" "+((d.e.theory||[]).join(" "))).forEach(function(t){if(!ORBI_GENERIC0[t])seen[t]=1;});
    d.idSet=seen;
    Object.keys(seen).forEach(function(t){idf[t]=(idf[t]||0)+1;});
  });
  INDEX.idf=idf;
  INDEX.exps.forEach(function(d){
    /* the identity text as a stream of stripped tokens, for
       adjacent-pair evidence: a question phrase that appears in the
       identity card (الطول الموجي inside the electron-diffraction
       goal) is stronger than the same two words scattered
       separately; both sides are token streams, so the article and
       the spelling variants cannot break the match */
    d.idText=rawToks(d.e.t+" "+(((typeof EN_T!=="undefined")&&EN_T[d.e.n])||"")+" "+d.e.goal+" "+(((typeof EN_G!=="undefined")&&EN_G[d.e.n])||"")+" "+((d.e.theory||[]).join(" "))).join(" ");
    d.idW=function(t){
      if(ORBI_GENERIC0[t])return 0;
      var f=idf[t]||0;
      if(!f||!d.idSet[t])return 0;
      return f<=3?2:(f<=8?1:0);
    };
  });
  INDEX.help=buildHelp();
  INDEX.lang=isEn()?"en":"ar";
  return INDEX;
}

/* ---------- expanded platform help ---------- */
function storeItemsText(){
  var parts=[];
  try{
    if(typeof STORE_BUNDLES!=="undefined")STORE_BUNDLES.forEach(function(b){parts.push((isEn()?b.en:b.ar)+" "+num(b.price));});
    if(typeof STORE_ESSENTIALS!=="undefined")STORE_ESSENTIALS.forEach(function(x){parts.push((isEn()?x.en:x.ar)+" "+num(x.price));});
  }catch(e){}
  if(!parts.length)return L("المتجر فيه حزم وأساسيات بأسعار جواهر معلنة على كل بطاقة منتج.","The store has bundles and essentials, each with its gem price shown on its product card.");
  return L("دي عناصر المتجر الحالية بأسعارها بالجواهر: ","Here are the current store items with their gem prices: ")+parts.join(L("، "," , "))+L(". افتح المتجر عشان تشتري أو تهدي.",". Open the store to buy or gift.");
}
function gemsEarnText(){
  var sg=50;try{if(typeof STREAK_GEMS!=="undefined")sg=STREAK_GEMS;}catch(e){}
  var tiers="";
  try{
    if(typeof TIER_GEM_REWARD!=="undefined"&&typeof RANKS!=="undefined"){
      var names=[];
      for(var i=1;i<TIER_GEM_REWARD.length;i++){
        if(TIER_GEM_REWARD[i]>0)names.push(((isEn()&&(typeof RANK_EN!=="undefined"&&RANK_EN[i]))?RANK_EN[i]:RANKS[i][0])+" +"+num(TIER_GEM_REWARD[i]));
      }
      tiers=names.join(L("، "," , "));
    }
  }catch(e){}
  var t=L("بتكسب الجواهر من أربع طرق: سلسلة الدخول اليومية (اليوم السابع في الدورة بيكسبك "+num(sg)+" جوهرة)، وترقيات الرتب، ودعوات الأصدقاء لما يسجلوا بكودك، وهدايا المالك. ","You earn gems in four ways: the daily login streak (day seven of the cycle earns you "+num(sg)+" gems), tier promotions, friend invites when they register with your code, and owner gifts. ");
  if(tiers)t+=L("مكافآت الترقية: ","Promotion rewards: ")+tiers+L(".",".");
  t+=L(" رصيدك ظاهر في صفحة حسابي وفي المتجر."," Your balance shows on your account page and in the store.");
  return t;
}
function tiersText(){
  var rows=[];
  try{
    if(typeof RANKS!=="undefined"){
      for(var i=0;i<RANKS.length;i++){
        var nm=(isEn()&&(typeof RANK_EN!=="undefined"&&RANK_EN[i]))?RANK_EN[i]:RANKS[i][0];
        var rw=(typeof TIER_GEM_REWARD!=="undefined"&&TIER_GEM_REWARD[i])?(" +"+num(TIER_GEM_REWARD[i])+L(" جوهرة عند الوصول"," gems on reaching it")):"";
        rows.push(nm+L(" من "," from ")+num(RANKS[i][1])+" XP"+rw);
      }
    }
  }catch(e){}
  if(!rows.length)return L("الرتب بتتقدم بنقاط الخبرة XP من البرونزي لحد الأسطوري، وكل ترقية ليها مكافأة جواهر.","Tiers advance with XP from Bronze to Legendary, and each promotion pays a gem reward.");
  return L("رتب المنصة حسب نقاط الخبرة: ","Platform tiers by XP: ")+rows.join(L("، "," , "))+L(". نقاطك بتزيد من قراءة النظرية وتنفيذ التجارب بدقة.",". Your points grow from reading theory and running experiments accurately.");
}
function expCountText(){
  var total=0,easy=0,med=0,adv=0;
  try{
    if(typeof CATALOG!=="undefined"){CATALOG.forEach(function(e){total++;if(e.lvl===0)easy++;else if(e.lvl===1)med++;else adv++;});}
  }catch(e){}
  if(!total)total=73;
  return L("المختبر فيه "+num(total)+" تجربة: "+num(easy)+" سهلة و"+num(med)+" متوسطة و"+num(adv)+" متقدمة. هتلاقيهم كلهم في صفحة المختبر، وتقدر تفلترهم بالمستوى أو تبحث بالاسم.","The lab has "+num(total)+" experiments: "+num(easy)+" easy, "+num(med)+" medium and "+num(adv)+" advanced. They are all on the Laboratory page, where you can filter by level or search by name.");
}
function buildHelp(){
  var H=[];
  function add(o){o.search=fieldOf((o.topic||"")+" "+(o.keys||[]).join(" ")+" "+(o.ar||"")+" "+(o.en||""),1.5);H.push(o);}
  add({topic:"الكورسات والانضمام بكود",keys:["كورس","كورسات","انضم","كود","course","courses","join","code"],scr:"scr-courses",label:L("افتح الكورسات","Open courses"),
    ar:"الكورسات هي كورسات بيعدها معلمون ومنظمات: محاضرات مرتبة واختبارات وشهادات. بتنضم بكود خاص بتاخده من معلمك: افتح صفحة الكورسات، اكتب الكود في خانة الانضمام، وهيظهر لك الكورس على طول. الكورسات محتاجة حساب مسجل عشان تقدمك وشهادتك يتحفظوا.",
    en:"Courses are prepared by teachers and organizations: ordered lectures, quizzes and certificates. You join with a special code from your teacher: open the Courses page, type the code in the join box, and the course appears right away. Courses need a registered account so your progress and certificate are saved."});
  add({topic:"محاضرات الكورس ومتابعة الفيديو",keys:["محاضرات","دروس","فيديو","مشاهدة","lessons","video","watch","lecture"],scr:"scr-courses",label:L("افتح الكورسات","Open courses"),
    ar:"جوه أي كورس هتلاقي المحاضرات مرتبة بالترتيب، وكل محاضرة فيديو بيتحفظ تقدم مشاهدتك فيها، فتكمل من حيث وقفت. خلص المحاضرات بالترتيب عشان تفتح اللي بعدها وتوصل لاختبارات الكورس وشهادته.",
    en:"Inside any course the lectures are in order, and each video lesson saves your watching progress so you continue where you stopped. Finish the lectures in order to unlock what follows and reach the course quizzes and its certificate."});
  add({topic:"اختبارات الكورسات",keys:["امتحان","اختبار","كويز","اسئلة","exam","quiz","test"],scr:"scr-courses",label:L("افتح الكورسات","Open courses"),
    ar:"كورسات كتير فيها اختبارات بعد المحاضرات عشان تثبت فهمك. هتلاقي الاختبار جوه صفحة الكورس نفسه بعد ما تخلص محاضراته، ونتيجته بتتحسب في إتمامك للكورس.",
    en:"Many courses include quizzes after the lectures to confirm your understanding. You will find the quiz inside the course page itself after finishing its lectures, and its result counts toward completing the course."});
  add({topic:"شهادات الكورسات",keys:["شهادة كورس","شهادات الكورسات","course certificate"],scr:"scr-certs",label:L("افتح شهاداتي","Open my certificates"),
    ar:"لما تخلص كورس كامل بتتولد لك شهادة كورس باسمه، وتلاقيها مع شهادات الإنجاز في صفحة شهاداتي، وتقدر تنزلها وتتحقق منها بكودها.",
    en:"When you finish a full course, a course certificate is issued in its name. You will find it with your achievement certificates on the My Certificates page, where you can download it and verify it by its code."});
  add({topic:"كسب الجواهر",keys:["جواهر","جيم","اكسب","gems","gem","earn","رصيد"],scr:"scr-store",label:L("افتح المتجر","Open the store"),
    ar:gemsEarnText(),en:gemsEarnText()});
  add({topic:"الرتب ومكافآت الترقية",keys:["رتب","رتبة","ترقية","ترقيات","tiers","tier","rank","ranks","promotion"],scr:"scr-rank",label:L("افتح الترتيب","Open the leaderboard"),
    ar:tiersText(),en:tiersText()});
  add({topic:"المتجر",keys:["متجر","شراء","store","shop","buy"],scr:"scr-store",label:L("افتح المتجر","Open the store"),
    ar:"المتجر فيه حزم مواضيعية وأساسيات بتتشترى بالجواهر: الحزم فيها إطارات وألقاب وثيمات لحسابك، والأساسيات فيها درع يحمي سلسلة دخولك ومحاولة إضافية لتحدي اليوم. افتح المتجر من صفحة حسابي أو من الزر اللي تحت.",
    en:"The store has themed bundles and essentials you buy with gems: bundles carry frames, titles and themes for your account, and the essentials include a shield that protects your login streak and an extra daily challenge attempt. Open it from your account page or the button below."});
  add({topic:"عناصر المتجر وأسعارها",keys:["حزم","حزمة","باقات","عناصر","اسعار","bundles","bundle","items","prices"],scr:"scr-store",label:L("افتح المتجر","Open the store"),
    ar:storeItemsText(),en:storeItemsText()});
  add({topic:"إهداء الحزم",keys:["اهدي","اهداء","هدية","هدايا","gift","gifting","اهدي صديق"],scr:"scr-store",label:L("افتح المتجر","Open the store"),
    ar:"تقدر تهدي أي حزمة من المتجر لصديق: افتح المتجر، اختار الحزمة، وفعّل خيار الإهداء واختار الصديق، وهتوصله الحزمة على حسابه. الإهداء بنفس سعر الحزمة بالجواهر.",
    en:"You can gift any store bundle to a friend: open the store, pick the bundle, enable the gift option and choose the friend, and the bundle lands on their account. Gifting costs the same gem price as the bundle."});
  add({topic:"الدعوات وكودك الشخصي",keys:["دعوة","دعوات","كودي","كود الدعوة","invite","invites","referral","my code"],scr:"scr-invites",label:L("افتح الدعوات","Open invites"),
    ar:"من صفحة الدعوات هتلاقي كودك الشخصي: ابعته لأي حد، ولما يسجل بيه بتكسب جواهر، وبيبان عندك مين سجل بكودك. الكود بيتحط في خانة كود الدعوة وقت إنشاء الحساب.",
    en:"On the Invites page you will find your personal code: share it with anyone, and when they register with it you earn gems, and you can see who registered with your code. The code goes in the invite code field at sign up."});
  add({topic:"شهاداتي",keys:["شهاداتي","شهادة","شهادات","certificates","certificate","my certificates"],scr:"scr-certs",label:L("افتح شهاداتي","Open my certificates"),
    ar:"شهاداتك نوعين: شهادات إنجاز لما تكمل مجموعات تجارب، وشهادات كورسات لما تخلص كورس كامل. كلهم في صفحة شهاداتي، وتقدر تنزل أي شهادة وتتحقق منها بكودها.",
    en:"Your certificates are of two kinds: achievement certificates when you complete experiment groups, and course certificates when you finish a full course. They are all on the My Certificates page, where you can download any certificate and verify it by its code."});
  add({topic:"التحقق من شهادة",keys:["تحقق","التحقق","كود شهادة","verify","verification","certificate code"],scr:"scr-certs",label:L("افتح التحقق من الشهادات","Open certificate verification"),
    ar:"التحقق من الشهادات موجود في صفحة شهاداتي: اكتب كود الشهادة (بيبدأ بـ CERT) وهيظهر لك صاحبها وتاريخ إصدارها وصحتها. التحقق متاح لأي شخص حتى من غير حساب.",
    en:"Certificate verification lives on the My Certificates page: type the certificate code (it starts with CERT) and you will see its owner, issue date and validity. Verification is open to anyone, even without an account."});
  add({topic:"الأصدقاء",keys:["اصدقاء","صديق","اضافة","friends","friend","add friend"],scr:"scr-friends",label:L("افتح الأصدقاء","Open friends"),
    ar:"من صفحة الأصدقاء بتضيف أصحابك بمعرفهم الشخصي: كل متعلم ليه معرف خاص بيه هتلاقيه في صفحته، اكتبه في خانة الإضافة وهيبقى صديقك. الأصدقاء بيظهروا معاك في الترتيب وتقدر تهديهم الحزم من المتجر.",
    en:"From the Friends page you add friends by their personal ID: every learner has a personal ID shown on their page; type it in the add box and they become your friend. Friends appear with you on the leaderboard and you can gift them bundles from the store."});
  add({topic:"الترتيب والمتصدرون",keys:["ترتيب","متصدرين","متصدر","leaderboard","ranking","standings"],scr:"scr-rank",label:L("افتح الترتيب","Open the leaderboard"),
    ar:"صفحة الترتيب بتوريك ترتيبك ورتبتك بين المتعلمين وترتيب الأسبوع. كل تجربة بتنفذها بدقة بترفع نقاط خبرتك XP وبالتالي ترتيبك.",
    en:"The leaderboard page shows your rank and tier among learners, plus the weekly standings. Every accurate experiment raises your XP and with it your rank."});
  add({topic:"مؤشر تقدم التعلم",keys:["مؤشر","تقدم التعلم","مؤشر التقدم","progress index","learning progress"],scr:"scr-progress",label:L("افتح تقدمي","Open my progress"),
    ar:"مؤشر تقدم التعلم رقم واحد من ١٠٠ بيقيس تقدمك الحقيقي، ومكوناته معلنة: ٥٠٪ دقة مرجحة زمنيًا (أحدث محاولاتك تزن أكتر)، و٣٠٪ تغطية التجارب اللي أنجزتها، و٢٠٪ انتظام (أيام نشطة في آخر ٢٨ يوم، والهدف ٨ أيام). بيتحسب بعد ٥ محاولات على الأقل، وهتلاقيه في صفحة التقدم وفي بطاقة سريعة على الرئيسية.",
    en:"The Learning Progress Index is one number out of 100 measuring your real progress, with declared components: 50 percent time-weighted accuracy (your latest attempts weigh more), 30 percent coverage of the experiments you completed, and 20 percent regularity (active days in the last 28 days, target 8). It is computed after at least 5 attempts, and lives on the Progress page and in a quick card on Home."});
  add({topic:"منحنى التقدم",keys:["تقدمي","تقدم","منحنى","progress","curve","تطور"],scr:"scr-progress",label:L("افتح تقدمي","Open my progress"),
    ar:"صفحة التقدم بترسم منحنى تقدمك قبل وبعد: دقتك ونقاطك عبر التجارب اللي نفذتها، ومتوسطات إتقانك لكل مهارة، ومؤشر تقدم التعلم. كل تجربة جديدة بتزود المنحنى نقطة.",
    en:"The Progress page draws your before and after curve: your accuracy and points across the experiments you ran, your mastery average per skill, and the Learning Progress Index. Every new experiment adds a point to the curve."});
  add({topic:"تحدي اليوم",keys:["تحدي اليوم","يومي","daily","daily challenge"],scr:"scr-home",label:L("افتح الرئيسية","Open home"),
    ar:"تحدي اليوم تجربة واحدة مختارة كل يوم مع تعديل خاص واحد (زي إخفاء المعطيات أو دقة مضاعفة)، وليك محاولة واحدة في اليوم. جائزته ١٠٠ XP، و٥٠ زيادة لو دقتك فوق ٨٠٪. بطاقته على الصفحة الرئيسية.",
    en:"The daily challenge is one experiment chosen every day with one special modifier (such as hidden givens or double precision), and you get one attempt per day. Its reward is 100 XP, plus 50 more above 80 percent accuracy. Its card is on the Home page."});
  add({topic:"سلسلة الدخول اليومية",keys:["سلسلة","streak","دخول يومي","ايام متتالية"],scr:"scr-home",label:L("افتح الرئيسية","Open home"),
    ar:"سلسلة الدخول دورة ٧ أيام للمسجلين: كل يوم دخول بيكسبك XP، واليوم السابع بيكسبك جواهر. لو فاتك يوم، درع السلسلة من المتجر بيحمي سلسلتك مرة واحدة. تقدم الدورة ظاهر على الرئيسية.",
    en:"The login streak is a 7 day cycle for registered users: each login day earns XP, and day seven earns gems. If you miss a day, a streak shield from the store protects your streak once. The cycle progress shows on Home."});
  add({topic:"نقاط الخبرة والمستوى",keys:["xp","نقاط","خبرة","مستوى","experience","points","level"],scr:"scr-progress",label:L("افتح تقدمي","Open my progress"),
    ar:"نقاط الخبرة XP بتكسبها من قراءة النظرية (١٠ XP لأول قراءة كاملة لكل تجربة) ومن تنفيذ التجارب بدقة، ومن تحدي اليوم. كل ما جمعت أكتر رتبتك بتعلى من البرونزي لحد الأسطوري. تفاصيل تقدمك في صفحة التقدم.",
    en:"You earn XP from reading theory (10 XP for the first full read of each experiment), from running experiments accurately, and from the daily challenge. The more you collect, the higher your tier climbs from Bronze to Legendary. Your details are on the Progress page."});
  add({topic:"الحساب والإعدادات",keys:["حسابي","حساب","اعدادات","settings","account","ملفي","profile"],scr:"scr-settings",label:L("افتح حسابي","Open my account"),
    ar:"صفحة حسابي هي المركز: ملفك الشخصي والمتجر وشهاداتك وأصدقاؤك ودعواتك والمظهر واللغة وتثبيت التطبيق. وإعداداتي أنا، أوربي، موجودة في صفحتي الخاصة.",
    en:"Your account page is the hub: your profile, the store, certificates, friends, invites, appearance and language, and app installation. My own Orbi settings live on my own page."});
  add({topic:"إعدادات أوربي",keys:["اعدادات اوربي","اوربي","orbi settings","صوت اوربي","اعدادات المساعد"],scr:"scr-orbi",label:L("افتح صفحة أوربي","Open Orbi's page"),
    ar:"إعداداتي في صفحتي الخاصة «أوربي» في قسم الإعدادات خلف زر الترس: بتتحكم في الردود الصوتية، ونطاق الأسئلة (المنصة فقط أو المنصة ودردشة عامة)، وتفصيل الإجابة (مختصرة أو مفصلة)، وأسلوب الشرح (بسيط أو خطوة بخطوة)، وإظهار زري العائم وإعادة ضبط مكانه. الإعدادات بتتحفظ وبتفضل بعد ما تقفل وتفتح.",
    en:"My settings are on my own Orbi page in the settings section behind the gear button: voice replies, question scope (platform only, or platform plus general chat), answer detail (brief or detailed), explanation style (simple or step by step), showing my floating button and resetting its place. Settings are saved and persist across sessions."});
  add({topic:"التقييم والملاحظات",keys:["تقييم","ملاحظات","رأي","قيمنا","feedback","rate","rating"],scr:"scr-feedback",label:L("افتح قيّمنا","Open feedback"),
    ar:"من صفحة «قيّمنا» في حسابي بتقيّم المنصة بالنجوم وبتكتب رأيك، وتقييمك بيوصل لفريق المنصة وبيساعد في تطويرها.",
    en:"From the Rate Us page in your account you rate the platform with stars and write your opinion; your feedback reaches the platform team and helps improve it."});
  add({topic:"أدوات القياس",keys:["ادوات","اداة","الات قياس","instruments","instrument","measuring"],scr:"scr-instruments",label:L("افتح الأدوات","Open the instruments"),
    ar:"صفحة الأدوات فيها بطاقات بيانات كل أدوات القياس في المختبر: المسطرة والفرجار والميكرومتر والميزان والترمومتر وساعة الإيقاف وغيرها، وكل بطاقة بتقول الأداة بتقيس إيه ووحدتها وأصغر تدريج ليها ومداها وخطوات قراءتها وأخطاءها الشائعة. اسألني عن أداة بالاسم وأنا ألخص لك بطاقتها.",
    en:"The Instruments page holds a data sheet for every measuring instrument in the lab: ruler, vernier caliper, micrometer, balance, thermometer, stopwatch and more. Each sheet states what it measures, its unit, least count, range, reading steps and common errors. Ask me about an instrument by name and I will summarize its sheet."});
  add({topic:"عدد التجارب",keys:["كام تجربة","عدد التجارب","تجارب المختبر","how many experiments","experiments"],scr:"scr-exps",label:L("افتح المختبر","Open the laboratory"),
    ar:expCountText(),en:expCountText()});
  add({topic:"ملفات نظرية التجارب",keys:["pdf","ملف","ملفات","theory pdf","files"],scr:"scr-exps",label:L("افتح المختبر","Open the laboratory"),
    ar:"نظريات تجارب كتير متاحة كملفات PDF كاملة بالمعادلات والرسوم: افتح أي تجربة وهتلاقي في قسم النظرية أزرار النظرية بالعربية أو الإنجليزية PDF لو التجربة مسجلة، أو النظرية المكتوبة جوه التطبيق نفسها.",
    en:"Many experiment theories are available as complete PDF files with equations and figures: open any experiment and in its theory section you will find Arabic or English theory PDF buttons when the experiment is registered, or the full theory written inside the app itself."});

  add({topic:"الصفحة الرئيسية",keys:["الصفحة الرئيسية","الرئيسية فيها ايه","home page","what is on home"],scr:"scr-home",label:L("افتح الرئيسية","Open home"),
    ar:"الرئيسية هي نقطة البداية: منها تدخل المختبر الافتراضي والكورسات على طول. هتلاقي فيها تحدي اليوم وسلسلة دخولك وبطاقة مؤشر تقدم التعلم وترتيبك. ولو كنت شغال على تجربة، هتلاقي بطاقة تكمل بيها من حيث وقفت.",
    en:"Home is the starting point: from it you enter the virtual laboratory and the courses directly. You will find today's challenge, your login streak, the Learning Progress Index card and your rank. If you were working on an experiment, a card lets you continue where you stopped."});
  add({topic:"البحث والفلترة في المختبر",keys:["فلترة التجارب","البحث في المختبر","تبويب النظريات","مستويات التجارب","filter experiments","search the lab","theory tab"],scr:"scr-exps",label:L("افتح المختبر","Open the laboratory"),
    ar:"في صفحة المختبر تبويبين: التجارب والنظريات. ابحث برقم التجربة أو اسمها من خانة البحث، وفلتر بالتخصص من صف التخصصات أو بالمستوى: سهل ومتوسط ومتقدم. تبويب النظريات بيجمع نظريات التجارب عشان تقرأ قبل ما تشتغل على البنش.",
    en:"The Laboratory page has two tabs: experiments and theories. Search by experiment number or name, and filter by specialty or by level: easy, medium and advanced. The theories tab gathers the experiment theories so you can read before working on the bench."});
  add({topic:"صفحة التجربة وخطواتها",keys:["صفحة التجربة","خطوة الهدف","المعمل التفاعلي","امتحان التجربة","experiment page","aim step","interactive lab"],scr:"scr-exp",label:L("افتح المختبر","Open the laboratory"),
    ar:"كل تجربة خطوتين: الأولى الهدف والنظرية، والتانية المعمل التفاعلي على البنش نفسه. في المعمل بتضبط الأجهزة وتسجل قراءاتك بنفسك في الجدول وترسم المنحنى وتستخرج النتيجة. بعض التجارب ليها امتحان مقفل، وأثناء الامتحان أنا مقفول ومش هساعد، ده شرط الامتحان.",
    en:"Every experiment has two steps: first the aim and theory, then the interactive lab on the bench itself. In the lab you set up the apparatus, record your own readings in the table, plot the graph and extract the result. Some experiments have a locked exam, and during an exam I am locked and will not help; that is the exam's rule."});
  add({topic:"بطاقة الأداة وأصغر تدريج",keys:["بطاقة الأداة","أصغر تدريج","قراءة الأداة","instrument sheet","least count","reading an instrument"],scr:"scr-instruments",label:L("افتح الأدوات","Open the instruments"),
    ar:"بطاقة كل أداة بتقول: بتقيس إيه، ووحدتها، ومداها، وأصغر تدريج ليها وهو أصغر قيمة تقدر تقراها بدقة، وخطوات القراءة الصحيحة وأخطاءها الشائعة. أصغر تدريج هو اللي بيحدد عدد الأرقام اللي تسجلها في قراءتك. اسألني عن أداة بالاسم وألخص لك بطاقتها.",
    en:"Each instrument sheet states what it measures, its unit, its range, and its least count, which is the smallest value you can read accurately, plus the correct reading steps and common errors. The least count decides how many digits you record in a reading. Ask me about an instrument by name and I will summarize its sheet."});
  add({topic:"مساحة المعلم والترقية",keys:["مساحة المعلم","طلب ترقية لمعلم","حساب منظمة","teacher space","teacher promotion","organization account"],scr:"scr-teacher",label:L("افتح مساحة المعلم","Open the Teacher Space"),
    ar:"مساحة المعلم للمعلمين والمنظمات: فيها إنشاء الكورسات وإدارة المحاضرات والاختبارات ومتابعة الطلاب. لو إنت طالب وعايز تبقى معلم، ابعت طلب ترقية من نفس الصفحة، وطلب المعلم مجاني وحساب المنظمة مدفوع، والرد بيوصلك في نفس المكان.",
    en:"The Teacher Space is for teachers and organizations: creating courses, managing lectures and quizzes, and following students. If you are a student who wants to become a teacher, send a promotion request from the same page; a teacher request is free and an organization account is paid, and the reply arrives in the same place."});
  add({topic:"صفحة الكورس من جوه",keys:["صفحة الكورس","تقدمي في الكورس","محاضرات الكورس","course page","my course progress"],scr:"scr-course",label:L("افتح الكورسات","Open courses"),
    ar:"صفحة الكورس بتجمع محاضراته بالترتيب واختباراته وتجاربه العملية. تقدمك في المشاهدة والاختبارات بيتحفظ، فتكمل من حيث وقفت. ولما تخلص الكورس كامل بتتولد شهادته وتلاقيها في صفحة شهاداتي.",
    en:"The course page gathers its lectures in order, its quizzes and its practical experiments. Your watching and quiz progress is saved, so you continue where you stopped. When you finish the whole course its certificate is issued and appears on the My Certificates page."});
  add({topic:"مهاراتك وإتقان كل مهارة",keys:["مهاراتي","إتقان المهارة","تقدمي في كل مهارة","my skills","skill mastery"],scr:"scr-progress",label:L("افتح تقدمي","Open my progress"),
    ar:"صفحة التقدم بتقسم شغلك لمهارات، وكل مهارة ليها نسبة إتقان من دقة محاولاتك فيها. أضعف مهارة هي أول مكان تشتغل عليه، وأنا أقدر أرشح لك تجربة تتدرب بيها عليها من بياناتك الحقيقية. اسألني: أنا ضعيف في ايه؟",
    en:"The Progress page splits your work into skills, and each skill has a mastery percentage from the accuracy of your attempts in it. Your weakest skill is the first place to work on, and I can recommend an experiment to practise it from your real data. Ask me: what am I weak at?"});
  add({topic:"الملف الشخصي والخزنة",keys:["الملف الشخصي","الاسم المستعار","خزنتي","تغيير الصورة","my profile","nickname","my vault"],scr:"scr-profile",label:L("افتح الملف الشخصي","Open my profile"),
    ar:"من الملف الشخصي بتغير صورتك واسمك واسمك المستعار اللي بيظهر في الترتيب بدل اسمك لو كتبته، ونبذة عنك. وفي نفس الصفحة خزنتك: الإطارات والألقاب والثيمات اللي كسبتها أو اشتريتها، تفعّل منها اللي يعجبك على حسابك.",
    en:"From your profile you change your picture, name, the nickname that appears on the leaderboard instead of your name if you set one, and a short bio. The same page holds your vault: the frames, titles and themes you earned or bought, ready to activate on your account."});
  add({topic:"المظهر واللغة",keys:["المظهر واللغة","الوضع الداكن","تغيير اللغة","appearance and language","dark mode","change language"],scr:"scr-appearance",label:L("افتح المظهر واللغة","Open appearance and language"),
    ar:"من صفحة المظهر واللغة بتختار المظهر الفاتح أو الداكن، ولغة المنصة عربي أو إنجليزي. اختيارك بيتحفظ وبيفضل زي ما هو بعد ما تقفل وتفتح، وأنا أوربي بجاوبك بنفس لغتك المختارة.",
    en:"From the Appearance and Language page you choose the light or dark appearance and the platform language, Arabic or English. Your choice is saved and stays after you close and reopen, and I, Orbi, answer in your chosen language."});
  add({topic:"تثبيت التطبيق على جهازك",keys:["تثبيت التطبيق","الشاشة الرئيسية","install the app","home screen"],scr:"scr-install",label:L("افتح تثبيت التطبيق","Open install"),
    ar:"تقدر تثبت أوربيتا على جهازك وتفتحها من أيقونتها زي أي تطبيق. من كروم على أندرويد: قائمة المتصفح ثم تثبيت التطبيق أو إضافة إلى الشاشة الرئيسية. ومن سفاري على آيفون: زر المشاركة ثم إضافة إلى الشاشة الرئيسية.",
    en:"You can install Orbita on your device and open it from its icon like any app. From Chrome on Android: the browser menu, then Install app or Add to Home screen. From Safari on iPhone: the Share button, then Add to Home Screen."});
  add({topic:"إنشاء حساب وتسجيل الدخول",keys:["إنشاء حساب","تسجيل الدخول","حساب جديد","create account","sign in","register"],scr:"scr-login",label:L("افتح تسجيل الدخول","Open sign in"),
    ar:"إنشاء الحساب بالإيميل وكلمة سر من ٨ أحرف على الأقل فيها حرف كبير وحرف صغير ورقم ورمز. الحساب بيحفظ تقدمك ونقاطك وجواهرك وشهاداتك وكورساتك. ولو عندك كود دعوة من صديق، حطه وقت إنشاء الحساب عشان يكسب جواهر.",
    en:"You create an account with an email and a password of at least 8 characters containing an uppercase letter, a lowercase letter, a digit and a symbol. The account saves your progress, points, gems, certificates and courses. If a friend gave you an invite code, enter it at sign up so they earn gems."});
  add({topic:"نسيت كلمة السر",keys:["نسيت كلمة السر","استرجاع كلمة السر","forgot password","reset password"],scr:"scr-login",label:L("افتح تسجيل الدخول","Open sign in"),
    ar:"من صفحة تسجيل الدخول دوس نسيت كلمة السر، واكتب الإيميل المسجل بحسابك، وبعده عيّن كلمة سر جديدة بنفس القواعد: ٨ أحرف على الأقل فيها كبير وصغير ورقم ورمز. وبعدها ادخل بيها على طول.",
    en:"On the sign-in page tap Forgot password, type the email registered with your account, then set a new password with the same rules: at least 8 characters with uppercase, lowercase, a digit and a symbol. Then sign in with it right away."});
  add({topic:"الدخول كزائر",keys:["الدخول كزائر","بدون حساب","guest mode","without an account"],scr:"scr-login",label:L("افتح تسجيل الدخول","Open sign in"),
    ar:"الزائر يقدر يتصفح المختبر وينفذ التجارب ويشوف النظريات. لكن التقدم والنقاط والجواهر والشهادات والكورسات محتاجة حساب مسجل عشان تتحفظ. عشان كده الأفضل تعمل حساب من الأول وما يضيعش شغلك.",
    en:"A guest can browse the laboratory, run experiments and read theories. But progress, points, gems, certificates and courses need a registered account to be saved. So it is better to create an account from the start and not lose your work."});
  add({topic:"عن أوربيتا",keys:["عن أوربيتا","صفحة عن الموقع","about orbita","about the platform"],scr:"scr-info",label:L("افتح عن أوربيتا","Open About Orbita"),
    ar:"صفحة عن أوربيتا بتعرفك بالمنصة: إيه هي، ولمين، وازاي المختبر والكورسات وأوربي بيشتغلوا مع بعض. مكانها من زر عن الموقع في صفحة تسجيل الدخول، عشان اللي لسه ما سجلش يعرف هو داخل على إيه.",
    en:"The About Orbita page introduces the platform: what it is, who it is for, and how the laboratory, courses and Orbi work together. It opens from the About button on the sign-in page, so a newcomer knows what they are entering."});
  add({topic:"لوحة تحكم المالك",keys:["لوحة تحكم المالك","لوحة المالك","owner dashboard","owner panel"],scr:"scr-owner",label:L("افتح لوحة المالك","Open the owner panel"),
    ar:"لوحة المالك هي مركز إدارة المنصة: الإحصائيات، وحسابات الجلسة وأدوار المعلمين، وهدايا المالك، وطلبات التجارب ورسائل الترقية، وتقييمات المستخدمين، وإظهار وإخفاء التجارب، وإعلان الرئيسية، والإشراف والمستخدمين، وتصفير تقدم الجلسة.",
    en:"The owner panel is the platform management centre: statistics, session accounts and teacher roles, owner gifts, experiment requests and promotion messages, user feedback, showing and hiding experiments, the home announcement, moderation and users, and resetting session progress."});
  add({topic:"إحصائيات المالك",keys:["إحصائيات المالك","إحصائيات المنصة","owner statistics","platform statistics"],scr:"scr-owner-stats",label:L("افتح الإحصائيات","Open statistics"),
    ar:"صفحة الإحصائيات في لوحة المالك بتجمع أرقام المنصة: المستخدمين والمحاولات والتجارب المنجزة ونشاط المنصة، عشان تتابع نموها من مكان واحد.",
    en:"The Statistics page in the owner panel gathers the platform numbers: users, attempts, completed experiments and platform activity, so you can follow its growth from one place."});
  add({topic:"حسابات الجلسة وأدوار المعلمين",keys:["حسابات هذه الجلسة","منح دور معلم","session accounts","grant teacher role"],scr:"scr-owner-accounts",label:L("افتح حسابات الجلسة","Open session accounts"),
    ar:"من حسابات هذه الجلسة بتمنح أي حساب دور معلم أو ترجعه طالبًا تاني. الدور بيفتح للمعلم مساحة المعلم وإنشاء الكورسات وإدارتها.",
    en:"From session accounts you grant any account the teacher role or return it to student. The role opens the Teacher Space, course creation and course management for that teacher."});
  add({topic:"هدايا المالك للمستخدمين",keys:["هدايا من المالك","منح إطار","owner gifts","grant a frame"],scr:"scr-owner-gifts",label:L("افتح هدايا المالك","Open owner gifts"),
    ar:"من هدايا المالك بتبعت جواهر أو إطار صورة لأي مستخدم مسجل، وبتوصله على حسابه على طول. دي هدايا من الإدارة، غير إهداء الحزم بين الأصدقاء من المتجر.",
    en:"From owner gifts you send gems or a picture frame to any registered user, and it lands on their account right away. These are gifts from the administration, different from gifting bundles between friends in the store."});
  add({topic:"طلبات التجارب من المعلمين",keys:["طلبات التجارب","طلب تجربة جديدة","experiment requests","new experiment request"],scr:"scr-owner-requests",label:L("افتح طلبات التجارب","Open experiment requests"),
    ar:"طلبات التجارب هي طلبات تجارب جديدة وصلتك من المعلمين من مساحة المعلم، بتقراها من هنا وتقرر تنفيذها في المختبر.",
    en:"Experiment requests are requests for new experiments sent by teachers from the Teacher Space; you read them here and decide on building them in the laboratory."});
  add({topic:"رسائل الترقية للمالك",keys:["رسائل الترقية","طلبات الترقية","promotion messages","promotion requests"],scr:"scr-owner-promo",label:L("افتح رسائل الترقية","Open promotion messages"),
    ar:"رسائل الترقية هي طلبات الطلاب اللي عايزين يبقوا معلمين أو حسابات منظمات، بتراجعها من هنا وتوافق أو ترفض، والرد بيوصل لصاحب الطلب في مساحة المعلم.",
    en:"Promotion messages are requests from students who want to become teachers or organization accounts; you review them here and approve or decline, and the reply reaches the requester in the Teacher Space."});
  add({topic:"تقييمات المستخدمين عند المالك",keys:["تقييمات وآراء المستخدمين","تقييمات المستخدمين","user feedback","user ratings"],scr:"scr-owner-feedback",label:L("افتح تقييمات المستخدمين","Open user feedback"),
    ar:"هنا كل التقييمات الواردة من قسم قيّمنا في الإعدادات، الأحدث أولًا: النجوم والرأي العام وإيه اللي يتصلح وإيه اللي يتضاف، عشان تطوير المنصة يبقى من كلام مستخدميها.",
    en:"Here are all ratings sent from the Rate Us section in settings, newest first: the stars, the general opinion, what to fix and what to add, so the platform improves from its users' own words."});
  add({topic:"إظهار وإخفاء التجارب",keys:["إخفاء التجارب عن الطلاب","إظهار التجارب","hide experiments","show experiments"],scr:"scr-owner-exps",label:L("افتح إظهار التجارب","Open experiment visibility"),
    ar:"من هنا بتظهر أو تخفي أي تجربة عن الطلاب: المخفية بتختفي من قوائم الطلاب وبتبقى ظاهرة لك إنت بس، لحد ما ترجع تظهرها وقت ما تجهز.",
    en:"From here you show or hide any experiment from students: a hidden one disappears from student lists and stays visible to you only, until you show it again when it is ready."});
  add({topic:"إعلان الرئيسية",keys:["إعلان الرئيسية","نشر الإعلان","home announcement","publish announcement"],scr:"scr-owner-ann",label:L("افتح إعلان الرئيسية","Open the home announcement"),
    ar:"إعلان الرئيسية رسالة بتظهر في أعلى الصفحة الرئيسية لكل المستخدمين: اكتبه وانشره، وسيبه فاضي واحفظ عشان يختفي. مناسب للتنبيهات والمسابقات والأخبار السريعة.",
    en:"The home announcement is a message shown at the top of the Home page for all users: write it and publish, or leave it empty and save to hide it. It suits notices, contests and quick news."});
  add({topic:"الإشراف وبلاغات الإساءة",keys:["بلاغات الإساءة","صفحة الإشراف","moderation reports","abuse reports"],scr:"scr-owner-mod",label:L("افتح الإشراف","Open moderation"),
    ar:"صفحة الإشراف فيها بلاغات إساءة مؤكدة من الشات، الأحدث أولًا، بالنص الأصلي وصاحبه، عشان تراجعها وتاخد قرارك، والحظر نفسه من صفحة المستخدمين.",
    en:"The Moderation page holds confirmed abuse reports from the chat, newest first, with the original text and its author, so you can review them and decide; banning itself is done from the Users page."});
  add({topic:"المستخدمون والحظر",keys:["حظر مستخدم","فك الحظر","كل المستخدمين","ban a user","unban","all users"],scr:"scr-owner-users",label:L("افتح المستخدمين","Open users"),
    ar:"صفحة المستخدمين فيها كل الحسابات المسجلة، ومنها الحظر وفك الحظر. المحظور ما يقدرش يدخل بحسابه لحد ما تفك حظره من نفس المكان.",
    en:"The Users page lists all registered accounts, and banning and unbanning are done from it. A banned user cannot sign in with their account until you unban them from the same place."});
  add({topic:"تصفير تقدم الجلسة",keys:["تصفير تقدم الجلسة","تصفير التقدم","reset session progress","reset progress"],scr:"scr-owner-reset",label:L("افتح تصفير التقدم","Open reset progress"),
    ar:"تصفير تقدم الجلسة بيرجع نقاط الخبرة والتقدم الحالي في الجلسة دي للصفر، وبيتحفظ التصفير في حسابك الحالي. استخدمه لما تحب تبدأ تجربة المنصة من أول وجديد كطالب جديد.",
    en:"Resetting session progress returns the XP and current progress of this session to zero, and the reset is saved in your current account. Use it when you want to experience the platform from the start as a new student."});

  add({topic:"الميكرومتر بيقيس إيه",keys:["الميكرومتر بيقيس ايه","what does the micrometer measure"],scr:"scr-instruments",label:L("افتح الأدوات","Open the instruments"),
    ar:"الميكرومتر بيقيس الأطوال الصغيرة جدًا بدقة عالية، زي قطر سلك أو سمك صفيحة. أصغر تدريج ليه ٠٫٠١ مم، فبيقرأ لحد جزء من مية من الملليمتر. القراءة: تدريج الساق الثابت زائد تدريج الأسطوانة الدوارة، واقفل الفكين على الجسم بالسقاطة من غير ما تضغط زيادة.",
    en:"The micrometer measures very small lengths with high accuracy, such as a wire diameter or a sheet thickness. Its least count is 0.01 mm, so it reads to a hundredth of a millimetre. The reading is the fixed sleeve scale plus the rotating thimble scale, and you close the jaws on the object with the ratchet without over-tightening."});
  add({topic:"الفرجار بيقيس إيه",keys:["الفرجار بيقيس ايه","what does the vernier caliper measure"],scr:"scr-instruments",label:L("افتح الأدوات","Open the instruments"),
    ar:"الفرجار الفيرنيري بيقيس الأطوال الخارجية والداخلية والعمق، زي طول جسم أو قطر أنبوبة من جوه. أصغر تدريج ليه ٠٫٠٥ مم بورنية من ٢٠ تدريج. القراءة: تدريج المسطرة الرئيسي قبل صفر الورنية، زائد رقم خط الورنية المنطبق مضروب في أصغر تدريج.",
    en:"The vernier caliper measures external and internal lengths and depth, such as the length of an object or the inside diameter of a tube. Its least count is 0.05 mm with a 20-division vernier. The reading is the main scale before the vernier zero, plus the coinciding vernier line number times the least count."});
  return H;
}

/* ---------- answer composition ---------- */
/* clip NEVER cuts mid-word: it prefers the last sentence end inside
   the window (sentence punctuation followed by a space or the end of
   the window, so a decimal point inside a number never counts), then
   the last word boundary; the hard cut survives only as a last resort
   for a single unbroken token longer than the whole window. */
function clip(s,n){
  s=String(s||"");
  if(s.length<=n)return s;
  var win=s.slice(0,n+1),floor=Math.floor(n*0.45),si=-1;
  for(var i=win.length-1;i>floor;i--){
    var c=win.charAt(i);
    if((c==="."||c==="؟"||c==="?"||c==="!"||c==="؛"||c===":")&&(i===win.length-1||/\s/.test(win.charAt(i+1)))){si=i;break;}
  }
  if(si>0)return win.slice(0,si+1).trim();
  var wi=win.lastIndexOf(" ");
  if(wi>Math.floor(n*0.5))return win.slice(0,wi).trim()+"...";
  return win.slice(0,n).trim()+"...";
}
/* clipDefs trims a symbols/definitions paragraph ONLY at a complete
   definition boundary, never inside a definition: the paragraph is a
   chain of definitions (Arabic: one comma-joined sentence whose next
   definition opens with «، و» + a symbol; English: semicolon-joined),
   so the generic length clip lands inside a definition and the list
   arrives incomplete. Boundaries recognised: a sentence end, a
   semicolon, and an Arabic comma that opens a new symbol definition.
   When no clean boundary fits inside the window, the paragraph is
   delivered COMPLETE instead — a definition is never cut. */
function clipDefs(s,n){
  s=String(s||"");
  if(s.length<=n)return s;
  var bounds=[];
  for(var i=0;i<s.length;i++){
    var c=s.charAt(i);
    if((c==="."||c==="؟"||c==="?"||c==="!"||c===";"||c==="؛")&&(i+1>=s.length||/\s/.test(s.charAt(i+1))))bounds.push(i+1);
    else if(c==="،"){
      var j=i+1;while(j<s.length&&s.charAt(j)===" ")j++;
      if(s.charAt(j)==="و")j++;
      var t="";while(j<s.length&&!/\s/.test(s.charAt(j))&&s.charAt(j)!=="،"){t+=s.charAt(j);j++;}
      if(t&&(t.length===1||/[0-9\u0370-\u03FF]/.test(t)||/^[A-Z]{2,3}$/.test(t)))bounds.push(i);
    }
  }
  var best=-1;
  for(var k=0;k<bounds.length;k++){if(bounds[k]<=n&&bounds[k]>best)best=bounds[k];}
  if(best>Math.floor(n*0.35)){
    var out=s.slice(0,best).trim().replace(/[;؛،]$/,"");
    if(!/[.؟?!]$/.test(out))out+=".";
    return out;
  }
  return s;
}
function stepsOf(e,langSteps){
  var ins=insParts(e.n);
  if(ins&&ins.steps&&ins.steps.length)return ins.steps;
  return null;
}
function composeExp(e,iv){
  var detailed=CFG.detail==="detailed";
  var goal=expGoal(e),th=theoryOf(e.n),law=lawOf(e.n),ins=insParts(e.n);
  var steps=stepsOf(e);
  var title=expTitle(e);
  var parts=[];
  if(iv.steps){
    parts.push("**"+L("خطوات تنفيذ ","Execution steps for ")+title+"**");
    if(steps){
      var take=steps.slice(0,detailed?7:5);
      take.forEach(function(s,i){parts.push(num(i+1)+". "+s);});
      if(steps.length>take.length)parts.push(L("وباقي الخطوات هتلاقيها كاملة جوه التجربة.","The remaining steps are all inside the experiment."));
    }else if(ins&&ins.moves){parts.push(clip(ins.moves,detailed?700:420));}
    else{parts.push(L("الهدف: ","The aim: ")+goal);}
    if(ins&&ins.extract)parts.push(L("الاستخراج: ","Extraction: ")+clip(ins.extract,detailed?460:300));
  }else if(iv.theory||iv.thlink){
    parts.push("**"+L("نظرية ","The theory of ")+title+"**");
    if(th&&th.s)parts.push(L("الفكرة: ","The idea: ")+th.s);
    /* the idea paragraph of a theory answer is delivered COMPLETE,
       never clipped: a learner who asked for the theory gets the
       whole idea text of this experiment, in either language, so its
       last sentence always arrives whole. (A length clip here once
       cut the paragraph down — and in plainer builds cut it inside a
       word — which is exactly the truncation this branch must never
       reintroduce; the law and the file link below complete the
       bundle.) */
    if(law)parts.push(L("القانون الأساسي: ","The key law: ")+law.law);
    /* the symbols paragraph rides COMPLETE here too, under the same
       never-cut-a-definition rule as the law answer (composeLawAnswer):
       a length clip on this chain of definitions lands inside one */
    if(detailed&&th&&th.d){parts.push("**"+L("رموز القانون","Law symbols")+"**");parts.push(th.d);}
    if(!th&&!law)parts.push(L("الهدف: ","The aim: ")+goal);
    /* theory delivery: the complete theory file of this experiment,
       as the registry's own URL for the current language, printed in
       the answer text itself as a tappable link — never invented,
       and absent only when the registry holds no file for it */
    var tl=theoryLinkFor(e.n);
    if(tl)parts.push(L("ملف النظرية الكامل (PDF): ","The complete theory file (PDF): ")+tl);
    else if(iv.thlink)parts.push(L("التجربة دي نظريتها الكاملة مكتوبة جوه التطبيق نفسه (لسه ملهاش ملف PDF مسجل): افتحها من زرار «افتح نظرية التجربة» اللي تحت.","This experiment's full theory is written inside the app itself (no PDF file is registered for it yet): open it from the \"Open the experiment theory\" button below."));
  }else if(CFG.style==="steps"){
    parts.push("**"+title+"**");
    parts.push(L("١. **الهدف:** ","1. **The aim:** ")+goal);
    if(th&&th.s)parts.push(L("٢. **الفكرة:** ","2. **The idea:** ")+clip(th.s,detailed?480:260));
    if(steps)parts.push(L("٣. **أهم خطوات التنفيذ:** ","3. **The key steps:** ")+steps.slice(0,detailed?4:3).join(" "));
    else if(e.theory&&e.theory.length)parts.push(L("٣. **مواضيع النظرية:** ","3. **Theory topics:** ")+e.theory.slice(0,4).join(L("، "," , ")));
    if(ins&&ins.extract)parts.push(L("٤. **الاستخراج:** ","4. **Extraction:** ")+clip(ins.extract,detailed?380:260));
  }else{
    parts.push("**"+title+"**");
    parts.push(L("الهدف: ","The aim: ")+goal);
    if(th&&th.s)parts.push(L("الفكرة: ","The idea: ")+clip(th.s,detailed?420:240));
    if(steps){parts.push("**"+L("أهم خطوات التنفيذ","The key execution steps")+"**");
      steps.slice(0,3).forEach(function(st,i){parts.push(num(i+1)+". "+st);});}
    if(ins&&ins.extract)parts.push(L("الاستخراج: ","Extraction: ")+clip(ins.extract,300));
  }
  var res={text:parts.join("\n"),
    source:L("المصدر: تجربة "+num(e.n)+"، نظريتها وتعليماتها","Source: Experiment "+num(e.n)+", its theory and instructions"),
    actions:expActions(e.n),sugg:expSugg(e,iv),state:"talking"};
  if(iv.theory||iv.thlink){res.rich=true;if(law){res.state="explaining";res.law=law;res.exp=e;}}
  return res;
}
function composeIns(hit,iv){
  var sh=hit.sh,detailed=CFG.detail==="detailed";
  var nm=pickLang(sh.name);
  var parts=[];
  parts.push("**"+nm+"**");
  if(sh.qty)parts.push("- "+L("بتقيس: ","Measures: ")+pickLang(sh.qty));
  if(sh.unit)parts.push("- "+L("الوحدة: ","Unit: ")+pickLang(sh.unit));
  if(sh.lc)parts.push("- "+L("أصغر تدريج: ","Least count: ")+pickLang(sh.lc));
  if(sh.range)parts.push("- "+L("المدى: ","Range: ")+pickLang(sh.range));
  if(sh.works){parts.push("**"+L("ازاي بتشتغل","How it works")+"**");
    parts.push(clip(pickLang(sh.works),(detailed||iv.steps)?560:300));}
  if(sh.steps){
    var st=isEn()?(sh.steps.en||sh.steps.ar||[]):(sh.steps.ar||sh.steps.en||[]);
    if(st.length){
      parts.push(L("خطوات القراءة:","Reading steps:"));
      st.slice(0,(detailed||iv.steps)?4:3).forEach(function(s,i){parts.push(num(i+1)+". "+s);});
    }
  }
  return {text:parts.join("\n"),
    source:L("المصدر: بطاقة بيانات "+nm,"Source: the "+nm+" data sheet"),
    actions:insActions(hit.key),state:"talking"};
}
function composeHelp(h){
  ORBI_LAST.feat=h.scr;
  var body=isEn()?h.en:h.ar;
  var head=isEn()?String(h.label||"").replace(/^Open /,""):h.topic;
  var sents=[];
  try{sents=splitSents(body);}catch(e){sents=[];}
  var parts=["**"+head+"**"];
  if(sents.length>=2)sents.forEach(function(sn){parts.push("- "+sn);});
  else parts.push(body);
  var sugg=[];
  try{sugg=chipSetFor(h.scr).slice(0,3);}catch(e){sugg=[];}
  return {text:parts.join("\n"),
    source:L("المصدر: دليل المنصة","Source: platform guide"),
    actions:[screenAction(h.label,h.scr)],sugg:sugg,state:"talking"};
}

/* ---------- instructions knowledge layer ----------
   Built once and cached, following the same one-time index pattern as
   the platform index above. For every experiment it holds, in both
   languages: the full instructions (aim, the idea in brief, the
   numbered steps, how the result is extracted, watch out; the earlier
   descriptors carry works and moves instead of idea, extract and
   watch, and their aim is the catalogue goal), plus the practical
   work of the bench: the instruments the experiment uses and what
   each one measures, the stated values the bench shows when the
   descriptor declares them, and the honesty gates, meaning the
   sentences in the experiment's own instructions that state when a
   reading is refused or discarded and why. Questions about any of
   this are platform questions: this layer answers them locally from
   the shipped content and they never reach the brain. */
var INSKB=null;
var TITLE_GENERIC={"تجربه":1,"معمل":1,"مختبر":1,"experiment":1,"experiments":1,"lab":1,"exp":1,"مقياس":1,"ادوات":1,"اداه":1,"جهاز":1,"the":1,"of":1,"a":1,"an":1,"in":1,"on":1,"for":1,"and":1,"منصه":1,"موقع":1,"تطبيق":1,"platform":1,"site":1,"app":1,"website":1};
function titleVariants(w){
  var out=[],v=stripAl(w);
  if(v.length>=2)out.push(v);
  if(w.length>5&&w.indexOf("و")===0){
    var v2=stripAl(w.slice(1));
    if(v2.length>=2&&v2!==v)out.push(v2);
  }
  /* the feminine plural ending ات is a spelling variant of the same
     word, not a different one: الإلكترونات in a title and الإلكترون
     in a question are one identity token */
  if(v.length>=6&&/ات$/.test(v)){
    var v3=v.slice(0,v.length-2);
    if(v3.length>=3&&out.indexOf(v3)<0)out.push(v3);
  }
  /* preposition clitics fused to the article (لل/بال/كال/فال) are
     spelling variants too: للإلكترون in a question is الإلكترون.
     After ل the article's alif is dropped in writing (للإلكترون is
     ل + ال + إلكترون written with two letters fused), so لل sheds
     two letters while بال/كال/فال shed one plus the article */
  if(w.length>5&&/^(لل|بال|كال|فال)/.test(w)){
    var v4=(w.indexOf("لل")===0)?w.slice(2):stripAl(w.slice(1));
    if(v4.length>=3&&out.indexOf(v4)<0)out.push(v4);
  }
  return out;
}
function rawTitleToks(s){
  var out=[],seen={};
  norm(s).split(" ").forEach(function(w){
    titleVariants(w).forEach(function(v){
      if(v.length<3||TITLE_GENERIC[v]||seen[v])return;
      seen[v]=1;out.push(v);
    });
  });
  return out;
}
function editDist1(a,b){
  if(a===b)return true;
  var la=a.length,lb=b.length;
  if(Math.abs(la-lb)>1)return false;
  var i=0,j=0,diff=0;
  while(i<la&&j<lb){
    if(a.charAt(i)===b.charAt(j)){i++;j++;continue;}
    diff++;if(diff>1)return false;
    if(la>lb)i++;else if(lb>la)j++;else{i++;j++;}
  }
  if(i<la||j<lb)diff++;
  return diff<=1;
}
function pickL(o,lang){
  if(o==null)return "";
  if(typeof o==="string")return o;
  return (lang==="en"?(o.en||o.ar):(o.ar||o.en))||"";
}
function insPartsLang(n,lang){
  try{
    if(typeof LAB_DEFS==="undefined"||!LAB_DEFS[n]||!LAB_DEFS[n].instructions)return null;
    var ins=LAB_DEFS[n].instructions;
    return (lang==="en"?(ins.en||ins.ar):(ins.ar||ins.en))||null;
  }catch(e){return null;}
}
function splitSents(t){
  var s=String(t||"").replace(/\s+/g," ").trim(),out=[],m,re=/[^.!?؟]+[.!?؟]*/g;
  while((m=re.exec(s))){var v=m[0].trim();if(v.length>2)out.push(v);}
  return out;
}
var GATE_RE_AR=/يرفض|ترفض|مرفوض|تستبعد|يستبعد|مستبعد|لا يقبل|غير مقبول|لا يمكن تسجيل|لا يسجل|يمسح|تمسح|تلغي|يلغي|لا تسجل الا|لا تحتسب|لا يبدا|لا تبدا/;
var GATE_RE_EN=/refus|reject|exclud|discard|not record|not be recorded|cannot record|clears|cleared|erased|not accepted|invalid|record only|only record/i;
function gateSents(p,lang){
  if(!p)return [];
  var out=[],seen={};
  function hit(s){var k=norm(s);return lang==="en"?GATE_RE_EN.test(s):GATE_RE_AR.test(k);}
  function scan(t){splitSents(t).forEach(function(s){var k=norm(s);if(hit(s)&&!seen[k]){seen[k]=1;out.push(s);}});}
  scan(p.watch);scan(p.moves);scan(p.extract);
  (p.steps||[]).forEach(function(s){var k=norm(s);if(hit(s)&&!seen[k]){seen[k]=1;out.push(s);}});
  return out.slice(0,4);
}
function buildInsKB(){
  if(INSKB)return INSKB;
  INSKB={byN:{},list:[]};
  if(typeof CATALOG==="undefined")return INSKB;
  /* distinctive tokens of every instrument sheet name: a token that
     appears in the names of at most three sheets can identify its
     instrument inside an experiment's own text */
  var sheetList=[];
  try{
    if(typeof INSTRUMENT_SHEETS!=="undefined"&&typeof INSTRUMENT_ORDER!=="undefined"){
      var df={};
      INSTRUMENT_ORDER.forEach(function(key){
        var sh=INSTRUMENT_SHEETS[key];if(!sh||!sh.name)return;
        var tk={};
        toks(pickL(sh.name,"ar")+" "+pickL(sh.name,"en")).forEach(function(t){tk[t]=1;});
        Object.keys(tk).forEach(function(t){df[t]=(df[t]||0)+1;});
        sheetList.push({key:key,sh:sh,tk:tk});
      });
      sheetList.forEach(function(s){
        s.dist=Object.keys(s.tk).filter(function(t){return df[t]<=3&&t.length>=3;});
      });
    }
  }catch(e){sheetList=[];}
  CATALOG.forEach(function(e){
    var def=null;try{def=(typeof LAB_DEFS!=="undefined")?LAB_DEFS[e.n]:null;}catch(err){}
    if(!def||!def.instructions)return;
    var rec={e:e,parts:{},insts:[],params:[],graph:null,gates:{ar:[],en:[]}};
    ["ar","en"].forEach(function(lang){
      var p=insPartsLang(e.n,lang);if(!p)return;
      var goal=lang==="en"?(((typeof EN_G!=="undefined")&&EN_G[e.n])||e.goal):e.goal;
      rec.parts[lang]={
        aim:p.aim||goal||"",
        idea:p.idea||p.works||"",
        steps:p.steps||[],
        extract:p.extract||"",
        watch:p.watch||"",
        moves:p.moves||""
      };
      rec.gates[lang]=gateSents(p,lang);
    });
    if(!rec.parts.ar&&!rec.parts.en)return;
    /* the instruments of the bench: the academy stations and the
       descriptor list when the bench declares them, then every kit
       instrument the experiment's own instructions and goal name */
    var seenInst={};
    function addInst(key,nameAr,nameEn,qtyAr,qtyEn){
      var id=key||norm(nameEn||nameAr||"");
      if(!id||seenInst[id])return;seenInst[id]=1;
      rec.insts.push({key:key||null,nameAr:nameAr||"",nameEn:nameEn||"",qtyAr:qtyAr||"",qtyEn:qtyEn||""});
    }
    try{
      if(def.stations)def.stations.forEach(function(st){addInst(null,st.instAr,st.instEn,st.nameAr,st.nameEn);});
      if(def.instruments)def.instruments.forEach(function(key){
        var sh=(typeof INSTRUMENT_SHEETS!=="undefined")?INSTRUMENT_SHEETS[key]:null;
        if(sh)addInst(key,pickL(sh.name,"ar"),pickL(sh.name,"en"),pickL(sh.qty,"ar"),pickL(sh.qty,"en"));
      });
    }catch(err){}
    try{
      if(!def.instruments&&!def.stations){
      var cset={},ctext=(e.goal||"")+" "+(((typeof EN_G!=="undefined")&&EN_G[e.n])||"");
      ["ar","en"].forEach(function(lang){
        var p=insPartsLang(e.n,lang);if(!p)return;
        ctext+=" "+(p.aim||"")+" "+(p.idea||p.works||"")+" "+(p.moves||"")+" "+((p.steps||[]).join(" "))+" "+(p.extract||"")+" "+(p.watch||"");
      });
      norm(ctext).split(" ").forEach(function(w){if(w.length>=2)cset[stripAl(w)]=1;});
      sheetList.forEach(function(s){
        if(s.dist.some(function(t){return cset[t];}))addInst(s.key,pickL(s.sh.name,"ar"),pickL(s.sh.name,"en"),pickL(s.sh.qty,"ar"),pickL(s.sh.qty,"en"));
      });
      }
    }catch(err){}
    /* stated values the bench shows, when the descriptor declares them */
    try{
      if(def.params)def.params.forEach(function(p){rec.params.push({ar:p.ar||"",en:p.en||"",unit:p.unit||p.unitAr||"",min:p.min,max:p.max,def:p.def});});
      if(def.graph)rec.graph={extractAr:def.graph.extractAr||"",extractEn:def.graph.extractEn||"",unit:def.graph.extractUnit||"",accepted:def.graph.accepted,minDistinct:def.graph.minDistinct||null};
    }catch(err){}
    /* expected-values narrative of the theory itself (what readings
       and results to expect, in the theory's own words), and the
       station metadata of multi-station benches: both feed the
       contextual value answers of the live layer below */
    try{
      var thx=(typeof THEORY!=="undefined")?THEORY[e.n]:null,thxe=(typeof THEORY_EN!=="undefined")?THEORY_EN[e.n]:null;
      rec.expAr=(thx&&thx.exp)||"";rec.expEn=(thxe&&thxe.exp)||rec.expAr||"";
    }catch(err){}
    try{
      if(def.kind==="stations"&&def.stations)rec.stations=def.stations.map(function(sd){return {nameAr:sd.nameAr||"",nameEn:sd.nameEn||"",instAr:sd.instAr||"",instEn:sd.instEn||"",unit:sd.unit||"",unitAr:sd.unitAr||"",lc:sd.lc||"",reads:sd.reads||1};});
    }catch(err){}
    rec.titleRaw={};
    rawTitleToks(e.t+" "+(((typeof EN_T!=="undefined")&&EN_T[e.n])||"")).forEach(function(t){rec.titleRaw[t]=1;});
    rec.titleArN=norm(e.t);
    rec.titleEnN=norm(((typeof EN_T!=="undefined")&&EN_T[e.n])||"");
    INSKB.byN[e.n]=rec;INSKB.list.push(rec);
  });
  /* distinctive content tokens of each experiment's aim, idea and
     catalogue goal in both languages: a token that appears in that
     corpus of at most three experiments can identify its experiment
     when a question names the subject but not the exact title, and
     so can a distinctive adjacent word pair of the same corpus */
  var cdf={},bdf={};
  var CONTENT_GENERIC={"ادوات":1,"اداه":1,"instruments":1,"instrument":1,"خطوات":1,"steps":1,"نتيجه":1,"result":1,"هدف":1,"aim":1,"قراءه":1,"reading":1,"تجربه":1,"experiment":1,"منصه":1,"موقع":1,"تطبيق":1,"platform":1,"site":1,"app":1,"website":1};
  INSKB.list.forEach(function(rec){
    var seen={},bseen={};
    ["ar","en"].forEach(function(lang){
      var P=rec.parts[lang];if(!P)return;
      var goal=lang==="en"?(((typeof EN_G!=="undefined")&&EN_G[rec.e.n])||""):rec.e.goal;
      var corpus=P.aim+" "+P.idea+" "+(goal||"");
      toks(corpus).forEach(function(t){if(t.length>=4&&!CONTENT_GENERIC[t])seen[t]=1;});
      var seq=norm(corpus).split(" ").map(function(w){return stripAl(w);}).filter(function(w){return w.length>=2;});
      for(var i=0;i+1<seq.length;i++){
        if(seq[i].length>=3&&seq[i+1].length>=3)bseen[seq[i]+" "+seq[i+1]]=1;
      }
    });
    rec._ctoks=Object.keys(seen);rec._bigrams=Object.keys(bseen);
    rec._ctoks.forEach(function(t){cdf[t]=(cdf[t]||0)+1;});
    rec._bigrams.forEach(function(t){bdf[t]=(bdf[t]||0)+1;});
  });
  INSKB.list.forEach(function(rec){
    rec.contentDist={};
    rec._ctoks.forEach(function(t){if(cdf[t]<=3)rec.contentDist[t]=1;});
    delete rec._ctoks;
    rec.bigramDist={};
    rec._bigrams.forEach(function(t){if(bdf[t]<=2)rec.bigramDist[t]=1;});
    delete rec._bigrams;
  });
  return INSKB;
}
function titleScore(rec,qRaw,q,fuzzy,tdf){
  var s=0,usedQ={};
  if(rec.titleArN&&rec.titleArN.length>=6&&q.indexOf(rec.titleArN)>=0)s+=40;
  if(rec.titleEnN&&rec.titleEnN.length>=6&&q.indexOf(rec.titleEnN)>=0)s+=40;
  Object.keys(rec.titleRaw).forEach(function(t){
    if(qRaw[t]&&!usedQ[t]){
      usedQ[t]=1;
      /* a title token that belongs to one title only is far stronger
         identity evidence than a token shared by many titles */
      var bonus=0;
      if(tdf){var f=tdf[t]||0;if(f===1)bonus=10;else if(f<=3)bonus=4;}
      s+=10+bonus;
    }
  });
  if(fuzzy){
    Object.keys(rec.titleRaw).forEach(function(t){
      if(qRaw[t]||t.length<5)return;
      for(var u in qRaw){
        if(!usedQ[u]&&u.length>=5&&editDist1(t,u)){usedQ[u]=1;s+=10;break;}
      }
    });
  }
  return s;
}
function bestTitle(kb,qRaw,q,fuzzy){
  var tdf={};
  kb.list.forEach(function(r){Object.keys(r.titleRaw).forEach(function(t){tdf[t]=(tdf[t]||0)+1;});});
  /* a question token that is a title token of exactly ONE experiment
     is decisive evidence for that experiment: no other experiment
     may win the title path while ignoring it */
  var uniqHit={},anyUniq=false;
  Object.keys(qRaw).forEach(function(t){
    if(tdf[t]===1){
      kb.list.forEach(function(r){if(r.titleRaw[t]){uniqHit[r.e.n]=1;anyUniq=true;}});
    }
  });
  var best=null,bestScore=0,second=0;
  kb.list.forEach(function(rec){
    if(anyUniq&&!uniqHit[rec.e.n])return;
    var s=titleScore(rec,qRaw,q,fuzzy,tdf);
    if(s>bestScore){second=bestScore;bestScore=s;best=rec;}
    else if(s>second)second=s;
  });
  if(!best||!(bestScore>=40||(bestScore>=10&&bestScore>second)))return null;
  /* rare-token veto: if the question carries a rare title token
     (a title token of at most two experiments) that belongs to a
     DIFFERENT experiment and the winner does not hold it, the
     winner is answering past the question's own subject: the title
     path yields and deeper, gated paths decide instead */
  {
    var veto=false;
    Object.keys(qRaw).forEach(function(t){
      if(veto)return;
      var f=tdf[t]||0;
      if(f>=1&&f<=2&&!best.titleRaw[t]){
        kb.list.forEach(function(r){if(r!==best&&r.titleRaw[t])veto=true;});
      }
    });
    if(veto)return null;
  }
  return best;
}
function identifyExp(q,qt,kb){
  var nm=q.match(/(?:تجربه|experiment|exp|رقم)\s*(\d{1,2})/);
  if(nm){var r0=kb.byN[parseInt(nm[1],10)];if(r0)return r0;}
  var qRaw={},qSeq=[];
  q.split(" ").forEach(function(w){
    titleVariants(w).forEach(function(v){if(!ORBI_GENERIC0[v])qRaw[v]=1;});
    var sv=stripAl(w);if(sv.length>=2&&!ORBI_GENERIC0[sv])qSeq.push(sv);
  });
  var qBigrams={};
  for(var bi=0;bi+1<qSeq.length;bi++){
    if(qSeq[bi].length>=3&&qSeq[bi+1].length>=3)qBigrams[qSeq[bi]+" "+qSeq[bi+1]]=1;
  }
  var byTitle=bestTitle(kb,qRaw,q,false);
  if(byTitle)return byTitle;
  /* deep content fields (the aim, idea and goal prose of the
     instructions layer) may only RANK experiments that already carry
     identity evidence; they never create an identification out of
     nothing. A candidate counts as identified when the question
     shares at least one weighted identity token with its identity
     card (title, goal, theory topics); generic words count for
     nothing, so a question with no identity evidence at all can
     never be handed an experiment by this path. */
  var idCand={};
  try{
    var ix=buildIndex();
    ix.exps.forEach(function(d){
      var hit=false;
      qt.forEach(function(t){if(!ORBI_GENERIC0[t]&&d.idW(t)>0)hit=true;});
      if(hit)idCand[d.e.n]=1;
    });
  }catch(e){idCand={};}
  var cBest=null,cBestScore=0,cSecond=0;
  kb.list.forEach(function(rec){
    if(!idCand[rec.e.n])return;
    var s=0;
    qt.forEach(function(t){if(!ORBI_GENERIC0[t]&&rec.contentDist&&rec.contentDist[t])s+=25;});
    Object.keys(qBigrams).forEach(function(bg){if(rec.bigramDist&&rec.bigramDist[bg])s+=30;});
    if(s>cBestScore){cSecond=cBestScore;cBestScore=s;cBest=rec;}
    else if(s>cSecond)cSecond=s;
  });
  /* scattered content evidence must be plural and unambiguous: one
     lone distinctive token (25) can be a filler word that happens to
     be rare in the corpus, so identification needs at least two
     distinctive tokens, or a distinctive token plus a distinctive
     adjacent word pair (50 or more), strictly ahead of the runner-up */
  if(cBest&&cBestScore>=50&&cBestScore>cSecond)return cBest;
  var byFuzzy=bestTitle(kb,qRaw,q,true);
  if(byFuzzy)return byFuzzy;
  /* the experiment on screen is only ever used when the question
     explicitly refers to it, or names its title; an ambiguous
     question never inherits the open experiment by default */
  if(ctxExp&&kb.byN[ctxExp]){
    var ctxRec=kb.byN[ctxExp];
    if(q.indexOf("التجربه دي")>=0||q.indexOf("التجربه الحاليه")>=0||q.indexOf("this experiment")>=0||titleScore(ctxRec,qRaw,q,false)>=10)return ctxRec;
  }
  return null;
}
function composeInsPart(rec,part,enQ,qt){
  var e=rec.e,detailed=CFG.detail==="detailed";
  var lang=enQ?"en":"ar";
  var P=rec.parts[lang]||rec.parts[enQ?"ar":"en"];
  if(!P)return null;
  var title=enQ?(((typeof EN_T!=="undefined")&&EN_T[e.n])||e.t):e.t;
  function ql(ar,en){return enQ?en:ar;}
  var parts=[];
  if(part==="steps"){
    if(!P.steps||!P.steps.length)return null;
    parts.push("**"+ql("خطوات تنفيذ ","Steps of ")+title+"**");
    P.steps.forEach(function(s,i){parts.push(num(i+1)+". "+s);});
  }else if(part==="aim"){
    if(!P.aim)return null;
    parts.push("**"+ql("هدف ","The aim of ")+title+"**");parts.push(P.aim);
  }else if(part==="idea"){
    if(!P.idea)return null;
    parts.push("**"+ql("فكرة ","The idea of ")+title+"**");parts.push(clip(P.idea,detailed?1100:640));
  }else if(part==="extract"){
    var ex=P.extract||"";
    if(!ex){
      var bits=[];
      if(rec.graph&&(rec.graph.extractAr||rec.graph.extractEn)){
        bits.push(ql("بتستخرج ","You extract ")+(enQ?rec.graph.extractEn:rec.graph.extractAr)+(rec.graph.unit?(" ("+rec.graph.unit+")"):"")+(rec.graph.accepted!=null?ql("، والقيمة المقبولة "," , and the accepted value is ")+num(rec.graph.accepted)+(rec.graph.unit?(" "+rec.graph.unit):""):""));
      }
      var kw=/استخرج|استخراج|رسم|ميل|extract|plot|slope|graph/i;
      var xs=(P.steps||[]).filter(function(s){return kw.test(s);});
      if(!xs.length&&(P.steps||[]).length)xs=[P.steps[P.steps.length-1]];
      xs.forEach(function(s){bits.push(s);});
      ex=bits.join(" ");
    }
    if(!ex)return null;
    parts.push("**"+ql("استخراج النتيجة في ","Extracting the result in ")+title+"**");parts.push(clip(ex,detailed?1150:720));
  }else if(part==="watch"){
    var w=P.watch||"";
    if(!w&&P.moves)w=clip(P.moves,detailed?950:600);
    if(!w)return null;
    parts.push("**"+ql("خلي بالك في ","Watch out in ")+title+"**");parts.push(w);
  }else if(part==="reject"){
    var g=rec.gates[lang]||[];
    if(g.length){
      parts.push("**"+ql("امتى القراءة بتترفض في ","When a reading is refused in ")+title+"**");
      g.slice(0,3).forEach(function(s){parts.push("- "+clip(s,340));});
    }else if(P.watch){
      parts.push(ql("التعليمات نفسها بتحذر إن الحالات دي بتضيع القراءة أو بتخليها تتستبعد في ","The instructions themselves warn that these cases spoil a reading or get it discarded in ")+title+": "+clip(P.watch,detailed?800:520));
    }else if(P.moves){
      var cs=splitSents(P.moves).filter(function(s){return /لا |يجب|احذر|انتبه|must|never|only|careful/i.test(s);}).slice(0,3);
      if(!cs.length)return null;
      parts.push(ql("من تعليمات تشغيل ","From the operating instructions of ")+title+ql("، دي الحالات اللي بتوقف التسجيل أو تبوظ القراءة:",", these are the cases that stop recording or spoil a reading:"));
      cs.forEach(function(s){parts.push(clip(s,320));});
    }else return null;
  }else if(part==="bench"){
    if(!rec.insts.length&&!rec.params.length&&!rec.graph)return null;
    var ordered=rec.insts.slice();
    var matched=ordered.filter(function(it){
      var set={};toks(it.qtyAr+" "+it.qtyEn+" "+it.nameAr+" "+it.nameEn).forEach(function(t){set[t]=1;});
      return qt.some(function(t){return set[t];});
    });
    if(matched.length)ordered=matched.concat(ordered.filter(function(it){return matched.indexOf(it)<0;}));
    if(ordered.length){
      parts.push("**"+ql("أدوات ","The instruments of ")+title+"**");
      ordered.slice(0,7).forEach(function(it){
        var nm2=enQ?(it.nameEn||it.nameAr):(it.nameAr||it.nameEn);
        var qy=enQ?(it.qtyEn||it.qtyAr):(it.qtyAr||it.qtyEn);
        parts.push("- **"+nm2+"**"+(qy?ql(": بتقيس ",": measures ")+qy:""));
      });
    }
    if(rec.params.length){
      var pl=rec.params.map(function(p){
        var seg=enQ?(p.en||p.ar):(p.ar||p.en);
        if(p.min!=null&&p.max!=null)seg+=ql(" من "," from ")+num(p.min)+ql(" إلى "," to ")+num(p.max);
        if(p.def!=null)seg+=ql("، والافتراضي "," , default ")+num(p.def);
        if(p.unit)seg+=" "+p.unit;
        return seg;
      });
      parts.push(ql("القيم المعلنة على المنصة: ","Stated values on the bench: ")+pl.join(ql("؛ ","; ")));
    }
    if(rec.graph&&(rec.graph.extractAr||rec.graph.extractEn)){
      var gl=ql("النتيجة المستخرجة: ","The extracted result: ")+(enQ?rec.graph.extractEn:rec.graph.extractAr);
      if(rec.graph.accepted!=null)gl+=ql("، قيمتها المقبولة "," , its accepted value is ")+num(rec.graph.accepted)+(rec.graph.unit?(" "+rec.graph.unit):"");
      parts.push(gl);
    }
    if(!parts.length)return null;
  }
  if(!parts.length)return null;
  return {text:parts.join("\n"),
    source:ql("المصدر: تجربة ","Source: Experiment ")+num(e.n)+ql("، تعليماتها وشغلها العملي"," , its instructions and practical work"),
    actions:expActions(e.n),sugg:insPartSugg(rec,part,enQ),state:"talking"};
}
/* conversation topic memory for follow-up questions ("اشرح أكتر",
   "والتانية؟"): the last experiment and instrument actually delivered
   with identity evidence, plus the runner-up experiment of the last
   scoring. A follow-up binds only to this memory; with no memory it
   falls through to the honest path like any unidentified question. */
var ORBI_LAST={exp:0,alt:0,ins:"",feat:""};
function answerIns(q,qt,iv,isEnQ){
  var part=null;
  var benchStrong=/بيقيس|تقيس|يقيس|instrument|measures|measuring|which tool|what tool/.test(q);
  if(iv.reject)part="reject";
  else if(iv.extract)part="extract";
  else if(iv.watch)part="watch";
  else if(iv.steps&&!benchStrong)part="steps";
  else if(iv.bench||iv.values)part="bench";
  else if(iv.steps)part="steps";
  else if(iv.idea)part="idea";
  else if(iv.aim)part="aim";
  if(!part)return null;
  var kb=buildInsKB();
  if(!kb.list.length)return null;
  var rec=identifyExp(q,qt,kb);
  if(!rec)return null;
  var res=composeInsPart(rec,part,isEnQ,qt);
  if(res)ORBI_LAST.exp=rec.e.n;
  return res;
}

/* ---------- live bench context layer ----------
   When a question is asked, Orbi first reads ONE uniform snapshot of
   the bench the learner is actually standing in, harvested only from
   the structure every bench shares: the experiment screen itself
   (#expTitle and curExp), the bench card (#expStage), its own status
   paragraph (the element whose id ends in "State", which every bench
   uses to state the current stage's task), the shared verdict line
   (.lab-hint, where every refusal and guidance message lands), the
   visible controls and their labels, the readings table (table rows
   inside the bench card), the extraction rows (.lab-extract), the
   active readings/graph tab, and the bench session object when one
   exists (phase key, station progress, finished flag). No bench code
   is touched and nothing is read while the learner plays: the
   harvest runs at question time only, costs a few DOM reads, and any
   missing piece simply leaves that field empty. The snapshot powers
   five contextual intents (where am I, what do I do now, why was
   that refused, is this value right / what should I get, what am I
   doing wrong), answered from the snapshot plus the instructions
   knowledge layer. Routing discipline is unchanged: a contextual
   intent binds ONLY to the bench the learner is inside, a question
   naming a different experiment falls back to the normal engine, and
   the foreign-topic guard runs before this layer, so live context
   can strengthen identification but never fabricate it. */
function ctxText(el){return el?String(el.textContent||"").replace(/\s+/g," ").trim():"";}
function harvestBench(){
  var snap=null;
  try{
    var scr=(typeof currentScreen!=="undefined")?currentScreen:"";
    var onExp=(scr==="scr-exp")||(scr==="scr-orbi"&&ctxScreen==="scr-exp");
    if(!onExp)return null;
    var n=null;
    try{if(typeof curExp!=="undefined"&&curExp)n=curExp.n;}catch(e){}
    if(!n)n=ctxExp;
    if(!n)return null;
    snap={n:n,inLab:false,view:null,phaseKey:"",stateText:"",stageText:"",hint:"",action:"",tab:"",
      controls:[],headers:[],rows:[],rowTotal:0,extract:[],gateLine:"",feedback:"",
      finished:false,doneBefore:false,station:null};
    try{snap.inLab=(typeof inLab!=="undefined")?!!inLab:false;}catch(e){}
    try{var gst=(typeof S!=="undefined")?S:null;if(gst&&gst.done&&typeof gst.done.has==="function")snap.doneBefore=!!gst.done.has(n);}catch(e){}
    var LS=null;
    try{LS=(typeof LAB_SESSION!=="undefined")?LAB_SESSION:null;}catch(e){}
    if(LS&&LS.exp&&LS.exp.n===n){
      snap.view=LS.view||null;
      snap.finished=!!LS.finished;
      if(LS.bench&&LS.bench.phase)snap.phaseKey=String(LS.bench.phase);
      if(Array.isArray(LS.rows)&&LS.rows.length)snap.rowTotal=Math.max(snap.rowTotal,LS.rows.length);
      if(LS.def&&LS.def.kind==="stations"&&LS.stations&&LS.stations.length){
        var si=LS.curStation||0,st=LS.stations[si];
        if(st){
          var dn=0,tot=0;
          LS.stations.forEach(function(x){tot+=x.targets.length;x.targets.forEach(function(t){if(t.reading!=null)dn++;});});
          snap.station={idx:si,total:LS.stations.length,
            name:isEn()?((st.def.nameEn||st.def.nameAr||"")):((st.def.nameAr||st.def.nameEn||"")),
            inst:isEn()?((st.def.instEn||st.def.instAr||"")):((st.def.instAr||st.def.instEn||"")),
            cur:(st.cur||0)+1,of:st.targets.length,readings:dn,readingsOf:tot};
          snap.rowTotal=Math.max(snap.rowTotal,dn);
        }
      }
    }
    var fb=document.getElementById("expFeedback");
    if(fb){var ft=ctxText(fb);if(ft){snap.feedback=ft.slice(0,320);}}
    if(!snap.inLab)return snap;
    var stageEl=document.getElementById("expStage");
    if(stageEl){
      var stEl=stageEl.querySelector("[id$='State']");
      if(stEl)snap.stateText=ctxText(stEl);
      if(!snap.stateText){var cn=stageEl.querySelector("#labClampNote");if(cn)snap.stateText=ctxText(cn);}
      var sh=stageEl.querySelector(".lab-sthead");
      if(sh)snap.stageText=ctxText(sh);
      var hints=stageEl.querySelectorAll(".lab-hint");
      for(var hi=hints.length-1;hi>=0;hi--){var ht=ctxText(hints[hi]);if(ht){snap.hint=ht;break;}}
      var ab=stageEl.querySelector("button.amber");
      if(ab)snap.action=ctxText(ab);
      var tb=stageEl.querySelector(".b15-tab.on");
      if(tb)snap.tab=ctxText(tb);
      var inps=stageEl.querySelectorAll("input,select,textarea");
      for(var ii=0;ii<inps.length&&snap.controls.length<10;ii++){
        var inp=inps[ii];
        if(!inp||inp.type==="file"||inp.type==="hidden")continue;
        var lbl="";
        if(inp.id){var lb=stageEl.querySelector("label[for='"+inp.id+"']");if(lb)lbl=ctxText(lb);}
        if(!lbl&&inp.closest){var f=inp.closest(".lab-field,label");if(f)lbl=ctxText(f);}
        if(!lbl)lbl=inp.getAttribute("placeholder")||"";
        lbl=lbl.replace(/[:：]\s*$/,"").slice(0,64);
        var c={label:lbl,value:(inp.type==="checkbox")?(inp.checked?"on":"off"):String(inp.value!=null?inp.value:"")};
        if(inp.type==="range"){c.min=inp.min;c.max=inp.max;}
        snap.controls.push(c);
      }
      var tbls=stageEl.querySelectorAll("table");
      for(var ti=0;ti<tbls.length;ti++){
        var ths=tbls[ti].querySelectorAll("thead th"),hd=[];
        for(var hj=0;hj<ths.length;hj++){var hv=ctxText(ths[hj]);if(hv)hd.push(hv);}
        var trs=tbls[ti].querySelectorAll("tbody tr"),rr=[];
        for(var rj=0;rj<trs.length;rj++){
          var cells=[],tds=trs[rj].querySelectorAll("td");
          for(var cj=0;cj<tds.length;cj++){var cv=ctxText(tds[cj]);if(cv&&cv!=="حذف"&&cv!=="Delete")cells.push(cv);}
          if(cells.length)rr.push(cells.join(" | "));
        }
        if(rr.length){snap.headers=hd;snap.rows=rr.slice(-8);snap.rowTotal=Math.max(snap.rowTotal,rr.length);}
      }
      var xr=stageEl.querySelectorAll(".lab-extract .lab-xrow");
      for(var xi=0;xi<xr.length&&snap.extract.length<6;xi++){
        var sp=xr[xi].querySelector("span"),bb=xr[xi].querySelector("b");
        if(sp&&bb)snap.extract.push(ctxText(sp)+": "+ctxText(bb));
      }
      var ps=stageEl.querySelectorAll("p");
      for(var gi=0;gi<ps.length;gi++){
        var gt=ctxText(ps[gi]);
        if(gt&&(gt.indexOf("بوابات الاستخراج")>=0||/extraction gate/i.test(gt))&&gt.length<700){snap.gateLine=gt;break;}
      }
    }
    if(!snap.stateText&&!snap.stageText){
      var mt=document.getElementById("msnTask"),mh=document.getElementById("msnHow");
      if(mt&&ctxText(mt))snap.stateText=ctxText(mt)+(mh&&ctxText(mh)?" — "+ctxText(mh):"");
      var ph=document.querySelector("#phaseBar .on");
      if(ph)snap.stageText=ctxText(ph);
    }
  }catch(e){return snap;}
  return snap;
}
function ctxRefuseLike(t){return /مرفوض|اترفض|رفض|لا يمكن|لا تسجل|لا يسجل|اوقف اولا|أوقف أولا|انتظر|لازم|يجب|حرر القفل|مقفل|refus|reject|must|wait|stop .* first|cannot|not yet|locked/i.test(t||"");}
function ctxNumbers(q,snap){
  var s=q.replace(/(?:تجربه|experiment|exp)\s*\d{1,2}/g," ");
  var m=s.match(/\d+(?:\.\d+)?/g);
  var out=m?m.map(function(x){return parseFloat(x);}):[];
  return out.filter(function(v){return isFinite(v);});
}
function answerContext(q,qt,iv,isEnQ){
  if(!iv.whereami&&!iv.nextstep&&!iv.steps&&!iv.reject&&!iv.valcheck&&!iv.wrongdiag)return null;
  var snap=harvestBench();
  if(!snap)return null;
  var wantWhere=!!iv.whereami;
  var wantNext=!!iv.nextstep||(iv.steps&&!/خطوات|steps/.test(q));
  var wantRej=!!iv.reject,wantVal=!!iv.valcheck,wantWrong=!!iv.wrongdiag;
  if(!wantWhere&&!wantNext&&!wantRej&&!wantVal&&!wantWrong)return null;
  if(!wantWhere){
    try{var kb0=buildInsKB();var rec0=identifyExp(q,qt,kb0);if(rec0&&rec0.e.n!==snap.n)return null;}catch(e){}
  }
  var e=null;
  try{if(typeof CATALOG!=="undefined")CATALOG.forEach(function(x){if(x.n===snap.n)e=x;});}catch(err){}
  if(!e)return null;
  var kb=buildInsKB(),rec=kb.byN[snap.n]||null;
  var lang=isEnQ?"en":"ar";
  var P=rec?(rec.parts[lang]||rec.parts[lang==="en"?"ar":"en"]):null;
  var title=isEnQ?(((typeof EN_T!=="undefined")&&EN_T[e.n])||e.t):e.t;
  function ql(ar,en){return isEnQ?en:ar;}
  var src=ql("المصدر: حالتك الحية في تجربة "+num(snap.n)+" دلوقتي وتعليماتها","Source: your live state in experiment "+num(snap.n)+" right now, and its instructions");
  function done(res){res.source=src;res.actions=expActions(e.n);res.state="talking";return res;}
  function stageLine(){
    if(snap.station)return ql("محطة ","Station ")+num(snap.station.idx+1)+ql(" من "," of ")+num(snap.station.total)+ql(": ","")+snap.station.name+(snap.station.inst?ql(" — الأداة: "," — instrument: ")+snap.station.inst:"")+ql("، القياس "," , measurement ")+num(snap.station.cur)+ql(" من "," of ")+num(snap.station.of)+ql(" في المحطة دي."," at this station.");
    if(snap.stageText)return snap.stageText;
    return "";
  }
  function progressLine(){
    var bits=[];
    if(snap.rowTotal>0)bits.push(ql("سجلت ","You have recorded ")+num(snap.rowTotal)+ql(" قراءة/صف لحد دلوقتي."," readings/rows so far."));
    else if(snap.inLab&&snap.view!=="instr")bits.push(ql("لسه مسجلتش أي قراءة في الجدول.","You have not recorded any reading in the table yet."));
    if(snap.rows.length)bits.push(ql("آخر صف في جدولك: ","Your last table row: ")+snap.rows[snap.rows.length-1]);
    if(snap.gateLine)bits.push(clip(snap.gateLine,300));
    if(snap.extract.length)bits.push(ql("الاستخراج بيقول: ","The extraction says: ")+snap.extract.slice(0,3).join(ql("؛ ","; ")));
    return bits.join(" ");
  }
  function controlsLine(max){
    var cs=snap.controls.filter(function(c){return c.label||c.value!=="";}).slice(0,max||4);
    if(!cs.length)return "";
    return ql("القيم اللي على المنصة دلوقتي: ","The values on the bench right now: ")+cs.map(function(c){return (c.label||ql("خانة","field"))+" = "+(c.value===""?ql("(فاضية)","(empty)"):c.value)+(c.min!=null?(" ("+c.min+"–"+c.max+")"):"");}).join(ql("، "," , "))+ql(".",".");
  }
  /* ----- where am I ----- */
  if(wantWhere){
    var parts=[ql("أنت في تجربة ","You are in experiment ")+num(snap.n)+ql(": ",": ")+title+ql(".",".")];
    if(!snap.inLab)parts.push(ql("أنت لسه في خطوة «الهدف والنظرية»، ولسه مدخلتش المعمل التفاعلي. لما تخلص قراءة النظرية اضغط زر دخول المعمل وتبدأ الشغل بيدك.","You are still on the aim and theory step, and have not entered the interactive lab yet. When you finish the theory, press the enter lab button and the hands-on work begins."));
    else if(snap.view==="instr")parts.push(ql("أنت فاتح صفحة تعليمات التجربة دلوقتي، ولسه مبدأتش على المنصة. اضغط «ابدأ التجربة» أو «العودة إلى المنصة» وكمّل من مكانك.","You are looking at the experiment instructions right now, and have not started on the bench. Press start, or back to the bench, and continue from where you are."));
    else{
      var sl=stageLine();
      parts.push(ql("أنت جوه المعمل التفاعلي، شغال على المنصة نفسها.","You are inside the interactive lab, working on the bench itself."));
      if(sl)parts.push(ql("مرحلتك الحالية: ","Your current stage: ")+sl);
      if(snap.stateText)parts.push(ql("مهمة المرحلة دي زي ما المنصة كاتباها لك: ","The task of this stage, exactly as the bench states it for you: ")+clip(snap.stateText,430));
      var pl=progressLine();if(pl)parts.push(pl);
      var cl=controlsLine(4);if(cl)parts.push(cl);
      if(snap.finished)parts.push(ql("والتجربة دي خلصت واتسلمت خلاص: نتيجتها محفوظة عندك.","And this experiment is finished and submitted: its result is saved."));
      else if(snap.doneBefore)parts.push(ql("ملحوظة: التجربة دي كمّلتها قبل كده، فاللي شغال دلوقتي محاولة جديدة.","Note: you completed this experiment before, so what is running now is a fresh attempt."));
    }
    return done({text:parts.join("\n")});
  }
  /* ----- what do I do now ----- */
  if(wantNext){
    if(snap.finished)return done({text:ql("التجربة دي خلصت واتسلمت خلاص، فنتيجتها محفوظة عندك. لو عايز تعيدها، ارجع للمعمل وابدأ تشغيل جديد، أو افتح تجربة تانية من المختبر.","This experiment is already finished and submitted, so its result is saved. To redo it, go back to the lab and start a fresh run, or open another experiment from the laboratory.")});
    if(!snap.inLab)return done({text:ql("أنت لسه في خطوة الهدف والنظرية في ","You are still on the aim and theory step of ")+title+ql(". الخطوة الجاية: اخلص قراءة النظرية، وبعدين اضغط زر «فهمت النظرية: ادخل المعمل التفاعلي» عشان تبدأ الشغل بيدك على المنصة.",". Your next step: finish reading the theory, then press the enter the interactive lab button to start the hands-on bench work.")});
    if(snap.view==="instr")return done({text:ql("أنت في صفحة تعليمات ","You are on the instructions page of ")+title+ql(". اضغط زر البدء/العودة إلى المنصة عشان تكمل على المنصة نفسها، وهناك هتلاقي مهمة مرحلتك مكتوبة فوق المشهد.",". Press the start / back to bench button to continue on the bench itself, where the task of your stage is written above the scene.")});
    var np=[ql("اللي تعمله دلوقتي في ","What you do now in ")+title+ql(": ",": ")];
    var sl2=stageLine();if(sl2)np.push(sl2);
    if(snap.stateText)np.push(clip(snap.stateText,470));
    if(snap.action)np.push(ql("والزرار الجاهز لخطوتك دلوقتي مكتوب عليه: «","And the button ready for your step right now reads: \"")+snap.action+ql("».","\""));
    if(snap.hint&&snap.hint!==snap.stateText)np.push(ql("آخر رسالة من المنصة لك: ","The latest message the bench showed you: ")+clip(snap.hint,300));
    if(rec&&rec.graph&&rec.graph.minDistinct&&snap.rowTotal>0&&snap.rowTotal<rec.graph.minDistinct)np.push(ql("وللاستخراج: لسه محتاج قراءات عند قيم مختلفة — عندك ","For the extraction: you still need readings at different values — you have ")+num(snap.rowTotal)+ql(" والرسم بيفتح عند "," and the graph unlocks at ")+num(rec.graph.minDistinct)+ql(" على الأقل."," at least."));
    var pl2=progressLine();if(pl2)np.push(pl2);
    if(np.length<=1){
      if(P&&P.steps&&P.steps.length){
        var ix=Math.min(P.steps.length-1,Math.max(0,snap.rowTotal));
        np.push(ql("حسب تقدمك، خطوتك دلوقتي من تعليمات التجربة: ","From the experiment instructions, the step matching your progress: ")+P.steps[ix]);
        if(P.extract)np.push(ql("والاستخراج في الآخر: ","And the extraction at the end: ")+clip(P.extract,300));
      }else np.push(ql("كمّل من حيث واقف: اقرأ مهمة المرحلة المكتوبة فوق مشهد المنصة ونفّذها، وسجّل قراءتك من زرار التسجيل.","Continue from where you stand: read the stage task written above the bench scene, do it, and record your reading with the record button."));
    }
    return done({text:np.join("\n")});
  }
  /* ----- why was it refused ----- */
  if(wantRej){
    var gates=rec?(rec.gates[lang]||rec.gates[lang==="en"?"ar":"en"]||[]):[];
    var rp=[];
    if(snap.hint&&ctxRefuseLike(snap.hint)){
      rp.push(ql("آخر رسالة حكم ظهرت لك في ","The last verdict message shown to you in ")+title+ql(" كانت دي بالحرف: "," was this, word for word: "));
      rp.push("«"+clip(snap.hint,420)+"»");
      rp.push(ql("دي مش رسالة عامة: دي قاعدة القبول اللي المنصة طبّقتها على محاولتك دي بالذات.","That is not a generic message: it is the acceptance rule the bench applied to this very attempt of yours."));
      if(gates.length){
        var hToks={};rawToks(snap.hint).forEach(function(t){hToks[t]=1;});
        var match=gates.filter(function(g){return rawToks(g).some(function(t){return hToks[t]&&t.length>=4;});});
        var show=(match.length?match:gates).slice(0,2);
        rp.push(ql("ومن تعليمات التجربة نفسها، قواعد الرفض والاستبعاد المعلنة: ","And from the experiment's own instructions, the stated refusal and exclusion rules: "));
        show.forEach(function(g){rp.push("• "+clip(g,320));});
      }
    }else if(snap.hint){
      rp.push(ql("آخر رسالة ظهرت لك في ","The last message shown to you in ")+title+ql(" مكنتش رفض صريح، كانت: "," was not an outright refusal; it was: "));
      rp.push("«"+clip(snap.hint,380)+"»");
      if(gates.length){rp.push(ql("وقواعد الرفض المعلنة في تعليمات التجربة دي: ","And the stated refusal rules in this experiment's instructions: "));gates.slice(0,3).forEach(function(g){rp.push("• "+clip(g,320));});}
    }else if(gates.length){
      rp.push(ql("مفيش رسالة رفض ظاهرة قدامي في ","I cannot see a refusal message right now in ")+title+ql("، لكن تعليمات التجربة نفسها بتعلن إن القراءة بتترفض أو بتتستبعد في الحالات دي: "," , but its instructions state that a reading is refused or discarded in these cases: "));
      gates.slice(0,3).forEach(function(g){rp.push("• "+clip(g,320));});
    }else if(P&&P.watch){
      rp.push(ql("مفيش رسالة رفض ظاهرة قدامي دلوقتي، وتعليمات ","No refusal message is visible to me right now, and the instructions of ")+title+ql(" بتحذر إن الحالات دي بتضيع القراءة أو توقف التسجيل: "," warn that these cases spoil a reading or stop recording: ")+clip(P.watch,520));
    }else{
      rp.push(ql("مفيش رسالة رفض ظاهرة قدامي في ","I cannot see a refusal message in ")+title+ql(" دلوقتي: لو لسه حصل رفض، سيب الرسالة ظاهرة قدامك واسألني على طول، وهقولك سببها من نصها نفسه."," right now: if a refusal just happened, leave its message on screen and ask me at once, and I will tell you its reason from its own text."));
    }
    return done({text:rp.join("\n")});
  }
  /* ----- is this value right / what should I get ----- */
  if(wantVal){
    var nums=ctxNumbers(q,snap);
    var vp=[];
    var acc=(rec&&rec.graph&&rec.graph.accepted!=null)?rec.graph.accepted:null;
    var accUnit=(rec&&rec.graph)?(rec.graph.unit||""):"";
    if(nums.length){
      var v=nums[nums.length-1];
      vp.push(ql("عن القيمة ","About the value ")+num(v)+ql(" في "," in ")+title+ql(": ",": "));
      var judged=false;
      if(acc!=null&&isFinite(acc)&&acc!==0){
        var dPct=Math.abs(v-acc)/Math.abs(acc)*100;
        if(dPct<=5){vp.push(ql("دي قريبة جدًا من القيمة المقبولة للاستخراج: ","This is very close to the accepted extraction value: ")+num(acc)+(accUnit?(" "+accUnit):"")+ql(" (فرق "," (a difference of ")+num(Math.round(dPct*10)/10)+ql("٪ بس).","% only)."));judged=true;}
        else if(dPct<=15){vp.push(ql("دي في المدى المعقول حوالين القيمة المقبولة ","This is within a reasonable range around the accepted value ")+num(acc)+(accUnit?(" "+accUnit):"")+ql("، بس فرقها "," , but its difference is ")+num(Math.round(dPct*10)/10)+ql("٪ — راجع قراءاتك لو عايز دقة أعلى.","% — review your readings if you want better accuracy."));judged=true;}
        else{vp.push(ql("دي بعيدة عن القيمة المقبولة للاستخراج: ","This is far from the accepted extraction value: ")+num(acc)+(accUnit?(" "+accUnit):"")+ql(" (فرق "," (a difference of ")+num(Math.round(dPct*10)/10)+ql("٪). غالبًا في قراءة متسجلة غلط أو خطوة اتخطّت: راجع جدولك وقواعد القبول.","%). Most likely a reading was recorded wrong or a step was skipped: review your table and the acceptance rules."));judged=true;}
      }
      if(rec&&rec.params&&rec.params.length){
        rec.params.forEach(function(p){
          if(p.min!=null&&p.max!=null){
            if(v>=p.min&&v<=p.max)vp.push(ql("والقيمة دي جوه مدى «","And this value is inside the stated range of \"")+(lang==="en"?(p.en||p.ar):(p.ar||p.en))+ql("» المعلن: ","\": ")+num(p.min)+ql(" إلى "," to ")+num(p.max)+(p.unit?(" "+p.unit):"")+ql(".","."));
            judged=true;
          }
        });
      }
      var cl2=controlsLine(4);if(cl2)vp.push(cl2);
      if(snap.rows.length)vp.push(ql("وآخر صف سجلته فعلًا: ","And the last row you actually recorded: ")+snap.rows[snap.rows.length-1]);
      if(!judged)vp.push(ql("التجربة دي مفيهاش قيمة مقبولة واحدة معلنة أقارن بيها الرقم ده مباشرة، فاحكم عليه من مديات المنصة المعلنة ومن استخراجك لما يفتح.","This experiment has no single stated accepted value to compare this number against directly, so judge it by the bench's stated ranges and by your extraction when it unlocks."));
      return done({text:vp.join("\n")});
    }
    vp.push(ql("المفروض تطلع بكام في ","What you should get in ")+title+ql("؟",":"));
    if(acc!=null)vp.push(ql("القيمة المقبولة اللي استخراجك بيتحاكم عليها: ","The accepted value your extraction is judged against: ")+num(acc)+(accUnit?(" "+accUnit):"")+ql(". قرّب منها بقراءات دقيقة وانت قريب من الصح.",". Get close to it with careful readings and you are near right."));
    var expTxt=rec?(lang==="en"?rec.expEn:rec.expAr):"";
    if(expTxt)vp.push(clip(expTxt,560));
    if(rec&&rec.params&&rec.params.length){
      vp.push(ql("المديات المعلنة على المنصة: ","The ranges stated on the bench: ")+rec.params.map(function(p){
        var seg=(lang==="en"?(p.en||p.ar):(p.ar||p.en));
        if(p.min!=null&&p.max!=null)seg+=" "+num(p.min)+ql("–","-")+num(p.max);
        if(p.unit)seg+=" "+p.unit;
        return seg;
      }).join(ql("؛ ","; "))+ql(".","."));
    }
    if(rec&&rec.stations&&snap.station){
      var stm=rec.stations[snap.station.idx];
      if(stm)vp.push(ql("محطتك الحالية بتقيس بـ","Your current station measures with ")+(lang==="en"?(stm.instEn||stm.nameEn):(stm.instAr||stm.nameAr))+ql("، وأصغر تدريج "," , and its least count is ")+(stm.lc||"")+ql(" — قراءتك لازم تكون من مضاعفاته."," — your reading must be a multiple of it."));
    }
    var pl3=progressLine();if(pl3)vp.push(pl3);
    if(P&&P.extract)vp.push(ql("وطريقة الاستخراج: ","And the extraction method: ")+clip(P.extract,340));
    if(vp.length<=1)vp.push(ql("التجربة دي نتيجتها بتتبني من قراءاتك أنت خطوة بخطوة، ومفيش قيمة مقبولة معلنة واحدة ليها: سجّل قراءاتك بدقة والاستخراج هيحكم على نتيجتك لما يفتح.","This experiment's result is built from your own readings step by step, with no single stated accepted value: record carefully and the extraction will judge your result when it unlocks."));
    return done({text:vp.join("\n")});
  }
  /* ----- what am I doing wrong ----- */
  if(wantWrong){
    var wp=[ql("من لقطة حالتك الحية في ","From the live snapshot of your state in ")+title+ql(": ",": ")];
    var finds=[];
    if(snap.finished)wp.push(ql("التجربة خلصت واتسلمت خلاص، فمفيش غلطة واقفة قدامك دلوقتي.","The experiment is finished and submitted, so nothing is standing in your way right now."));
    else{
      if(snap.hint&&ctxRefuseLike(snap.hint))finds.push(ql("الحاجز الحالي هو آخر رسالة من المنصة: «","The current blocker is the bench's last message: \"")+clip(snap.hint,340)+ql("»","\""));
      if(snap.inLab&&snap.view!=="instr"&&snap.rowTotal===0&&!snap.station)if(!snap.finished)finds.push(ql("لسه مسجلتش ولا قراءة واحدة في الجدول، فأي استخراج لسه مقفول: نفّذ مهمة المرحلة وسجّل أول قراءة.","You have not recorded a single reading in the table yet, so any extraction is still locked: do the stage task and record your first reading."));
      if(snap.station&&snap.station.readings<snap.station.readingsOf)if(!snap.finished)finds.push(ql("قياسات ناقصة: سجلت ","Missing measurements: you recorded ")+num(snap.station.readings)+ql(" من "," of ")+num(snap.station.readingsOf)+ql(" قياسات عبر المحطات، ولسه فاضل "," measurements across the stations, with ")+num(snap.station.readingsOf-snap.station.readings)+ql("."," remaining."));
      var emptyC=snap.controls.filter(function(c){return c.value===""&&c.label;});
      if(emptyC.length&&snap.action&&/تسجيل|record/i.test(snap.action))finds.push(ql("في خانات فاضية وانت واقف على التسجيل: ","There are empty fields while you are at recording: ")+emptyC.slice(0,3).map(function(c){return "«"+c.label+"»";}).join(ql("، "," , "))+ql(" — اكتب قراءتك فيها الأول."," — type your reading there first."));
      if(rec&&rec.params&&rec.params.length){
        snap.controls.forEach(function(c){
          var cv=parseFloat(c.value);if(!isFinite(cv))return;
          var cToks={};rawToks(c.label).forEach(function(t){cToks[t]=1;});
          rec.params.forEach(function(p){
            if(p.min==null||p.max==null)return;
            var hit=rawToks((p.ar||"")+" "+(p.en||"")).some(function(t){return cToks[t]&&t.length>=4;});
            if(hit&&(cv<p.min||cv>p.max))finds.push(ql("قيمة بره المدى: «","A value out of range: \"")+c.label+ql("» = ","\" = ")+c.value+ql("، والمدى المعلن "," , while the stated range is ")+num(p.min)+ql("–","-")+num(p.max)+(p.unit?(" "+p.unit):"")+ql(".","."));
          });
        });
      }
      if(snap.gateLine)if(!snap.finished)finds.push(ql("بوابات الاستخراج عندك: ","Your extraction gates: ")+clip(snap.gateLine,320));
      if(rec&&rec.graph&&rec.graph.minDistinct&&snap.rowTotal>0&&snap.rowTotal<rec.graph.minDistinct)if(!snap.finished)finds.push(ql("قراءاتك أقل من اللي بيفتح الرسم والاستخراج: عندك ","Your readings are fewer than what unlocks the graph and extraction: you have ")+num(snap.rowTotal)+ql(" والمطلوب قراءات عند "," and readings are needed at ")+num(rec.graph.minDistinct)+ql(" قيم مختلفة على الأقل."," different values at least."));
      if(finds.length){
        wp.push(ql("اللي شايفه واقف قدامك دلوقتي:","Here is what I can see standing in your way right now:"));
        finds.slice(0,4).forEach(function(f){wp.push("• "+f);});
      }else{
        wp.push(ql("بصراحة، مش شايف غلطة ظاهرة في حالتك دلوقتي: لا رسالة رفض واقفة، ولا خانة ناقصة، ولا قيمة بره مداها المعلن.","Honestly, I cannot see an obvious mistake in your state right now: no refusal message standing, no missing field, and no value outside its stated range."));
        var pl4=progressLine();if(pl4)wp.push(pl4);
        if(snap.stateText)wp.push(ql("كمّل مهمة مرحلتك الحالية: ","Continue your current stage task: ")+clip(snap.stateText,300));
      }
    }
    return done({text:wp.join("\n")});
  }
  return null;
}

/* ---------- about-the-platform intent ----------
   Questions about the platform, the site or the app ITSELF are
   platform knowledge with full local confidence: Orbita's own About
   page defines it, so the local engine answers them directly and
   they never fall through to experiment matching, where generic
   words like "المنصة" used to summon a random bench. The intent
   needs a platform noun (منصة/موقع/تطبيق/أوربيتا/orbita/platform/
   site/app) together with real definitional framing; the bare word
   alone, with no framing, is an ultra-vague question and follows
   the honest route like any other unidentified question. */
function platformAbout(q){
  if(!/(منصه|موقع|تطبيق|اوربيتا|orbita|platform|website|site|app)/.test(q))return null;
  var hasExpWord=/تجربه|experiment/.test(q);
  var maker=/(مين|من)\s+(اللي\s+)?(عمل|صاحب|طور|اسس|انشا|بني)/.test(q)||/who\s+(made|created|built|developed|founded)/.test(q);
  if(maker&&!hasExpWord){
    return {text:L("المنصة من تطوير محمد نادر لطفي أبو النجا (Mohamed Nader Lotfy Abouelnaga)، وهتلاقي توقيعه «Made by Mohamed Nader Lotfy Abouelnaga» مكتوب في صفحة تسجيل الدخول وفي الإعدادات. هو اللي بنى أوربيتا بمختبرها وكورساتها ونظام الجواهر والشهادات، وأنا أوربي مساعدها الذكي.","The platform was developed by Mohamed Nader Lotfy Abouelnaga, and you will find his signature, \\\"Made by Mohamed Nader Lotfy Abouelnaga\\\", on the sign-in page and in Settings. He built Orbita with its laboratory, courses, gems and certificates, and I am Orbi, its smart assistant."),
      source:L("المصدر: دليل المنصة","Source: platform guide"),
      actions:[screenAction(L("افتح «عن أوربيتا»","Open About Orbita"),"scr-info"),screenAction(L("افتح المختبر","Open the laboratory"),"scr-exps")],sugg:platformSugg(),state:"talking"};
  }
  if(hasExpWord)return null;
  var def=/(ايه|ما|ماذا|يعني|what|which)(.{0,20}?)(منصه|موقع|تطبيق|اوربيتا|orbita|platform|website|site|app)(\s|$)/.test(q)
    ||/(منصه|موقع|تطبيق|platform|website|site|app)(.{0,12}?)(عباره|ايه|what)/.test(q)
    ||/(orbita|اوربيتا)(.{0,10}?)(ايه|ما|what)/.test(q)
    ||/about\s+(orbita|this|the)\s*(platform|site|app)?/.test(q);
  if(!def)return null;
  var tot=91;try{if(typeof CATALOG!=="undefined"&&CATALOG.length)tot=CATALOG.filter(function(e){return e.n<=120;}).length;}catch(e){}
  return {text:L("**أوربيتا**\n- منصة لتعليم الفيزياء بالعربية والإنجليزية، بتجمع بين كورسات منظمة ومختبر فيزياء افتراضي تفاعلي فيه "+num(tot)+" تجربة عملية بمستوى جامعي.\n- الفرق الجوهري: إنت مش بتتفرج على التجربة ولا بتقرأ نتيجتها جاهزة، بتنفذها بنفسك من أول خطوة لآخر خطوة.\n- تضبط الأجهزة، وتقيس بأدوات قياس حقيقية (مسطرة وفرجار وميكرومتر وميزان وترمومتر وغيرها)، وتسجل قراءاتك في جدول، وترسم المنحنى، وتستخرج النتيجة وتقارنها بالقيمة المقبولة.\n- وحوالين المختبر: كورسات بتنضم لها بكود من معلمك، ونظام جواهر ومتجر، وشهادات إنجاز وكورسات، وترتيب ورتب بين المتعلمين، وتحدي اليوم وسلسلة الدخول.\n- وأنا أوربي، المساعد الذكي اللي جوه المنصة: اسألني عن أي تجربة أو قانون أو أداة وهجاوبك من محتواها نفسه.",
      "**Orbita**\n- A physics learning platform in Arabic and English that brings together structured courses and an interactive virtual physics laboratory with "+num(tot)+" hands-on, university-level experiments.\n- The essential difference: you do not just watch an experiment or read its result ready-made, you perform it yourself from the first step to the last.\n- You set up the apparatus, measure with real instruments (ruler, vernier caliper, micrometer, balance, thermometer and more), record your readings in a table, plot the graph, extract the result and compare it with the accepted value.\n- Around the laboratory: courses you join with a code from your teacher, a gems system and a store, achievement and course certificates, a leaderboard and tiers among learners, the daily challenge and the login streak.\n- And I am Orbi, the smart assistant inside the platform: ask me about any experiment, law or instrument and I will answer from its own content."),
    source:L("المصدر: دليل المنصة","Source: platform guide"),
    actions:[screenAction(L("افتح المختبر","Open the laboratory"),"scr-exps"),screenAction(L("افتح الكورسات","Open courses"),"scr-courses")],sugg:platformSugg(),state:"talking"};
}
/* ---------- follow-up questions ----------
   Short follow-ups ("اشرح أكتر", "طب ودي؟", "والتانية؟") bind to the
   topic memory of what was actually delivered before them in this
   conversation. With no delivered topic in memory they are
   unidentified questions and fall through to the honest route. */
/* a law follow-up gets the law itself, focused: the law's own
   statement for THIS experiment (clipped only at a clean sentence
   boundary when the full statement is long), a brief explanation of
   it, and the experiment's actions — never the whole theory bundle
   again: no idea paragraph, no theory file link, and clearly
   shorter than the theory answer it follows */
function composeLawAnswer(e){
  var law=lawOf(e.n);if(!law)return null;
  var detailed=CFG.detail==="detailed";
  var parts=["**"+L("قانون ","The law of ")+expTitle(e)+"**",L("القانون: ","The law: ")+clip(law.law,detailed?900:460)];
  /* the symbols paragraph (law.d) is delivered COMPLETE, never
     clipped: its definitions run in one unbroken chain — in Arabic
     a single comma-joined sentence, in English a semicolon chain —
     so any length clip lands inside a definition and the list
     arrives incomplete (Melde's law answer once ended mid-definition
     at «وL طول الوتر المهتز من طرف الهزاز إلى نقطة...», the L
     definition cut in half and every symbol after it missing).
     Complete delivery is the rule for this paragraph in both
     languages and for every experiment; only a derivation standing
     in for it (law.der, when an experiment has no symbols
     paragraph of its own) keeps the clean-sentence clip. */
  var expl=law.d||law.der||"";
  if(expl){if(law.d)parts.push("**"+L("رموز القانون","Law symbols")+"**");parts.push(law.d?expl:clip(expl,detailed?560:320));}
  return {text:parts.join("\n"),
    source:L("المصدر: تجربة ","Source: Experiment ")+num(e.n)+L("، قانونها وشرحه"," , its law and its explanation"),
    actions:expActions(e.n),sugg:expSugg(e,{theory:true}),state:"explaining",rich:true,law:law,exp:e};
}
function followUpAnswer(q){
  var words=q.split(" ").filter(function(w){return w;});
  if(!words.length||words.length>8)return null;
  var more=/اشرح اكتر|كمل|وضح اكتر|زود|ايه كمان|تفاصيل اكتر|اكتر شويه|elaborate|explain more|more detail|go on/.test(q);
  var other=/التانيه|التاني|الثانيه|الثاني|the other|the second/.test(q);
  var thisOne=/^ودي|طب ودي|ودي ايه|ودي$|this one/.test(q);
  /* content follow-ups bound to the topic memory: "طب وقانونها؟"
     (its law), "ابعت نظريتها" (send its theory), "ودي بتتقاس ازاي؟"
     (how is it measured) — each resolves on the last experiment
     actually delivered, never on a guess */
  var lawF=/قانونها|قانونه|طب القانون|والقانون|ايه قانونها|its law|the law of it/.test(q);
  var thF=/نظريتها|نظريته/.test(q)||(/(ابعت|ابعتي|هات|ارسل|اديني)/.test(q)&&/نظري/.test(q)&&words.length<=5);
  var measF=/بتتقاس ازاي|بيتقاس ازاي|بتتقاس بايه|بتتقيس ازاي|ازاي بتتقاس|how is it measured|what does it measure/.test(q);
  /* part follow-ups: "هدفها؟" (its aim), "خطواتها؟" (its steps),
     "أدواتها؟" (its instruments) — each returns ONLY the part asked
     for, from the same instructions layer the direct part questions
     use, never the whole experiment bundle */
  var aimF=/هدفها|غرضها|ايه هدفها|المطلوب منها|its aim|its goal|what is it for/.test(q);
  var stepsF=/خطواتها|خطوات تنفيذها|بتتعمل ازاي|ازاي بتتعمل|انفذها ازاي|its steps|how is it done|how do i run it|how to run it/.test(q);
  var toolsF=/ادواتها|أدواتها|اجهزتها|بتتقاس بايه|بتستخدم ايه|its tools|its instruments|what tools|what instruments/.test(q);
  if(!more&&!other&&!thisOne&&!lawF&&!thF&&!measF&&!aimF&&!stepsF&&!toolsF)return null;
  function expByN(n){var f=null;try{if(typeof CATALOG!=="undefined")CATALOG.forEach(function(e){if(e.n===n)f=e;});}catch(e){}return f;}
  if((lawF||thF||measF||aimF||stepsF||toolsF)&&ORBI_LAST.exp){
    /* an explicit new topic always cancels the memory: a question
       carrying the word "experiment", or fully naming a different
       experiment, or identifying one through the title path, is a
       new question and the normal engine answers it */
    var explicitNew=/تجربه|experiment/.test(q);
    if(!explicitNew&&typeof CATALOG!=="undefined"){
      CATALOG.forEach(function(e){if(e.n!==ORBI_LAST.exp){var tn=norm(e.t);if(tn.length>=6&&q.indexOf(tn)>=0)explicitNew=true;}});
    }
    if(!explicitNew){
      try{
        var kbF=buildInsKB();
        if(kbF.list.length){
          var qRawF={};
          q.split(" ").forEach(function(w){titleVariants(w).forEach(function(v){if(!ORBI_GENERIC0[v])qRawF[v]=1;});});
          if(bestTitle(kbF,qRawF,q,false))explicitNew=true;
        }
      }catch(e){}
    }
    if(!explicitNew){
      var eF=expByN(ORBI_LAST.exp);
      if(eF){
        if(lawF){var lr=composeLawAnswer(eF);if(lr)return lr;return composeExp(eF,{theory:true});}
        if(thF)return composeExp(eF,{theory:true,thlink:true});
        if(aimF||stepsF||toolsF){
          var kbP=buildInsKB(),recP=kbP.byN[eF.n],rP=null;
          if(recP){try{rP=composeInsPart(recP,aimF?"aim":(stepsF?"steps":"bench"),isEn(),toks(q));}catch(e){rP=null;}}
          if(rP)return rP;
          return composeExp(eF,intents(q));
        }
        if(measF){
          var kbM=buildInsKB(),recM=kbM.byN[eF.n],rM=null;
          if(recM){try{rM=composeInsPart(recM,"bench",isEn(),toks(q));}catch(e){rM=null;}}
          if(rM)return rM;
          return composeExp(eF,intents(q));
        }
      }
    }
  }
  if(other&&ORBI_LAST.alt){
    var ea=expByN(ORBI_LAST.alt);
    if(ea){ORBI_LAST.exp=ea.n;ORBI_LAST.alt=0;return composeExp(ea,intents(q));}
  }
  if((more||thisOne)&&ORBI_LAST.exp){
    var e=expByN(ORBI_LAST.exp);if(!e)return null;
    var old=CFG.detail;CFG.detail="detailed";
    var r=composeExp(e,intents(q));
    CFG.detail=old;
    return r;
  }
  if(more&&ORBI_LAST.ins){
    var idx=buildIndex(),hit=null;
    idx.inss.forEach(function(d){if(d.key===ORBI_LAST.ins)hit=d;});
    if(hit){
      var old2=CFG.detail;CFG.detail="detailed";
      var r2=composeIns(hit,intents(q));
      CFG.detail=old2;
      return r2;
    }
  }
  return null;
}
/* ---------- two-experiment comparison ----------
   When a question names two experiments, each with real identity
   evidence, the honest local answer compares the two real contents
   instead of crowning one and silently dropping the other. */
function composeCompare(e1,e2){
  function block(e){
    var law=lawOf(e.n);
    var s="**"+expTitle(e)+"**\n"+L("الهدف: ","The aim: ")+expGoal(e);
    if(law)s+="\n"+L("القانون الأساسي: ","The key law: ")+law.law;
    return s;
  }
  return {text:"**"+L("مقارنة سريعة بين التجربتين","A quick comparison of the two experiments")+"**\n"+block(e1)+"\n"+block(e2)+"\n"+L("افتح أي واحدة فيهم من الأزرار اللي تحت عشان تشتغل عليها.","Open either one from the buttons below to work on it."),
    source:L("المصدر: تجربتا ","Source: Experiments ")+num(e1.n)+L(" و"," and ")+num(e2.n),
    actions:[
      {label:L("افتح ","Open ")+expTitle(e1),fn:function(){navTo(function(){if(typeof openExp==="function")openExp(e1.n);});}},
      {label:L("افتح ","Open ")+expTitle(e2),fn:function(){navTo(function(){if(typeof openExp==="function")openExp(e2.n);});}}
    ],state:"talking"};
}

/* ---------- the answer engine ---------- */
/* ---------- element guide: Orbi explains every element ----------
   Two doors to the same knowledge. (1) Typed: "ايه زرار الجدول؟",
   "اشرح زر التسليم", "what does the graph button do" — matched
   locally against the element families below and answered with the
   live context of the screen the learner is standing on, never by
   the server brain. (2) Tap-to-explain: the "اشرح عنصر" button in
   the panel and on Orbi's page arms a picking mode; the next tap
   anywhere (home, room dock, table, graph, exam, courses,
   settings, bottom bar) is intercepted instead of executed, the
   element is highlighted, and Orbi explains that exact element in
   depth. Every entry says what the element is, what happens when
   it is used, and the one caution that matters; an element with no
   specific entry still gets a composed explanation from its own
   label, kind and screen, so no button is ever unexplained.
   Exam integrity: while an experiment exam is locked Orbi gives
   no element help inside the room (the standing exam rule); in a
   course MCQ the guide explains only the exam controls (timer,
   next, submit), never the question or its answer. */
var EL_GUIDE=[
{k:"nav-home",nav:"scr-home",keys:["الرئيسيه","home"],ar:["ده باب الرئيسية: أول شاشة بعد الدخول، فيها تحدي اليوم وكمل من حيث وقفت ومؤشر تقدمك ومداخل الكورسات والمختبر.","الضغط عليه بيوديك للرئيسية من أي مكان من غير ما يضيع شغلك؛ تقدمك محفوظ على حسابك.","لو كنت جوه تجربة، الرجوع للرئيسية بيخرجك من الغرفة؛ قراءاتك المسجلة في الجدول بتفضل زي ما هي لما ترجع."],en:["This is the Home door: the first screen after sign-in, with the daily challenge, continue-where-you-left-off, your progress index and the entrances to courses and the lab.","Tapping it takes you Home from anywhere without losing work; your progress is saved on your account.","From inside an experiment it leaves the room; readings already recorded in the table stay exactly as they are when you return."]},
{k:"nav-lab",nav:"scr-exps",keys:["المختبر","laboratory","lab"],ar:["ده باب المختبر الافتراضي: الـ١٢٠ تجربة كلهم، تقدر تبحث بالاسم أو تفلتر بالمستوى (سهل ومتوسط ومتقدم) أو بالتخصص.","كل بطاقة تجربة بتفتح خطوة الهدف والنظرية الأول، وبعدها تدخل المعمل التفاعلي وتنفذ بيدك.","النظرية قبل المعمل مقصودة: اقرأ الهدف والقانون الأول عشان قياساتك تبقى فاهمة هي بتثبت إيه."],en:["This is the virtual laboratory door: all 120 experiments, searchable by name and filterable by level (easy, medium, advanced) or specialty.","Each experiment card opens the aim-and-theory step first, then you enter the interactive lab and run it by hand.","Theory before the lab is deliberate: read the aim and the law first so your measurements know what they are proving."]},
{k:"nav-courses",nav:"scr-courses",keys:["الكورسات","courses"],ar:["ده باب الكورسات: كورسات بيعدها معلمون ومنظمات، فيها محاضرات مرتبة واختبارات وشهادات، وبتنضم بكود خاص من معلمك.","في الصفحة دي خانة كود الكورس للبحث والانضمام، وقائمة الكورسات اللي انضممت ليها عشان تكمل من حيث وقفت.","الكورسات محتاجة حساب مسجل؛ تقدمك ونتيجتك وشهادتك بيتحفظوا على السيرفر وبيوصلوا لمعلمك."],en:["This is the Courses door: courses prepared by teachers and organizations, with ordered lectures, quizzes and certificates, joined with a special code from your teacher.","The page holds the course-code box for searching and joining, and the list of courses you already joined so you continue where you stopped.","Courses need a registered account; your progress, result and certificate are saved on the server and reach your teacher."]},
{k:"nav-orbi",nav:"scr-orbi",keys:["صفحه اوربي","orbi page"],ar:["دي صفحتي أنا، أوربي: محادثة كاملة معايا وإعداداتي (الصوت ونطاق الأسئلة وتفصيل الإجابة وأسلوب الشرح) خلف زر الترس.","اسألني عن أي تجربة أو قانون أو أداة أو أي عنصر في المنصة، أو دوس «اشرح عنصر» والمس أي زرار في أي شاشة وأنا أشرحه لك.","أنا بجاوب من محتوى المنصة نفسه أولًا؛ الأسئلة المفتوحة بره المنصة بتروح لمخي الذكي لو نطاق الأسئلة مفتوح في إعداداتي."],en:["This is my own page, Orbi: a full conversation with me and my settings (voice, question scope, answer detail, explanation style) behind the gear button.","Ask me about any experiment, law, instrument or any element on the platform, or tap Explain an element and touch any button on any screen and I will explain it.","I answer from the platform content itself first; open questions beyond the platform go to my smart brain when the scope setting allows it."]},
{k:"nav-account",nav:"scr-settings",keys:["حسابي","account","الاعدادات","settings"],ar:["ده باب حسابي: مركز كل حاجة تخصك — الملف الشخصي والمتجر والشهادات والأصدقاء والدعوات والمظهر واللغة وتثبيت التطبيق.","منه كمان تسجيل الخروج، ولو حسابك معلم أو مالك هتلاقي مداخل إضافية حسب دورك.","تغيير اللغة أو المظهر من هنا بيطبق على المنصة كلها فورًا وبيتحفظ لجلستك الجاية."],en:["This is the My Account door: the hub for everything yours — profile, store, certificates, friends, invites, appearance, language and app installation.","Sign-out lives here too, and teacher or owner accounts see extra entrances according to their role.","Language and appearance changes here apply across the whole platform at once and persist to your next session."]},
{k:"daily",id:/dailyBtn/,keys:["تحدي اليوم","daily challenge"],ar:["ده زر تحدي اليوم: تجربة واحدة مختارة كل يوم مع تعديل خاص واحد، زي إخفاء المعطيات أو دقة مضاعفة، وليك محاولة واحدة في اليوم.","جائزته ١٠٠ XP، و٥٠ زيادة لو دقتك فوق ٨٠٪. التعديل الخاص بيظهر لك قبل ما تبدأ عشان تبقى عارف شرط اليوم.","المحاولة الواحدة حقيقية: لو خرجت في النص بتتحسب المحاولة، فادخل وانت جاهز تخلصها."],en:["This is the daily challenge button: one experiment chosen every day with one special modifier, such as hidden givens or double precision, and one attempt per day.","Its reward is 100 XP, plus 50 more above 80 percent accuracy. The day's modifier is shown before you start so you know the condition.","The single attempt is real: leaving midway counts as the attempt, so enter ready to finish it."]},
{k:"continue",id:/continueBtn/,keys:["اكمل","كمل من حيث","continue"],ar:["ده زر «كمّل من حيث وقفت»: بيفتح آخر تجربة كنت شغال فيها على طول، من غير ما تدور عليها في الكتالوج.","بيظهر بس لما يكون عندك تجربة بدأتها ولسه ما كملتهاش، وبيختفي لما تخلصها.","قراءاتك اللي سجلتها قبل كده موجودة في جدول التجربة زي ما سبتها."],en:["This is the continue-where-you-left-off button: it opens the last experiment you were working on directly, no catalog searching.","It appears only when you have an experiment started and unfinished, and disappears once you complete it.","Readings you recorded earlier are still in the experiment's table exactly as you left them."]},
{k:"progress-index",id:/qaProgressCard/,keys:["مؤشر تقدم","progress index"],ar:["دي بطاقة مؤشر تقدم التعلم: رقم واحد من ١٠٠ بيقيس تقدمك الحقيقي، وبيفتح صفحة تقدمي بمنحنى قبل وبعد.","مكوناته معلنة: ٥٠٪ دقة مرجحة زمنيًا (أحدث محاولاتك تزن أكتر)، و٣٠٪ تغطية التجارب المنجزة، و٢٠٪ انتظام أيام النشاط.","بيتحسب بعد ٥ محاولات على الأقل؛ قبل كده الرقم لسه مش معبر فبيظهر صفر أو ناقص."],en:["This is the Learning Progress Index card: one number out of 100 measuring your real progress, opening your Progress page with the before-and-after curve.","Its components are declared: 50 percent time-weighted accuracy (latest attempts weigh more), 30 percent experiment coverage, 20 percent activity regularity.","It is computed after at least 5 attempts; before that the number is not meaningful yet."]},
{k:"rank",id:/qaRankCard/,keys:["الترتيب","المتصدرين","leaderboard"],ar:["ده مدخل الترتيب والرتب: ترتيبك بين المتعلمين وترتيب الأسبوع ورتبتك من البرونزي لحد الأسطوري.","نقاط خبرتك XP هي اللي بتحرك ترتيبك: قراءة النظرية وتنفيذ التجارب بدقة وتحدي اليوم.","الترقية لرتبة أعلى ليها مكافأة جواهر بتوصلك على حسابك تلقائيًا."],en:["This is the leaderboard and tiers entrance: your rank among learners, the weekly standings, and your tier from Bronze to Legendary.","Your XP moves your rank: reading theory, running experiments accurately, and the daily challenge.","Promoting to a higher tier pays a gem reward to your account automatically."]},
{k:"streak",keys:["سلسله الدخول","streak"],ar:["دي سلسلة الدخول اليومية: دورة ٧ أيام للمسجلين، كل يوم دخول بيكسبك XP واليوم السابع بيكسبك جواهر.","النافذة اللي بتظهر أول ما تدخل بتوريك إنت في اليوم الكام من الدورة ومكافأة النهاردة.","لو فاتك يوم، درع السلسلة من المتجر بيحمي سلسلتك مرة واحدة بدل ما تبدأ من الأول."],en:["This is the daily login streak: a 7-day cycle for registered users, each login day earns XP and day seven earns gems.","The popup on entry shows which day of the cycle you are on and today's reward.","If you miss a day, a streak shield from the store protects your streak once instead of restarting."]},
{k:"gems",keys:["الجواهر","رصيد الجواهر","gems"],ar:["ده رصيد جواهرك: عملة المنصة اللي بتشتري بيها من المتجر حزم وإطارات وألقاب وثيمات وأساسيات زي درع السلسلة.","بتكسب الجواهر من سلسلة الدخول وترقيات الرتب ودعوات الأصدقاء وهدايا المالك.","رصيدك محفوظ على السيرفر، فهو نفسه على أي جهاز تدخل منه بحسابك."],en:["This is your gem balance: the platform currency for store bundles, frames, titles, themes and essentials like the streak shield.","You earn gems from the login streak, tier promotions, friend invites and owner gifts.","Your balance is saved on the server, so it is the same on any device you sign in from."]},
{k:"catalog-filter",keys:["فلتر المستوي","سهل متوسط متقدم","filter"],ar:["دي فلاتر كتالوج المختبر: بتقسم الـ١٢٠ تجربة بالمستوى أو التخصص عشان توصل للي يناسبك بسرعة.","الفلتر بيخفي اللي بره اختيارك بس، ومش بيغير تقدمك ولا بيقفل أي تجربة.","ارجع لاختيار «الكل» عشان تشوف الكتالوج كامل تاني."],en:["These are the lab catalog filters: they split the 120 experiments by level or specialty so you reach the right one fast.","A filter only hides what is outside your choice; it never changes your progress or locks any experiment.","Choose All again to see the full catalog."]},
{k:"theory-pdf",id:/expTheoryBtn|printAllBtn/,keys:["نزّل النظريه","pdf النظريه","theory pdf"],ar:["ده زر تنزيل نظرية التجربة PDF: ملف كامل بالمعادلات والرسوم تقدر تقراه أو تطبعه بره المنصة.","الملف هو نفس نظرية التجربة المكتوبة في خطوة الهدف والنظرية، مرتبة للطباعة.","لو التجربة ملهاش ملف مسجل، النظرية الكاملة مكتوبة جوه التطبيق نفسه في نفس الخطوة."],en:["This downloads the experiment theory as a PDF: the complete file with equations and figures to read or print outside the platform.","The file is the same theory written in the aim-and-theory step, laid out for printing.","When an experiment has no registered file, its full theory is written inside the app in that same step."]},
{k:"enter-lab",id:/enterLabBtn/,keys:["ادخل المعمل","enter the lab","فهمت النظريه"],ar:["ده زر دخول المعمل التفاعلي: بينقلك من خطوة الهدف والنظرية لغرفة التجربة نفسها، الجهاز قدامك بملء الشاشة.","جوه الغرفة: حرّك الجهاز بيدك، اقرأ الأدوات، سجّل قراءاتك بلوحة الكتابة، وبعدين الجدول والرسم والاستخراج.","دخول المعمل بعد قراءة النظرية بيحسب لك XP أول قراءة كاملة للتجربة."],en:["This enters the interactive lab: it moves you from the aim-and-theory step into the experiment room itself, the apparatus filling the screen.","Inside: move the apparatus by hand, read the instruments, type your readings on the keypad, then table, graph and extraction.","Entering the lab after reading the theory earns the first-full-read XP for the experiment."]},
{k:"exp-exam",id:/orbExamBtn/,keys:["امتحان التجربه","experiment exam"],ar:["ده زر امتحان التجربة: نفس التجربة بس في وضع امتحان مؤقت ٣٠ دقيقة، بعدّاد ظاهر طول المحاولة.","في الامتحان: أوربي مقفول ومش هيساعد، اللعب الحر مقفول، العينة ثابتة زي ما هي، والمغادرة بتنهي المحاولة.","بتخلص من جوه درج الرسم والاستخراج بزر الإنهاء قبل ما الوقت يخلص، ونتيجتك بتتحفظ على حسابك زي أي تنفيذ."],en:["This is the experiment exam button: the same experiment in a timed 30-minute exam mode, with a countdown visible throughout the attempt.","In the exam: Orbi is locked and will not help, free play is locked, the sample stays fixed, and leaving ends the attempt.","You finish from inside the graph and extraction drawer with the finish button before time runs out, and your result is saved to your account like any run."]},
{k:"room-exit",ww:"exit",keys:["خروج من المعمل","exit the lab","زر الخروج"],ar:["ده زر الخروج من غرفة التجربة: بيرجعك لخطوة الهدف والنظرية.","قراءاتك المسجلة في الجدول مش بتضيع بالخروج؛ ترجع تلاقيها وتكمل عليها.","في وضع الامتحان الخروج بيطلب تأكيد لأن المغادرة بتنهي المحاولة ومفيش رجوع ليها."],en:["This exits the experiment room back to the aim-and-theory step.","Readings recorded in the table are not lost by leaving; you return and continue on them.","In exam mode exiting asks for confirmation because leaving ends the attempt with no way back."]},
{k:"room-menu",cls:/ww-burger/,keys:["قائمه الغرفه","الهامبرجر","workspace menu","زر القائمه"],ar:["ده زر قائمة الغرفة: بيفتح قائمة جانبية فيها كل أدوات الغرفة بأسمائها — العينة والجدول والرسم وحالة التجربة واللعب الحر والصوت وأوربي.","القائمة هي نفس أدوات الشريط السفلي، بس موسعة وبأسماء واضحة، وبتقفل بلمسة براها.","في الامتحان عناصر العينة وأوربي في القائمة بتتقفل وبيبان عليها إنها مقفولة."],en:["This is the room menu button: it opens a side menu with every room tool named — sample, table, graph, experiment state, free play, sound and Orbi.","The menu is the same tools as the bottom dock, expanded with clear names, and closes with a tap outside it.","In an exam the sample and Orbi menu items are locked and marked as locked."]},
{k:"room-sample",ww:"sample",keys:["العينه","اختيار العينه","sample"],ar:["ده زر العينة: بيفتح اختيار عينة التجربة — المادة أو الهدف أو الإعداد اللي هتقيس عليه — من مكان واحد بس في الغرفة.","تغيير العينة بيبدل الجهاز قدامك، وجدولك بيكمل بقراءات العينة الجديدة حسب قواعد التجربة.","في اللعب الحر وفي الامتحان التبديل مقفول عشان شغلك المسجل ما يتلخبطش."],en:["This is the Sample button: it opens the choice of the experiment's sample — the material, target or setup you measure — from one place only in the room.","Changing the sample swaps the apparatus in front of you, and your table continues under the experiment's rules.","In free play and in an exam switching is locked so your recorded work is never mixed up."]},
{k:"room-table",ww:"table",keys:["زرار الجدول","زر الجدول","table button","الجدول"],ar:["ده زر الجدول: بيفتح درج جدول قراءاتك، كل صف قياس سجلته بنفسك، والأعمدة هي متغيرات التجربة بوحداتها.","الرقم اللي على الزر هو عدد قراءاتك المسجلة لحد دلوقتي. من الدرج تقدر تراجع الصفوف وتحذف صف غلط قبل الإنهاء.","الجدول هو مصدر الرسم والاستخراج: النقط والخط والميل بيتحسبوا من صفوفه، فأي قراءة غلط فيه هتظهر في نتيجتك."],en:["This is the Table button: it opens the drawer of your readings table, every row a measurement you recorded yourself, columns the experiment's variables with units.","The number on the button is how many readings you have recorded so far. In the drawer you review rows and delete a wrong row before finishing.","The table feeds the graph and extraction: points, line and slope are computed from its rows, so a wrong reading shows in your result."]},
{k:"room-graph",ww:"graph",keys:["زرار الرسم","زر الرسم","graph button","الرسم والاستخراج","الاستخراج"],ar:["ده زر الرسم والاستخراج: بيفتح درج الرسم البياني لقراءاتك، المحاور بعناوينها ووحداتها وتدريجها مرسومة دايمًا حتى قبل أي نقطة.","النقط بتظهر على قد ما تسجل، وخط التوفيق والميل بيظهروا لما يبقى عندك قراءات كفاية، ومن الميل بتستخرج الكمية المطلوبة.","زر الإنهاء جوه الدرج ده: هو اللي بيثبت نتيجتك ويقارنها بالقيمة المقبولة ونسبة الخطأ ويديك درجتك."],en:["This is the Graph and extraction button: it opens the graph drawer for your readings, axes with titles, units and ticks always drawn even before any point.","Points appear as you record, and the fit line and slope appear once you have enough readings; from the slope you extract the required quantity.","The finish button lives in this drawer: it fixes your result, compares it with the accepted value and percentage error, and gives your score."]},
{k:"room-free",ww:"fp",keys:["اللعب الحر","free play"],ar:["ده زر اللعب الحر: وضع استكشاف تجرب فيه الجهاز براحتك من غير ما أي قياس يتسجل أو جدولك يتغير.","عند الخروج منه كل حاجة بترجع زي ما كانت بالظبط قبل الدخول، وتسجل قياساتك الحقيقية بعدها.","في الامتحان اللعب الحر مقفول تمامًا."],en:["This is Free play: an exploration mode where you try the apparatus freely with nothing recorded and your table unchanged.","On exit everything returns exactly as it was before entering, and then you record your real measurements.","In an exam free play is completely locked."]},
{k:"room-sound",ww:"snd",keys:["زرار الصوت","زر الصوت","sound button"],ar:["ده زر صوت الغرفة: بيشغل أو يكتم أصوات الجهاز والتسجيل والتنبيهات جوه التجربة دي بس.","كتمه مش بيأثر على صوت أوربي ولا على أي تجربة تانية.","الصوت هنا إشارة مساعدة: صوت التسجيل الناجح غير صوت الرفض، فتقدر تعرف نتيجة قياسك من غير ما تبص."],en:["This is the room sound button: it turns the apparatus, recording and alert sounds of this experiment on or off.","Muting it does not affect Orbi's voice or any other experiment.","Sound here is a helping signal: a successful record sounds different from a refusal, so you know your measurement's fate without looking."]},
{k:"room-orbi",ww:"orbi",keys:["اوربي في الغرفه","ارشاد اوربي","orbi in the room"],ar:["ده زر أوربي جوه الغرفة: إرشاد خطوة بخطوة بيقرأ حالة منصتك الحالية — إنت فين، سجلت كام قراءة، وآخر قياس اترفض ليه.","تقدر تسألني بحرية من نفس الإرشاد، وأنا أجاوبك بسياق تجربتك دي مش كلام عام.","في الامتحان أنا مقفول ومش هساعد أثناء المحاولة؛ ده شرط الامتحان نفسه."],en:["This is the Orbi button inside the room: step-by-step guidance that reads your bench's current state — where you are, how many readings you recorded, and why the last one was refused.","You can ask me freely from the same guidance, and I answer with this experiment's context, not generic words.","In an exam I am locked and will not help during the attempt; that is the exam's own rule."]},
{k:"room-step",cls:/ww-step/,keys:["خطوه الحاليه","سطر الخطوه","current step"],ar:["ده سطر الخطوة الحالية: بيقولك إنت في أي مرحلة من مراحل التجربة الست — إعداد، قياس وتسجيل، جدول، رسم، استخراج، إنهاء.","الضغط عليه بيفتح ورقة حالة التجربة: المرحلة والبوابات والتنبيهات اللي كانت بتزحم الغرفة.","النقط اللي جنبه هي خريطة المراحل: اللي خلص واللي إنت فيه واللي جاي."],en:["This is the current-step line: it tells you which of the six experiment stages you are in — set up, measure, table, graph, extract, finish.","Tapping it opens the experiment-state sheet: stage, gates and the notices that used to crowd the room.","The dots beside it are the stage map: done, current, and what comes next."]},
{k:"room-record",keys:["زرار التسجيل","زر التسجيل","تسجيل القراءه","record button"],ar:["ده زر تسجيل القراءة: بيختم قياسك الحالي في جدول التجربة بعد ما تكتبه بلوحة الكتابة أو تقراه من الأداة.","التسجيل بيمر ببوابات صدق التجربة: قراءة قبل ما الجهاز يستقر أو بره المدى بتترفض وسبب الرفض بيظهر لك لحظتها.","مفيش تسجيل تلقائي: كل صف في جدولك إنت اللي قسته وكتبته وسجلته بيدك، وأقل عدد قراءات ستة في أغلب التجارب."],en:["This is the record-reading button: it stamps your current measurement into the experiment table after you type it on the keypad or read it from the instrument.","Recording passes the experiment's honesty gates: a reading before the apparatus settles or out of range is refused, with the reason shown at once.","There is no automatic recording: every row in your table is one you measured, typed and recorded by hand, six readings minimum in most experiments."]},
{k:"keypad",keys:["لوحه الكتابه","لوحه المفاتيح","keypad"],ar:["دي لوحة الكتابة: بيها بتكتب قراءتك الرقمية زي ما قريتها من المقياس بالظبط، والأرقام ١ ٢ ٣ من الشمال لليمين في العربي والإنجليزي.","اللوحة بتتسحب بيدك لأي مكان يمين أو شمال عشان المقياس يفضل ظاهر قدامك وانت بتكتب.","اكتب الرقم زي ما هو حتى لو شاكك فيه: الغلط المعقول بيتسجل زي ما اتكتب وبيدخل نتيجتك ودرجتك، وده جزء من صدق التجربة."],en:["This is the writing keypad: you type your numeric reading exactly as you read it from the scale, digits 1 2 3 left to right in Arabic and English.","The board drags by hand to either side so the scale stays visible while you type.","Type the number as it is even if you doubt it: a plausible wrong value is recorded as written and enters your result and score; that is part of the experiment's honesty."]},
{k:"drawer-close",cls:/ww-drawer-close|nuc-dock-close/,keys:["اغلاق الدرج","قفل الدرج","close the drawer"],ar:["ده زر إغلاق الدرج: بيقفل درج الجدول أو الرسم ويرجعك للجهاز بملء الشاشة.","قفل الدرج مش بيحذف حاجة: قراءاتك ونقط رسمك محفوظة وترجع تفتح الدرج تلاقيها.","تقدر تبدل بين الجدول والرسم بلمسة واحدة من زريهما من غير ما تقفل الأول."],en:["This closes the drawer: it shuts the table or graph drawer and returns you to the full-screen apparatus.","Closing deletes nothing: your readings and graph points are kept and there when you reopen.","You can switch between table and graph with one tap on their buttons without closing first."]},
{k:"finish",keys:["زرار الانهاء","زر الانهاء","انهاء التجربه","finish button"],ar:["ده زر إنهاء التجربة: بيثبت نتيجتك المستخرجة ويقارنها بالقيمة المقبولة ويحسب نسبة خطئك ودرجتك من ١٠٠.","قبل ما تدوسه راجع جدولك ورسمك: أي صف غلط تقدر تحذفه، وبعد الإنهاء النتيجة بتتحفظ على حسابك وبتدخل تقدمك.","لو قراءاتك أقل من الحد الأدنى أو بوابة استخراج ناقصة، الإنهاء هيقولك إيه الناقص بالاسم بدل ما يديك درجة ظالمة."],en:["This is the finish button: it fixes your extracted result, compares it with the accepted value, and computes your percentage error and score out of 100.","Before pressing it, review your table and graph: a wrong row can still be deleted; after finishing, the result is saved to your account and progress.","If readings are below the minimum or an extraction gate is unmet, finishing names what is missing instead of giving an unfair score."]},
{k:"delete-row",keys:["حذف صف","حذف القراءه","delete row"],ar:["ده زر حذف الصف: بيشيل قراءة واحدة من جدولك قبل الإنهاء، والنقطة بتاعتها بتختفي من الرسم والميل بيتحسب من جديد.","الحذف لتصحيح غلطة كتابة أو قراءة بايظة، مش لمسح قراءات مش عاجباك: تشتت القراءات الحقيقي جزء من النتيجة.","بعد الإنهاء مفيش حذف؛ النتيجة اتثبتت."],en:["This deletes a row: it removes one reading from your table before finishing, its graph point disappears and the slope is recomputed.","Deletion is for fixing a typing mistake or a spoiled reading, not erasing readings you dislike: real scatter is part of the result.","After finishing there is no deletion; the result is fixed."]},
{k:"quiz-start",keys:["ابدأ الاختبار","اعاده الاختبار","start the quiz","retake"],ar:["ده زر بدء اختبار الكورس: بيفتح الامتحان سؤال سؤال، ولو ليه مدة فالعدّاد بيبدأ من لحظة الضغط.","عدد الأسئلة والمدة وآخر نتيجة ليك وعدد محاولاتك باينين على بطاقة الاختبار قبل ما تبدأ.","لو المعلم حاطط حد أقصى للمحاولات، الزر بيقفل لما تستنفدها وبيقولك الحد."],en:["This starts the course quiz: it opens the exam question by question, and if it has a duration the countdown starts at the tap.","Question count, duration, your latest result and attempts show on the quiz card before you start.","If the teacher set a maximum number of attempts, the button locks when you use them up and says the limit."]},
{k:"quiz-option",cls:/qzopt/,keys:["اختيارات السؤال","اختيار الاجابه","answer option"],ar:["دي اختيارات السؤال: دوس على إجابة واحدة بس، واختيارك بيتلون وتقدر تغيره قبل التسليم.","التنقل بين الأسئلة بزر التالي والسابق مش بيمسح إجاباتك؛ كل سؤال بيحتفظ باختياره.","أنا أشرح لك أزرار الامتحان بس، لكن مش هقولك الإجابة الصحيحة أثناء الامتحان."],en:["These are the question's choices: tap one answer only; your pick is highlighted and you can change it before submitting.","Moving with Next and Previous never erases answers; each question keeps its pick.","I explain the exam controls only; I will not tell you the correct answer during the exam."]},
{k:"quiz-next",id:/qzNext/,keys:["زرار التالي","زر التالي","next button"],ar:["ده زر التالي في الامتحان: بينقلك للسؤال اللي بعده وإجابتك الحالية محفوظة.","شريط التقدم فوق بيوريك إنت في السؤال الكام من الكل.","في آخر سؤال الزر ده بيتحول لزر التسليم."],en:["This is the exam Next button: it moves to the next question with your current answer kept.","The progress bar above shows which question of the total you are on.","On the last question this button becomes Submit."]},
{k:"quiz-prev",id:/qzPrev/,keys:["زرار السابق","زر السابق","previous button"],ar:["ده زر السابق في الامتحان: بيرجعك سؤال لورا عشان تراجع أو تغير إجابتك.","بيتعطل في أول سؤال لأنه مفيش قبله.","الرجوع مش بيخصم وقت ولا محاولات؛ العدّاد بس هو اللي شغال."],en:["This is the exam Previous button: it takes you one question back to review or change your answer.","It is disabled on the first question because there is nothing before it.","Going back costs no attempts; only the countdown keeps running."]},
{k:"quiz-submit",id:/qzSubmit/,keys:["زرار التسليم","زر التسليم","تسليم الامتحان","submit"],ar:["ده زر تسليم الامتحان: بيحسب درجتك فورًا وبيحفظ نتيجتك على السيرفر وبيوصلها لمعلمك.","لو فيه أسئلة فاضية هيحذرك بعددها الأول، ولازم تدوس تسليم مرة كمان للتأكيد لأن الفاضي بيتحسب غلط.","بعد التسليم بتظهر مراجعة إجاباتك سؤال سؤال بالإجابة الصحيحة وإجابتك."],en:["This submits the exam: it scores you at once, saves your result on the server and sends it to your teacher.","With unanswered questions it first warns you with their count; press Submit again to confirm, because blanks count as wrong.","After submitting, a review shows every question with the correct answer and yours."]},
{k:"quiz-timer",id:/qzTimer/,keys:["مؤقت الامتحان","عدّاد الامتحان","exam timer"],ar:["ده عدّاد وقت الامتحان: الوقت الباقي بالدقائق والثواني، وبيحمر في آخر دقيقة.","لما يوصل صفر الامتحان بيتسلم تلقائيًا بإجاباتك الحالية زي ما هي.","المدة حاططها معلمك في منشئ الاختبار، والمقترح دقيقتان لكل سؤال."],en:["This is the exam countdown: time left in minutes and seconds, turning red in the last minute.","At zero the exam submits automatically with your current answers as they are.","The duration is set by your teacher in the quiz builder; the suggestion is two minutes per question."]},
{k:"quiz-quit",id:/qzQuit/,keys:["الغاء المحاوله","cancel this attempt"],ar:["ده زر إلغاء المحاولة: بيخرجك من الامتحان ويرجعك لصفحة الكورس من غير ما تتسجل نتيجة.","الإلغاء مش بيستهلك محاولة من حد المحاولات لأنه مفيش تسليم حصل.","إجاباتك في المحاولة الملغية بتضيع؛ لو بدأت تاني هتبدأ من أول سؤال."],en:["This cancels the attempt: it leaves the exam back to the course page with no result recorded.","Cancelling does not consume one of your allowed attempts because nothing was submitted.","Your answers in the cancelled attempt are lost; starting again begins at question one."]},
{k:"course-join",id:/jcSearch|jcJoin/,keys:["كود الكورس","انضم للكورس","join code","join the course"],ar:["دي خانة كود الكورس وزر البحث والانضمام: اكتب الكود اللي اداهولك معلمك، هيظهر الكورس ببياناته الأول قبل ما تنضم.","لو الكورس مقفول بكلمة سر هتظهر خانته، ومش هتدخل غير بيها صح.","بعد الانضمام الكورس بيظهر في كورساتك وتقدمك فيه بيتحفظ على حسابك على السيرفر."],en:["This is the course-code box with search and join: type the code your teacher gave you and the course appears with its details before you join.","If the course is password-locked its field appears, and you enter only with the right password.","After joining, the course appears in your courses and your progress in it is saved on the server."]},
{k:"course-open",keys:["افتح الكورس","open the course"],ar:["ده زر فتح الكورس: بيدخلك صفحة الكورس — محاضراته أو تجاربه بالترتيب، واختباراته، وتقدمك فيه.","الزر بيقولك «كمّل من حيث وقفت» لو بدأت الكورس قبل كده.","من صفحة الكورس تقدر كمان تغادر الكورس لو انضممت بالغلط."],en:["This opens the course page: its lectures or experiments in order, its quizzes, and your progress in it.","The button says continue where you left off if you started the course before.","From the course page you can also leave the course if you joined by mistake."]},
{k:"lesson",keys:["محاضره الكورس","فيديو المحاضره","lesson video"],ar:["دي محاضرة الكورس: فيديو أو نظرية مكتوبة، وتقدم مشاهدتك بيتحفظ فتكمل من حيث وقفت.","المحاضرات مرتبة، وخلاص كل محاضرة بيفتح اللي بعدها لحد اختبارات الكورس وشهادته.","إتمام الكورس كله بيولد شهادة كورس باسمك في صفحة شهاداتي."],en:["This is a course lecture: a video or written theory, with your watching progress saved so you continue where you stopped.","Lectures are ordered; finishing each unlocks the next toward the course quizzes and certificate.","Completing the whole course issues a course certificate in your name on the My Certificates page."]},
{k:"teacher-create",id:/tcCreate|tcCCreate|tcModePlatform|tcModeCustom/,keys:["انشاء كورس","كورس من تجارب المنصه","كورس متكامل","create course"],ar:["ده إنشاء كورس للمعلم: يا كورس من تجارب المنصة الـ١٢٠ بالترتيب اللي تختاره، يا كورس متكامل بمحاضرات فيديو ونظريات واختبار نهائي وشهادة.","بعد الإنشاء بيتولد كود انضمام خاص بالكورس تبعته لطلابك، وتقدر تحط كلمة سر أو تشيلها من إدارة الكورس.","مساحة المعلم للمعلمين والمنظمات بس؛ دور المعلم بيمنحه مالك المنصة بعد طلب ترقية."],en:["This creates a teacher course: either a course from the platform's 120 experiments in your chosen order, or an integrated course with video lectures, theories, a final exam and a certificate.","Creation generates the course's join code to send your students, and you can set or remove a password from course management.","The teacher space is for teachers and organizations only; the teacher role is granted by the platform owner after an upgrade request."]},
{k:"quiz-builder",id:/qzBAddQ|qzBSave/,keys:["منشئ الاختبار","سؤال جديد","حفظ الاختبار","quiz builder"],ar:["ده منشئ اختبار الكورس: عنوان، واختبار نهاية كورس أو لا، ومدة بالدقائق، وأسئلة اختيار من متعدد من اختيارين لستة.","علّم الدائرة جنب الإجابة الصحيحة الوحيدة في كل سؤال؛ الحفظ بيرفض أي سؤال ناقص وبيسميه برقمه.","المدة المقترحة دقيقتان لكل سؤال، ومسحها خالص يعني امتحان من غير عدّاد."],en:["This is the course quiz builder: title, end-of-course flag, duration in minutes, and multiple-choice questions with two to six choices.","Mark the circle beside the single correct answer in each question; saving refuses any incomplete question and names it by number.","The suggested duration is two minutes per question; clearing it means an exam with no countdown."]},
{k:"promo",id:/promoSend/,keys:["طلب ترقيه","ترقيه لمعلم","upgrade request"],ar:["ده زر إرسال طلب الترقية للمالك: لو إنت معلم فعلًا وعايز حساب معلم، أو عندك منظمة وعايز حساب منظمة.","طلب المعلم مجاني، وطلب المنظمة مدفوع. الطلب بيوصل للمالك في لوحته وبيرد بالموافقة أو الرفض.","نتيجة الطلب بتظهر لك هنا وبتوصلك كإشعار، وبعد الموافقة مساحة المنظمات بتتفتح لحسابك."],en:["This sends an upgrade request to the owner: a teacher account if you really teach, or an organization account for your organization.","The teacher request is free; the organization one is paid. The request reaches the owner in his dashboard and he approves or rejects.","The result appears here and arrives as a notification; after approval the organizations workspace opens for your account."]},
{k:"hub-profile",nav:"scr-profile",keys:["الملف الشخصي","profile"],ar:["ده مدخل الملف الشخصي: صورتك واسمك المستعار ونبذتك، وهي اللي بتظهر لأصدقائك وفي الترتيب.","تعديل الملف بيتحفظ على حسابك على السيرفر وبيظهر على أي جهاز.","الاسم المستعار هو اللي بيبان للناس؛ بريدك مش بيظهر في ملفك العام."],en:["This is the profile entrance: your photo, nickname and about text, shown to friends and on the leaderboard.","Profile edits save to your server account and appear on any device.","Your nickname is what people see; your email does not appear on your public profile."]},
{k:"hub-store",nav:"scr-store",keys:["المتجر","store"],ar:["ده مدخل المتجر: حزم مواضيعية وأساسيات بتتشترى بالجواهر — إطارات وألقاب وثيمات، ودرع سلسلة ومحاولة إضافية لتحدي اليوم.","تقدر تهدي أي حزمة لصديق بنفس سعرها، وهتوصله على حسابه.","الشراء بيخصم من رصيد جواهرك على السيرفر فورًا وبيتسجل في مشترياتك."],en:["This is the store entrance: themed bundles and essentials bought with gems — frames, titles, themes, a streak shield and an extra daily attempt.","You can gift any bundle to a friend at the same price, landing on their account.","Buying debits your server gem balance at once and is recorded in your purchases."]},
{k:"hub-certs",nav:"scr-certs",keys:["شهاداتي","my certificates"],ar:["ده مدخل شهاداتي: شهادات إنجاز مجموعات التجارب وشهادات الكورسات اللي خلصتها.","تقدر تنزل أي شهادة وتتحقق منها بكودها اللي بيبدأ بـ CERT.","التحقق متاح لأي شخص حتى من غير حساب، وبيوري صاحب الشهادة وتاريخها وصحتها."],en:["This is My Certificates: achievement certificates for experiment groups and certificates for courses you finished.","You can download any certificate and verify it by its code, which starts with CERT.","Verification is open to anyone even without an account, showing the owner, date and validity."]},
{k:"hub-friends",nav:"scr-friends",keys:["الاصدقاء","friends"],ar:["ده مدخل الأصدقاء: بتضيف أصحابك بمعرفهم الشخصي، وكل متعلم ليه معرف خاص بيه في صفحته.","الأصدقاء بيظهروا معاك في الترتيب وتقدر تهديهم حزم من المتجر.","إضافة صديق مش بتدي له أي صلاحية على حسابك؛ هي للترتيب والإهداء بس."],en:["This is the Friends entrance: you add friends by their personal ID; every learner has one on their page.","Friends appear with you on the leaderboard and you can gift them store bundles.","Adding a friend grants them no power over your account; it is for ranking and gifting only."]},
{k:"hub-invites",nav:"scr-invites",keys:["الدعوات","كودي الشخصي","invites"],ar:["ده مدخل الدعوات: كودك الشخصي ورابط دعوتك، ابعتهم لأي حد ولما يسجل بيهم بتكسب جواهر.","الكود بيتحط في خانة كود الدعوة وقت إنشاء الحساب، وبيبان عندك مين سجل بكودك.","الدعوات ليها حد أقصى محسوب لحسابك، والمكافأة بتوصلك بعد تسجيل صديقك وإكماله أول تجربة."],en:["This is the Invites entrance: your personal code and invite link; share them and earn gems when someone registers with them.","The code goes in the invite field at sign-up, and you can see who registered with yours.","Invites have a counted cap for your account, and the reward arrives after your friend registers and completes a first experiment."]},
{k:"hub-feedback",nav:"scr-feedback",keys:["قيّمنا","قيمنا","تقييم المنصه","rate us"],ar:["ده مدخل «قيّمنا»: بتقيّم المنصة بالنجوم وبتكتب رأيك وأفكارك.","تقييمك بيوصل لفريق المنصة مباشرة وبيساعد في تطويرها.","النجوم لوحدها مش كفاية؛ جملة واحدة عن اللي عجبك أو ضايقك بتفرق أكتر."],en:["This is Rate Us: you rate the platform with stars and write your opinion and ideas.","Your feedback reaches the platform team directly and helps improve it.","Stars alone are not enough; one sentence about what pleased or annoyed you matters more."]},
{k:"appearance",nav:"scr-appearance",keys:["المظهر واللغه","الثيم","appearance"],ar:["ده مدخل المظهر واللغة: الثيم الفاتح والداكن، واللغة عربي أو إنجليزي، للمنصة كلها.","التغيير بيطبق فورًا وبيتحفظ، وكل النصوص والمعادلات والأزرار بتتبع اختيارك.","أسماء أزرار غرفة التجربة بتفضل إنجليزية في الوضعين، وجمل الإرشاد بتتبع لغتك."],en:["This is Appearance and language: light and dark theme, Arabic or English, for the whole platform.","Changes apply at once and persist; all texts, equations and buttons follow your choice.","Experiment-room button names stay English in both modes, while guidance sentences follow your language."]},
{k:"install",nav:"scr-install",keys:["تثبيت التطبيق","install the app"],ar:["ده مدخل تثبيت التطبيق: أيقونة أوربيتا على شاشة جهازك تفتح المنصة زي تطبيق مستقل.","التثبيت مش بينزل نسخة تانية من حسابك؛ هو نفس حسابك وتقدمك على السيرفر.","لو زر التثبيت مش ظاهر، متصفحك بيضيف الأيقونة من قائمته: «إضافة إلى الشاشة الرئيسية»."],en:["This is app installation: an Orbita icon on your device screen opening the platform like a standalone app.","Installing does not create another copy of your account; it is the same account and server progress.","If the install button is absent, your browser adds the icon from its menu: Add to Home Screen."]},
{k:"theme-toggle",id:/lgThemeToggle|apprTh/,keys:["الوضع الليلي","الثيم الفاتح","dark mode","light mode"],ar:["ده مبدل المظهر: بيقلب المنصة بين الفاتح والداكن فورًا.","اختيارك بيتحفظ وبيفضل بعد ما تقفل وتفتح، وعلى الشاشات كلها بما فيها غرف التجارب.","الداكن أريح للعين بالليل، والفاتح أوضح في إضاءة قوية؛ المحتوى نفسه في الاتنين."],en:["This is the appearance toggle: it flips the platform between light and dark at once.","Your choice persists across sessions and applies on every screen including experiment rooms.","Dark is easier on the eyes at night, light clearer in bright light; the content is identical."]},
{k:"lang-toggle",id:/lgLangToggle|apprLang/,keys:["تغيير اللغه","language toggle","english arabic"],ar:["ده مبدل اللغة: بيقلب واجهة المنصة كلها بين العربية والإنجليزية، بما فيها النظريات والتعليمات وأنا أوربي.","الاتجاه بيتبدل مع اللغة: العربي من اليمين والإنجليزي من الشمال، والأرقام والمعادلات بتفضل مقروءة صح.","اختيارك بيتحفظ لحسابك وجلستك الجاية."],en:["This is the language toggle: it flips the whole platform interface between Arabic and English, including theories, instructions and me, Orbi.","Direction flips with language: Arabic right-to-left, English left-to-right, with numbers and equations staying readable.","Your choice persists for your account and next session."]},
{k:"logout",id:/openLoginBtn/,keys:["تسجيل الخروج","sign out","log out"],ar:["ده زر تسجيل الخروج: بيقفل جلستك على الجهاز ده ويرجعك لصفحة الدخول.","تقدمك وجواهرك وشهاداتك محفوظة على السيرفر وترجع تلاقيها لما تدخل تاني.","اخرج دايمًا لو الجهاز مشترك مع حد تاني."],en:["This signs you out: it ends your session on this device and returns to the sign-in page.","Your progress, gems and certificates stay saved on the server for your next sign-in.","Always sign out on a shared device."]},
{k:"orbi-fab",id:/orbiFab/,keys:["زرار اوربي العائم","الزر العائم","floating orbi"],ar:["ده زري العائم أنا أوربي: دوسه بيفتح محادثتي فوق الشاشة اللي إنت فيها، وقفلها بيرجعك لنفس الشاشة ونفس مكان التمرير.","الزر نفسه بيتحرك: اسحبه لأي مكان يعجبك ومكانه بيتحفظ، وتقدر تخفيه أو ترجع مكانه من إعداداتي.","أنا عارف إنت واقف فين: اسألني «أعمل إيه دلوقتي؟» وأنا أجاوبك من حالة شاشتك الحالية."],en:["This is my floating Orbi button: tapping it opens my chat over your current screen, and closing returns you to the same screen and scroll place.","The button itself drags: move it anywhere and its place is saved; you can hide it or reset its place in my settings.","I know where you are standing: ask me what do I do now and I answer from your current screen's state."]},
{k:"orbi-mic",id:/orbiMic/,keys:["الادخال الصوتي","الميكروفون","voice input"],ar:["ده زر الإدخال الصوتي: اتكلم وأنا أكتب كلامك في خانة السؤال وبعدين أجاوبك.","المتصفح هيطلب إذن الميكروفون أول مرة؛ من غير الإذن الزر مش هيشتغل.","الكلام الواضح القصير بيتعرف عليه أحسن، خصوصًا أسماء التجارب والقوانين."],en:["This is voice input: speak and I write your words into the question box, then answer.","The browser asks microphone permission the first time; without it the button cannot work.","Short clear speech is recognized best, especially experiment and law names."]},
{k:"orbi-attach",id:/orbiAttach/,keys:["ارفاق صوره","attach an image"],ar:["ده زر إرفاق صورة: ابعت لي صورة مسألة أو جهاز أو شاشة وأنا أشرحها لك.","الصورة بتتصغر تلقائيًا قبل الإرسال، وبتروح لمخي الذكي مع سؤالك.","اكتب سؤالك مع الصورة عشان إجابتي تبقى على قد اللي إنت عايزه بالظبط."],en:["This attaches an image: send me a photo of a problem, apparatus or screen and I explain it.","The image is downscaled automatically before sending, and goes to my smart brain with your question.","Write your question with the image so my answer matches exactly what you want."]},
{k:"orbi-send",id:/orbiSend/,keys:["زرار الارسال","زر الارسال","send button"],ar:["ده زر إرسال سؤالك ليّا: بيبعت اللي كتبته في الخانة وأنا أرد في نفس المحادثة.","تقدر كمان تدوس Enter من لوحة المفاتيح لنفس النتيجة.","الأسئلة عن المنصة بجاوبها محليًا فورًا من محتواها، والمفتوحة بتروح لمخي الذكي."],en:["This sends your question to me: it posts what you typed and I reply in the same conversation.","Pressing Enter on the keyboard does the same.","Platform questions I answer locally at once from its content; open ones go to my smart brain."]},
{k:"orbi-explain-btn",id:/orbiExplain/,keys:["اشرح عنصر","explain an element"],ar:["ده زر «اشرح عنصر» بتاعي: دوسه وبعدين المس أي زرار أو عنصر في أي شاشة — الرئيسية أو الغرفة أو الجدول أو الرسم أو الامتحان أو الكورسات أو الإعدادات — وأنا أشرحه لك بعمق وبسياق شاشتك.","اللمسة في وضع الشرح مش بتنفذ الزر؛ هي بتختاره للشرح بس، والعنصر بيتنور لحظة عشان تعرف أنا بشرح إيه.","للإلغاء دوس زر الإلغاء في الشريط اللي بيظهر أو دوس Esc. وفي امتحان تجربة مقفل أنا مش هشرح عناصر الغرفة، ده شرط الامتحان."],en:["This is my Explain an element button: tap it, then touch any button or element on any screen — home, room, table, graph, exam, courses or settings — and I explain it in depth with your screen's context.","The tap in explain mode does not execute the button; it only selects it for explanation, and the element lights up briefly so you know what I am explaining.","Cancel from the bar that appears or press Esc. In a locked experiment exam I will not explain room elements; that is the exam's rule."]},
{k:"orbi-settings",id:/orbiPageSetBtn/,keys:["اعدادات اوربي","orbi settings"],ar:["ده زر إعداداتي أنا أوربي: الردود الصوتية وصوتها، ونطاق الأسئلة، وتفصيل الإجابة، وأسلوب الشرح، وإظهار زري العائم ومكانه.","نطاق «المنصة فقط» بيخليني أجاوب من محتوى أوربيتا بس ومبعتش حاجة لمخي الذكي.","الإعدادات بتتحفظ وبتفضل بعد ما تقفل وتفتح."],en:["This is my Orbi settings button: voice replies and their voice, question scope, answer detail, explanation style, and showing my floating button and its place.","Platform-only scope keeps me answering from Orbita content only, sending nothing to my smart brain.","Settings persist across sessions."]},
{k:"auth-signin",id:/btnSignin|tabSignin/,keys:["تسجيل الدخول","sign in"],ar:["ده تسجيل الدخول: بريدك وكلمة سرك وترجع لحسابك بتقدمك وجواهرك وكورساتك زي ما سبتها.","لو نسيت كلمة السر، «نسيت كلمة السر؟» بيبعت لك كود تحقق على بريدك تعيّن بيه واحدة جديدة.","الدخول محتاج حساب مؤكد البريد؛ الكود اللي وصلك وقت التسجيل هو اللي بيأكده."],en:["This is sign-in: your email and password return you to your account with progress, gems and courses as you left them.","Forgot your password? The forgot link sends a verification code to your email to set a new one.","Sign-in needs an email-confirmed account; the code sent at registration is what confirms it."]},
{k:"auth-register",id:/btnRegister|tabRegister/,keys:["انشاء حساب","create account","register"],ar:["ده إنشاء حساب جديد: اسم وبريد وكلمة سر، وبيوصلك كود تحقق من ٦ أرقام على بريدك لإتمام التسجيل.","لو عندك كود دعوة من صديق حطه في خانته وقت التسجيل عشان مكافأته تتحسب.","الحساب المسجل هو اللي بيحفظ تقدمك وشهاداتك وكورساتك على السيرفر؛ الزائر ما بيتحفظلوش حاجة."],en:["This creates a new account: name, email and password, with a 6-digit verification code sent to your email to finish.","If a friend gave you an invite code, put it in its field at registration so their reward counts.","A registered account is what saves your progress, certificates and courses on the server; a guest saves nothing."]},
{k:"auth-guest",id:/btnGuest/,keys:["الدخول كزائر","guest"],ar:["ده الدخول كزائر: بتتفرج على المنصة ٥ دقائق من غير حساب، والعدّاد ظاهر على الشاشة.","الزائر ما بيتحفظلوش تقدم ولا جواهر ولا شهادات ولا كورسات.","عجبك اللي شفته؟ أنشئ حساب وكمل بجد من نفس المكان."],en:["This is guest entry: you browse the platform for 5 minutes without an account, with the countdown on screen.","A guest saves no progress, gems, certificates or courses.","Like what you see? Create an account and continue for real from the same place."]},
{k:"auth-verify",id:/btnVerify|linkResend/,keys:["كود التحقق","verification code"],ar:["دي خانة كود التحقق: اكتب أحدث كود من ٦ أرقام وصلك على بريدك لإتمام التسجيل أو تعيين كلمة سر جديدة.","صلاحية الكود ساعة من وقت إرساله؛ لو انتهى دوس «إعادة إرسال الكود» واكتب أحدث كود يوصلك.","بص في مجلد الرسائل المزعجة لو الكود ما ظهرش في صندوق الوارد."],en:["This is the verification-code field: enter the latest 6-digit code sent to your email to finish registration or set a new password.","A code stays valid one hour from sending; if it expired, resend and enter the newest code that arrives.","Check the spam folder if the code is not in your inbox."]},
{k:"about",id:/infoFab/,keys:["عن اوربيتا","about orbita"],ar:["ده زر «عن أوربيتا»: بيعرّفك بالمنصة — إيه هي، ولمين، وإزاي المختبر والكورسات وأوربي بيشتغلوا مع بعض.","مكانه فوق في صفحة الدخول عشان اللي لسه ما سجلش يعرف هو داخل على إيه.","سطر Made by تحت في نفس الصفحة هو توقيع صاحب المنصة."],en:["This is About Orbita: it introduces the platform — what it is, who it is for, and how the lab, courses and Orbi work together.","It sits at the top of the sign-in page so a newcomer knows what they are entering.","The Made by line at the bottom of the same page is the platform maker's signature."]},
{k:"cert-verify",id:/cvBtn/,keys:["التحقق من شهاده","verify certificate"],ar:["ده زر التحقق من شهادة: اكتب كود الشهادة اللي بيبدأ بـ CERT وهيظهر صاحبها وتاريخ إصدارها وصحتها.","التحقق متاح لأي شخص حتى من غير حساب، فأي جهة تقدر تتأكد من شهادتك.","شهادة ملغية أو كود غلط بيبانوا فورًا في نتيجة التحقق."],en:["This verifies a certificate: type the code starting with CERT and its owner, issue date and validity appear.","Verification is open to anyone even without an account, so any party can confirm your certificate.","A revoked certificate or wrong code shows at once in the result."]},
{k:"store-buy",keys:["شراء من المتجر","اهداء حزمه","buy","gift bundle"],ar:["ده زر الشراء أو الإهداء في المتجر: بيخصم سعر العنصر بالجواهر من رصيدك وبيضيفه لحسابك أو لحساب الصديق اللي اخترته.","قبل التأكيد بيظهر لك السعر والرصيد بعد الشراء عشان ما تتفاجئش.","المشتريات بتتسجل على السيرفر؛ العنصر اللي اشتريته بيبقى بتاعك على أي جهاز."],en:["This is the store buy or gift button: it debits the item's gem price from your balance and adds it to your account or your chosen friend's.","Before confirming, the price and your balance after buying are shown so there are no surprises.","Purchases are recorded on the server; what you bought is yours on any device."]}
];
function elNormLabel(el){
  var t="";
  try{t=el.getAttribute("aria-label")||el.getAttribute("title")||"";}catch(e){}
  if(!t){try{t=(el.innerText||el.textContent||"");}catch(e){}}
  t=String(t).replace(/\s+/g," ").trim();
  if(t.length>90)t=t.slice(0,90).trim()+"…";
  return t;
}
function elScreenName(scr){
  var M={"scr-home":["الرئيسية","Home"],"scr-exps":["المختبر","the Laboratory"],"scr-exp":["صفحة التجربة","the experiment page"],
  "scr-courses":["الكورسات","Courses"],"scr-course":["صفحة الكورس","the course page"],"scr-orbi":["صفحة أوربي","Orbi's page"],
  "scr-settings":["حسابي","My Account"],"scr-profile":["الملف الشخصي","Profile"],"scr-store":["المتجر","the Store"],
  "scr-certs":["شهاداتي","My Certificates"],"scr-friends":["الأصدقاء","Friends"],"scr-invites":["الدعوات","Invites"],
  "scr-feedback":["قيّمنا","Rate Us"],"scr-appearance":["المظهر واللغة","Appearance and language"],"scr-install":["تثبيت التطبيق","Install"],
  "scr-login":["تسجيل الدخول","Sign in"],"scr-teacher":["مساحة المعلم","the Teacher Space"],"scr-rank":["الترتيب","the Leaderboard"],
  "scr-progress":["تقدمي","My Progress"],"scr-instruments":["الأدوات","the Instruments"],"scr-instrument":["بطاقة الأداة","the instrument sheet"],
  "scr-info":["عن أوربيتا","About Orbita"],"scr-owner":["لوحة المالك","the owner panel"],"scr-owner-stats":["الإحصائيات","Statistics"],
  "scr-owner-accounts":["حسابات الجلسة","session accounts"],"scr-owner-gifts":["هدايا المالك","owner gifts"],
  "scr-owner-requests":["طلبات التجارب","experiment requests"],"scr-owner-promo":["رسائل الترقية","promotion messages"],
  "scr-owner-feedback":["تقييمات المستخدمين","user feedback"],"scr-owner-exps":["إظهار التجارب","experiment visibility"],
  "scr-owner-ann":["إعلان الرئيسية","the home announcement"],"scr-owner-reset":["تصفير التقدم","reset progress"],
  "scr-owner-mod":["الإشراف","Moderation"],"scr-owner-users":["المستخدمون","Users"],
  "scr-tasks":["المهام اليومية","Daily Tasks"]};
  var m=M[scr];return m?L(m[0],m[1]):L("الشاشة الحالية","the current screen");
}
function elMatch(el){
  if(!el||!el.getAttribute)return null;
  var id=el.id||"",ww=el.getAttribute("data-ww")||"",nav=el.getAttribute("data-nav")||"",
      cls=(typeof el.className==="string")?el.className:"",label=norm(elNormLabel(el));
  var i,e;
  for(i=0;i<EL_GUIDE.length;i++){e=EL_GUIDE[i];
    if(e.ww&&ww===e.ww)return e;
    if(e.id&&id&&e.id.test(id))return e;
  }
  if(nav)for(i=0;i<EL_GUIDE.length;i++){e=EL_GUIDE[i];if(e.nav===nav)return e;}
  for(i=0;i<EL_GUIDE.length;i++){e=EL_GUIDE[i];if(e.cls&&e.cls.test(cls))return e;}
  if(label)for(i=0;i<EL_GUIDE.length;i++){e=EL_GUIDE[i];
    for(var j=0;j<e.keys.length;j++){var kk=norm(e.keys[j]);if(kk&&label.indexOf(kk)>=0)return e;}}
  return null;
}
function elContextLines(entry){
  var out=[];
  try{
    var scr=(typeof currentScreen!=="undefined")?currentScreen:"";
    var eff=(scr==="scr-orbi")?ctxScreen:scr;
    out.push(L("إنت دلوقتي في ","You are now on ")+elScreenName(eff)+".");
    var snap=null;try{snap=harvestBench();}catch(e){}
    if(snap){
      var ce=null;try{if(typeof CATALOG!=="undefined")CATALOG.forEach(function(x){if(x.n===snap.n)ce=x;});}catch(e){}
      if(ce)out.push(L("التجربة المفتوحة: ","Open experiment: ")+expTitle(ce)+L(" (تجربة "," (experiment ")+num(snap.n)+").");
      if(snap.inLab){
        out.push(L("قراءاتك المسجلة لحد دلوقتي: ","Readings recorded so far: ")+num(snap.rowTotal)+".");
        if(snap.stateText)out.push(L("حالة المنصة دلوقتي: ","Bench state now: ")+snap.stateText.slice(0,180));
        if(snap.finished)out.push(L("إنت أنهيت التجربة دي خلاص ونتيجتها اتثبتت.","You already finished this experiment and its result is fixed."));
      }else{
        out.push(L("إنت لسه في خطوة الهدف والنظرية، ما دخلتش المعمل بعد.","You are still on the aim-and-theory step; you have not entered the lab yet."));
      }
    }
    var timer=document.getElementById("qzTimer");
    if(timer&&timer.offsetParent!==null){
      var head=(document.body.innerText||"").match(/(?:سؤال|Question)\s*[٠-٩0-9]+\s*(?:من|of)\s*[٠-٩0-9]+/);
      out.push(L("الامتحان شغال دلوقتي، الوقت الباقي ","The exam is running now, time left ")+timer.textContent.replace("⏱","").trim()+(head?L("، وإنت في ","; you are on ")+head[0]+".":"."));
    }
    var exT=document.getElementById("orbExamTimer");
    if(exT&&exT.style.display!=="none"&&exT.textContent){
      out.push(L("امتحان التجربة شغال، الوقت الباقي ","The experiment exam is running, time left ")+exT.textContent.trim()+".");
    }
    if(eff==="scr-settings"||eff==="scr-appearance"){
      out.push(L("لغتك الحالية: ","Your current language: ")+(isEn()?"English":"العربية")+
        L("، والمظهر: ","; appearance: ")+(document.documentElement.getAttribute("data-theme")==="dark"||document.body.classList.contains("dark")?L("داكن","dark"):L("فاتح","light"))+".");
    }
    if(eff==="scr-home"){
      var g=document.getElementById("hubGems"),x=document.getElementById("hubXp");
      if(g&&g.textContent)out.push(L("رصيدك الظاهر: ","Your shown balance: ")+g.textContent.trim()+L(" جوهرة"," gems")+(x&&x.textContent?L(" و"," and ")+x.textContent.trim()+" XP":"")+".");
    }
  }catch(e){}
  return out;
}
function elCompose(entry,label){
  var parts=isEn()?entry.en:entry.ar;
  var head=label?("«"+label+"»\n"):"";
  var ctx=elContextLines(entry);
  var text=head+parts.join("\n");
  if(ctx.length)text+="\n"+L("بسياق شاشتك: ","In your screen's context: ")+ctx.join(" ");
  return {text:text,state:"talking",
    source:L("المصدر: دليل عناصر المنصة وحالة شاشتك الحالية","Source: the platform element guide and your current screen state"),
    sugg:[{label:L("اشرح لي عنصر تاني باللمس","Explain another element by touch"),q:L("اشرح عنصر باللمس","explain an element by touch")},
          {label:L("أعمل إيه دلوقتي؟","What do I do now?"),q:L("اعمل ايه دلوقتي","what do I do now")}]};
}
function elGeneric(el,label){
  var kind=L("عنصر","element");
  try{
    var tag=(el.tagName||"").toLowerCase();
    if(tag==="button"||el.getAttribute("role")==="button")kind=L("زر","button");
    else if(tag==="input")kind=(el.type==="checkbox")?L("مفتاح تشغيل وإيقاف","on/off switch"):L("خانة كتابة","input field");
    else if(tag==="select")kind=L("قائمة اختيار","choice list");
    else if(tag==="a")kind=L("رابط","link");
    else if(tag==="canvas"||tag==="svg")kind=L("رسم","drawing");
    else if(tag==="table")kind=L("جدول","table");
  }catch(e){}
  var scr=(typeof currentScreen!=="undefined")?currentScreen:"";
  var eff=(scr==="scr-orbi")?ctxScreen:scr;
  var ar="ده "+kind+(label?(" اسمه «"+label+"»"):"")+" في "+elScreenName(eff)+". وظيفته باينة من اسمه ومكانه: هو جزء من شغل الشاشة دي، والضغط عليه بينفذ اللي اسمه بيقوله أو بيفتح القسم اللي بيشاور عليه، من غير ما يمس تقدمك المحفوظ.";
  var en="This is a "+kind+(label?(" named \""+label+"\""):"")+" on "+elScreenName(eff)+". Its job follows from its name and place: it is part of this screen's work, and tapping it does what its name says or opens the section it points to, without touching your saved progress.";
  var ctx=elContextLines(null);
  var text=(isEn()?en:ar);
  if(ctx.length)text+="\n"+L("بسياق شاشتك: ","In your screen's context: ")+ctx.join(" ");
  text+="\n"+L("لو عايز شرح أعمق لعنصر معين بالاسم، قولي اسمه زي ما هو مكتوب وأنا أشرحه لك بالتفصيل.","For a deeper explanation of a specific element, tell me its name exactly as written and I will detail it.");
  return {text:text,state:"talking",
    source:L("المصدر: دليل عناصر المنصة وحالة شاشتك الحالية","Source: the platform element guide and your current screen state"),
    sugg:[{label:L("اشرح لي عنصر تاني باللمس","Explain another element by touch"),q:L("اشرح عنصر باللمس","explain an element by touch")}]};
}
function elExamLocked(){
  try{return !!(window.ORB_EXAM_LOCKED&&window.ORB_EXAM_LOCKED());}catch(e){return false;}
}
function elementAnswer(q){
  var hasMarker=/(زرار|زر|ايقونه|عنصر|button|icon|element)/.test(q);
  var wantsExplain=/(اشرح|فايده|بيعمل ايه|بيعمل|وظيفه|يعني ايه|what does|explain|what is the)/.test(q);
  if(/(اشرح عنصر باللمس|explain an element by touch|اشرح لي عنصر)/.test(q)){
    setTimeout(function(){try{startExplainPick();}catch(e){}},650);
    return {text:L("تمام، فعّلت وضع شرح العناصر: اقفل المحادثة لو حابب، والمس أي زرار أو عنصر في أي شاشة — الرئيسية أو الغرفة أو الجدول أو الرسم أو الامتحان أو الكورسات أو الإعدادات — وأنا أشرحه لك بعمق وبسياق شاشتك. اللمسة مش هتنفذ الزر، هتختاره للشرح بس.","Done, explain mode is on: close the chat if you like, then touch any button or element on any screen — home, room, table, graph, exam, courses or settings — and I will explain it in depth with your screen's context. The tap will not execute the button; it only selects it for explanation."),state:"talking"};
  }
  var best=null,bestLen=0;
  for(var i=0;i<EL_GUIDE.length;i++){
    var e=EL_GUIDE[i];
    for(var j=0;j<e.keys.length;j++){
      var kk=norm(e.keys[j]);
      if(kk&&q.indexOf(kk)>=0&&kk.length>bestLen){best=e;bestLen=kk.length;}
    }
  }
  if(!best){
    if(hasMarker&&wantsExplain){
      return {text:L("أقدر أشرح لك أي عنصر في المنصة بالاسم أو باللمس. قولي اسم الزر زي ما هو مكتوب — زي «زرار الجدول» أو «زر التسليم» أو «تحدي اليوم» — أو دوس زر «اشرح عنصر» اللي فوق في المحادثة والمس العنصر نفسه في أي شاشة وأنا أشرحه لك بسياقه.","I can explain any platform element by name or by touch. Tell me the button's name as written — like the table button, the submit button or the daily challenge — or tap the Explain an element button above in this chat and touch the element itself on any screen, and I will explain it in context."),state:"talking",
        sugg:[{label:L("اشرح لي عنصر باللمس","Explain an element by touch"),q:L("اشرح عنصر باللمس","explain an element by touch")}]};
    }
    return null;
  }
  if(!hasMarker&&!wantsExplain)return null;
  if(elExamLocked()&&best.k.indexOf("room-")===0){
    return {text:L("الامتحان مقفل: أنا مش هشرح عناصر الغرفة أثناء المحاولة، ده شرط الامتحان نفسه. خلص امتحانك الأول وبعدها أشرح لك أي عنصر بالتفصيل.","Exam locked: I will not explain room elements during the attempt; that is the exam's own rule. Finish your exam first, then I will detail any element."),state:"talking"};
  }
  return elCompose(best,"");
}
/* ----- tap-to-explain picking mode ----- */
var elPicking=false,elPickBar=null,elPickHi=null;
function elPickBanner(){
  if(elPickBar)return elPickBar;
  var bar=document.createElement("div");
  bar.id="orbiExplainBar";
  bar.setAttribute("role","status");
  bar.style.cssText="position:fixed;z-index:120;inset-inline:10px;top:calc(env(safe-area-inset-top,0px) + 10px);display:none;align-items:center;gap:10px;background:var(--ink);color:var(--bg);border-radius:14px;padding:10px 12px;box-shadow:0 10px 30px rgba(0,0,0,.35);font-size:.92rem;font-weight:600";
  var tx=document.createElement("span");tx.style.flex="1";tx.id="orbiExplainBarTx";
  var cancel=document.createElement("button");cancel.type="button";cancel.id="orbiExplainCancel";
  cancel.style.cssText="flex:0 0 auto;border:1px solid currentColor;background:transparent;color:inherit;border-radius:999px;padding:6px 14px;font:inherit;cursor:pointer";
  cancel.addEventListener("click",function(ev){ev.preventDefault();ev.stopPropagation();stopExplainPick();});
  bar.appendChild(tx);bar.appendChild(cancel);
  document.body.appendChild(bar);
  elPickBar=bar;return bar;
}
function startExplainPick(){
  if(elExamLocked()){
    deliverRes({text:L("الامتحان مقفل: وضع شرح العناصر مش هيشتغل جوه الغرفة أثناء المحاولة. خلص امتحانك وبعدها المس أي عنصر وأنا أشرحه.","Exam locked: explain mode will not run inside the room during the attempt. Finish your exam, then touch any element and I will explain it."),state:"talking"});
    return;
  }
  elPicking=true;
  var bar=elPickBanner();
  bar.querySelector("#orbiExplainBarTx").textContent=L("المس أي زرار أو عنصر في الشاشة وأنا أشرحه لك — اللمسة مش هتنفذه.","Touch any button or element on screen and I will explain it — the tap will not execute it.");
  bar.querySelector("#orbiExplainCancel").textContent=L("إلغاء","Cancel");
  bar.style.display="flex";
  closePanel();
}
function stopExplainPick(){
  elPicking=false;
  if(elPickBar)elPickBar.style.display="none";
  if(elPickHi){elPickHi.style.outline="";elPickHi.style.outlineOffset="";elPickHi=null;}
}
function elPickTarget(t){
  if(!t||!t.closest)return null;
  var el=t.closest("button,a,input,select,textarea,[role='button'],[data-nav],canvas,table,.qzopt,.hubcard,.ww-tool,.ww-step");
  if(!el)el=t;
  if(el.id==="orbiExplainCancel"||(elPickBar&&elPickBar.contains(el)))return null;
  return el;
}
document.addEventListener("click",function(ev){
  if(!elPicking)return;
  var el=elPickTarget(ev.target);
  if(!el)return;
  ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
  var label=elNormLabel(el);
  var entry=elMatch(el);
  stopExplainPick();
  elPickHi=el;
  try{el.style.outline="3px solid var(--teal,#0a7a5c)";el.style.outlineOffset="2px";}catch(e){}
  setTimeout(function(){if(elPickHi===el){el.style.outline="";el.style.outlineOffset="";elPickHi=null;}},1600);
  if(elExamLocked()&&entry&&entry.k.indexOf("room-")===0){
    openPanel();
    deliverRes({text:L("الامتحان مقفل: مش هشرح عناصر الغرفة أثناء المحاولة.","Exam locked: I will not explain room elements during the attempt."),state:"talking"});
    return;
  }
  addMsg("me",L("اشرح لي: ","Explain for me: ")+(label||L("العنصر ده","this element")));
  pushConv("user",L("اشرح لي العنصر: ","Explain the element: ")+label);
  var res=entry?elCompose(entry,label):elGeneric(el,label);
  if((typeof currentScreen!=="undefined")&&currentScreen!=="scr-orbi")openPanel();
  deliverRes(res);
  pushConv("assistant",res.text);
},true);
document.addEventListener("keydown",function(ev){
  if(elPicking&&ev.key==="Escape")stopExplainPick();
},true);
window.__orbiExplainPick=startExplainPick;
/* explain buttons in the panel head and on Orbi's page */
function elInjectButtons(){
  function mk(id){
    var b=document.createElement("button");
    b.type="button";b.id=id;b.className="btn sm";
    b.style.cssText="flex:0 0 auto;white-space:nowrap";
    b.textContent=L("؟ اشرح عنصر","? Explain element");
    b.setAttribute("aria-label",L("اشرح لي أي عنصر باللمس","Explain any element by touch"));
    b.addEventListener("click",function(){startExplainPick();});
    return b;
  }
  var head=document.querySelector("#orbiPanel .orbi-phead");
  if(head&&!document.getElementById("orbiExplainBtn")){
    var close=document.getElementById("orbiClose");
    var b1=mk("orbiExplainBtn");
    if(close&&close.parentNode===head)head.insertBefore(b1,close);else head.appendChild(b1);
  }
  var phead=document.querySelector("#scr-orbi .orbi-page-head");
  if(phead&&!document.getElementById("orbiExplainBtnP")){
    var gear=document.getElementById("orbiPageSetBtn");
    var b2=mk("orbiExplainBtnP");
    if(gear&&gear.parentNode===phead)phead.insertBefore(b2,gear);else phead.appendChild(b2);
  }
  var bA=document.getElementById("orbiExplainBtn"),bB=document.getElementById("orbiExplainBtnP");
  if(bA)bA.textContent=L("؟ اشرح عنصر","? Explain element");
  if(bB)bB.textContent=L("؟ اشرح عنصر","? Explain element");
}
elInjectButtons();
setTimeout(elInjectButtons,800);

function answer(qRaw){
  lastConf=1;
  var q=norm(qRaw),qt=toks(qRaw),iv=intents(q);
  var isEnQ=/[a-z]/.test(q)&&!/[؀-ۿ]/.test(q);
  /* conversational intents */
  var greet=/^(السلام|سلام|مرحبا|اهلا|اهلاً|هلا|هاي|صباح|مساء|hello|hi|hey|salam|good morning|good evening)/.test(q)||q.indexOf("السلام عليكم")>=0;
  var howru=q.indexOf("عامل ايه")>=0||q.indexOf("ازيك")>=0||q.indexOf("اخبارك")>=0||q.indexOf("how are you")>=0;
  var whoare=q.indexOf("مين انت")>=0||q.indexOf("اسمك ايه")>=0||q.indexOf("who are you")>=0||q.indexOf("عرف بنفسك")>=0||q.indexOf("your name")>=0;
  var thanks=/شكرا|متشكر|تسلم|thanks|thank you|thx/.test(q);
  /* word boundaries are load-bearing here: باي is also a substring
     of الكهربائي (electric) after normalization, and a substring
     match once turned every electricity experiment title into a
     farewell */
  var bye=/(^|\s)(مع السلامه|باي|اشوفك|goodbye|bye|see you)(\s|$)/.test(q);
  var whatdo=/انت (بتعمل|بتعرف)|بتعرف تعمل ايه|تقدر تعمل ايه|مساعده|ساعدني|help|what can you do|your abilities|ممكن تساعدني/.test(q);
  if(thanks){setState("celebrating",1500);confetti();return {text:L("العفو، أنا مبسوط إني ساعدتك. لو عندك سؤال عن تجربة أو قانون أو أداة، اسألني على طول.","You are welcome, glad I could help. If you have a question about an experiment, a law or an instrument, just ask."),state:"celebrating"};}
  if(bye){return {text:L("مع السلامة، وبالتوفيق في تجاربك. أنا هنا وقت ما تحتاجني، من الزرار الأخضر أو من خانة أوربي تحت.","Goodbye, and good luck with your experiments. I am here whenever you need me, from the green button or the Orbi slot below."),state:"greeting",hold:1200};}
  if(whoare){
    return {text:L("أنا أوربي، المساعد الذكي بتاع منصة أوربيتا. بفهم في تجارب المختبر كلها وفي قوانينها وأدواتها، وبعرف الكورسات والجواهر والشهادات والترتيب، وبقدر أوديك لأي حاجة في المنصة بزر واحد. اسألني مثلا: قانون بويل بيقول إيه؟","I am Orbi, the smart assistant of the Orbita platform. I know all the lab experiments, their laws and their instruments, plus courses, gems, certificates and the leaderboard, and I can take you anywhere on the platform with one button. Ask me, for example: what does Boyle's law say?"),state:"greeting",hold:1700};
  }
  if(whatdo){
    return {text:L("**أقدر أساعدك في إيه؟**\n- أشرح لك أي تجربة: هدفها وخطواتها وقانونها ونظريتها كاملة.\n- ألخص لك بطاقة أي أداة قياس، وأبعت لك ملف نظرية أي تجربة PDF بلينكه الحقيقي.\n- أجاوبك عن الكورسات والانضمام بكود، والجواهر وكسبها وأسعار المتجر.\n- أجاوبك عن الشهادات والتحقق منها، والأصدقاء والدعوات، والترتيب ومؤشر تقدم التعلم، وتحدي اليوم والسلسلة.\n- ولو مسجل دخولك، أقولك تقدمك الحقيقي وأرشح لك اللي تكمل بيه وأوريك نقاط ضعفك من دقتك الفعلية.\nجرّب: «ابعتلي نظرية تجربة ميلدي» أو «رشحلي تجربة أكمل بيها» أو «الميكرومتر بيقيس إيه؟»",
      "**What can I help you with?**\n- Explain any experiment: its aim, steps, law and full theory.\n- Summarize any measuring instrument sheet, and send you any experiment's theory PDF by its real link.\n- Answer about courses and joining by code, gems and earning them, and store prices.\n- Answer about certificates and verifying them, friends and invites, the leaderboard and the Learning Progress Index, the daily challenge and the streak.\n- And if you are signed in, tell you your real progress, recommend what to continue with, and show your weak points from your actual accuracy.\nTry: \"send me the theory of Melde's experiment\", \"recommend an experiment for me\", or \"what does the micrometer measure?\""),state:"talking",
      actions:[screenAction(L("افتح المختبر","Open the laboratory"),"scr-exps"),screenAction(L("افتح الكورسات","Open courses"),"scr-courses")]};
  }
  if(greet){
    return {text:L("وعليكم السلام ورحمة الله وبركاته، أهلا بيك في أوربيتا. أنا أوربي، مساعدك الذكي هنا. اسألني عن أي تجربة أو قانون أو أداة في المختبر، أو عن الكورسات والجواهر والشهادات، وهجاوبك من محتوى المنصة نفسه.","Peace be upon you, and welcome to Orbita. I am Orbi, your smart assistant here. Ask me about any experiment, law or instrument in the lab, or about courses, gems and certificates, and I will answer from the platform content itself."),state:"greeting",hold:1700};
  }
  if(howru){
    if(CFG.scope==="platform")return {text:L("أنا تمام والحمد لله، بس إعداداتي دلوقتي على أسئلة المنصة بس. اسألني عن تجربة أو قانون أو أي حاجة في أوربيتا وهجاوبك فورا.","I am fine, thanks, but my settings are currently limited to platform questions only. Ask me about an experiment, a law, or anything in Orbita and I will answer right away."),state:"talking"};
    return {text:L("أنا تمام والحمد لله، جاهز أساعدك. لو عندك سؤال في تجربة أو قانون أو أداة، قولي وأنا أشرحه لك.","I am great, thanks, and ready to help. If you have a question about an experiment, a law or an instrument, tell me and I will explain it."),state:"talking"};
  }
  /* about-the-platform intent: a question about the platform itself
     is platform knowledge, answered locally at full confidence, and
     never reaches any experiment path */
  var elRes=null;try{elRes=elementAnswer(q);}catch(e){elRes=null;}
  if(elRes){lastConf=1;return elRes;}
  var pAbout=null;try{pAbout=platformAbout(q);}catch(e){pAbout=null;}
  if(pAbout){ORBI_LAST.feat="platform";return pAbout;}
  /* follow-ups bind to the delivered topic memory only */
  var fuRes=null;try{fuRes=followUpAnswer(q);}catch(e){fuRes=null;}
  if(fuRes)return fuRes;
  if(typeof INDEX!=="undefined"&&INDEX&&INDEX.lang!==(isEn()?"en":"ar"))INDEX=null;
  var idx=buildIndex();
  var qtR=rawToks(qRaw);
  /* platform vocabulary: every identity token of every experiment,
     every instrument sheet token, and every help key and guide token.
     A Latin token outside this vocabulary is evidence of a topic the
     platform does not hold. */
  var vocab={};
  idx.exps.forEach(function(d){Object.keys(d.idSet||{}).forEach(function(t){vocab[t]=1;});});
  idx.inss.forEach(function(d){d.fields.forEach(function(f){Object.keys(f.raw||{}).forEach(function(t){vocab[t]=1;});});});
  idx.help.forEach(function(h){(h.keys||[]).forEach(function(kw){rawToks(kw).forEach(function(t){vocab[t]=1;});});Object.keys((h.search&&h.search.raw)||{}).forEach(function(t){vocab[t]=1;});});
  /* off-platform topic guard: two or more Latin tokens that appear in
     no identity card and in no platform vocabulary mark a foreign
     technical topic; the local engine must never answer it as if it
     were one of our experiments, so it falls through to the honest
     low-confidence path and on to the brain */
  var latAbsent=qtR.filter(function(t){return /^[a-z][a-z0-9]*$/.test(t)&&t.length>=3&&!vocab[t];});
  var extGuard=latAbsent.length>=2;
  /* content tokens of the question that no experiment identity and
     no platform vocabulary knows: evidence against any local
     experiment identification */
  var qContent=qtR.filter(function(t){return t.length>=4&&!ORBI_FRAME_Q[t];});
  var unmatched=qContent.filter(function(t){return !vocab[t];});
  /* instructions knowledge layer: questions about an experiment's
     instructions or practical work are platform questions, answered
     locally from the shipped instructions and bench facts, so they
     keep lastConf at 1 and never reach the brain */
  /* live bench context: contextual intents about the learner's own
     position inside a bench are answered from the live snapshot
     first. The foreign-topic guard above has already run, so an
     outside topic asked from inside a bench never reaches this
     layer, and a contextual question that names a different
     experiment falls back to the normal engine inside answerContext */
  var ctxRes=null;
  if(!extGuard){try{ctxRes=answerContext(q,qt,iv,isEnQ);}catch(e){ctxRes=null;}}
  if(ctxRes){if(ctxExp)ORBI_LAST.exp=ctxExp;return ctxRes;}
  var kbRes=null;
  if(!extGuard){try{kbRes=answerIns(q,qt,iv,isEnQ);}catch(e){kbRes=null;}}
  if(kbRes)return kbRes;
  /* personalization stage: first-person questions about the
     learner's own progress, weakness, standing or next step are
     answered from the account's real data (or honestly, for a
     guest). They carry no experiment identity, so they can never
     summon an experiment; the bench-context stage above has already
     had its turn, so "where am I" inside a bench keeps its meaning */
  var persRes=null;
  if(!extGuard){try{persRes=personalAnswer(q);}catch(e){persRes=null;}}
  if(persRes)return persRes;
  /* a question naming one specific course opens that course */
  var crsRes=null;
  if(!extGuard){try{crsRes=courseAnswer(q);}catch(e){crsRes=null;}}
  if(crsRes)return crsRes;
  /* explicit experiment number */
  var numMatch=q.match(/(?:تجربه|experiment|exp)\s*(\d{1,2})/);
  if(numMatch&&typeof CATALOG!=="undefined"){
    var nn=parseInt(numMatch[1],10),found=null;
    CATALOG.forEach(function(e){if(e.n===nn)found=e;});
    if(found){ORBI_LAST.exp=found.n;ORBI_LAST.alt=0;return composeExp(found,iv);}
  }
  /* direct reference to the experiment on screen */
  if(ctxExp&&(q.indexOf("التجربه دي")>=0||q.indexOf("this experiment")>=0||q.indexOf("التجربه الحاليه")>=0)&&typeof CATALOG!=="undefined"){
    var ce=null;CATALOG.forEach(function(e){if(e.n===ctxExp)ce=e;});
    if(ce){ORBI_LAST.exp=ce.n;ORBI_LAST.alt=0;return composeExp(ce,iv);}
  }
  /* score everything: field scores run on raw whole-word tokens
     only, and in parallel every experiment earns an identity score
     from the discriminative weight of the identity tokens the
     question actually names */
  /* identity scoring runs on identity-bearing tokens only: generic
     words (ORBI_GENERIC0) are removed before any field or identity
     score is computed, so they can neither create evidence nor
     inflate the field score that gates delivery */
  var qtID=qtR.filter(function(t){return !ORBI_GENERIC0[t];});
  /* the question's adjacent word pairs, one canonical token per
     written word, for the pair evidence inside the scoring loop */
  var qPairs=[];
  (function(){
    var canon=q.split(" ").map(function(w){var vs=titleVariants(w);return vs.length?vs[0]:"";});
    for(var i=0;i+1<canon.length;i++){
      if(canon[i].length>=3&&canon[i+1].length>=3&&!ORBI_GENERIC0[canon[i]]&&!ORBI_GENERIC0[canon[i+1]])qPairs.push(canon[i]+" "+canon[i+1]);
    }
  })();
  var bestExp=null,bestExpScore=0,bestExpAnchor=0,rankedExp=[];
  var bestId=0,secondId=0,winRec=null,winRec2=null;
  idx.exps.forEach(function(d){
    var s=scoreFields(d.fields,qtID,q);
    var a=anchorOf(d.fields,qtID,q,4);
    var id=0,titleRaw=d.fields[0].raw||{};
    qtID.forEach(function(t){
      id+=d.idW(t);
      /* a token from the experiment's own title is stronger identity
         evidence than the same token inside a goal text */
      if(titleRaw[t]&&((idx.idf[t]||99)<=8))id+=1;
    });
    if(q.length>=6&&norm(d.e.t).indexOf(q)>=0){s+=18;a+=18;id+=4;}
    /* the question quoting the experiment's full title, in either
       language, is the strongest identity evidence there is */
    var tArN=norm(d.e.t),tEnN=norm(((typeof EN_T!=="undefined")&&EN_T[d.e.n])||"");
    if(tArN.length>=6&&q.indexOf(tArN)>=0){s+=18;a+=18;id+=4;}
    else if(tEnN.length>=6&&q.indexOf(tEnN)>=0){s+=18;a+=18;id+=4;}
    /* the open experiment earns its context bonus only when the
       question actually identifies it; context alone never lifts an
       unrelated question */
    if(ctxExp&&d.e.n===ctxExp&&id>0)s+=14;
    /* coverage: an experiment whose identity card covers more of the
       question's own tokens is likelier to be its subject than one
       covering a single token, however rare; frequency weighting
       alone once let a lone qualifier (للإلكترون) crown the wrong
       experiment over the one covering the whole phrase */
    var cov=0;
    qtID.forEach(function(t){if(d.idSet[t])cov++;});
    if(cov>1)id+=cov-1;
    /* adjacent-pair evidence: a two-word phrase of the question
       appearing in the identity token stream (الطول الموجي in the
       goal of the electron-diffraction experiment) outranks the
       same words scattered across unrelated cards */
    var pairBonus=0;
    for(var pi=0;pi<qPairs.length;pi++){
      if(d.idText.indexOf(qPairs[pi])>=0)pairBonus+=2;
    }
    id+=Math.min(4,pairBonus);
    var rec={e:d.e,s:s,a:a,id:id,d:d};
    rankedExp.push(rec);
    if(id>bestId){secondId=bestId;winRec2=winRec;bestId=id;winRec=rec;}
    else if(id>secondId){secondId=id;winRec2=rec;}
    if(s>bestExpScore){bestExpScore=s;bestExp=d.e;bestExpAnchor=a;}
  });
  rankedExp.sort(function(a,b){return b.s-a.s;});
  var bestIns=null,bestInsScore=0,bestInsAnchor=0,rankedIns=[];
  var nmIns=null,nmInsScore=0,nmInsAnchor=0;
  idx.inss.forEach(function(d){
    var s=scoreFields(d.fields,qtR,q);
    var nmHit=qtR.some(function(t){return d.fields[0].raw&&d.fields[0].raw[t];});
    var a=anchorOf(d.fields,qtR,q,5);
    rankedIns.push({d:d,s:s,a:a});
    if(s>bestInsScore){bestInsScore=s;bestIns=d;bestInsAnchor=a;}
    if(nmHit&&s>nmInsScore){nmInsScore=s;nmIns=d;nmInsAnchor=a;}
  });
  rankedIns.sort(function(a,b){return b.s-a.s;});
  var bestHelp=null,bestHelpScore=0,bestHelpPhrase=false,rankedHelp=[];
  var qWords={};
  q.split(" ").forEach(function(w){if(w){qWords[w]=1;qWords[stripAl(w)]=1;}});
  idx.help.forEach(function(h){
    var s=0;
    /* help keys match as whole words (the ال prefix aside), never as
       substrings: a short key like "xp" must not fire inside an
       unrelated word like "experiment" */
    (h.keys||[]).forEach(function(kw){
      var kn=norm(kw);if(!kn)return;
      var ok=kn.split(" ").every(function(w){return qWords[w]||qWords[stripAl(w)];});
      if(ok)s+=11;
    });
    s+=scoreFields([h.search],qtR,q)*0.6;
    if(iv.price&&(h.topic.indexOf("أسعار")>=0||h.topic.indexOf("prices")>=0||/store items/i.test(h.topic)))s+=8;
    /* a multi-word help key appearing verbatim in the question is an
       exact named platform feature (مؤشر تقدم التعلم, شهادة كورس):
       stronger evidence than any single shared word */
    var phrase=(h.keys||[]).some(function(kw){
      var kn=norm(kw);
      if(kn.indexOf(" ")<0)return false;
      return kn.split(" ").every(function(w){return qWords[w]||qWords[stripAl(w)];})&&q.indexOf(kn)>=0;
    });
    rankedHelp.push({h:h,s:s});
    if(s>bestHelpScore){bestHelpScore=s;bestHelp=h;bestHelpPhrase=phrase;}
  });
  rankedHelp.sort(function(a,b){return b.s-a.s;});
  /* routing: an experiment is delivered locally only on real
     identification: enough distinctive identity evidence, a clear
     margin over the runner-up experiment, and the question's own
     content not dominated by tokens no identity knows. On any doubt
     the engine stays honest and lets the question fall through to
     the low-confidence path instead of picking the least-bad
     experiment. An instrument is delivered only when its own name
     was actually mentioned. */
  if((iv.price||iv.where||iv.howmany)&&bestHelp&&bestHelpScore>=11){lastConf=Math.min(1,bestHelpScore/16);return composeHelp(bestHelp);}
  /* two experiments, each named with real identity evidence: the
     honest local answer compares the two real contents instead of
     crowning one and dropping the other. Without an explicit
     comparison marker this needs an exact identity tie; with one,
     a near tie is enough. A clear winner is always delivered alone. */
  var cmpMarker=/قارن|مقارنه|الفرق|فرق بين|بينما|ايهما|افضل|احسن|vs|versus|compare|comparison|difference/.test(q);
  var cmpFire=!extGuard&&winRec&&winRec2&&winRec.e.n!==winRec2.e.n&&bestId>=3&&
    ((cmpMarker&&winRec2.id>=2&&winRec2.id>=bestId-2)||(!cmpMarker&&winRec2.id>=3&&winRec2.id===bestId));
  if(cmpFire){
    ORBI_LAST.exp=winRec.e.n;ORBI_LAST.alt=winRec2.e.n;
    lastConf=0.9;
    return composeCompare(winRec.e,winRec2.e);
  }
  var winMatched=winRec?qContent.filter(function(t){return winRec.d.idSet[t];}).length:0;
  /* a single-token identification (bestId at most 3) is the weakest
     evidence the gate ever accepts, so it must stand alone: one
     content token that no platform reference knows (an unknown head
     noun like أوتار in "نظرية الأوتار الفائقة", or radio in
     "transistor radio") defeats it and the question routes on */
  var expOK=!extGuard&&!!winRec&&bestId>=2&&bestId>secondId&&winRec.s>=8&&!(unmatched.length>=2&&winMatched<=unmatched.length)&&!(bestId<=3&&unmatched.length>=1);
  var insOK=!extGuard&&!!nmIns&&nmInsScore>=10;
  /* an exactly named platform feature beats a one-word instrument
     name collision (مؤشر in "مؤشر تقدم التعلم" is the progress index,
     not the dial gauge) */
  if(bestHelp&&bestHelpPhrase&&bestHelpScore>=11){lastConf=Math.min(1,bestHelpScore/16);return composeHelp(bestHelp);}
  if(nmIns&&insOK&&(!expOK||nmInsScore>=winRec.s)){lastConf=Math.min(1,Math.max(nmInsScore/36,nmInsAnchor>=5?0.75:0));ORBI_LAST.ins=nmIns.key;return composeIns(nmIns,iv);}
  if(winRec&&expOK&&winRec.s>=bestHelpScore){lastConf=bestId>=3?0.92:0.8;ORBI_LAST.exp=winRec.e.n;ORBI_LAST.alt=winRec2?winRec2.e.n:0;return composeExp(winRec.e,iv);}
  if(bestHelp&&bestHelpScore>=11){lastConf=Math.min(1,bestHelpScore/16);return composeHelp(bestHelp);}
  if(winRec&&expOK){lastConf=bestId>=3?0.92:0.8;ORBI_LAST.exp=winRec.e.n;ORBI_LAST.alt=winRec2?winRec2.e.n:0;return composeExp(winRec.e,iv);}
  if(nmIns&&insOK){lastConf=Math.min(1,Math.max(nmInsScore/36,nmInsAnchor>=5?0.75:0));ORBI_LAST.ins=nmIns.key;return composeIns(nmIns,iv);}
  /* honest fallback with the three closest indexed topics */
  var pool=[];
  rankedExp.forEach(function(r){if(r.s>0)pool.push({s:r.s,label:expTitle(r.e),q:expTitle(r.e)});});
  rankedIns.forEach(function(r){if(r.s>0)pool.push({s:r.s*0.9,label:pickLang(r.d.sh.name),q:pickLang(r.d.sh.name)});});
  rankedHelp.forEach(function(r){if(r.s>0)pool.push({s:r.s*0.9,label:r.h.topic,q:r.h.topic});});
  pool.sort(function(a,b){return b.s-a.s;});
  var near=pool.slice(0,3);
  lastConf=pool.length?Math.min(0.4,pool[0].s/45):0;
  if(!near.length){
    near=[{label:L("قانون بويل للغازات","Boyle's law for gases"),q:L("قانون بويل","Boyle law")},
          {label:L("كسب الجواهر","Earning gems"),q:L("ازاي اكسب جواهر","How do I earn gems")},
          {label:L("الكورسات والانضمام بكود","Courses and joining by code"),q:L("ايه هي الكورسات","What are the courses")}];
  }
  var acts=near.map(function(t){return {label:t.label,fn:function(){ask(t.q);}};});
  return {text:L("بصراحة، السؤال ده مش لاقي له إجابة جوه محتوى المنصة اللي أعرفه. أنا بجاوب من تجارب المختبر وأدواته وأدلة المنصة بس. دي أقرب مواضيع لكلامك، اختار واحد وأنا أشرحه لك، أو اسألني بصياغة تانية.","Honestly, I cannot find an answer to that inside the platform content I know. I answer from the lab experiments, its instruments and the platform guides only. These are the closest topics to your words; pick one and I will explain it, or ask me in different words."),
    state:"talking",actions:acts};
}
/* ---------- one shared conversation memory (feeds the brain history) ---------- */
var CONV=[];
var lastAskedQ="";
function pushConv(role,text){
  if(!text)return;
  CONV.push({role:role,text:String(text).slice(0,2000)});
  if(CONV.length>40)CONV=CONV.slice(-40);
}
function deliverRes(res){
  if(res.state==="explaining"&&res.law&&res.exp){
    var _ht=L("القانون: ","The law: ")+expTitle(res.exp),_hl=res.law.law,_hn=res.law.d?clipDefs(String(res.law.d),220):(res.law.der?clip(String(res.law.der),220):"");
    document.getElementById("orbiHoloTitle").textContent=_ht;
    document.getElementById("orbiHoloLaw").textContent=_hl;
    document.getElementById("orbiHoloNote").textContent=_hn;
    var _pt=document.getElementById("orbiHoloTitleP"),_pl=document.getElementById("orbiHoloLawP"),_pn=document.getElementById("orbiHoloNoteP");
    if(_pt)_pt.textContent=_ht;if(_pl)_pl.textContent=_hl;if(_pn)_pn.textContent=_hn;
    holoExp=res.exp.n;setState("explaining");
  }else if(res.state==="greeting"){setState("greeting",res.hold||1700);}
  else if(res.state==="celebrating"){setState("celebrating",1500);}
  else setState("talking");
  addMsg("bot",res.text,{source:res.source,actions:res.actions,rich:res.rich});
  pushConv("assistant",res.text);
  /* Suggested questions after every answer (Mohamed 2026-12-13):
     the answer's own follow-ups when it carries them, otherwise the
     suggested questions of the page the learner is standing on.
     They live in the conversation flow, never in fixed layout, and
     asking anything clears them until the next answer. */
  var suggList=(res.sugg&&res.sugg.length)?res.sugg:null;
  var suggHead=L("كمّل بسؤال:","Continue with:");
  if(!suggList){
    var scrNow=(typeof currentScreen!=="undefined")?currentScreen:"";
    var effNow=(scrNow==="scr-orbi")?ctxScreen:scrNow;
    try{suggList=chipSetFor(effNow).slice(0,4);}catch(e){suggList=[];}
    suggHead=L("أسئلة مقترحة لصفحة ","Suggested questions for ")+elScreenName(effNow)+":";
  }
  suggList=(suggList||[]).filter(function(sg){return sg.q!==lastAskedQ;});
  if(suggList.length){renderSugg(suggList,suggHead);scrollChat();}
  if(CFG.voice){var _ac=(typeof currentScreen!=="undefined"&&currentScreen==="scr-orbi"&&chatP)?chatP:chat;var _spk=_ac.querySelectorAll(".orbi-spk");speak(res.text,_spk.length?_spk[_spk.length-1]:null);}
  if(res.state!=="explaining"&&res.state!=="celebrating"){stateTimer=setTimeout(function(){if(rig.dataset.state==="talking")setState("idle");},4200);}
}
/* ---------- moderation filter: strong, unambiguous abuse only ----------
   Precision first: a false accusation is worse than a miss, so the list
   holds only strong profanity and direct insults (Arabic and English),
   never borderline or merely rude words. A term matches three ways: as a
   whole word or phrase in the normalized text, as a single token with its
   repeated letters collapsed (fuuuck), and, for the longer terms only, as
   a substring of the fully squashed text (separators removed, repeated
   letters collapsed), which catches spellings disguised with dots,
   spaces, dashes or stretched letters. */
var PROF_WORDS=["كس","كس امك","كس اختك","كسمك","طيز","طيزك","عرص","العرص","شرموط","شرموطه","شراميط","قحبه","قحاب","متناك","متناكه","منيوك","نيك","زب","زبي","خول","ديوث","لبوه","خرا","ابن الكلب","ابن كلب","ابن القحبه","ابن الشرموطه","ابن المتناكه","ابن الوسخه",
"fuck","fucking","fucker","motherfucker","shit","bitch","bitches","whore","whores","dick","cock","pussy","asshole","bastard","bastards","nigger","nigga","cunt","slut","sluts","faggot"];
var PROF_SQUASH=["motherfucker","fucking","fuck","bitch","whore","asshole","bastard","nigger","كس امك","ابن الكلب","ابن الشرموطه","ابن المتناكه","شرموطه","متناكه","منيوك","قحبه"];
function profSquash(s){return String(s||"").replace(/[\s._\-*\/]+/g,"").replace(/(.)\1+/g,"$1");}
function profanityCheck(text){
  var n=norm(text);if(!n)return null;
  var padded=" "+n+" ",i,t;
  for(i=0;i<PROF_WORDS.length;i++){t=PROF_WORDS[i];if(padded.indexOf(" "+t+" ")>=0)return t;}
  var words=n.split(" ");
  for(i=0;i<words.length;i++){var cw=words[i].replace(/(.)\1+/g,"$1");if(cw!==words[i]&&PROF_WORDS.indexOf(cw)>=0)return cw;}
  var sq=profSquash(n);
  for(i=0;i<PROF_SQUASH.length;i++){t=PROF_SQUASH[i];var ts=profSquash(t);if(ts.length>=4&&sq.indexOf(ts)>=0)return t;}
  return null;
}
/* ---------- identity guard for server replies ----------
   The server brain is instructed to be Orbi; this is only a
   client-side safety belt. When a server reply OPENS with an explicit
   self-identification as an external model — "أنا Gemini…",
   "I am a language model developed by Google…", "As an AI language
   model, …" — that opening is rewritten to Orbi before the reply is
   shown or spoken. It fires only on explicit self-ID phrases at the
   very start of the reply (a short greeting may precede them): the
   identity span may contain identity vocabulary only and a real
   identity token must appear within its first words, so ordinary
   content — including any scientific mention of Gemini or AI later
   in the reply, or an opening like "أنا هشرح لك الذكاء الاصطناعي" —
   is never touched. */
var ORBI_ID_PROPER={gemini:1,"جيميناي":1,"جيمني":1,google:1,"جوجل":1,bard:1,"بارد":1};
var ORBI_ID_ISH={language:1,model:1,ai:1,llm:1,"نموذج":1,"لغوي":1,"لغوية":1,"لغة":1,"ذكاء":1,"اصطناعي":1};
var ORBI_ID_VOCAB={a:1,an:1,the:1,artificial:1,intelligence:1,large:1,assistant:1,virtual:1,digital:1,chatbot:1,conversational:1,advanced:1,smart:1,developed:1,created:1,built:1,made:1,trained:1,by:1,from:1,
"مساعد":1,"افتراضي":1,"رقمي":1,"ذكي":1,"كبير":1,"ضخم":1,"من":1,"بواسطة":1,"بواسطه":1,"تم":1,"تطويره":1,"تطويري":1,"تطويرها":1,"طورته":1,"طورها":1,"صممته":1,"صممها":1,"أنشأته":1,"انشأته":1,"صنعته":1,"اسمي":1};
function orbiIdWord(w){
  return String(w||"").toLowerCase()
    .replace(/[ً-ٰٟـ]/g,"")
    .replace(/^[^a-zA-Z0-9_ء-يٮ-ۓ]+|[^a-zA-Z0-9_ء-يٮ-ۓ]+$/g,"");
}
/* set membership tolerant of tanwin spelling: "نموذجًا" normalizes to
   "نموذجا", so a trailing ا is retried without it */
function orbiIdHas(set,w){
  if(set[w])return true;
  if(w.length>3&&w.charAt(w.length-1)==="ا"&&set[w.slice(0,-1)])return true;
  return false;
}
function orbiIdentityGuard(raw){
  var s=String(raw||"");
  if(!s.trim())return s;
  var t=s.replace(/^\s+/,""),pre="";
  var gm=t.match(/^((?:مرحب|أهل)[ااً]*\s*(?:بك|بيك|وسهل[ااً]*)?|السلام عليكم|hello|hi|hey)\s*[!،,.]*\s+/i);
  if(gm){pre=gm[0];t=t.slice(pre.length);}
  /* subordinate-clause opening: "As an AI language model, …" /
     "بصفتي نموذجًا لغويًا، …" — strip the clause, keep the reply. */
  var sm=t.match(/^(as\s+(?:an?|the)\s+[^,.\n]{1,80}|بصفتي\s+[^،.\n]{1,60}|كنموذج\s+[^،.\n]{1,60}|كوني\s+[^،.\n]{1,60})\s*[,،]\s*/i);
  if(sm&&/(gemini|جيميناي|جيمني|google|جوجل|bard|بارد|language model|نموذج|ذكاء اصطناعي|artificial intelligence|\bai\b)/i.test(sm[1])){
    var rest=t.slice(sm[0].length);
    if(rest&&/[a-z]/.test(rest.charAt(0)))rest=rest.charAt(0).toUpperCase()+rest.slice(1);
    return pre+rest;
  }
  /* direct opening: "أنا …" / "اسمي …" / "I am …" / "I'm …" / "My name is …" */
  var im=t.match(/^(أنا\s+اسمي|أنا|اسمي|I\s+am|I['’]m|My\s+name\s+is)\s+/i);
  if(!im)return s;
  var intro=im[0],after=t.slice(intro.length);
  var sent=after.match(/^[^.!؟\n]{1,200}/);
  if(!sent)return s;
  var clause=sent[0];
  if(!/(gemini|جيميناي|جيمني|google|جوجل|bard|بارد|language model|نموذج لغوي|نموذج لغة|ذكاء اصطناعي|artificial intelligence)/i.test(clause))return s;
  var wre=/\S+/g,wm,words=[];
  while((wm=wre.exec(clause))!==null)words.push({raw:wm[0],end:wm.index+wm[0].length});
  var consumed=0,firstId=-1,lastId=-1,k;
  for(k=0;k<words.length;k++){
    var w=orbiIdWord(words[k].raw);
    if(orbiIdHas(ORBI_ID_PROPER,w)||orbiIdHas(ORBI_ID_ISH,w)){if(firstId<0)firstId=k;lastId=k;consumed=k+1;}
    else if(orbiIdHas(ORBI_ID_VOCAB,w)){consumed=k+1;}
    else break;
  }
  /* fire only on a real identity span: non-empty, with an identity
     token appearing early. When the span stops mid-clause at a
     content word, it ends at that identity token (any trailing
     identity-vocabulary words stay in the sentence); when it runs
     to the end of the clause, it is absorbed whole. */
  if(!consumed||firstId<0||firstId>4)return s;
  /* the span must carry real identity evidence: a proper model or
     company name, an adjacent identity pair (language model /
     نموذج لغوي / ذكاء اصطناعي), or "AI" paired with a role word.
     A lone generic word ("I am an AI enthusiast") is not evidence. */
  var hasProper=false,hasPair=false,hasAI=false,hasMate=false,prevIsh=false;
  for(k=0;k<consumed;k++){
    var w2=orbiIdWord(words[k].raw),ish=orbiIdHas(ORBI_ID_ISH,w2);
    if(orbiIdHas(ORBI_ID_PROPER,w2))hasProper=true;
    if(ish&&prevIsh)hasPair=true;
    prevIsh=ish;
    if(w2==="ai")hasAI=true;
    if(w2==="model"||w2==="language"||w2==="assistant"||w2==="chatbot")hasMate=true;
  }
  if(!(hasProper||hasPair||(hasAI&&hasMate)))return s;
  if(consumed<words.length)consumed=lastId+1;
  var lastRaw=words[consumed-1].raw;
  var punct=(lastRaw.match(/[.,،!؟:;]+$/)||[""])[0];
  var name=/[؀-ۿ]/.test(intro)?"أوربي":"Orbi";
  return pre+intro+name+after.slice(words[consumed-1].end-punct.length);
}
/* ---------- the smart router ----------
   The local engine always runs first. A confident platform answer (at
   or above ORBI_CONF_THRESHOLD) is delivered locally and never touches
   the server. Weak or absent matches, open questions and every image
   go to the server brain, unless the scope setting is platform only.
   A brain failure falls back to the best local answer when one exists. */
function ask(raw,img){
  var text=String(raw||"").trim();
  if(busy)return;
  if(!text&&!img)return;
  busy=true;
  lastAskedQ=text;
  clearSugg();
  addMsg("me",text,{img:img?img.url:""});
  pushConv("user",text||L("[صورة مرفقة]","[attached image]"));
  input.value="";if(inputP)inputP.value="";
  /* moderation gate: a confirmed abusive message is never routed to the
     local engine or the brain. Orbi answers with the warning below, and a
     signed-in user's incident is recorded on the server with the original
     text, for the owner's moderation queue. Guests get the warning only. */
  if(!img){
    var badTerm=null;
    try{badTerm=profanityCheck(text);}catch(e){}
    if(badTerm){
      try{
        if(typeof sbServerSession==="function"&&sbServerSession()&&typeof SB!=="undefined"&&SB&&typeof sbCall==="function"){
          var rp=sbCall(SB.rpc("report_moderation",{p_text:text,p_term:badTerm}));
          if(rp&&rp.catch)rp.catch(function(){});
        }
      }catch(e){}
      deliverRes({text:L("تنبيه مهم: الكلام المسيء والشتائم مش مسموح بيها هنا في أوربيتا. الواقعة دي اتسجلت، وتكرار الإساءة ممكن يؤدي لحظر حسابك بقرار من الإدارة. خلينا نكمل باحترام، وأنا جاهز أساعدك في أي سؤال عن المنصة أو الفيزياء.","Important warning: abusive language and insults are not allowed here on Orbita. This incident has been recorded, and repeated abuse can lead to your account being banned by the administration. Let us continue respectfully, and I am ready to help with any question about the platform or physics."),state:"talking"});
      busy=false;
      return;
    }
  }
  setState("thinking");
  var local=null,conf=0;
  if(!img){
    try{local=answer(text);conf=lastConf;}
    catch(e){local={text:L("حصلت مشكلة صغيرة وأنا بدور على الإجابة. جرب تسألني بصياغة تانية.","Something small went wrong while I looked for the answer. Try asking in different words."),state:"talking"};conf=1;}
  }
  var useBrain=!!img||(CFG.scope!=="platform"&&conf<ORBI_CONF_THRESHOLD);
  if(!useBrain){
    setTimeout(function(){deliverRes(local);busy=false;},950);
    return;
  }
  var body={message:text||L("اشرح لي الصورة دي","Explain this image for me"),history:CONV.slice(0,CONV.length-1).slice(-8)};
  if(img){body.image=img.b64;body.imageMime=img.mime;}
  brainFetch(body,25000).then(function(r){
    if(!r||!r.reply)throw new Error("brain");
    deliverRes({text:orbiIdentityGuard(String(r.reply)),state:"talking",rich:true});
    busy=false;
  }).catch(function(){
    if(local)deliverRes(local);
    else deliverRes({text:L("مخي الذكي واخد راحة دلوقتي، فمش هقدر أجاوب على الأسئلة المفتوحة اللحظة دي. لكني أقدر أجاوبك عن أي حاجة في المنصة: التجارب والقوانين والأدوات والكورسات والجواهر والشهادات. جرّب تسألني عن أي تجربة.","My smart brain is resting right now, so I cannot take open questions at this moment. I can still answer anything about the platform: experiments, laws, instruments, courses, gems and certificates. Try asking me about any experiment."),state:"talking"});
    busy=false;
  });
}
/* ---------- image attach: downscale on a canvas to at most 1024 px on
   the longest side, JPEG quality 0.8, then send with the message ---------- */
function handleImageFile(file,srcInput){
  if(!file||!/^image\//.test(file.type||""))return;
  var url=URL.createObjectURL(file),im=new Image();
  im.onload=function(){
    try{
      var iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
      var scale=Math.min(1,1024/Math.max(iw,ih));
      var cv=document.createElement("canvas");
      cv.width=Math.max(1,Math.round(iw*scale));cv.height=Math.max(1,Math.round(ih*scale));
      cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);
      URL.revokeObjectURL(url);
      var dataUrl=cv.toDataURL("image/jpeg",0.8),b64=dataUrl.split(",")[1]||"";
      if(b64)ask(srcInput?srcInput.value:"",{b64:b64,mime:"image/jpeg",url:dataUrl});
    }catch(e){try{URL.revokeObjectURL(url);}catch(_){}}
  };
  im.onerror=function(){try{URL.revokeObjectURL(url);}catch(e){}};
  im.src=url;
}
var attachBtn=document.getElementById("orbiAttach"),fileInp=document.getElementById("orbiFile"),
    attachBtnP=document.getElementById("orbiAttachP"),fileInpP=document.getElementById("orbiFileP");
if(attachBtn&&fileInp){
  attachBtn.addEventListener("click",function(){fileInp.click();});
  fileInp.addEventListener("change",function(){var f=fileInp.files&&fileInp.files[0];fileInp.value="";handleImageFile(f,input);});
}
if(attachBtnP&&fileInpP){
  attachBtnP.addEventListener("click",function(){fileInpP.click();});
  fileInpP.addEventListener("change",function(){var f=fileInpP.files&&fileInpP.files[0];fileInpP.value="";handleImageFile(f,inputP);});
}
if(holoBtn)holoBtn.addEventListener("click",function(){if(holoExp)navTo(function(){if(typeof openExp==="function")openExp(holoExp);});});
if(holoBtnP)holoBtnP.addEventListener("click",function(){if(holoExp)navTo(function(){if(typeof openExp==="function")openExp(holoExp);});});
document.getElementById("orbiSend").addEventListener("click",function(){ask(input.value);});
input.addEventListener("keydown",function(e){if(e.key==="Enter")ask(input.value);});
var sendP=document.getElementById("orbiSendP");
if(sendP)sendP.addEventListener("click",function(){ask(inputP?inputP.value:"");});
if(inputP)inputP.addEventListener("keydown",function(e){if(e.key==="Enter")ask(inputP.value);});

/* ---------- suggested questions for EVERY page (Mohamed
   2026-12-13): each screen of the platform — home, lab, experiment,
   instruments, courses, rank, progress, account pages, teacher and
   owner pages, sign-in and about — has its own set of tappable
   questions, identical on the floating panel and on Orbi's page.
   Every question is phrased to land on a real local answer (the
   platform guide, the experiment/instrument layers, or the
   learner's own data), in Arabic and in English. A tap asks the
   question at once. ---------- */
function chipSetFor(scr){
  function c(al,el,aq,eq){return {label:L(al,el),q:L(aq,eq||aq)};}
  var ce=null;
  try{if(ctxExp)CATALOG.forEach(function(e){if(e.n===ctxExp)ce=e;});}catch(e){}
  if(scr==="scr-exp"&&ce)return [
    c("أعمل إيه دلوقتي؟","What do I do now?","اعمل ايه دلوقتي","What do I do now"),
    c("أنا فين؟","Where am I?","انا فين دلوقتي","Where am I now"),
    c("ازاي أشتغل التجربة دي؟","How do I run this experiment?","ازاي انفذ تجربة ","How do I run the experiment "),
    c("ازاي أطلع النتيجة؟","How do I extract the result?","ازاي استخرج نتيجة تجربة ","How do I extract the result of the experiment "),
    c("ايه فكرة التجربة دي؟","What is the idea of this experiment?","ايه هدف تجربة ","What is the aim of the experiment ")
  ].map(function(x,i){if(i>=2)x.q+=expTitle(ce);return x;});
  var M={
  "scr-login":[
    c("ايه هي أوربيتا؟","What is Orbita?","ايه هي المنصه دي","What is this platform"),
    c("ازاي أعمل حساب؟","How do I create an account?","إنشاء حساب","create account"),
    c("نسيت كلمة السر؟","Forgot your password?","نسيت كلمة السر","forgot password"),
    c("الدخول كزائر بيديني ايه؟","What does guest mode give me?","الدخول كزائر","guest mode")],
  "scr-info":[
    c("عن أوربيتا","About Orbita","عن أوربيتا","about orbita"),
    c("ايه هي المنصة دي؟","What is this platform?","ايه هي المنصه دي","What is this platform"),
    c("كام تجربة في المختبر؟","How many experiments are in the lab?","كام تجربة في المختبر","how many experiments"),
    c("ازاي أعمل حساب؟","How do I create an account?","إنشاء حساب","create account")],
  "scr-home":[
    c("الرئيسية فيها ايه؟","What is on the home page?","الصفحة الرئيسية فيها ايه","what is on home page"),
    c("ايه تحدي النهاردة؟","What is today's challenge?","ايه تحدي اليوم","What is the daily challenge"),
    c("سلسلة الدخول بتشتغل ازاي؟","How does the login streak work?","سلسلة الدخول اليومية","login streak"),
    c("مؤشر تقدم التعلم يعني ايه؟","What is the Learning Progress Index?","مؤشر تقدم التعلم","learning progress index"),
    c("رشحلي تجربة أكمل بيها","Recommend an experiment for me","رشحلي تجربة أكمل بيها","recommend an experiment for me")],
  "scr-exps":[
    c("كام تجربة في المختبر؟","How many experiments are in the lab?","كام تجربة في المختبر","how many experiments"),
    c("ازاي أفلتر وأبحث؟","How do I filter and search?","فلترة التجارب والبحث في المختبر","filter experiments"),
    c("تبويب النظريات فيه ايه؟","What is in the theory tab?","تبويب النظريات","theory tab"),
    c("ملفات نظرية التجارب PDF","Experiment theory PDF files","ملفات نظرية التجارب pdf","theory pdf files")],
  "scr-exp":[
    c("صفحة التجربة خطواتها ايه؟","What are the experiment page steps?","صفحة التجربة وخطوة الهدف","experiment page aim step"),
    c("كام تجربة في المختبر؟","How many experiments are in the lab?","كام تجربة في المختبر","how many experiments"),
    c("ازاي أكسب XP؟","How do I earn XP?","ازاي اكسب نقاط الخبرة XP","How do I earn XP points")],
  "scr-instruments":[
    c("أدوات القياس اللي في المختبر","The measuring instruments in the lab","أدوات القياس","measuring instruments"),
    c("بطاقة الأداة وأصغر تدريج","The instrument sheet and least count","بطاقة الأداة وأصغر تدريج","instrument sheet least count"),
    c("الميكرومتر بيقيس ايه؟","What does the micrometer measure?","الميكرومتر بيقيس ايه","what does the micrometer measure"),
    c("الفرجار بيقيس ايه؟","What does the vernier caliper measure?","الفرجار بيقيس ايه","what does the vernier caliper measure")],
  "scr-instrument":[
    c("بطاقة الأداة بتقول ايه؟","What does the instrument sheet say?","بطاقة الأداة","instrument sheet"),
    c("أصغر تدريج يعني ايه؟","What does least count mean?","أصغر تدريج","least count"),
    c("كل أدوات القياس","All the measuring instruments","أدوات القياس","measuring instruments")],
  "scr-teacher":[
    c("مساحة المعلم فيها ايه؟","What is in the Teacher Space?","مساحة المعلم","teacher space"),
    c("ازاي أبقى معلم؟","How do I become a teacher?","طلب ترقية لمعلم","teacher promotion"),
    c("حساب المنظمة يعني ايه؟","What is an organization account?","حساب منظمة","organization account"),
    c("الكورسات والانضمام بكود","Courses and joining by code","ايه هي الكورسات","What are the courses")],
  "scr-courses":[
    c("ازاي أنضم لكورس بكود؟","How do I join a course by code?","ازاي انضم لكورس بكود","How do I join a course by code"),
    c("محاضرات الكورس ومتابعة الفيديو","Course lectures and video progress","محاضرات الكورس ومتابعة الفيديو","course lectures video"),
    c("اختبارات الكورسات","Course quizzes","اختبارات الكورسات","course quizzes"),
    c("ازاي أكسب جواهر؟","How do I earn gems?","ازاي اكسب جواهر","How do I earn gems")],
  "scr-course":[
    c("صفحة الكورس فيها ايه؟","What is on the course page?","صفحة الكورس","course page"),
    c("تقدمي في الكورس بيتحفظ ازاي؟","How is my course progress saved?","تقدمي في الكورس","my course progress"),
    c("اختبارات الكورسات","Course quizzes","اختبارات الكورسات","course quizzes"),
    c("شهادة الكورس بتطلع امتى؟","When is the course certificate issued?","شهادات الكورسات","course certificate")],
  "scr-rank":[
    c("ترتيبي بيتحسب ازاي؟","How is my rank calculated?","الترتيب والمتصدرون","leaderboard ranking"),
    c("الرتب ومكافآت الترقية","Tiers and promotion rewards","الرتب ومكافآت الترقية","tiers promotion"),
    c("ازاي أكسب XP؟","How do I earn XP?","ازاي اكسب نقاط الخبرة XP","How do I earn XP points"),
    c("أنا وصلت لفين؟","How far have I got?","انا وصلت لفين","my progress")],
  "scr-progress":[
    c("مؤشر تقدم التعلم يعني ايه؟","What is the Learning Progress Index?","مؤشر تقدم التعلم","learning progress index"),
    c("منحنى التقدم بيقول ايه؟","What does the progress curve say?","منحنى التقدم","progress curve"),
    c("مهاراتي وإتقان كل مهارة","My skills and their mastery","مهاراتي وإتقان المهارة","my skills skill mastery"),
    c("أنا ضعيف في ايه؟","What am I weak at?","انا ضعيف في ايه","what am i weak at")],
  "scr-settings":[
    c("صفحة حسابي فيها ايه؟","What is on my account page?","الحساب والإعدادات","account settings"),
    c("الملف الشخصي والخزنة","Profile and vault","الملف الشخصي","my profile"),
    c("المتجر فيه ايه؟","What is in the store?","المتجر","store shop"),
    c("شهاداتي فين؟","Where are my certificates?","شهاداتي","my certificates")],
  "scr-profile":[
    c("الملف الشخصي أعدل فيه ايه؟","What can I edit in my profile?","الملف الشخصي","my profile"),
    c("الاسم المستعار بيظهر فين؟","Where does the nickname show?","الاسم المستعار","nickname"),
    c("خزنتي فيها ايه؟","What is in my vault?","خزنتي","my vault"),
    c("ازاي أغير صورتي؟","How do I change my picture?","تغيير الصورة في الملف الشخصي","my profile picture")],
  "scr-store":[
    c("المتجر فيه ايه؟","What is in the store?","المتجر","store shop"),
    c("عناصر المتجر وأسعارها","Store items and prices","عناصر المتجر وأسعارها","store items prices"),
    c("ازاي أكسب جواهر؟","How do I earn gems?","ازاي اكسب جواهر","How do I earn gems"),
    c("ازاي أهدي حزمة لصديق؟","How do I gift a bundle to a friend?","إهداء الحزم","gifting bundles")],
  "scr-friends":[
    c("ازاي أضيف صديق؟","How do I add a friend?","إضافة صديق","add friend"),
    c("الأصدقاء بيظهروا فين؟","Where do friends show up?","الأصدقاء","friends"),
    c("الدعوات وكودي الشخصي","Invites and my personal code","الدعوات وكودي","invites my code"),
    c("ازاي أهدي حزمة لصديق؟","How do I gift a bundle to a friend?","إهداء الحزم","gifting bundles")],
  "scr-invites":[
    c("الدعوات وكودي الشخصي","Invites and my personal code","الدعوات وكودي","invites my code"),
    c("ازاي أكسب جواهر؟","How do I earn gems?","ازاي اكسب جواهر","How do I earn gems"),
    c("ازاي أضيف صديق؟","How do I add a friend?","إضافة صديق","add friend")],
  "scr-feedback":[
    c("ازاي أقيّم المنصة؟","How do I rate the platform?","التقييم والملاحظات","feedback rating"),
    c("ايه هي المنصة دي؟","What is this platform?","ايه هي المنصه دي","What is this platform"),
    c("ازاي أكسب جواهر؟","How do I earn gems?","ازاي اكسب جواهر","How do I earn gems")],
  "scr-appearance":[
    c("المظهر واللغة أغيرهم ازاي؟","How do I change appearance and language?","المظهر واللغة","appearance and language"),
    c("الوضع الداكن","Dark mode","الوضع الداكن","dark mode"),
    c("تغيير اللغة","Change language","تغيير اللغة","change language"),
    c("إعدادات أوربي","Orbi settings","إعدادات أوربي","orbi settings")],
  "scr-install":[
    c("ازاي أثبت التطبيق؟","How do I install the app?","تثبيت التطبيق","install the app"),
    c("أضيفه للشاشة الرئيسية ازاي؟","How do I add it to the home screen?","الشاشة الرئيسية","home screen"),
    c("ايه هي المنصة دي؟","What is this platform?","ايه هي المنصه دي","What is this platform")],
  "scr-certs":[
    c("شهاداتي أنواعها ايه؟","What kinds of certificates do I have?","شهاداتي","my certificates"),
    c("ازاي أتحقق من شهادة؟","How do I verify a certificate?","التحقق من شهادة","verify certificate"),
    c("شهادة الكورس بتطلع امتى؟","When is the course certificate issued?","شهادات الكورسات","course certificate")],
  "scr-orbi":[
    c("إعدادات أوربي","Orbi settings","إعدادات أوربي","orbi settings"),
    c("تقدر تعمل ايه يا أوربي؟","What can you do, Orbi?","تقدر تعمل ايه","what can you do"),
    c("اشرح لي عنصر باللمس","Explain an element by touch","اشرح عنصر باللمس","explain an element by touch"),
    c("كام تجربة في المختبر؟","How many experiments are in the lab?","كام تجربة في المختبر","how many experiments")],
  "scr-owner":[
    c("لوحة تحكم المالك فيها ايه؟","What is in the owner panel?","لوحة تحكم المالك","owner dashboard"),
    c("إحصائيات المنصة","Platform statistics","إحصائيات المالك","owner statistics"),
    c("رسائل الترقية","Promotion messages","رسائل الترقية","promotion messages"),
    c("بلاغات الإساءة","Abuse reports","بلاغات الإساءة","abuse reports")],
  "scr-owner-stats":[
    c("إحصائيات المالك بتقول ايه؟","What do the owner statistics say?","إحصائيات المالك","owner statistics"),
    c("كل المستخدمين","All users","كل المستخدمين","all users"),
    c("لوحة تحكم المالك","The owner panel","لوحة تحكم المالك","owner dashboard")],
  "scr-owner-accounts":[
    c("حسابات هذه الجلسة","Session accounts","حسابات هذه الجلسة","session accounts"),
    c("ازاي أمنح دور معلم؟","How do I grant the teacher role?","منح دور معلم","grant teacher role"),
    c("رسائل الترقية","Promotion messages","رسائل الترقية","promotion messages")],
  "scr-owner-gifts":[
    c("هدايا المالك للمستخدمين","Owner gifts to users","هدايا من المالك","owner gifts"),
    c("ازاي أمنح إطار؟","How do I grant a frame?","منح إطار","grant a frame"),
    c("لوحة تحكم المالك","The owner panel","لوحة تحكم المالك","owner dashboard")],
  "scr-owner-requests":[
    c("طلبات التجارب من المعلمين","Experiment requests from teachers","طلبات التجارب","experiment requests"),
    c("مساحة المعلم فيها ايه؟","What is in the Teacher Space?","مساحة المعلم","teacher space"),
    c("لوحة تحكم المالك","The owner panel","لوحة تحكم المالك","owner dashboard")],
  "scr-owner-promo":[
    c("رسائل الترقية","Promotion messages","رسائل الترقية","promotion messages"),
    c("طلب ترقية لمعلم بيتراجع ازاي؟","How is a teacher promotion reviewed?","طلب ترقية لمعلم","teacher promotion"),
    c("حسابات هذه الجلسة","Session accounts","حسابات هذه الجلسة","session accounts")],
  "scr-owner-feedback":[
    c("تقييمات وآراء المستخدمين","User ratings and opinions","تقييمات وآراء المستخدمين","user feedback"),
    c("التقييم والملاحظات","Rating and feedback","التقييم والملاحظات","feedback rating"),
    c("لوحة تحكم المالك","The owner panel","لوحة تحكم المالك","owner dashboard")],
  "scr-owner-exps":[
    c("ازاي أخفي تجربة عن الطلاب؟","How do I hide an experiment from students?","إخفاء التجارب عن الطلاب","hide experiments"),
    c("كام تجربة في المختبر؟","How many experiments are in the lab?","كام تجربة في المختبر","how many experiments"),
    c("لوحة تحكم المالك","The owner panel","لوحة تحكم المالك","owner dashboard")],
  "scr-owner-ann":[
    c("إعلان الرئيسية بيشتغل ازاي؟","How does the home announcement work?","إعلان الرئيسية","home announcement"),
    c("ازاي أنشر الإعلان؟","How do I publish the announcement?","نشر الإعلان","publish announcement"),
    c("لوحة تحكم المالك","The owner panel","لوحة تحكم المالك","owner dashboard")],
  "scr-owner-reset":[
    c("تصفير تقدم الجلسة بيعمل ايه؟","What does resetting session progress do?","تصفير تقدم الجلسة","reset session progress"),
    c("لوحة تحكم المالك","The owner panel","لوحة تحكم المالك","owner dashboard")],
  "scr-owner-mod":[
    c("بلاغات الإساءة","Abuse reports","بلاغات الإساءة","abuse reports"),
    c("ازاي أحظر مستخدم؟","How do I ban a user?","حظر مستخدم","ban a user"),
    c("لوحة تحكم المالك","The owner panel","لوحة تحكم المالك","owner dashboard")],
  "scr-owner-users":[
    c("كل المستخدمين","All users","كل المستخدمين","all users"),
    c("ازاي أحظر مستخدم؟","How do I ban a user?","حظر مستخدم","ban a user"),
    c("ازاي أفك الحظر؟","How do I unban?","فك الحظر","unban")]
  };
  if(M[scr])return M[scr];
  return [
    c("ازاي أكسب جواهر؟","How do I earn gems?","ازاي اكسب جواهر","How do I earn gems"),
    c("ازاي أكسب XP؟","How do I earn XP?","ازاي اكسب نقاط الخبرة XP","How do I earn XP points"),
    c("ايه تحدي النهاردة؟","What is today's challenge?","ايه تحدي اليوم","What is the daily challenge"),
    c("ايه هي المنصة دي؟","What is this platform?","ايه هي المنصه دي","What is this platform")];
}
/* Suggestions live in the conversation flow itself, under a small
   heading naming the page they belong to, scrolling with the chat
   and never occupying fixed layout space. They refresh on every
   screen change and after every answer, so the questions always
   match the page the learner is standing on. */
function clearSugg(){
  [chat,chatP].forEach(function(box){
    if(!box)return;
    box.querySelectorAll(".orbi-sugg").forEach(function(s){s.parentNode.removeChild(s);});
  });
}
function renderSugg(list,heading){
  clearSugg();
  [chat,chatP].forEach(function(box){
    if(!box)return;
    var wrap=document.createElement("div");wrap.className="orbi-sugg";
    if(heading){
      var h=document.createElement("div");h.className="orbi-sugg-h";h.textContent=heading;
      wrap.appendChild(h);
    }
    list.forEach(function(c){
      var b=document.createElement("button");b.type="button";b.className="orbi-chip";b.textContent=c.label;
      b.addEventListener("click",function(){ask(c.q);});
      wrap.appendChild(b);
    });
    box.appendChild(wrap);
  });
}
function renderChips(){
  var scr=(typeof currentScreen!=="undefined")?currentScreen:"";
  var eff=(scr==="scr-orbi")?ctxScreen:scr;
  var list=chipSetFor(eff).filter(function(c){return c.q!==lastAskedQ;});
  list=[{label:L("اشرح لي عنصر باللمس","Explain an element by touch"),q:L("اشرح عنصر باللمس","explain an element by touch")}].concat(list);
  renderSugg(list,L("أسئلة مقترحة لصفحة ","Suggested questions for ")+elScreenName(eff)+":");
}

/* ---------- floating button: circular head, drag, tap, memory, visibility ---------- */
function placeFab(){
  if(!fab)return;
  if(CFG.fabPos&&typeof CFG.fabPos.x==="number"){
    fab.style.left=CFG.fabPos.x+"px";fab.style.top=CFG.fabPos.y+"px";fab.style.right="auto";fab.style.bottom="auto";
  }else{/* one consistent corner in both directions: the inline-end
       side the stylesheet uses, never a physical right that makes
       the circle jump sides after Orbi's chunk loads */
    fab.style.left="auto";fab.style.right="auto";fab.style.top="auto";
    fab.style.setProperty("inset-inline-start","auto");
    fab.style.setProperty("inset-inline-end","16px");
    fab.style.bottom="calc(92px + max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)))";}
}
function updateFab(){
  if(!fab)return;
  /* Mohamed: the floating Orbi circle is ALWAYS there — every
     screen, the lab step included. It steps aside only while
     Orbi's own panel is open and during a locked experiment
     exam (the standing exam-integrity rule). */
  var exT=document.getElementById("orbExamTimer");
  var exam=!!(exT&&exT.style.display!=="none"&&exT.textContent);
  /* Mohamed 2026-12-13: no floating Orbi on the sign-in screen */
  var loginScr=document.getElementById("scr-login");
  var onLogin=!!(loginScr&&loginScr.classList.contains("on"));
  var hide=panelOpen||exam||onLogin;
  fab.style.display=hide?"none":"block";
  if(!hide)placeFab();
}
window.__orbiOpenPanel=function(){try{openPanel();}catch(e){}};
window.__orbiUpdateFab=updateFab;
setInterval(updateFab,1500); /* exam lock comes and goes without a screen change */
(function(){
  if(!fab)return;
  var drag=null,moved=false;
  fab.addEventListener("pointerdown",function(e){
    drag={x:e.clientX,y:e.clientY,l:fab.offsetLeft,t:fab.offsetTop};moved=false;
    try{fab.setPointerCapture(e.pointerId);}catch(err){}
  });
  fab.addEventListener("pointermove",function(e){
    if(!drag)return;
    var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.abs(dx)+Math.abs(dy)>7)moved=true;
    if(!moved)return;
    var w=fab.offsetWidth||56,h=fab.offsetHeight||56;
    var nx=Math.max(4,Math.min(window.innerWidth-w-4,drag.l+dx));
    var ny=Math.max(4,Math.min(window.innerHeight-h-70,drag.t+dy));
    fab.style.left=nx+"px";fab.style.top=ny+"px";fab.style.right="auto";fab.style.bottom="auto";
  });
  fab.addEventListener("pointerup",function(e){
    if(!drag)return;
    if(moved){CFG.fabPos={x:fab.offsetLeft,y:fab.offsetTop};saveCfg();}
    else{openPanel();}
    drag=null;
  });
  fab.addEventListener("click",function(e){e.preventDefault();});
})();

/* ---------- settings wiring ---------- */
function syncSettingsUI(){
  var v=document.getElementById("orbiSetVoice"),sc=document.getElementById("orbiSetScope"),
      de=document.getElementById("orbiSetDetail"),st=document.getElementById("orbiSetStyle"),fb=document.getElementById("orbiSetFab"),
      vg=document.getElementById("orbiSetVGender");
  if(v)v.checked=!!CFG.voice; if(sc)sc.value=CFG.scope; if(de)de.value=CFG.detail; if(st)st.value=CFG.style; if(fb)fb.checked=!!CFG.fab;
  if(vg)vg.value=(CFG.vgender==="female")?"female":"male";
}
function wireSettings(){
  function bind(id,fn){var el=document.getElementById(id);if(el)el.addEventListener("change",function(){fn(el);saveCfg();});}
  bind("orbiSetVoice",function(el){CFG.voice=el.checked;if(CFG.voice)speak(L("تمام، الردود الصوتية اشتغلت.","Voice replies are on."));else stopSpeak();});
  bind("orbiSetVGender",function(el){CFG.vgender=el.value;speak(L("تمام، بقى صوتي كده.","Done, this is my voice now."));});
  bind("orbiSetScope",function(el){CFG.scope=el.value;});
  bind("orbiSetDetail",function(el){CFG.detail=el.value;});
  bind("orbiSetStyle",function(el){CFG.style=el.value;});
  bind("orbiSetFab",function(el){CFG.fab=el.checked;updateFab();});
  var rs=document.getElementById("orbiSetPosReset");
  if(rs)rs.addEventListener("click",function(){CFG.fabPos=null;saveCfg();placeFab();updateFab();});
}
wireSettings();syncSettingsUI();
try{if(typeof orbiLookSync==="function")orbiLookSync();}catch(e){}

/* ---------- Orbi page: settings gear and page texts ---------- */
var pageSetBtn=document.getElementById("orbiPageSetBtn"),pageSetCard=document.getElementById("orbiSettingsCard");
if(pageSetBtn&&pageSetCard)pageSetBtn.addEventListener("click",function(){
  pageSetCard.hidden=!pageSetCard.hidden;
  pageSetBtn.classList.toggle("on",!pageSetCard.hidden);
  if(!pageSetCard.hidden)syncSettingsUI();
});
function setTxt(id,txt){var el=document.getElementById(id);if(el)el.textContent=txt;}
function setOpt(id,idx,txt){var el=document.getElementById(id);if(el&&el.options&&el.options[idx])el.options[idx].textContent=txt;}
function syncPageText(){
  setTxt("orbiNameP",L("أوربي","Orbi"));
  setTxt("orbiSubP",L("مساعدك الذكي جوه المنصة","Your smart assistant inside the platform"));
  setTxt("orbiName",L("أوربي","Orbi"));
  setTxt("orbiSub",L("مساعدك الذكي جوه المنصة","Your smart assistant inside the platform"));
  if(input)input.placeholder=L("اسأل أوربي عن تجربة أو قانون أو أي حاجة في المنصة","Ask Orbi about an experiment, a law, or anything in the platform");
  setTxt("orbiHoloBtn",L("افتح التجربة","Open the experiment"));
  var _alx=function(id,ar,en){var e=document.getElementById(id);if(e)e.setAttribute("aria-label",L(ar,en));};
  _alx("orbiClose","إغلاق المحادثة","Close the chat");
  _alx("orbiAttach","إرفاق صورة","Attach an image");_alx("orbiAttachP","إرفاق صورة","Attach an image");
  _alx("orbiMic","إدخال صوتي","Voice input");_alx("orbiMicP","إدخال صوتي","Voice input");
  _alx("orbiSend","إرسال","Send");_alx("orbiSendP","إرسال","Send");
  if(panel)panel.setAttribute("aria-label",L("أوربي: مساعدك الذكي","Orbi: your smart assistant"));
  if(rig)rig.setAttribute("aria-label",L("أوربي: المسه عشان يتفاعل معاك","Orbi: tap it to interact with you"));
  if(rigP)rigP.setAttribute("aria-label",L("أوربي: المسه عشان يتفاعل معاك","Orbi: tap it to interact with you"));
  if(inputP)inputP.placeholder=L("اسأل أوربي عن تجربة أو قانون أو أي حاجة في المنصة","Ask Orbi about an experiment, a law, or anything in the platform");
  setTxt("orbiHoloBtnP",L("افتح التجربة","Open the experiment"));
  if(pageSetBtn)pageSetBtn.setAttribute("aria-label",L("إعدادات أوربي","Orbi settings"));
  if(fab)fab.setAttribute("aria-label",L("أوربي: افتح المساعد","Orbi: open the assistant"));
  setTxt("orbiSetH",L("إعدادات أوربي","Orbi settings"));
  setTxt("orbiSetD",L("إعدادات مساعدك الذكي: الصوت وطريقة الإجابة وزر أوربي العائم. بتتحفظ عندك وبتفضل زي ما هي بعد ما تقفل وتفتح.","Your smart assistant settings: voice replies, how answers are given, and Orbi's floating button. They are saved on your device and stay as they are after you close and reopen."));
  setTxt("orbiSetVoiceL",L("الردود الصوتية","Voice replies"));
  setTxt("orbiSetVGenderL",L("صوت أوربي","Orbi's voice"));
  setOpt("orbiSetVGender",0,L("رجل","Male"));setOpt("orbiSetVGender",1,L("بنت","Female"));
  setTxt("orbiSetScopeL",L("نطاق الأسئلة","Question scope"));
  setOpt("orbiSetScope",0,L("المنصة فقط","Platform only"));setOpt("orbiSetScope",1,L("المنصة ودردشة عامة","Platform plus general chat"));
  setTxt("orbiSetDetailL",L("تفصيل الإجابة","Answer detail"));
  setOpt("orbiSetDetail",0,L("مختصرة","Brief"));setOpt("orbiSetDetail",1,L("مفصلة","Detailed"));
  setTxt("orbiSetStyleL",L("أسلوب الشرح","Explanation style"));
  setOpt("orbiSetStyle",0,L("بسيط ومباشر","Simple and direct"));setOpt("orbiSetStyle",1,L("خطوة بخطوة","Step by step"));
  setTxt("orbiSetFabL",L("إظهار زر أوربي العائم","Show Orbi's floating button"));
  setTxt("orbiSetPosL",L("مكان الزر العائم","Floating button position"));
  setTxt("orbiSetPosReset",L("إعادة ضبط المكان","Reset the position"));
}
syncPageText();
/* language switches reach Orbi through this hook: the page and panel
   texts, the input placeholders and the in-chat suggestions all follow
   the newly selected language at once, with no reload. */
window.__orbiLangSync=function(){try{syncPageText();}catch(e){} try{renderChips();}catch(e){}};

/* ---------- screen hook: the Orbi nav slot opens Orbi's full page;
   the panel belongs to the floating button on the other screens ---------- */
var _showScreen=showScreen;
showScreen=function(id){
  if(id==="scr-orbi"){
    closePanel();captureCtx();
    _showScreen(id);
    renderChips();syncSettingsUI();syncPageText();
    try{buildIndex();}catch(e){}
    try{if(typeof orbiLookSync==="function")orbiLookSync();}catch(e){}
    if(!ensureWelcome())setState("greeting",900);
    updateFab();
    return;
  }
  ctxScreen=id;
  _showScreen(id);
  renderChips();
  updateFab();
};
updateFab();
setTimeout(updateFab,600);
})();

