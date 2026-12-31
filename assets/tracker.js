"use strict";
const KEY = "examTracker.v1";
const EXAMS = [
  {c:"448", at:"2027-01-06T14:30", label:"Wed 6, 2:30pm", worth:"60%"},
  {c:"419", at:"2027-01-08T14:30", label:"Fri 8, 2:30pm", worth:"80%"},
  {c:"410", at:"2027-01-09T10:00", label:"Sat 9, 10am",  worth:"60%"}
];
const U = (id,name,tip) => ({id,name,tip:tip||""});
const COURSES = {
  "448": [
    ["Core", [U("448-W2","W2 Policy analysis as problem-solving"),U("448-W3","W3 Getting institutions right"),U("448-W4","W4 International institutions"),U("448-W5","W5 Institutions, development & power"),U("448-W10","W10 Domestic strategies"),U("448-W11","W11 International strategies")]],
    ["Light touch", [U("448-W1","W1 Intro","anchors only"),U("448-W7","W7 Fairfield matrix"),U("448-W8","W8 Masterclass 3","2 bullets")]],
    ["Not examined", [U("448-W6","W6 DPA assignment intro","skip"),U("448-W9","W9 Power Shift presentations","skip")]],
    ["Exam kit", [U("448-SHEET","Cheat sheet","4 sides A4"),U("448-MOCK","Mock exam paper")]]
  ],
  "419": [
    ["Topics", [U("419-T1","T1 Causal inference vs forecasting","light"),U("419-T2","T2 Experiments","deep"),U("419-T3","T3 Difference-in-differences","deep"),U("419-T4","T4 Synthetic controls","deep"),U("419-T5","T5 Regression discontinuity","deep"),U("419-T6","T6 Standard errors","one pass"),U("419-T7","T7 Calibration","guaranteed short Q")]],
    ["Past papers", [U("419-P26","Jan 2026"),U("419-P25","Jan 2025"),U("419-P24","Jan 2024"),U("419-P23","Jan 2023"),U("419-P22","Jan 2022"),U("419-P21","Jan 2021"),U("419-P20","Jan 2020"),U("419-P19","Jan 2019"),U("419-P18","Jan 2018"),U("419-P17","Lent 2017")]]
  ],
  "410": [
    ["Weeks", [U("410-W2","W2 Externalities & public goods"),U("410-W3","W3 Unemployment insurance"),U("410-W4","W4 Health insurance"),U("410-W5","W5 Social security & pensions"),U("410-W6","W6 Education"),U("410-W7","W7 Labour supply"),U("410-W8","W8 Taxable income","tax"),U("410-W9","W9 Optimal tax","tax")]],
    ["If time", [U("410-W1","W1 Intro","foundation"),U("410-W10","W10 Transfers","skim")]],
    ["Past papers", [U("410-P26","Jan 2026"),U("410-P25","Jan 2025"),U("410-P24","Spring 2024"),U("410-P23","Summer 2023")]]
  ]
};
const STAGES = [["s","Studied"],["r","Reviewed"],["m","Mock / exam Qs"]];
const SLOTS = [["am","Morning","090000"],["pm","Afternoon","140000"],["ev","Evening","190000"]];

// course, text, units it covers, stage a tick counts towards
const T = (c,t,units,stage) => ({c,t,u:(units||[]).map(x=>c+"-"+x),k:stage||"s"});
const X = (c,t) => ({c,t,u:[],k:"s",exam:true});
const PLAN = {
  "2026-12-31": {ev:[T("419","T5",["T5"]),T("419","T6, one pass",["T6"]),T("419","Start T7",["T7"])]},
  "2027-01-01": {am:[T("448","W2–3",["W2","W3"])], pm:[T("448","W4–5",["W4","W5"])], ev:[T("419","T1–2",["T1","T2"])]},
  "2027-01-02": {am:[T("448","W10–11",["W10","W11"])], pm:[T("410","W7–8",["W7","W8"])], ev:[T("419","T3–4",["T3","T4"])]},
  "2027-01-03": {am:[T("448","Mock",["MOCK"],"m")], pm:[T("410","W9 + tax",["W9"])], ev:[T("419","T5–7",["T5","T6","T7"],"r")]},
  "2027-01-04": {am:[T("448","Essay plans",[])], pm:[T("410","W5–6",["W5","W6"])], ev:[T("419","T7 + short answers",["T7"],"m")]},
  "2027-01-05": {am:[T("448","Gaps",[])], pm:[T("448","Finish and print sheet",["SHEET"])]},
  "2027-01-06": {am:[T("448","Read sheet",["SHEET"],"r")], pm:[X("448","448 exam, 2:30pm")], ev:[T("410","W2–3",["W2","W3"])]},
  "2027-01-07": {am:[T("419","Full paper",[])], pm:[T("410","W4 + practice",["W4"])], ev:[T("419","Weak spots",[])]},
  "2027-01-08": {am:[T("419","Light review",[])], pm:[X("419","419 exam, 2:30pm")], ev:[T("410","Tax skim",["W8","W9"],"r")]},
  "2027-01-09": {am:[X("410","410 exam, 10am")]}
};

