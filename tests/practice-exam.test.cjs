const test=require("node:test"),assert=require("node:assert/strict");
const B=require("../js/practice-exam-data.js");
test("original bilingual bank has 40 theory and 12 practical questions with stable IDs, valid answers and explanations",()=>{
 const all=Object.values(B.rounds).flatMap(r=>r.questions);
 assert.equal(B.rounds[1].questions.length,40);
 assert.equal(B.rounds[2].questions.length,12);
 assert.equal(new Set(all.map(q=>q.id)).size,52);
 for(const q of all){
  assert.ok(B.topics[q.topic]);
  for(const lang of ["ru","kk"]){
   assert.ok(q[lang].prompt.length>10,q.id);
   assert.ok(q[lang].explanation.length>10,q.id);
   assert.equal(q[lang].options.length,q.ru.options.length,q.id);
   assert.equal(new Set(q[lang].options).size,q[lang].options.length,q.id);
  }
  if(q.type==="number")assert.equal(typeof q.answer,"number");
  else if(q.type==="multi"){assert.ok(q.answer.length>=2);assert.ok(q.answer.every(i=>Number.isInteger(i)&&i>=0&&i<q.ru.options.length));}
  else assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.ru.options.length);
  if(q.visual?.kind==="bars"){assert.equal(q.visual.values.length,q.visual.ru.length);assert.equal(q.visual.ru.length,q.visual.kk.length);}
  if(q.visual?.kind==="table")assert.ok(q.visual.rows.every(r=>r.length===q.visual.ru.length&&r.length===q.visual.kk.length));
 }
});
test("perfect first and second round scores total 40 and 24 points without overlap",()=>{
 for(const [r,d] of Object.entries(B.rounds)){
  const answers=Object.fromEntries(d.questions.map(q=>[q.id,q.type==="number"?String(q.answer):q.answer]));
  const s=B.score(d.questions,answers);
  assert.equal(s.earned,r==="1"?40:24);
  assert.equal(s.earned,s.max);
  assert.equal(s.right,d.questions.length);
 }
});
test("unanswered items, multi-select exact matching, and decimal responses are handled correctly",()=>{
 const [num,,,multi]=B.rounds[2].questions;
 assert.equal(B.correct(num,"16,0"),true);
 assert.equal(B.correct(num,""),false);assert.equal(B.correct(num,"16abc"),false);
 assert.equal(B.correct(num,"0x10"),false);assert.equal(B.correct(num,"Infinity"),false);
 assert.equal(B.correct(multi,[2,0]),true);assert.equal(B.correct(multi,[0]),false);
 assert.equal(B.correct(multi,[0,2,1]),false);assert.equal(B.correct(multi,[0,0]),false);
 const score=B.score(B.rounds[2].questions,{[num.id]:"16",[multi.id]:[0,2]});
 assert.deepEqual([score.earned,score.max,score.right,score.attempted],[4,24,2,2]);
});
test("calculated answers match original problem inputs",()=>{
 const q=B.rounds[2].questions;
 assert.equal(q[0].answer,4*4);
 assert.equal(q[1].answer,27*3/9-3);
 assert.equal(q[4].answer,0.5*0.5*100);
 assert.equal(q[5].answer,Math.round(2*Math.sqrt(.16)*(1-Math.sqrt(.16))*100));
 assert.equal(q[8].answer,80*100/1000);
 assert.equal(q[10].answer,7200*.1*.1);
});
