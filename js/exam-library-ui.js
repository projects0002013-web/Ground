(function(){
"use strict";
const A=window.GroundExamArchive,$=id=>document.getElementById(id);
let lang=new URLSearchParams(location.search).get("lang")==="kk"?"kk":"ru",year=2024,round=0,grade=10,pdfUrl=null,tickId=null,state={};
const key=()=> "ground.examArchive."+year+".v1";
const paper=()=>A.getPaper(year);
function loadState(){state={};try{const saved=JSON.parse(localStorage.getItem(key())||"{}");if(saved&&typeof saved==="object")state=saved;}catch{}}
function pdfLink(p,r,embed=false){const pdf=p?.["round"+r]?.pdf;if(!pdf)return null;if(typeof pdf==="object"){const id=pdf[lang];return id?"https://drive.google.com/file/d/"+id+(embed?"/preview":"/view"):null;}return pdf+"#page="+(lang==="kk"?1:14);}

const loc={
ru:["Архив олимпиад","Областной этап · Биология · 9–11 классы","Язык заданий","Год","Класс","I тур общий для 9–11 классов; II тур представлен для 10 класса.","Комплект ещё не добавлен.","80 вопросов · 80 баллов · 120 минут","21 задание · часть проверяется автоматически","Открыть экзамен","Официальный архив РНПЦ «Дарын» ↗","← Архив","Оригинальные задания","Выбери PDF нужного тура и языка на своём устройстве. Файл остаётся в браузере и не отправляется на сервер.","Бланк ответов","Внеси ответы из PDF. Изображения и сложные задания проверяются вручную, а баллы с неясным распределением не включаются в автоматический итог.","Выбери по одному ответу A–D. Баллы начисляются только за верные ответы.","Проверить","Начать заново","Открыть PDF в отдельной вкладке ↗","Оригиналы принадлежат правообладателям. Результаты хранятся только в этом браузере; без синхронизации с аккаунтом и XP.","проверяется вручную","Ответов","Автоматический результат","Ручная проверка","Суммарный официальный балл пока не вычисляется: в задании 16.1 вес не указан; у некоторых заданий нет детальной разбивки баллов.","Верно","Неверно","Пропущено","Начать новую попытку?","Завершить попытку? После проверки ответы будут заблокированы.","Время вышло","Осталось","файл заданий"],
kk:["Олимпиадалар мұрағаты","Облыстық кезең · Биология · 9–11 сыныптар","Тапсырмалар тілі","Жыл","Сынып","I тур 9–11 сыныптарға ортақ; II тур 10-сынып үшін берілген.","Жинақ әлі қосылмаған.","80 сұрақ · 80 балл · 120 минут","21 тапсырма · бір бөлігі автоматты тексеріледі","Емтиханды ашу","«Дарын» РҒПО ресми мұрағаты ↗","← Мұрағат","Түпнұсқа тапсырмалар","Қажетті тур мен тілдегі PDF файлын құрылғыдан таңда. Файл браузерде қалады, серверге жіберілмейді.","Жауап бланкісі","PDF бойынша жауап бер. Суреттер мен күрделі тапсырмалар қолмен тексеріледі; балл бөлінісі белгісіз жауаптар автоматты нәтижеге кірмейді.","A–D жауаптарын таңда. Тек дұрыс жауапқа балл беріледі.","Тексеру","Қайта бастау","PDF файлын жеке бетте ашу ↗","Түпнұсқалар құқық иелеріне тиесілі. Нәтиже тек браузерде сақталады; аккаунтпен синхрондалмайды, XP берілмейді.","қолмен тексеріледі","Жауаптар","Автоматты нәтиже","Қолмен тексеру","Ресми жалпы балл есептелмейді: 16.1 тапсырмасының баллы белгісіз және кей тапсырмаларда бөлініс жоқ.","Дұрыс","Қате","Бос","Жаңа әрекет басталсын ба?","Аяқтау керек пе? Тексеруден кейін жауаптар жабылады.","Уақыт аяқталды","Қалды","тапсырмалар файлы"]
};
const t=i=>loc[lang][i];
const texts={title:0,subtitle:1,langLabel:2,yearLabel:3,gradeLabel:4,r1desc:7,r2desc:8,start1:9,start2:9,source:10,back:11,paperTitle:12,paperHelp:13,sheetTitle:14,submit:17,reset:18,openPdf:19,foot:20};
function make(tag,txt,cls){const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;}
function write(){try{localStorage.setItem(key(),JSON.stringify(state));}catch{}}
function active(){return state["r"+round];}
function newAttempt(){state["r"+round]={answers:{},started:Date.now(),finished:false};write();}
function filters(){
 const y=Number($("year").value),p=A.getPaper(y);grade=Number($("grade").value);
 const first=!!p&&p.round1Grades.includes(grade),second=!!p&&p.grade===grade;
 $("availability").textContent=!first&&!second?t(6):y===2024?t(5):(lang==="ru"?"2023 · 10 класс · оба языка в одном PDF":"2023 · 10 сынып · екі тіл бір PDF файлында");
 $("rounds").hidden=!first&&!second;$("round1").hidden=!first;$("round2").hidden=!second;
 if(p&&y===2023){$("r1desc").textContent=lang==="ru"?"100 вопросов · 100 баллов · 120 минут":"100 сұрақ · 100 балл · 120 минут";$("r2desc").textContent=lang==="ru"?"23 задания · 145 баллов · 120 минут":"23 тапсырма · 145 балл · 120 минут";}
 else{$("r1desc").textContent=t(7);$("r2desc").textContent=t(8);}
 $("source").hidden=!p||(!first&&!second);$("source2").hidden=!p||!second||!p.round2.pdf;
 if(p){
 $("source").href=pdfLink(p,1)||p.source;
 $("source").textContent=p.round1.pdf?(lang==="ru"?"Официальный PDF · I тур ↗":"Ресми PDF · I тур ↗"):t(10);
 if(p.round2.pdf){$("source2").href=pdfLink(p,2);$("source2").textContent=lang==="ru"?"Официальный PDF · II тур ↗":"Ресми PDF · II тур ↗";}
 }
}
function translation(){
 document.documentElement.lang=lang;$("lang").value=lang;
 $("practiceTitle").textContent=lang==="ru"?"Интерактивный экзамен":"Интерактивті емтихан";
 $("practiceDesc").textContent=lang==="ru"?"52 авторских задания GROUND · все вопросы на сайте · разбор ошибок":"GROUND 52 авторлық тапсырмасы · барлық сұрақ сайтта · қателерді талдау";
 $("practiceLink").textContent=lang==="ru"?"Начать тренировку →":"Жаттығуды бастау →";
 $("practiceLink").href="interactive-exam.html?lang="+lang;
 Object.entries(texts).forEach(([id,i])=>$(id).textContent=t(i));filters();
 if(round){const p=paper();$("instruction").textContent=round===1&&year===2023?(lang==="ru"?"Выбери по одному ответу A–E. Баллы начисляются только за верные ответы.":"A–E жауаптарын таңда. Тек дұрыс жауапқа балл беріледі."):t(round===1?16:15);
 $("examName").textContent=year+" · "+(round===1?"I":"II")+" тур";
 $("sourcePaper").href=pdfLink(p,round)||p.source;
 $("sourcePaper").hidden=!pdfUrl;
 $("sourcePaper").textContent=lang==="ru"?"Оригинал на сайте организатора ↗":"Ұйымдастырушының түпнұсқасы ↗";
 $("paperHelp").textContent=lang==="ru"?"Задания загружаются из официального архива. Если PDF не отображается, открой оригинал отдельно или выбери свой файл.":"Тапсырмалар ресми мұрағаттан жүктеледі. PDF көрсетілмесе, түпнұсқаны жеке бетте аш немесе өз файлыңды таңда.";
 $("pdfLabel").textContent=lang==="ru"?"Выбрать свой PDF (необязательно)":"Өз PDF файлыңды таңдау (міндетті емес)";
 $("pdfFrame").title=lang==="ru"?"Оригинальные задания экзамена":"Емтиханның түпнұсқа тапсырмалары";
 if(!pdfUrl){const source=pdfLink(p,round,true);if(source){$("pdfFrame").src=source;$("pdfFrame").hidden=false;$("openPdf").href=pdfLink(p,round);$("openPdf").hidden=false;}}
 render();}
}
function dropPdf(){if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=null;$("pdf").value="";$("pdfFrame").hidden=true;$("pdfFrame").removeAttribute("src");$("openPdf").hidden=true;$("openPdf").removeAttribute("href");$("fileHint").textContent="";}
function start(r){year=Number($("year").value);const p=paper();if(!p||(r===1?!p.round1Grades.includes(grade):p.grade!==grade))return;loadState();round=r;dropPdf();$("catalog").hidden=true;$("exam").hidden=false;if(!active()||!active().answers||typeof active().answers!=="object"||!Number.isFinite(active().started))newAttempt();translation();clearInterval(tickId);tickId=setInterval(tick,1000);tick();window.scrollTo({top:0});}
function onAnswer(id,value){const a=active();if(a.finished)return;a.answers[id]=value;write();updateProgress();}
function updateProgress(){const a=active();const ids=round===1?Array.from({length:paper().round1.count},(_,i)=>String(i+1)):paper().round2.entries.filter(x=>x.mode!=="manual").map(x=>x.id);$("progress").textContent=t(22)+": "+ids.filter(id=>String(a.answers[id]??"").trim()).length+" / "+ids.length;}
function tick(){if(!round)return;const a=active();const duration=paper()["round"+round].duration;if(!duration){$("timer").textContent="";return;}if(a.finished){$("timer").textContent="";return;}const rem=Math.max(0,Math.ceil((a.started+duration*60000-Date.now())/1000));$("timer").textContent=t(32)+" "+Math.floor(rem/60)+":"+String(rem%60).padStart(2,"0");if(rem===0){finish();$("timer").textContent=t(31);}}
function result(){const a=active(),r=round===1?A.grade1(a.answers,year):A.grade2(a.answers,year);const out=$("result");out.replaceChildren();out.append(make("div",t(23)),make("div",r.score+" / "+r.max,"score"));if(round===2){out.append(make("p",t(24)+": "+r.manualMax+(r.unknownWeight?" + ?":"")));if(r.unknownWeight)out.append(make("p",t(25)));else out.append(make("p",lang==="ru"?"Максимум за весь тур: "+paper().round2.max+" баллов. Итог зависит от ручной проверки решений.":"Турдың ең жоғары ұпайы: "+paper().round2.max+". Қорытынды қолмен тексеруге байланысты."));}return r;}
function render(){const a=active();updateProgress();const sh=$("sheet");sh.replaceChildren();const res=a.finished?result():null;$("result").hidden=!a.finished;$("submit").disabled=a.finished;
const rows=round===1?Array.from({length:paper().round1.count},(_,i)=>({id:String(i+1),mode:"choice"})):paper().round2.entries;
for(const e of rows){if(e.mode==="manual"){sh.append(make("div",e.id+" · "+t(21)+(e.points===null?"":" ("+e.points+")"),"manual"));continue;}
const info=res?.rows.find(x=>x.id===e.id);const row=make("div",undefined,"answer");if(info)row.classList.add(info.correct?"correct":"wrong");
if(e.mode==="choice"){const number=make("span",e.id,"number");row.append(number);const opts=make("div",undefined,"opts");for(const c of paper().round1.options){const label=make("label"),inp=make("input");inp.type="radio";inp.name="q"+e.id;inp.value=c;inp.checked=a.answers[e.id]===c;inp.disabled=a.finished;inp.setAttribute("aria-label",e.id+": "+c);inp.addEventListener("change",()=>onAnswer(e.id,c));label.append(inp,make("span",c));opts.append(label);}row.append(opts);}
else{const label=make("label",e.id);label.htmlFor="ans-"+e.id;const inp=make("input");inp.type="text";inp.id=label.htmlFor;inp.autocomplete="off";inp.value=a.answers[e.id]??"";inp.disabled=a.finished;inp.placeholder=e.mode==="sequence"?"0 0 0 0":e.mode==="codes"||e.mode==="set"?"A B":e.mode==="truth"?"В / НВ":e.mode==="probability"?"0.00 / %":e.mode==="number"||e.mode==="range"?"0.00":"";inp.addEventListener("input",()=>onAnswer(e.id,inp.value));row.append(label,inp);}
if(info){const correct=round===1?paper().round1.key[Number(e.id)-1]:e.mode==="range"?"7.30–7.70":e.key.join(" / ");row.append(make("span",info.correct?t(26):(info.answered?t(27):t(28))+" · "+correct,"feedback"));}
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
$("pdf").addEventListener("change",()=>{const f=$("pdf").files[0];if(!f)return;if(f.type!=="application/pdf"&&!/\.pdf$/i.test(f.name)){dropPdf();return;}if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=URL.createObjectURL(f);$("pdfFrame").src=pdfUrl;$("pdfFrame").hidden=false;$("openPdf").href=pdfUrl;$("openPdf").hidden=false;$("fileHint").textContent=t(33)+": "+f.name;$("sourcePaper").hidden=false;});
window.addEventListener("pagehide",()=>{if(pdfUrl)URL.revokeObjectURL(pdfUrl);});
translation();
})();