let nextId = 0;
const newId = () => Date.now().toString(36) + (nextId++).toString(36);
function seed(){
  const tasks = [];
  for (const [d,slots] of Object.entries(PLAN))
    for (const [s,list] of Object.entries(slots))
      for (const x of list) tasks.push({...x, id:newId(), d, s, done:false});
  return {tasks, units:{}, tab:"list"};
}
let state = load();
for (const t of state.tasks) if (t.t === "Tax skim") t.u = t.u.filter(id => id !== "410-W7");
function load(){
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && v.tasks && v.units) return v; } catch(e){}
  return seed();
}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){ alert("Could not save in this browser."); } }
function commit(){ save(); render(); }

function el(tag, props, ...kids){
  const n = document.createElement(tag);
  Object.assign(n, props||{});
  n.append(...kids.filter(k => k !== null && k !== undefined && k !== false));
  return n;
}
const pad = n => String(n).padStart(2,"0");
const iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dayName = s => new Date(s+"T12:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
const unit = id => state.units[id] || (state.units[id] = {s:[],r:[],m:[],done:false,note:""});

const ICONS = {x:"M18 6 6 18M6 6l12 12", minus:"M5 12h14", check:"M20 6 9 17l-5-5", note:"M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"};
function icon(name){
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns,"svg"), path = document.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 24"); svg.setAttribute("aria-hidden","true"); path.setAttribute("d",ICONS[name]); svg.append(path);
  return svg;
}
function toggleTask(t){
  t.done = !t.done;
  for (const id of t.u){
    const log = unit(id)[t.k];
    if (t.done) log.push({at:Date.now(), task:t.id});
    else { const i = log.findIndex(e => e.task === t.id); if (i >= 0) log.splice(i,1); }
  }
  commit();
}
function move(t){
  const order = SLOTS.map(s=>s[0]);
  let i = order.indexOf(t.s) + 1;
  if (i >= order.length){ const d = new Date(t.d+"T12:00"); d.setDate(d.getDate()+1); t.d = iso(d); i = 0; }
  t.s = order[i]; commit();
}
function taskRow(t, extra){
  const row = el("div", {className:`task c${t.c}${t.done?" done":""}${t.exam?" examrow":""}`});
  if (!t.exam) row.append(el("input",{type:"checkbox",checked:t.done,onchange:()=>toggleTask(t),ariaLabel:t.c+" "+t.t}));
  if (t.c && !t.exam) row.append(el("b",{className:"tag",textContent:t.c}));
  row.append(el("span",{textContent:t.t}));
  if (extra) row.append(extra);
  else if (!t.exam && !t.done){
    row.append(el("button",{className:"mini",textContent:"later",title:"Move to the next slot",onclick:()=>move(t)}),
      el("button",{className:"mini",title:"Delete",ariaLabel:"Delete "+t.t,onclick:()=>{ if(confirm(`Delete "${t.t}"?`)){ state.tasks = state.tasks.filter(x=>x!==t); commit(); } }}, icon("x")));
  }
  return row;
}
function dayBlock(d, today){
  const box = el("section",{className:d===today?"today":""});
  box.append(el("h2",{textContent:dayName(d)+(d===today?" · today":"")}));
  for (const [s,label] of SLOTS){
    const list = state.tasks.filter(t=>t.d===d && t.s===s);
    const card = el("div",{className:"panel"}, el("p",{className:"hint",textContent:label,style:"margin:8px 0 0"}));
    card.append(...list.map(t=>taskRow(t)));
    const input = el("input",{placeholder:"Add a task (start with 448, 419 or 410)",ariaLabel:`Add task ${d} ${label}`});
    const add = () => {
      const m = input.value.trim().match(/^(448|419|410)?\s*(.*)$/);
      if (!m || !m[2]) return;
      // "410 W4" or "419 T5" also counts towards that unit when ticked
      const units = (m[2].match(/\b[WT]\d{1,2}\b/gi)||[]).map(x=>`${m[1]}-${x.toUpperCase()}`);
      state.tasks.push({id:newId(),d,s,c:m[1]||"",t:m[2],u:m[1]?units:[],k:"s",done:false});
      commit();
    };
    input.onkeydown = e => { if (e.key === "Enter") add(); };
    card.append(el("div",{className:"add"}, input, el("button",{textContent:"Add",onclick:add})));
    box.append(card);
  }
  return box;
}
function planView(){
  const now = new Date(), today = iso(now);
  const out = [];
  const late = state.tasks.filter(t=>t.d<today && !t.done && !t.exam);
  if (late.length){
    const card = el("div",{className:"panel"});
    for (const t of late) card.append(taskRow(t, el("button",{className:"mini",textContent:"do today",onclick:()=>{t.d=today;t.s=now.getHours()<12?"am":now.getHours()<18?"pm":"ev";commit();}})));
    out.push(el("section",{className:"late"}, el("h2",{textContent:"Not ticked yet"}), card));
  }
  const days = [...new Set([today, ...state.tasks.map(t=>t.d).filter(d=>d>today)])].sort();
  return [...out, ...days.map(d=>dayBlock(d,today))];
}

