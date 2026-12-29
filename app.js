const TASKS=["Morning prayer","Read my Bible","Movement or exercise","Study or learn something new","Drink water and eat regularly","Personal development","Evening prayer","Prepare for tomorrow"];
const QUOTES=["Small steps every day create big changes.","Be patient with yourself. Growth takes time.","You don't have to be perfect. Just keep showing up.","Let God guide your steps, one day at a time.","Your future is built by what you practise today."];
const KEY="my90days-v1";
let state={selected:1,completed:[],days:{}};
try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved)state={...state,...saved}}catch(e){}
const $=id=>document.getElementById(id);
function dayData(n){if(!state.days[n])state.days[n]={checks:[],fields:{}};return state.days[n]}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function current(){return dayData(state.selected)}
function fieldIds(){return ["verse","reflection","prayer","studyTopic","studyGoal","studyNotes","movement","sleep","mood","diaryText"]}
function renderFields(){const f=current().fields;fieldIds().forEach(id=>{if($(id)&&document.activeElement!==$(id))$(id).value=f[id]??""})}
function renderChecklist(){const checks=current().checks;$("checklist").innerHTML="";TASKS.forEach((task,i)=>{const label=document.createElement("label");label.className="task"+(checks.includes(i)?" checked":"");const input=document.createElement("input");input.type="checkbox";input.checked=checks.includes(i);input.addEventListener("change",()=>{const c=current().checks;c.includes(i)?current().checks=c.filter(x=>x!==i):c.push(i);save()});const span=document.createElement("span");span.textContent=task;label.append(input,span);$("checklist").append(label)});const pct=Math.round(checks.length/TASKS.length*100);$("dailyPercent").textContent=pct+"%";$("dailyBar").style.width=pct+"%";$("completeDay").disabled=pct!==100||state.completed.includes(state.selected);$("completeHint").textContent=state.completed.includes(state.selected)?"Lovely work — this day is marked complete.":"Complete the checklist to mark your day finished."}
function renderCalendar(){ $("calendarGrid").innerHTML="";for(let n=1;n<=90;n++){const b=document.createElement("button");b.className="cal-day"+(state.completed.includes(n)?" done":"")+(state.selected===n?" selected":"");b.textContent=n;b.setAttribute("aria-label","Day "+n+(state.completed.includes(n)?", completed":""));b.addEventListener("click",()=>selectDay(n));$("calendarGrid").append(b)}$("selectedDay").textContent="Day "+state.selected+" selected"}
function render(){const pct=Math.round(state.completed.length/90*100);$("dayLabel").textContent="DAY "+state.selected;$("overall").textContent=pct+"%";$("overallBar").style.width=pct+"%";$("todayDate").textContent="Day "+state.selected+" of 90";renderChecklist();renderCalendar();renderFields()}
function selectDay(n){state.selected=Math.max(1,Math.min(90,n));save();switchTab("today")}
function switchTab(id){document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===id))}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));
fieldIds().forEach(id=>$(id).addEventListener("input",e=>{current().fields[id]=e.target.value;localStorage.setItem(KEY,JSON.stringify(state))}));
$("completeDay").addEventListener("click",()=>{if(!state.completed.includes(state.selected))state.completed.push(state.selected);save()});
$("prevDay").addEventListener("click",()=>selectDay(state.selected-1));$("nextDay").addEventListener("click",()=>selectDay(state.selected+1));
let qi=0;$("newQuote").addEventListener("click",()=>{$("quote").textContent=QUOTES[(++qi)%QUOTES.length]});
$("todayDate").textContent="Day 1 of 90";render();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
