"use strict";
const $=id=>document.getElementById(id);
const T={
 en:{tabs:["Guide","Species","Jump Lab","Field Log","Quiz"],guideH:"Why grasshoppers matter",guideNote:"Sources are labelled on every card. Species list = grasshoppers recorded in Bangladesh rice-field studies (Hathazari 2012; Savar 2022), not a complete national checklist.",spH:"Species recorded in Bangladesh studies",spEmpty:"No species matches that search.",jumpH:"Jump Lab — the 20x leap",jumpP:"A grasshopper leaps about 20 times its body length. Enter a body length and your height to feel the scale.",bodyL:"Grasshopper body (cm)",humanL:"Your height (cm)",calc:"Calculate",lifeH:"Life cycle: egg, nymph, adult",logH:"My field log",add:"Add sighting",exp:"Export JSON",imp:"Import JSON",wipe:"Erase log",quizH:"Grasshopper quiz",check:"Check answers",place:"Place, e.g. Savar paddy field",search:"Search name, genus, family…",best:"Best score",saved:"Saved on this device only (localStorage).",needPlace:"Please enter a place (2+ characters).",needDate:"Please pick a valid date.",needCount:"Count must be a whole number 1–10000.",added:"Sighting added.",badImport:"Import failed: not a valid Grasshopper BD export.",imported:"Log imported.",confirmWipe:"Erase your whole field log?",del:"Delete",src:"Source",rice:"Rice field",grass:"Grass & margins",foot:"Grasshopper BD · Muse Project Factory run #644 · Offline, localStorage only, zero network requests. Facts: Bangladesh J. Zool. 40(1) 2012 & 50(2) 2022; Canal & River Trust; Wikipedia (Caelifera)."},
 bn:{tabs:["গাইড","প্রজাতি","লাফ ল্যাব","মাঠের খাতা","কুইজ"],guideH:"ঘাসফড়িং কেন গুরুত্বপূর্ণ",guideNote:"প্রতিটি কার্ডে উৎস দেওয়া আছে। প্রজাতির তালিকা = বাংলাদেশের ধানক্ষেত গবেষণায় নথিভুক্ত ঘাসফড়িং (হাটহাজারী ২০১২; সাভার ২০২২), সম্পূর্ণ জাতীয় তালিকা নয়।",spH:"বাংলাদেশের গবেষণায় নথিভুক্ত প্রজাতি",spEmpty:"এই খোঁজে কোনো প্রজাতি মেলেনি।",jumpH:"লাফ ল্যাব — ২০ গুণ লাফ",jumpP:"ঘাসফড়িং দেহের প্রায় ২০ গুণ লাফায়। দেহের দৈর্ঘ্য ও আপনার উচ্চতা দিন।",bodyL:"ঘাসফড়িংয়ের দেহ (সেমি)",humanL:"আপনার উচ্চতা (সেমি)",calc:"হিসাব করুন",lifeH:"জীবনচক্র: ডিম, বাচ্চা, পূর্ণাঙ্গ",logH:"আমার মাঠের খাতা",add:"দেখা যোগ করুন",exp:"JSON রপ্তানি",imp:"JSON আমদানি",wipe:"খাতা মুছুন",quizH:"ঘাসফড়িং কুইজ",check:"উত্তর যাচাই",place:"জায়গা, যেমন সাভারের ধানক্ষেত",search:"নাম, গণ, পরিবার খুঁজুন…",best:"সেরা স্কোর",saved:"শুধু এই ডিভাইসে সংরক্ষিত (localStorage)।",needPlace:"জায়গা লিখুন (কমপক্ষে ২ অক্ষর)।",needDate:"সঠিক তারিখ বেছে নিন।",needCount:"সংখ্যা ১–১০০০০ পূর্ণসংখ্যা হতে হবে।",added:"দেখা যোগ হয়েছে।",badImport:"আমদানি ব্যর্থ: সঠিক Grasshopper BD ফাইল নয়।",imported:"খাতা আমদানি হয়েছে।",confirmWipe:"পুরো মাঠের খাতা মুছে ফেলবেন?",del:"মুছুন",src:"উৎস",rice:"ধানক্ষেত",grass:"ঘাস ও কিনারা",foot:"Grasshopper BD · Muse Project Factory run #644 · অফলাইন, শুধু localStorage, কোনো নেটওয়ার্ক অনুরোধ নেই। তথ্য: Bangladesh J. Zool. 40(1) 2012 ও 50(2) 2022; Canal & River Trust; Wikipedia (Caelifera)।"}
};
let lang=localStorage.getItem("ghbd-lang")==="bn"?"bn":"en";
let log=[];try{log=JSON.parse(localStorage.getItem("ghbd-log")||"[]");if(!Array.isArray(log))log=[];}catch(e){log=[];}
const num=n=>lang==="bn"?Core.bnDigits(n):String(n);
function save(){localStorage.setItem("ghbd-log",JSON.stringify(log));}
function renderTabs(active){
 $("tabs").innerHTML=T[lang].tabs.map((t,i)=>`<button type="button" data-i="${i}" aria-selected="${i===active}">${t}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>show(+b.dataset.i));
}
const ids=["guide","species","jump","log","quiz"];let cur=0;
function show(i){cur=i;ids.forEach((id,j)=>$("tab-"+id).hidden=i!==j);renderTabs(i);}
function render(){
 const t=T[lang];document.documentElement.lang=lang==="bn"?"bn":"en";
 $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 document.querySelectorAll("[data-i]").forEach(el=>el.textContent=t[el.dataset.i]||"");
 $("q").placeholder=t.search;$("sPlace").placeholder=t.place;$("foot").textContent=t.foot;
 $("facts").innerHTML=Core.FACTS.map(f=>`<article class="card"><div class="big">${num(f.big)}</div><p>${lang==="bn"?f.bn:f.en}</p><p class="note">${t.src}: ${f.src}</p></article>`).join("");
 renderSpecies();
 $("stages").innerHTML=Core.STAGES.map((s,i)=>`<article class="card"><div class="big">${num(i+1)}</div><h3>${lang==="bn"?s.bn:s.en}</h3><p>${lang==="bn"?s.dBn:s.dEn}</p></article>`).join("");
 renderLog();renderQuiz();show(cur);
}
function renderSpecies(){
 const list=Core.searchSpecies($("q").value,$("hab").value),t=T[lang];
 $("spCount").textContent=num(list.length)+" / "+num(Core.SPECIES.length);
 $("spEmpty").hidden=list.length>0;$("spEmpty").textContent=t.spEmpty;
 $("spList").innerHTML=list.map(s=>`<article class="card"><span class="tag">${s.habitat==="rice"?t.rice:t.grass}</span><h3>${lang==="bn"?s.bn:s.en}</h3><p class="sci">${s.sci} · ${s.family}</p><p>${lang==="bn"?s.noteBn:s.noteEn}</p></article>`).join("");
}
function renderLog(){
 const t=T[lang];
 $("sList").innerHTML=log.length?log.map((e,i)=>`<div class="logItem"><span><strong>${e.place.replace(/</g,"&lt;")}</strong> · ${num(e.date)} · ×${num(e.count)}</span><button type="button" data-del="${i}">${t.del}</button></div>`).join(""):`<p class="note">${t.saved}</p>`;
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{log.splice(+b.dataset.del,1);save();renderLog();});
}
function renderQuiz(){
 const t=T[lang];
 $("quizForm").innerHTML=Core.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${lang==="bn"?q.qBn:q.qEn}</legend>${(lang==="bn"?q.optsBn:q.optsEn).map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join("")}<p class="why" id="why${i}"></p></fieldset>`).join("");
 const best=localStorage.getItem("ghbd-best");
 $("qBest").textContent=best?t.best+": "+num(best)+"/"+num(Core.QUIZ.length):"";
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("ghbd-lang",lang);render();};
$("q").addEventListener("input",renderSpecies);$("hab").addEventListener("change",renderSpecies);
$("jBtn").onclick=()=>{
 const r=Core.jumpCalc($("jBody").value,$("jHuman").value),t=T[lang];
 $("jOut").textContent=r.ok?(lang==="bn"
  ?`দেহ ${num(r.bodyCm)} সেমি → লাফ প্রায় ${num(r.leapCm)} সেমি (${num(r.leapM)} মি)। আপনি ${num(r.humanCm)} সেমি হলে একই অনুপাতে লাফ হতো ${num(r.humanLeapM)} মি!`
  :`Body ${r.bodyCm} cm → leap about ${r.leapCm} cm (${r.leapM} m). At your ${r.humanCm} cm height, the same ratio is a ${r.humanLeapM} m jump!`)
  :(lang==="bn"?"সঠিক মান দিন: দেহ ০.৫–৩০ সেমি, উচ্চতা ৫০–২৫০ সেমি।":"Enter valid values: body up to 30 cm, height 50–250 cm.");
};
$("sAdd").onclick=()=>{
 const v=Core.validateSighting($("sPlace").value,$("sDate").value,$("sCount").value),t=T[lang];
 if(!v.ok){$("sMsg").textContent=v.error==="place"?t.needPlace:v.error==="date"?t.needDate:t.needCount;return;}
 log.unshift(v.value);save();$("sPlace").value="";$("sMsg").textContent=t.added;renderLog();
};
$("expBtn").onclick=()=>{
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([Core.exportLog(log)],{type:"application/json"}));
 a.download="grasshopper-bd-log.json";a.click();URL.revokeObjectURL(a.href);
};
$("impFile").addEventListener("change",async e=>{
 const f=e.target.files[0];if(!f)return;const r=Core.importLog(await f.text());
 if(r.ok){log=r.log;save();renderLog();$("sMsg").textContent=T[lang].imported;}else $("sMsg").textContent=T[lang].badImport;
 e.target.value="";
});
$("wipeBtn").onclick=()=>{if(confirm(T[lang].confirmWipe)){log=[];save();renderLog();}};
$("qBtn").onclick=()=>{
 const ans=Core.QUIZ.map((_,i)=>{const el=document.querySelector(`input[name=q${i}]:checked`);return el?+el.value:-1;});
 const r=Core.scoreQuiz(ans);
 Core.QUIZ.forEach((q,i)=>$("why"+i).textContent=(r.detail[i]?"✓ ":"✗ ")+(lang==="bn"?q.whyBn:q.whyEn));
 $("qOut").textContent=num(r.score)+"/"+num(r.total);
 const best=+(localStorage.getItem("ghbd-best")||0);
 if(r.score>best)localStorage.setItem("ghbd-best",r.score);
 renderQuizBestOnly();
};
function renderQuizBestOnly(){const best=localStorage.getItem("ghbd-best");if(best)$("qBest").textContent=T[lang].best+": "+num(best)+"/"+num(Core.QUIZ.length);}
$("sDate").value=new Date().toISOString().slice(0,10);
render();
