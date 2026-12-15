
"use strict";
(function(){
var W2=window.__ORB_W2,L=W2.L;
/* ---------- Arduino sketch interpreter (real subset, generator executor) ---------- */
function tokenize(src){
  var toks=[],i=0;
  while(i<src.length){
    var c=src[i];
    if(/\s/.test(c)){i++;continue;}
    if(c==="/"&&src[i+1]==="/"){while(i<src.length&&src[i]!=="\n")i++;continue;}
    if(c==="/"&&src[i+1]==="*"){i+=2;while(i<src.length&&!(src[i]==="*"&&src[i+1]==="/"))i++;i+=2;continue;}
    if(c==="0"&&(src[i+1]==="x"||src[i+1]==="X")){
      var jh=i+2;while(jh<src.length&&/[0-9A-Fa-f]/.test(src[jh]))jh++;
      toks.push({t:"num",v:parseInt(src.slice(i+2,jh),16)});i=jh;continue;}
    if(/[0-9]/.test(c)){var j=i;while(j<src.length&&/[0-9.]/.test(src[j]))j++;
      while(j<src.length&&/[uUlLfF]/.test(src[j]))j++;
      toks.push({t:"num",v:parseFloat(src.slice(i,j))});i=j;continue;}
    if(c==='"'||c==="'"){var quote=c,j2=i+1,s="";
      while(j2<src.length&&src[j2]!==quote){
        if(src[j2]==="\\"&&j2+1<src.length){var esc=src[j2+1];
          s+=esc==="n"?"\n":esc==="t"?"\t":esc==="r"?"\r":esc;j2+=2;}
        else{s+=src[j2];j2++;}}
      toks.push(quote==="'"?{t:"num",v:s.charCodeAt(0)||0}:{t:"str",v:s});
      i=j2+1;continue;}
    if(/[A-Za-z_]/.test(c)){var j3=i;while(j3<src.length&&/[A-Za-z0-9_]/.test(src[j3]))j3++;
      toks.push({t:"id",v:src.slice(i,j3)});i=j3;continue;}
    var three=src.slice(i,i+3);
    if(["<<=",">>="].indexOf(three)>=0){toks.push({t:"op",v:three});i+=3;continue;}
    var two=src.slice(i,i+2);
    if(["==","!=","<=",">=","&&","||","++","--","+=","-=","*=","/=","%=","&=","|=","^=","<<",">>"].indexOf(two)>=0){
      toks.push({t:"op",v:two});i+=2;continue;}
    toks.push({t:"op",v:c});i++;
  }
  toks.push({t:"eof",v:""});return toks;
}
function parseSketch(src){
  var toks=tokenize(src),pos=0;
  function peek(){return toks[pos];}function next(){return toks[pos++];}
  function expect(v){var t=next();if(t.v!==v)throw new Error("Expected '"+v+"' but found '"+t.v+"'");}
  function parseProgram(){
    var fns={},globals=[];
    while(peek().t!=="eof"){
      while(["const","volatile","static"].indexOf(peek().v)>=0)next();
      var type=next().v;
      if(type==="#"){while(peek().t!=="eof"&&peek().v!==">")next();next();continue;}
      if(type==="unsigned")type+=" "+next().v;
      var name=next().v;
      if(peek().v==="("){
        next();var params=[];
        if(peek().v!==")"){for(;;){
          while(["const","volatile","static"].indexOf(peek().v)>=0)next();
          var pt=next().v;if(pt==="unsigned")pt+=" "+next().v;
          var pn=next().v;params.push(pn);
          if(peek().v===","){next();continue;}break;}}
        expect(")");fns[name]={params:params,body:parseBlock()};
      }else{
        var init=null;
        if(peek().v==="="){next();init=parseExpr();}
        expect(";");globals.push({name:name,init:init,type:type});
      }
    }
    return{fns:fns,globals:globals};
  }
  function parseBlock(){
    expect("{");var stmts=[];
    while(peek().v!=="}")stmts.push(parseStmt());
    expect("}");return{k:"block",stmts:stmts};
  }
  var TYPES=["int","float","double","bool","long","byte","char","String","Servo","void","unsigned"];
  function parseStmt(){
    var t=peek();
    if(t.v==="{")return parseBlock();
    if(t.v==="if"){next();expect("(");var c=parseExpr();expect(")");
      var then=parseStmt(),els=null;
      if(peek().v==="else"){next();els=parseStmt();}
      return{k:"if",c:c,then:then,els:els};}
    if(t.v==="for"){next();expect("(");
      var init=null;
      if(peek().v!==";")init=parseSimple();
      expect(";");var cond=peek().v===";"?null:parseExpr();expect(";");
      var step=peek().v===")"?null:parseExpr();expect(")");
      return{k:"for",init:init,cond:cond,step:step,body:parseStmt()};}
    if(t.v==="while"){next();expect("(");var c2=parseExpr();expect(")");
      return{k:"while",c:c2,body:parseStmt()};}
    if(t.v==="return"){next();var v=peek().v===";"?null:parseExpr();expect(";");
      return{k:"return",v:v};}
    if(t.v==="break"){next();expect(";");return{k:"break"};}
    if(t.v==="continue"){next();expect(";");return{k:"continue"};}
    var s=parseSimple();expect(";");return s;
  }
  function parseSimple(){
    var t=peek();
    if(["const","volatile","static"].indexOf(t.v)>=0||TYPES.indexOf(t.v)>=0){
      while(["const","volatile","static"].indexOf(peek().v)>=0)next();
      var type=next().v;
      if(type==="unsigned")type+=" "+next().v;
      var name=next().v,init=null;
      if(peek().v==="="){next();init=parseExpr();}
      return{k:"decl",type:type,name:name,init:init};
    }
    return{k:"expr",e:parseExpr()};
  }
  function parseExpr(){return parseAssign();}
  function parseAssign(){
    var left=parseCond();
    if(["=","+=","-=","*=","/=","%=","&=","|=","^=","<<=",">>="].indexOf(peek().v)>=0){
      var op=next().v;return{k:"assign",op:op,target:left,value:parseAssign()};}
    return left;
  }
  function parseCond(){
    var c=parseOr();
    if(peek().v==="?"){next();var a=parseExpr();expect(":");var b=parseCond();
      return{k:"cond",c:c,a:a,b:b};}
    return c;
  }
  function binary(sub,ops){
    var left=sub();
    while(ops.indexOf(peek().v)>=0){var op=next().v;
      left={k:"bin",op:op,l:left,r:sub()};}
    return left;
  }
  function parseOr(){return binary(parseAnd,["||"]);}
  function parseAnd(){return binary(parseBitOr,["&&"]);}
  function parseBitOr(){return binary(parseBitXor,["|"]);}
  function parseBitXor(){return binary(parseBitAnd,["^"]);}
  function parseBitAnd(){return binary(parseEq,["&"]);}
  function parseEq(){return binary(parseCmp,["==","!="]);}
  function parseCmp(){return binary(parseShift,["<",">","<=",">="]);}
  function parseShift(){return binary(parseAdd,["<<",">>"]);}
  function parseAdd(){return binary(parseMul,["+","-"]);}
  function parseMul(){return binary(parseUnary,["*","/","%"]);}
  function parseUnary(){
    if(["!","-","+","~","++","--"].indexOf(peek().v)>=0){
      var op=next().v;return{k:"un",op:op,e:parseUnary()};}
    return parsePostfix();
  }
  function parsePostfix(){
    var e=parsePrimary();
    for(;;){
      if(peek().v==="++"||peek().v==="--"){e={k:"post",op:next().v,e:e};continue;}
      if(peek().v==="."){next();var m=next().v;
        if(peek().v==="("){next();var args=parseArgs();e={k:"mcall",obj:e,method:m,args:args};}
        else e={k:"member",obj:e,name:m};
        continue;}
      break;
    }
    return e;
  }
  function parseArgs(){
    var args=[];
    if(peek().v!==")"){for(;;){args.push(parseExpr());
      if(peek().v===","){next();continue;}break;}}
    expect(")");return args;
  }
  function parsePrimary(){
    var t=next();
    if(t.t==="num")return{k:"num",v:t.v};
    if(t.t==="str")return{k:"str",v:t.v};
    if(t.v==="("){var e=parseExpr();expect(")");return e;}
    if(t.t==="id"){
      if(peek().v==="("){next();return{k:"call",name:t.v,args:parseArgs()};}
      return{k:"id",name:t.v};
    }
    throw new Error("Unexpected token '"+t.v+"'");
  }
  return parseProgram();
}
W2.parseSketch=parseSketch;
})();
