/* GROUND exam answer-sheet engine. Only factual answer codes and scoring metadata.
No exam questions, artwork or solution prose are redistributed. */
(function(root,factory){const api=factory(); if(typeof module==="object"&&module.exports)module.exports=api;else root.GroundExamArchive=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const round1Key="DDDCADACDDCDCADBAABCCDCCCACABDBBCCCABCCDABABCDBBDBDACCBCAAACADBACBBBBDBDBCDCABCC";
const archive={year:2024,schoolYear:"2023–2024",grade:10,round1Grades:[9,10,11],languages:["ru","kk"],source:"https://daryn.kz/ru/blog/2024/",round1:{duration:120,count:80,max:80},round2:{count:21}};
const item=(id,key,points,mode="text",hint="")=>({id,key:Array.isArray(key)?key:[key],points,mode,hint});
const manual=(id,points)=>({id,points,mode:"manual",key:[]});
const list=(base,keys,points,mode="text")=>keys.map((key,i)=>item(base+"."+(i+1),key,points,mode));
const r2=[
 ...list("1",["YC","XA","YE","XB"],.5,"codes"),
 manual("2",2),
 ...list("3",["2","1","-1"],1,"number"),item("3.4","C",1,"latin"),
 manual("4",5),
 item("5a",["45500000000","4.55e10"],3,"number"),item("5b",["1.875","2"],2,"number"),
 manual("6",2),
 item("7a","B",1,"latin"),manual("7b",1.5),item("7c",["0.5","50%","1/2"],1.5,"probability"),item("7d","D",1,"latin"),manual("7e",2),
 ...["0211","1102","1111"].map((key,i)=>item("8a." + [1,2,4][i],key,.5,"codes")),manual("8b",2),item("8c",["0.47","47%"],3,"probability"),
 item("9a.1","0.6",1,"probability"),item("9a.2","0.4",1,"probability"),item("9b","1680",1,"number"),
 item("10",["22780","22788"],3,"number"),
 ...list("11",["В","НВ","НВ","НВ"],.5,"truth"),
 manual("12",6),
 item("13a","1.26",1.5,"number"),manual("13b",1),
 ...list("14",["В","Е","Б","Ж","З","Д","А","Г"],.5,"cyrillic"),
 manual("15",7),
 manual("16.1",null),item("16.2","6176",3,"number"),item("16.3","C",1,"latin"),item("16.4","C",1,"latin"),
 ...list("17",["C","E","A","F","D","B"],.5,"latin"),
 ...list("18",["E","F","B"],.5,"latin"),
 ...list("19",["B","E","A","D","D","D","C"],.5,"latin"),
 ...list("20",["В","З","Г","Д","А","Ж","Б","Е"],.5,"cyrillic"),
 item("21a","26 54 302 618",2,"sequence"),item("21b.1","7.49",null,"range"),item("21b.2","1",null,"number"),manual("21b",4),item("21c","B",1,"latin")
];
// For 21b, answers are checked, but allocation of the four points is not specified.
function normalize(value,mode){
 const v=String(value??"").trim().toUpperCase().replace(/−/g,"-");
 if(mode==="latin")return v.replace(/[АВСDЕ]/g,c=>({"А":"A","В":"B","С":"C","D":"D","Е":"E"}[c]));
 if(mode==="cyrillic")return v.replace(/[ABE]/g,c=>({"A":"А","B":"В","E":"Е"}[c]));
 if(mode==="truth")return v.replace(/\s+/g,"").replace(/B/g,"В").replace(/H/g,"Н");
 if(mode==="codes")return v.replace(/[\s,;]+/g,"");
 if(mode==="sequence")return v.split(/[\s,;]+/).filter(Boolean).join(" ");
 if(mode==="number"||mode==="probability"||mode==="range"){
  let x=v.replace(/\s/g,"").replace(",",".").replace(/(?:[×*ХX])10\^([+-]?\d+)$/,"E$1");
  if(!x)return null;
  if(mode==="probability"&&/^[+-]?\d+(\.\d+)?%$/.test(x))return Number(x.slice(0,-1))/100;
  if(mode==="probability"&&/^\d+\/\d+$/.test(x)){const [a,b]=x.split("/").map(Number);return b?a/b:null;}
  if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:E[+-]?\d+)?$/.test(x))return null;
  const n=Number(x);return Number.isFinite(n)?n:null;
 }
 return v;
}
function matches(answer,entry){
 if(!String(answer??"").trim()||entry.mode==="manual")return false;
 const a=normalize(answer,entry.mode);
 if(a===null)return false;
 if(entry.mode==="range")return a>=7.30&&a<=7.70;
 return entry.key.some(key=>{const k=normalize(key,entry.mode);return typeof a==="number"&&typeof k==="number"?Math.abs(a-k)<=Math.max(1e-10,Math.abs(k)*1e-12):a===k;});
}
function grade1(answers){
 const rows=Array.from(round1Key,(key,i)=>({id:String(i+1),correct:matches(answers?.[i+1],item("",key,1,"latin")),answered:!!String(answers?.[i+1]??"").trim()}));
 return {score:rows.filter(r=>r.correct).length,max:80,answered:rows.filter(r=>r.answered).length,rows};
}
function grade2(answers){
 const rows=r2.filter(e=>e.mode!=="manual").map(e=>({id:e.id,correct:matches(answers?.[e.id],e),points:e.points,answered:!!String(answers?.[e.id]??"").trim()}));
 const max=rows.reduce((n,r)=>n+(r.points??0),0);
 const score=rows.reduce((n,r)=>n+(r.correct?(r.points??0):0),0);
 const manualMax=r2.filter(e=>e.mode==="manual"&&e.points!==null).reduce((n,e)=>n+e.points,0);
 return {score,max,manualMax,unknownWeight:r2.filter(e=>e.mode==="manual"&&e.points===null).length,rows};
}
return {archive,round1Key,r2,matches,grade1,grade2};
});
