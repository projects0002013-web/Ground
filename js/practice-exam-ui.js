(function(){
"use strict";
const B=window.GroundPracticeExam,$=id=>document.getElementById(id);
const label={
ru:{language:"Язык заданий",heroTag:"Биология · 9–11 классы",heroTitle:"Интерактивный экзамен",heroDesc:"Авторские пробники GROUND. Тренируйся по вопросам, решай задачи с данными и получай разбор после завершения.",officialTitle:"Официальные олимпиады",officialDesc:"Архив настоящих заданий 2023–2024 годов остаётся доступным.",archive:"Открыть архив →",foot:"Авторские тренировочные материалы GROUND, не официальные задания. Результаты хранятся в этом браузере; синхронизации с аккаунтом и начисления XP нет.",first:"I тур · Теория",second:"II тур · Задачи",firstDesc:"Клетка, генетика, растения, физиология, экология и анализ экспериментов. Один верный ответ в каждом вопросе.",secondDesc:"Расчётные задачи, таблицы, графики и несколько верных ответов. Все правильные варианты нужны для получения баллов.",questions:"вопросов",points:"баллов",minutes:"мин",start:"Начать экзамен",resume:"Продолжить экзамен",viewResult:"Посмотреть результат",back:"← Все экзамены",finish:"Завершить экзамен",restart:"Начать заново",all:"Все вопросы",single:"По одному",review:"Только ошибки и пропуски",reviewAll:"Показать все",nav:"Вопросы",done:"Отвечено",notDone:"Без ответа",flagged:"Отмечено",flag:"Отметить",unflag:"Снять отметку",one:"Выбери один правильный ответ",many:"Выбери все правильные ответы",number:"Введи числовой ответ",numberPlaceholder:"Число",next:"Следующий →",prev:"← Назад",remaining:"Осталось",completed:"Завершён",question:"Вопрос",point:"б.",score:"Твой результат",correct:"Верно",wrong:"Неверно",skipped:"Пропущено",correctAnswer:"Правильный ответ",explain:"Объяснение",topics:"Результаты по темам",answered:"Отвечено",max:"Максимум",allCorrect:"Нет ошибок и пропущенных вопросов.",confirmFinish:"Завершить экзамен? Пропущенные вопросы получат 0 баллов.",confirmRestart:"Начать новую попытку этого тура? Старые ответы будут удалены.",visual:"Данные к заданию",timeExpired:"Время закончилось. Результат рассчитан автоматически.",error:"Не удалось сохранить прогресс в браузере.",sourceNote:"Авторские вопросы, не официальный вариант"},
kk:{language:"Тапсырма тілі",heroTag:"Биология · 9–11 сыныптар",heroTitle:"Интерактивті емтихан",heroDesc:"GROUND авторлық сынақтары. Сұрақтармен жаттық, деректер бойынша есептер шығар және аяқтағаннан кейін қателерді талда.",officialTitle:"Ресми олимпиадалар",officialDesc:"2023–2024 жылдардың түпнұсқа тапсырмаларының мұрағаты қолжетімді.",archive:"Мұрағатты ашу →",foot:"GROUND авторлық жаттығу материалдары, ресми тапсырмалар емес. Нәтижелер осы браузерде сақталады; аккаунтпен синхрондалмайды, XP берілмейді.",first:"I тур · Теория",second:"II тур · Есептер",firstDesc:"Жасуша, генетика, өсімдіктер, физиология, экология және тәжірибелерді талдау. Әр сұрақта бір дұрыс жауап бар.",secondDesc:"Есептеу, кесте, график және бірнеше дұрыс жауабы бар тапсырмалар. Ұпай алу үшін барлық дұрыс нұсқаны таңдау қажет.",questions:"сұрақ",points:"ұпай",minutes:"мин",start:"Емтиханды бастау",resume:"Емтиханды жалғастыру",viewResult:"Нәтижені көру",back:"← Барлық емтихан",finish:"Емтиханды аяқтау",restart:"Қайта бастау",all:"Барлық сұрақ",single:"Бір-бірден",review:"Тек қате және бос жауаптар",reviewAll:"Барлығын көрсету",nav:"Сұрақтар",done:"Жауап берілді",notDone:"Жауап жоқ",flagged:"Белгіленген",flag:"Белгілеу",unflag:"Белгіні алу",one:"Бір дұрыс жауапты таңда",many:"Барлық дұрыс жауапты таңда",number:"Сандық жауапты енгіз",numberPlaceholder:"Сан",next:"Келесі →",prev:"← Артқа",remaining:"Қалды",completed:"Аяқталды",question:"Сұрақ",point:"ұп.",score:"Нәтижең",correct:"Дұрыс",wrong:"Қате",skipped:"Бос",correctAnswer:"Дұрыс жауап",explain:"Түсіндірме",topics:"Тақырыптар бойынша нәтиже",answered:"Жауаптар",max:"Ең жоғары",allCorrect:"Қате және бос жауап жоқ.",confirmFinish:"Емтиханды аяқтау керек пе? Бос сұрақтар 0 ұпай алады.",confirmRestart:"Осы турды қайта бастау керек пе? Бұрынғы жауаптар өшіріледі.",visual:"Тапсырманың деректері",timeExpired:"Уақыт бітті. Нәтиже автоматты түрде есептелді.",error:"Браузерде прогресті сақтау мүмкін болмады.",sourceNote:"Авторлық сұрақтар, ресми нұсқа емес"}
};
let lang=new URLSearchParams(location.search).get("lang")==="kk"?"kk":"ru";
let round=0,attempt=null,display="all",index=0,onlyErrors=false,interval=null;
const t=k=>label[lang][k],letters=["A","B","C","D","E"],topic=k=>B.topics[k][lang==="ru"?0:1];
const key=r=>"ground.practice.v1.round"+r, qs=()=>B.rounds[round].questions;
function node(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);if(cls)n.className=cls;return n;}
function button(text,onClick,cls){const b=node("button",text,cls);b.type="button";b.addEventListener("click",onClick);return b;}
function read(r){
 try{const a=JSON.parse(localStorage.getItem(key(r))||"null");if(!a||!Number.isFinite(a.started)||typeof a.answers!=="object"||!a.answers||!Array.isArray(a.flags)||typeof a.finished!=="boolean")return null;return a;}catch{return null;}
}
function save(){if(!attempt||!round)return;try{localStorage.setItem(key(round),JSON.stringify(attempt));}catch{$("saveWarning").hidden=false;$("saveWarning").textContent=t("error");}}
function makeAttempt(){return {started:Date.now(),answers:{},flags:[],finished:false,auto:false};}
function catalog(){
 $("rounds").replaceChildren();
 for(const r of [1,2]){
  const d=B.rounds[r],a=read(r),card=node("article",undefined,"round-card");
  card.append(node("h2",t(r===1?"first":"second")),node("p",t(r===1?"firstDesc":"secondDesc"),"muted"));
  const meta=node("div",undefined,"meta");
  for(const x of [d.questions.length+" "+t("questions"),d.questions.reduce((sum,q)=>sum+q.points,0)+" "+t("points"),d.minutes+" "+t("minutes")])meta.append(node("span",x));
  const b=button(t(!a?"start":a.finished?"viewResult":"resume"),()=>start(r),"primary");b.id="practiceStart"+r;
  card.append(meta,b);$("rounds").append(card);
 }
}
function updateLabels(){
 document.documentElement.lang=lang;
 for(const [id,k] of Object.entries({langLabel:"language",heroTag:"heroTag",heroTitle:"heroTitle",heroDescription:"heroDesc",officialTitle:"officialTitle",officialDesc:"officialDesc",archiveLink:"archive",footer:"foot",back:"back",navTitle:"nav",finish:"finish",restart:"restart",allMode:"all",singleMode:"single",prev:"prev",next:"next"}))$(id).textContent=t(k);
 $("archiveLink").href="exam-library.html?lang="+lang;
 if(round){$("examTitle").textContent=t(round===1?"first":"second")+" · GROUND";$("pointTotal").textContent=t("max")+": "+qs().reduce((s,q)=>s+q.points,0)+" "+t("points");render();}
 else catalog();
}
function start(r){
 round=r;attempt=read(r)||makeAttempt();display="all";index=0;onlyErrors=false;
 save();$("catalog").hidden=true;$("exam").hidden=false;
 updateLabels();clearInterval(interval);interval=setInterval(tick,1000);tick();window.scrollTo({top:0});
}
function back(){
 round=0;attempt=null;clearInterval(interval);$("exam").hidden=true;$("catalog").hidden=false;catalog();window.scrollTo({top:0});
}
function tick(){
 if(!round||!attempt)return;
 const timer=$("timer");
 if(attempt.finished){timer.textContent=t("completed");timer.classList.remove("warning");return;}
 const remaining=Math.max(0,Math.ceil((attempt.started+B.rounds[round].minutes*60000-Date.now())/1000));
 if(!remaining){finish(true);return;}
 timer.textContent=t("remaining")+" "+Math.floor(remaining/60)+":"+String(remaining%60).padStart(2,"0");
 timer.classList.toggle("warning",remaining<300);
}
function visibleQuestions(){return onlyErrors&&attempt.finished?qs().filter(q=>!B.correct(q,attempt.answers[q.id])):qs();}
function updateNav(){
 const all=qs(),numberGrid=$("numbers"),visible=visibleQuestions();numberGrid.replaceChildren();
 for(const [i,q] of all.entries()){
  const b=button(i+1,()=>jump(i));
  b.setAttribute("aria-label",t("question")+" "+(i+1)+(attempt.flags.includes(q.id)?", "+t("flagged"):""));
  if(index===i)b.classList.add("current");
  if(B.answered(q,attempt.answers[q.id]))b.classList.add("answered");
  if(attempt.flags.includes(q.id))b.classList.add("marked");
  if(attempt.finished)b.classList.add(B.correct(q,attempt.answers[q.id])?"correct":"wrong");
  if(onlyErrors&&!visible.includes(q))b.disabled=true;
  numberGrid.append(b);
 }
 const count=all.filter(q=>B.answered(q,attempt.answers[q.id])).length;
 $("progressText").textContent=t("done")+": "+count+" / "+all.length;
 $("progressFill").style.width=(count/all.length*100)+"%";
 $("progressTrack").setAttribute("aria-valuenow",String(count));$("progressTrack").setAttribute("aria-valuemax",String(all.length));$("progressTrack").setAttribute("aria-label",t("done"));
 const legend=$("legend");legend.replaceChildren();
 for(const [k,cls] of [["done",""],["notDone","empty-dot"],["flagged","flag-dot"]]){const s=node("span"),i=node("i",undefined,cls);i.setAttribute("aria-hidden","true");s.append(i,document.createTextNode(t(k)));legend.append(s);}
 $("finish").hidden=attempt.finished;
}
function updateAnswer(q,value){
 if(attempt.finished)return;
 if(q.type==="multi"&&value.length===0||q.type==="number"&&!String(value).trim())delete attempt.answers[q.id];
 else attempt.answers[q.id]=value;
 save();updateNav();
}
function switchFlag(q,btn){
 if(attempt.finished)return;
 const i=attempt.flags.indexOf(q.id);if(i===-1)attempt.flags.push(q.id);else attempt.flags.splice(i,1);
 save();btn.textContent=t(attempt.flags.includes(q.id)?"unflag":"flag");btn.setAttribute("aria-pressed",String(attempt.flags.includes(q.id)));updateNav();
}
function visual(v){
 const wrap=node("figure",undefined,"visual"),cap=node("figcaption",t("visual"));wrap.append(cap);
 if(v.kind==="bars"){
  const chart=node("div",undefined,"bar-chart"),maximum=Math.max(...v.values),unit=v.unit[lang==="ru"?0:1];
  v.values.forEach((value,i)=>{
   const row=node("div",undefined,"bar-row"),track=node("div",undefined,"chart-track"),bar=node("div",undefined,"chart-bar");
   bar.style.width=(value/maximum*100)+"%";track.setAttribute("aria-hidden","true");track.append(bar);
   row.append(node("span",v[lang][i]),track,node("strong",value));row.setAttribute("aria-label",v[lang][i]+": "+value+" "+unit);chart.append(row);
  });wrap.append(chart,node("p",unit,"muted small"));
 }else if(v.kind==="membrane"){
  const membrane=node("div",undefined,"membrane"),caption=node("div",v[lang][0],"membrane-water"),lower=node("div",v[lang][1],"membrane-water"),layer1=node("div",undefined,"lipid-layer"),layer2=node("div",undefined,"lipid-layer inverted");
  for(let i=0;i<10;i++)for(const layer of [layer1,layer2]){const lipid=node("span",undefined,"lipid");lipid.append(node("i",undefined,"lipid-head"),node("i",undefined,"lipid-tail"));layer.append(lipid);}
  membrane.setAttribute("role","img");membrane.setAttribute("aria-label",lang==="ru"?"Схема двух слоёв молекул с головками и хвостами":"Бастары мен құйрықтары бар молекулалардың қос қабаты");
  membrane.append(caption,layer1,layer2,lower);wrap.append(membrane);
 }else if(v.kind==="flow"){
  const diagram=node("div",undefined,"flow-diagram");
  v[lang].forEach((item,i)=>{if(i)diagram.append(node("span","→","flow-arrow"));diagram.append(node("span",item,"flow-node"));});wrap.append(diagram);
 }else if(v.kind==="table"){
  const box=node("div",undefined,"data-table-wrap"),table=node("table",undefined,"data-table"),head=node("thead"),hrow=node("tr"),body=node("tbody");
  v[lang].forEach(x=>{const th=node("th",x);th.scope="col";hrow.append(th);});head.append(hrow);
  v.rows.forEach(items=>{const tr=node("tr");items.forEach(x=>tr.append(node("td",x)));body.append(tr);});table.append(head,body);box.append(table);wrap.append(box);
 }
 return wrap;
}
function correctText(q){
 if(q.type==="number")return String(q.answer)+(q.unit?" "+q.unit:"");
 return (q.type==="multi"?q.answer:[q.answer]).map(i=>letters[i]+". "+q[lang].options[i]).join("; ");
}
function createQuestion(q){
 const i=qs().indexOf(q),local=q[lang],card=node("article",undefined,"question");card.id="question-"+q.id;
 const heading=node("div",undefined,"q-top"),qLabel=node("div",undefined,"q-label");
 qLabel.append(node("span",t("question")+" "+(i+1),"number"),node("span",topic(q.topic),"topic"),node("span",q.points+" "+t("point"),"small muted"));
 heading.append(qLabel);
 if(!attempt.finished){const flag=button(t(attempt.flags.includes(q.id)?"unflag":"flag"),()=>switchFlag(q,flag),"flag");flag.setAttribute("aria-pressed",String(attempt.flags.includes(q.id)));flag.setAttribute("aria-label",flag.textContent+" · "+t("question")+" "+(i+1));heading.append(flag);}
 const title=node("h2",local.prompt);title.id="prompt-"+q.id;card.setAttribute("aria-labelledby",title.id);card.append(heading,title);if(q.visual)card.append(visual(q.visual));
 const saved=attempt.answers[q.id];
 if(q.type==="number"){
  const field=node("div",undefined,"number-entry"),lab=node("label",t("number"),"small muted"),input=node("input");
  input.type="text";input.inputMode="decimal";input.autocomplete="off";input.id="answer-"+q.id;input.placeholder=t("numberPlaceholder");input.value=String(saved??"");input.disabled=attempt.finished;lab.htmlFor=input.id;
  input.addEventListener("input",()=>updateAnswer(q,input.value));field.append(input);if(q.unit)field.append(node("span",q.unit,"muted"));card.append(lab,field);
 }else{
  const set=node("fieldset",undefined,"choices"),leg=node("legend",t(q.type==="multi"?"many":"one"));set.append(leg);
  local.options.forEach((opt,j)=>{
   const lab=node("label",undefined,"option"),input=node("input");input.type=q.type==="multi"?"checkbox":"radio";input.name=q.id;input.value=String(j);input.checked=q.type==="multi"?(Array.isArray(saved)&&saved.includes(j)):saved===j;input.disabled=attempt.finished;
   input.addEventListener("change",()=>{if(q.type==="multi"){const prev=Array.isArray(attempt.answers[q.id])?attempt.answers[q.id]:[];updateAnswer(q,input.checked?[...prev.filter(v=>v!==j),j]:prev.filter(v=>v!==j));}else if(input.checked)updateAnswer(q,j);});
   if(attempt.finished){const right=q.type==="multi"?q.answer.includes(j):q.answer===j;if(right)lab.classList.add("correct");else if(input.checked)lab.classList.add("wrong");}
   lab.append(input,node("span",letters[j],"letter"),node("span",opt,"option-text"));set.append(lab);
  });card.append(set);
 }
 if(attempt.finished){
  const ok=B.correct(q,saved),feedback=node("div",undefined,"feedback"+(ok?"":" wrong"));
  feedback.append(node("strong",(ok?t("correct"):B.answered(q,saved)?t("wrong"):t("skipped"))+" · "+(ok?q.points:0)+" / "+q.points));
  feedback.append(node("p",t("correctAnswer")+": "+correctText(q)),node("p",t("explain")+": "+local.explanation));card.append(feedback);
 }
 return card;
}
function renderResult(){
 const el=$("result");el.hidden=!attempt.finished;el.replaceChildren();if(!attempt.finished)return;
 const s=B.score(qs(),attempt.answers),headline=node("div",undefined,"row"),scoreLine=node("div",undefined,"scoreline");
 headline.append(node("h2",t("score")),node("span",t("sourceNote"),"muted small"));
 scoreLine.append(node("span",s.earned+" / "+s.max,"score-big"),node("span",Math.round(s.earned/s.max*100)+"%","topic"));
 el.append(headline,scoreLine,node("p",t("correct")+": "+s.right+" / "+qs().length+" · "+t("answered")+": "+s.attempted+" / "+qs().length,"muted"));
 if(attempt.auto)el.append(node("p",t("timeExpired"),"notice"));
 el.append(node("h3",t("topics")));
 const stats=node("div",undefined,"topic-results");
 Object.entries(s.perTopic).forEach(([k,x])=>{const r=node("div",undefined,"topic-result"),line=node("div",undefined,"row"),track=node("div",undefined,"progress-track"),fill=node("div",undefined,"progress-fill");line.append(node("span",topic(k)),node("strong",x.earned+" / "+x.max));fill.style.width=(x.earned/x.max*100)+"%";track.append(fill);r.append(line,track);stats.append(r);});el.append(stats);
}
function render(){
 if(!round)return;
 const show=visibleQuestions(),list=$("questionList");list.replaceChildren();
 if(!show.length){list.append(node("p",t("allCorrect"),"panel"));}else if(display==="all"){show.forEach(q=>list.append(createQuestion(q)));}else{
  if(!show.includes(qs()[index]))index=qs().indexOf(show[0]);
  list.append(createQuestion(qs()[index]));
 }
 $("allMode").setAttribute("aria-pressed",String(display==="all"));$("singleMode").setAttribute("aria-pressed",String(display==="single"));
 $("questionActions").hidden=display!=="single"||!show.length;
 const at=show.indexOf(qs()[index]);$("prev").disabled=at<=0;$("next").disabled=at===-1||at===show.length-1;
 $("reviewFilter").hidden=!attempt.finished;$("reviewFilter").textContent=t(onlyErrors?"reviewAll":"review");
 updateNav();renderResult();tick();
}
function jump(i){
 if(!round||!qs()[i]||!visibleQuestions().includes(qs()[i]))return;
 index=i;if(display==="single"){render();$("questionList").scrollIntoView({block:"start"});}
 else{updateNav();$("question-"+qs()[index].id)?.scrollIntoView({block:"start"});}
}
function move(delta){const show=visibleQuestions(),at=show.indexOf(qs()[index]),q=show[at+delta];if(q)jump(qs().indexOf(q));}
function finish(auto=false){
 if(!attempt||attempt.finished)return;
 if(!auto&&!confirm(t("confirmFinish")))return;
 attempt.finished=true;attempt.auto=auto;save();clearInterval(interval);onlyErrors=false;render();$("result").scrollIntoView({block:"start"});
}
function restart(){if(!confirm(t("confirmRestart")))return;attempt=makeAttempt();save();index=0;onlyErrors=false;render();clearInterval(interval);interval=setInterval(tick,1000);window.scrollTo({top:0});}
const saveWarning=node("p",undefined,"notice");saveWarning.id="saveWarning";saveWarning.hidden=true;$("exam").prepend(saveWarning);
$("language").value=lang;$("language").addEventListener("change",()=>{lang=$("language").value;updateLabels();});
$("back").addEventListener("click",back);$("finish").addEventListener("click",()=>finish());$("restart").addEventListener("click",restart);
$("allMode").addEventListener("click",()=>{display="all";render();});
$("singleMode").addEventListener("click",()=>{display="single";render();});
$("reviewFilter").addEventListener("click",()=>{onlyErrors=!onlyErrors;render();});
$("prev").addEventListener("click",()=>move(-1));$("next").addEventListener("click",()=>move(1));
window.addEventListener("storage",e=>{if(round&&e.key===key(round)){const a=read(round);if(a){attempt=a;render();}}});
updateLabels();
})();
