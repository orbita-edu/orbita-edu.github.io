
"use strict";
/* Experiments 101-120 registration: catalog, theory (his document
   style), quiz, choice, specialties, descriptors, prep/prediction/
   Orbi guide configs, and bench builders on the room engine. */
(function(){
var O=window.__ORB101,L=O.L;
var EXPS=window.__ORB101_EXPS||[];
/* LAZY: configs arrive one experiment at a time (assets/exp/cfgN.js);
   registration is idempotent per experiment and re-runnable through
   window.__orb101Register after each config lands. */
window.__orb101Registered=window.__orb101Registered||{};
function register101(){
EXPS=window.__ORB101_EXPS||[];
var TOPICS_EN_101={
101:["Centripetal acceleration toward the centre","Centripetal force F = mv²/r","Why force grows with speed squared","Extracting a hidden mass from a line slope"],
102:["Inductive reactance XL = 2πfL","Total impedance in an RL circuit","Current phase lagging the voltage","Extracting inductance from a line slope"],
103:["The RC low-pass filter","Cutoff frequency and the half-power point","Output-to-input ratio with frequency","Extracting capacitance from a line slope"],
104:["Voltage gain of the common-emitter stage","Linearity, saturation and clipping","Phase inversion in the amplifier","Extracting gain from a line slope"],
105:["Virtual earth in the op-amp","Inverting gain −Rf/R1","Non-inverting gain 1+Rf/R1","Saturation at the supply limit"],
106:["Truth tables of the five gates","AND, OR, XOR and their negations","Identifying a hidden gate from its fingerprint","The logic levels 0 and 1"],
107:["The flip-flop divides frequency by two","Flip-flop chains and division ratio","The binary counter and its output","Extracting a division ratio from a line slope"],
108:["Step angle of the stepper motor","Position control by pulse counting","Steps per complete revolution","Extracting a step angle from a line slope"],
109:["Echo time and distance measurement","Speed of sound and its temperature dependence","The HC-SR04 sensor and its principle","Extracting sound speed from a line slope"],
110:["Sensitivity and offset of an analogue sensor","Calibrating a temperature sensor in a water bath","Analogue pressure and humidity sensors","Extracting sensitivity from a line slope"],
111:["Total internal reflection in the fibre and numerical aperture","Acceptance angle and the launch cone","Attenuation in decibels per metre","Extracting the attenuation coefficient from a line slope"],
112:["Absorbance and transmittance and their logarithmic relation","The Beer-Lambert law and path length","Molar absorptivity as the dye fingerprint","Extracting the coefficient from a line slope"],
113:["The four components of the Rankine cycle","Thermal efficiency and the power line slope","The Carnot limit between two reservoirs","Plant losses and the line intercept"],
114:["The four components of the vapour-compression cycle","Coefficient of performance COP and why it exceeds one","The Carnot limit for a refrigerator","Throttling in the expansion valve"],
115:["The blackbody spectrum and its peak","Wien displacement law","Glow colour and temperature","Extracting the Wien constant from a line slope"],
116:["Vacuum range and the 45 degree angle","Quadratic air drag and its coefficient","Why range falls relatively short as speed grows","Extracting the drag coefficient by model fitting"],
117:["Momentum conservation in collisions","Centre-of-mass velocity unchanged by collision","Inelastic collision and kinetic energy loss","Extracting a hidden mass from a line slope"],
118:["Forced vibration and driving frequency","The resonance peak and natural frequency","Quality factor Q and peak sharpness","Extracting f0 by fitting the resonance curve"],
119:["Node and antinode in the air column","Resonance of closed and open pipes","End correction and the speed of sound","Extracting sound speed from a line slope"],
120:["From a physical law to a product specification","Sensor sensitivity and dark voltage","Calibration and the uncertainty budget","The launch decision by a measured criterion"],
121:["Linear polarization and the analyser", "Malus's law and cosine squared", "Why intensity vanishes at crossing", "Extracting maximum intensity from a slope"],
122:["Illuminance and source intensity", "The inverse-square law", "Energy spreading over a sphere", "Extracting intensity from a slope"],
123:["Reverse Zener breakdown", "Voltage stabilization by Zener", "Small dynamic resistance", "Extracting Zener voltage from an intercept"],
124:["The 555 astable oscillator", "Capacitor charging between supply thirds", "Frequency and reciprocal resistance", "Extracting capacitance from a slope"],
125:["Spring potential energy", "Mechanical energy conservation", "Speed proportional to compression", "Extracting spring constant from a slope"],
126:["Damped oscillation and viscosity", "Amplitude decaying exponentially with cycles", "Logarithmic decrement per cycle", "Extracting the decrement from a slope"],
127:["Conduction through a composite wall", "Overall coefficient U", "Series thermal resistances", "Extracting U from a slope"],
128:["Switching conversion and duty cycle", "Inductor and capacitor filtering pulses", "Output equals duty times input", "Extracting source voltage from a slope"],
129:["Servo control pulse", "Position set by pulse width, not voltage", "Sensitivity in degrees per microsecond", "Extracting sensitivity from a slope"],
130:["Driving a motor with PWM", "Average voltage sets speed", "Dead zone and static friction", "Extracting the speed constant from a slope"]};

EXPS.forEach(function(cfg){
  if(window.__orb101Registered[cfg.n])return;
  window.__orb101Registered[cfg.n]=1;
  if(typeof CATALOG!=="undefined"){
    var _catEntry=CATALOG.find(function(e){return e.n===cfg.n;});
    if(!_catEntry){
      CATALOG.push(E(cfg.n,cfg.titleAr,cfg.lab,cfg.lvl,"choice",null,cfg.goalAr,
        cfg.topicsAr,cfg.choice));
    }else if(cfg.choice){
      /* lazy catalogue stub registered the entry first; complete it */
      Object.assign(_catEntry,cfg.choice);
    }
  }
  if(typeof EN_T!=="undefined")EN_T[cfg.n]=cfg.titleEn;
  if(typeof EN_G!=="undefined")EN_G[cfg.n]=cfg.goalEn;
  if(typeof TOPICS_EN!=="undefined")cfg.topicsAr.forEach(function(t,i){
    TOPICS_EN[t]=(TOPICS_EN_101[cfg.n]||[])[i]||t;});
  if(typeof SAMPLE_TAG_EXPS!=="undefined")SAMPLE_TAG_EXPS[cfg.n]=1;
  var th=cfg.theory;
  if(typeof THEORY!=="undefined")THEORY[cfg.n]={s:th.sAr,fx:th.fx,fp:th.fpAr,
    d:th.dAr,der:th.derAr,exp:th.expAr,a:th.aAr,m:th.mAr};
  if(typeof THEORY_EN!=="undefined")THEORY_EN[cfg.n]={s:th.sEn,fx:th.fx,fp:th.fpEn,
    d:th.dEn,der:th.derEn,exp:th.expEn,a:th.aEn,m:th.mEn};
  if(typeof FIG!=="undefined")FIG[cfg.n]={x:cfg.graph.xEn,y:cfg.graph.yEn,
    fn:cfg.figFn||function(t){return t;},
    cap:cfg.figCapAr||("خط "+cfg.titleAr+": "+cfg.graph.yAr+" ضد "+cfg.graph.xAr+" خط مستقيم ميله هو الكمية المستخرجة في التجربة."),
    capEn:cfg.figCapEn||("The "+cfg.titleEn+" line: "+cfg.graph.yEn+" against "+cfg.graph.xEn+", a straight line whose slope is the quantity extracted in the experiment.")};
  if(typeof QUIZ!=="undefined")QUIZ[cfg.n]=cfg.quiz;
  if(typeof QUIZ_EN!=="undefined")QUIZ_EN[cfg.n]=cfg.quizEn;
  if(typeof CHOICE_EN!=="undefined")CHOICE_EN[cfg.n]=cfg.choiceEn;
  if(cfg.n<=120&&typeof SPECIALTIES!=="undefined"){
    var sp=SPECIALTIES.find(function(s){return s.id===cfg.spec;});
    if(sp&&sp.exps.indexOf(cfg.n)<0){sp.exps.push(cfg.n);
      if(typeof EXP_SPEC!=="undefined")EXP_SPEC[cfg.n]=sp;}
  }
  var ins=cfg.instr;
  var instructions={
    ar:{aim:ins.aimAr,idea:ins.ideaAr,works:ins.worksAr,moves:ins.movesAr,
        steps:ins.stepsAr,extract:ins.extractAr,watch:ins.watchAr},
    en:{aim:ins.aimEn,idea:ins.ideaEn,works:ins.worksEn,moves:ins.movesEn,
        steps:ins.stepsEn,extract:ins.extractEn,watch:ins.watchEn}};
  if(typeof LAB_DEFS!=="undefined")
    LAB_DEFS[cfg.n]={n:cfg.n,kind:"bench",formula:cfg.formula,model:{},
      init:function(session){session.bench={};session.rows=[];},
      instructions:instructions};
  var pr=cfg.prep;
  window.ORB_WAVE_CFG=window.ORB_WAVE_CFG||{};
  window.ORB_WAVE_CFG[cfg.n]={formula:cfg.formula,instructions:instructions,
    prep:{
      method:pr.methodAr.map(function(s,i){return[s,pr.methodEn[i]];}),
      objectives:pr.objAr.map(function(s,i){return[s,pr.objEn[i]];}),
      principle:[pr.princAr,pr.princEn],
      pred:{q:[pr.predQAr,pr.predQEn],
        opts:pr.predOptsAr.map(function(s,i){return[s,pr.predOptsEn[i]];}),
        verdicts:pr.predVerdAr.map(function(s,i){return[s,pr.predVerdEn[i]];})}},
    guide:{overview:[pr.guideAr,pr.guideEn],extract:[pr.guideExAr,pr.guideExEn]}};
  if(typeof window.ORB_WAVE_ENGINE==="function")
    window.ORB_WAVE_ENGINE(O.makeSpec(cfg));
});
}
window.__orb101Register=register101;
register101();
/* catalogue counts: 100 -> 120 in the visible doors */
try{
  if(typeof I18N!=="undefined"){
    if(I18N.quick_exps)I18N.quick_exps=["المختبر الافتراضي<br><span class=\"small\">120 تجربة عملية</span>",
      "Virtual laboratory<br><span class=\"small\">120 hands-on experiments</span>"];
    if(I18N.exps_sub)I18N.exps_sub=["120 تجربة عملية، تفتح كل واحدة على خطوتين: أولًا الهدف والنظرية كاملة، ثم منصة التجربة في شاشة مستقلة تنفّذ فيها القياس بنفسك.",
      "120 hands-on experiments in the Orbita virtual laboratory: each opens in two steps, first the goal and the complete theory, then the experiment bench on its own screen, where you take the measurements yourself."];
    if(I18N.pillar_lab_d)I18N.pillar_lab_d=["١٢٠ تجربة تنفّذها بنفسك: قِس بأدوات حقيقية، سجّل قراءاتك، ارسم المنحنى، واستخرج الثوابت بنفسك.",
      "120 experiments you perform yourself: measure with real instruments, record your readings, plot your graph, and extract the constants yourself."];
  }
  document.querySelectorAll('[data-i18n="quick_exps"],[data-i18n="exps_sub"],[data-i18n="pillar_lab_d"]')
    .forEach(function(el){
      el.innerHTML=el.innerHTML.replace("100 تجربة","120 تجربة")
        .replace("100 hands-on","120 hands-on").replace("١٠٠ تجربة","١٢٠ تجربة")
        .replace("100 experiments","120 experiments");
    });
}catch(e){console.error("counts120",e);}
})();