const open = new Set();
const COLS = [...STAGES.map(([k,l])=>[k,l.replace(" / exam Qs","")]), ["done","Solid"]];
function box(u, k, label){
  const v = unit(u.id), n = k==="done" ? +v.done : v[k].length;
  return el("button",{className:"box"+(n?" on":""), ariaLabel:`${u.name}: ${label}, ${k==="done"?(n?"yes":"no"):n+" times"}`,
    onclick:()=>{
      if (k==="done") v.done = !v.done;
      else if (n >= 4) v[k] = [];
      else v[k].push({at:Date.now()});
      commit();
    }}, n>1 ? String(n) : n ? icon("check") : "");
}
function topicRow(u){
  const v = unit(u.id);
  const name = el("button",{className:"name",ariaExpanded:open.has(u.id),onclick:()=>{open.has(u.id)?open.delete(u.id):open.add(u.id);render();}},
    u.name, el("small",{textContent:u.tip?" · "+u.tip:""}), v.note ? icon("note") : "");
  const out = [el("div",{className:"row"+(v.done?" done":"")}, name, ...COLS.map(([k,l])=>box(u,k,l)))];
  if (open.has(u.id)) out.push(el("textarea",{value:v.note,placeholder:"What did you do? What is still shaky?",ariaLabel:"Note for "+u.name,oninput:e=>{v.note=e.target.value;save();}}));
  return out;
}
const counted = c => COURSES[c].flatMap(g=>g[1]).filter(u=>u.tip!=="skip" && !/-P\d/.test(u.id));
const covered = list => list.filter(u=>{const v=unit(u.id);return v.done || v.s.length || v.r.length || v.m.length;}).length;
function courseBar(){
  const bar = el("div",{className:"courses",role:"group",ariaLabel:"Course"});
  for (const c of ["all", ...EXAMS.map(e=>e.c)]){
    const on = (state.show||"all") === c, list = c==="all" ? [] : counted(c);
    bar.append(el("button",{className:on?"on":"",ariaPressed:on,onclick:()=>{
      state.show=c; commit();
      // start the chosen course at its top, without jumping if the switcher is not stuck yet
      const view = document.getElementById("view"), top = view.getBoundingClientRect().top + scrollY - document.getElementById("nav").offsetHeight - 16;
      if (scrollY > top) scrollTo({top, behavior:"instant"});
    }}, el("span",{textContent:c==="all"?"All":"PP"+c}), el("small",{textContent:c==="all"?"3 courses":`${covered(list)}/${list.length} covered`})));
  }
  return bar;
}
function listView(){
  const bar = el("div",{className:"filter"});
  for (const [val,label] of [[false,"All topics"],[true,"Still to do"]])
    bar.append(el("button",{textContent:label,className:!!state.todo===val?"on":"",onclick:()=>{state.todo=val;commit();}}));
  const out = [bar, el("p",{className:"hint",textContent:"Tap a box to tick it. Tap again to count 2, 3, 4, then it clears. Tap a topic to add a note"})];
  for (const e of EXAMS){
    if (state.show && state.show !== "all" && state.show !== e.c) continue;
    const groups = COURSES[e.c];
    const main = counted(e.c);
    const card = el("section",{className:"panel c"+e.c},
      el("div",{className:"row head"}, el("h3",{textContent:`PP${e.c} · ${covered(main)} of ${main.length} covered`}), ...COLS.map(c=>el("span",{textContent:c[1]}))));
    for (const [title,list] of groups){
      const shown = state.todo ? list.filter(u=>!unit(u.id).done && u.tip!=="skip") : list;
      if (shown.length) card.append(el("h2",{textContent:title}), ...shown.flatMap(topicRow));
    }
    out.push(card);
  }
  return out;
}

