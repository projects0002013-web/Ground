const test=require("node:test"),assert=require("node:assert/strict");
const E=require("../js/exam-archive.js");
test("2024 first round: exactly 80 one-point answers",()=>{
 assert.equal(E.round1Key.length,80);
 assert.match(E.round1Key,/^[A-D]+$/);
 const all=Object.fromEntries([...E.round1Key].map((v,i)=>[i+1,v]));
 assert.equal(E.grade1(all).score,80);
 assert.equal(E.grade1({}).score,0);
 assert.equal(E.grade1({...all,81:"A"}).score,80);
 assert.equal(E.grade1({1:"D",2:"A",3:"",4:null}).score,1);
});
test("first round accepts equivalent Cyrillic option symbols",()=>{
 assert.equal(E.grade1({4:"С",5:"А",16:"В"}).score,3);
});
test("second round does not invent scores for unclear or manual parts",()=>{
 const all=Object.fromEntries(E.r2.filter(e=>e.mode!=="manual").map(e=>[e.id,e.key[0]]));
 const score=E.grade2(all);
 assert.equal(score.max,52.5);
 assert.equal(score.score,52.5);
 assert.equal(score.manualMax,32.5);
 assert.equal(score.unknownWeight,1);
 assert.equal(E.grade2({}).score,0);
 assert.equal(E.grade2({"6":2,"16.1":"A","21b.1":"7.49","21b.2":"1"}).score,0);
});
test("numeric responses, probabilities, codes and range are normalized conservatively",()=>{
 const get=id=>E.r2.find(e=>e.id===id);
 assert(E.matches("4,55 × 10^10",get("5a")));
 assert(E.matches("½".replace("½","1/2"),get("7c")));
 assert(E.matches("47%",get("8c")));
 assert(E.matches("+2",get("3.1")));
 assert(E.matches("7,70",get("21b.1")));
 assert(!E.matches("7.71",get("21b.1")));
 assert(!E.matches("",get("9b")));
 assert(!E.matches("NaN",get("10")));
 assert(E.matches("Y C",get("1.1")));
 assert(!E.matches("C Y",get("1.1")));
});

test("2023 has 100 five-choice answers, independent of 2024",()=>{
 const p=E.getPaper(2023);
 assert.equal(p.round1.key.length,100);
 assert.match(p.round1.key,/^[A-E]{100}$/);
 assert.deepEqual(p.round1.options,["A","B","C","D","E"]);
 const all=Object.fromEntries([...p.round1.key].map((v,i)=>[i+1,v]));
 assert.equal(E.grade1(all,2023).score,100);
 assert.equal(E.grade1({1:"B",5:"E",100:"A"},2023).score,3);
 assert.equal(E.grade1({1:"B"},2024).score,0);
 assert.equal(E.grade1({},2023).max,100);
 assert.equal(E.getPaper(2022),null);
});
test("2023 second round: official total 145, manual solutions 31, automatic 114",()=>{
 const p=E.getPaper(2023);
 const entries=p.round2.entries;
 assert.equal(p.round2.duration,120);
 assert.equal(p.round2.count,23);
 const all=Object.fromEntries(entries.filter(e=>e.mode!=="manual").map(e=>[e.id,e.key[0]]));
 const r=E.grade2(all,2023);
 assert.equal(r.score,114);
 assert.equal(r.max,114);
 assert.equal(r.manualMax,31);
 assert.equal(r.max+r.manualMax,p.round2.max);
 assert.equal(r.unknownWeight,0);
 assert.equal(E.grade2({"2a":"1.8","6":"1/8","7":"Epistasis"},2023).score,0);
 assert.equal(E.grade2({"1b.1":"E, D, B","3.1":"B","14.1.1":"B","19.2":"С А"},2023).score,3.5);
 assert.equal(E.grade2({"1b.1":"B,D"},2023).score,0);
 assert.equal(E.grade2({"1b.1":"B,D,E,F"},2023).score,0);
});
