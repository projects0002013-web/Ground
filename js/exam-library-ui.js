(function(){
"use strict";
const A=window.GroundExamArchive,$=id=>document.getElementById(id);
const key="ground.examArchive.2024.v1";
let lang="ru",round=0,grade=10,pdfUrl=null,tickId=null,state={};
try{const saved=JSON.parse(localStorage.getItem(key)||"{}");if(saved&&typeof saved==="object")state=saved;}catch{}
const loc={
ru:["Архив олимпиад","Областной этап · Биология · 9–11 классы","Язык заданий","Год","Класс","I тур общий для 9–11 классов; II тур представлен для 10 класса.","Комплект ещё не добавлен.","80 вопросов · 80 баллов · 120 минут","21 задание · часть проверяется автоматически","Открыть экзамен","Официальный архив РНПЦ «Дарын» ↗","← Архив","Оригинальные задания","Выбери PDF нужного тура и языка на своём устройстве. Файл остаётся в браузере и не отправляется на сервер.","Бланк ответов","Внеси ответы из PDF. Изображения и сложные задания проверяются вручную, а баллы с неясным распределением не включаются в автоматический итог.","Выбери по одному ответу A–D. Баллы начисляются только за верные ответы.","Проверить","Начать заново","Открыть PDF в отдельной вкладке ↗","Оригиналы принадлежат правообладателям. Результаты хранятся только в этом браузере; без синхронизации с аккаунтом и XP.","проверяется вручную","Ответов","Автоматический результат","Ручная проверка","Суммарный официальный балл пока не вычисляется: в задании 16.1 вес не указан; у некоторых заданий нет детальной разбивки баллов.","Верно","Неверно","Пропущено","Начать новую попытку?","Завершить попытку? После проверки ответы будут заблокированы.","Время вышло","Осталось","файл заданий"],
kk:["Олимпиадалар мұрағаты","Облыстық кезең · Биология · 9–11 сыныптар","Тапсырмалар тілі","Жыл","Сынып","I тур 9–11 сыныптарға ортақ; II тур 10-сынып үшін берілген.","Жинақ әлі қосылмаған.","80 сұрақ · 80 балл · 120 минут","21 тапсырма · бір бөлігі автоматты тексеріледі","Емтиханды ашу","«Дарын» РҒПО ресми мұрағаты ↗","← Мұрағат","Түпнұсқа тапсырмалар","Қажетті тур мен тілдегі PDF файлын құрылғыдан таңда. Файл браузерде қалады, серверге жіберілмейді.","Жауап бланкісі","PDF бойынша жауап бер. Суреттер мен күрделі тапсырмалар қолмен тексеріледі; балл бөлінісі белгісіз жауаптар автоматты нәтижеге кірмейді.","A–D жауаптарын таңда. Тек дұрыс жауапқа балл беріледі.","Тексеру","Қайта бастау","PDF файлын жеке бетте ашу ↗","Түпнұсқалар құқық иелеріне тиесілі. Нәтиже тек браузерде сақталады; аккаунтпен синхрондалмайды, XP берілмейді.","қолмен тексеріледі","Жауаптар","Автоматты нәтиже","Қолмен тексеру","Ресми жалпы балл есептелмейді: 16.1 тапсырмасының баллы белгісіз және кей тапсырмаларда бөлініс жоқ.","Дұрыс","Қате","Бос","Жаңа әрекет басталсын ба?","Аяқтау керек пе? Тексеруден кейін жауаптар жабылады.","Уақыт аяқталды","Қалды","тапсырмалар файлы"]
};
const t=i=>loc[lang][i];
const texts={title:0,subtitle:1,langLabel:2,yearLabel:3,gradeLabel:4,r1desc:7,r2desc:8,start1:9,start2:9,source:10,back:11,paperTitle:12,paperHelp:13,sheetTitle:14,submit:17,reset:18,openPdf:19,foot:20};
function make(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;}
function write(){try{localStorage.setItem(key,JSON.stringify(state));}catch{}}
function active(){return state["r"+round];}
function newAttempt(){state["r"+round]={answers:{},started:Date.now(),finished:false};write();}
function filters(){const available=Number($("year").value)===2024;grade=Number($("grade").value);$("availability").textContent=available?t(5):t(6);$("rounds").hidden=!available;$("round2").hidden=grade!==10;}
function translation(){document.documentElement.lang=lang;Object.entries(texts).forEach(([id,i])=>$(id).textContent=t(i));filters();if(round){$("instruction").textContent=t(round===1?16:15);$("examName").textContent="2024 · "+(round===1?"I":"II")+" тур";render();}}
function dropPdf(){if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=null;$("pdf").value="";$("pdfFrame").hidden=true;$("pdfFrame").removeAttribute("src");$("openPdf").hidden=true;$("openPdf").removeAttribute("href");}
function start(r){round=r;dropPdf();$("catalog").hidden=true;$("exam").hidden=false;if(!active()||!active().answers||typeof active().answers!=="object"||!Number.isFinite(active().started))newAttempt();translation();clearInterval(tickId);tickId=setInterval(tick,1000);tick();window.scrollTo({top:0});}
function onAnswer(id,value){const a=active();if(a.finished)return;a.answers[id]=value;write();updateProgress();}
function updateProgress(){const a=active();const ids=round===1?Array.from({length:80},(_,i)=>String(i+1)):A.r2.filter(x=>x.mode!=="manual").map(x=>x.id);$("progress").textContent=t(22)+": "+ids.filter(id=>String(a.answers[id]??"").trim()).length+" / "+ids.length;}
function tick(){if(!round)return;const a=active();if(round===2){$("timer").textContent="";return;}if(a.finished){$("timer").textContent="";return;}const rem=Math.max(0,Math.ceil((a.started+120*60000-Date.now())/1000));$("timer").textContent=t(32)+" "+Math.floor(rem/60)+":"+String(rem%60).padStart(2,"0");if(rem===0){finish();$("timer").textContent=t(31);}}
function result(){const a=active(),r=round===1?A.grade1(a.answers):A.grade2(a.answers);const out=$("result");out.replaceChildren();out.append(make("div",t(23)),make("div",r.score+" / "+r.max,"score"));if(round===2){out.append(make("p",t(24)+": "+r.manualMax+" + ?"),make("p",t(25)));}return r;}
function render(){const a=active();updateProgress();const sh=$("sheet");sh.replaceChildren();const res=a.finished?result():null;$("result").hidden=!a.finished;$("submit").disabled=a.finished;
const rows=round===1?Array.from({length:80},(_,i)=>({id:String(i+1),mode:"choice"})):A.r2;
for(const e of rows){if(e.mode==="manual"){sh.append(make("div",e.id+" · "+t(21)+(e.points===null?"":" ("+e.points+")"),"manual"));continue;}
const info=res?.rows.find(x=>x.id===e.id);const row=make("div",undefined,"answer");if(info)row.classList.add(info.correct?"correct":"wrong");
if(e.mode==="choice"){const number=make("span",e.id,"number");row.append(number);const opts=make("div",undefined,"opts");for(const c of ["A","B","C","D"]){const label=make("label"),inp=make("input");inp.type="radio";inp.name="q"+e.id;inp.value=c;inp.checked=a.answers[e.id]===c;inp.disabled=a.finished;inp.setAttribute("aria-label",e.id+": "+c);inp.addEventListener("change",()=>onAnswer(e.id,c));label.append(inp,make("span",c));opts.append(label);}row.append(opts);}
else{const label=make("label",e.id);label.htmlFor="ans-"+e.id;const inp=make("input");inp.type="text";inp.id=label.htmlFor;inp.autocomplete="off";inp.value=a.answers[e.id]??"";inp.disabled=a.finished;inp.placeholder=e.mode==="sequence"?"0 0 0 0":e.mode==="codes"?"A B":e.mode==="truth"?"В / НВ":e.mode==="probability"?"0.00 / %":e.mode==="number"||e.mode==="range"?"0.00":"";inp.addEventListener("input",()=>onAnswer(e.id,inp.value));row.append(label,inp);}
if(info){const correct=round===1?A.round1Key[Number(e.id)-1]:e.mode==="range"?"7.30–7.70":e.key.join(" / ");row.append(make("span",info.correct?t(26):(info.answered?t(27):t(28))+" · "+correct,"feedback"));}
sh.append(row);}
}
function finish(){active().finished=true;write();render();tick();$("result").scrollIntoView({block:"nearest"});}
$("year").replaceChildren(...Array.from({length:10},(_,i)=>{const y=2024-i,o=make("option",String(y));o.value=y;return o;}));
$("year").addEventListener("change",filters);$("grade").addEventListener("change",filters);$("lang").addEventListener("change",()=>{lang=$("lang").value;dropPdf();translation();});
document.querySelectorAll("[data-round]").forEach(b=>b.addEventListener("click",()=>start(Number(b.dataset.round))));
$("back").addEventListener("click",()=>{round=0;clearInterval(tickId);dropPdf();$("catalog").hidden=false;$("exam").hidden=true;});
$("submit").addEventListener("click",()=>{if(!active().finished&&confirm(t(30)))finish();});
$("reset").addEventListener("click",()=>{if(confirm(t(29))){newAttempt();render();tick();}});
$("sheet").addEventListener("submit",e=>e.preventDefault());
$("pdf").addEventListener("change",()=>{const f=$("pdf").files[0];if(!f)return;if(f.type!=="application/pdf"&&!/\.pdf$/i.test(f.name)){dropPdf();return;}if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=URL.createObjectURL(f);$("pdfFrame").src=pdfUrl;$("pdfFrame").hidden=false;$("openPdf").href=pdfUrl;$("openPdf").hidden=false;$("fileHint").textContent=t(33)+": "+f.name;});
window.addEventListener("pagehide",()=>{if(pdfUrl)URL.revokeObjectURL(pdfUrl);});
translation();
})();