function download(name, text, type){
  const a = el("a",{href:URL.createObjectURL(new Blob([text],{type})),download:name});
  document.body.append(a); a.click(); a.remove();
}
function calendar(){
  const lines = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//exam-tracker//EN"];
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g,"");
  const clean = s => s.replace(/([\\,;])/g,"\\$1");
  const event = (uid,start,title) => lines.push("BEGIN:VEVENT",`UID:${uid}@exam-tracker`,`DTSTAMP:${stamp}`,`DTSTART:${start}`,"DURATION:PT2H",`SUMMARY:${clean(title)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${clean(title)}`,"TRIGGER:-PT10M","END:VALARM","END:VEVENT");
  for (const [s,,time] of SLOTS)
    for (const d of new Set(state.tasks.map(t=>t.d))){
      const list = state.tasks.filter(t=>t.d===d && t.s===s && !t.exam && !t.done && t.c);
      if (list.length) event(`${d}-${s}`, d.replace(/-/g,"")+"T"+time, list.map(t=>t.c+" "+t.t).join(", "));
    }
  for (const e of EXAMS) event("exam-"+e.c, e.at.replace(/[-:]/g,"")+"00", `PP${e.c} exam`);
  lines.push("END:VCALENDAR");
  download("exam-plan.ics", lines.join("\r\n"), "text/calendar");
}
function tools(){
  const file = el("input",{type:"file",accept:".json",hidden:true,onchange:async e=>{
    try {
      const v = JSON.parse(await e.target.files[0].text());
      if (!Array.isArray(v.tasks) || !v.units) throw 0;
      if (confirm("Replace what is on this device with the backup?")){ state = v; commit(); }
    } catch(err){ alert("That file is not a tracker backup."); }
  }});
  return el("div",{className:"tools"},
    el("button",{textContent:"Add to calendar",onclick:calendar}),
    el("button",{textContent:"Save backup",onclick:()=>download("exam-tracker-backup.json",JSON.stringify(state),"application/json")}),
    el("button",{textContent:"Load backup",onclick:()=>file.click()}), file);
}

function renderExams(){
  const box = document.getElementById("exams");
  const today = new Date(iso(new Date())+"T12:00");
  box.replaceChildren(...EXAMS.map(e=>{
    const days = Math.round((new Date(e.at.slice(0,10)+"T12:00")-today)/864e5);
    return el("div",{className:"exam c"+e.c}, el("b",{textContent:"PP"+e.c}),
      el("strong",{textContent: new Date() > new Date(e.at) ? "sat" : days===0 ? "today" : days+(days===1?" day":" days")}),
      el("small",{textContent:`${e.label} · ${e.worth}`}));
  }));
}
function render(){
  renderExams();
  const tabs = [["list","Checklist"],["plan","Plan"]];
  if (state.tab !== "plan") state.tab = "list";
  document.getElementById("nav").replaceChildren(...tabs.map(([k,label])=>el("button",{textContent:label,className:state.tab===k?"on":"",onclick:()=>{state.tab=k;commit();scrollTo(0,0);}})), ...(state.tab==="list" ? [courseBar()] : []));
  document.getElementById("view").replaceChildren(...(state.tab==="plan" ? planView() : listView()), tools());
}
render();
document.addEventListener("visibilitychange",()=>{ if(!document.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) render(); });
