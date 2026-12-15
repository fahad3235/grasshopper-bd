"use strict";
/* Grasshopper BD — core data + pure logic. No network, no secrets.
   Facts checked 2026-12-15: Bangladesh J. Zool. 40(1) 2012 (Hathazari rice fields,
   Dec 2008-Nov 2009) and 50(2) 2022 (Savar paddy fields, 754 samples, COI barcoding);
   general grasshopper biology: Canal & River Trust spotter guide, Wikipedia (Caelifera). */
const SPECIES=[
 {id:"oxya-velox",sci:"Oxya velox",en:"Small rice grasshopper (Oxya)",bn:"ছোট ধান-ঘাসফড়িং",family:"Acrididae",habitat:"rice",noteEn:"Recorded in Hathazari rice fields (2008-09 survey). Oxya are the classic small, green rice grasshoppers.",noteBn:"হাটহাজারীর ধানক্ষেতে নথিভুক্ত (২০০৮-০৯ জরিপ)। Oxya হলো ছোট সবুজ ধান-ঘাসফড়িং।"},
 {id:"oxya-chinensis",sci:"Oxya chinensis",en:"Chinese rice grasshopper",bn:"চীনা ধান-ঘাসফড়িং",family:"Acrididae",habitat:"rice",noteEn:"Recorded in Hathazari rice fields and listed among Bangladesh rice pests.",noteBn:"হাটহাজারীর ধানক্ষেতে নথিভুক্ত; বাংলাদেশের ধানের পোকা তালিকায় আছে।"},
 {id:"hieroglyphus-banian",sci:"Hieroglyphus banian",en:"Rice grasshopper",bn:"ধান-ঘাসফড়িং",family:"Acrididae",habitat:"rice",noteEn:"The large rice grasshopper: nymphs and adults chew leaves, flowers and grain, sometimes leaving only the midrib.",noteBn:"বড় ধান-ঘাসফড়িং: বাচ্চা ও পূর্ণাঙ্গ পাতা, ফুল ও ধান চিবিয়ে খায়, কখনো শুধু মধ্যশিরা থাকে।"},
 {id:"hieroglyphus-bettoni",sci:"Hieroglyphus bettoni",en:"Hieroglyphus grasshopper",bn:"হায়ারোগ্লিফাস ঘাসফড়িং",family:"Acrididae",habitat:"rice",noteEn:"Recorded in Hathazari rice fields alongside H. banian.",noteBn:"হাটহাজারীর ধানক্ষেতে H. banian-এর সঙ্গে নথিভুক্ত।"},
 {id:"acrida-exaltata",sci:"Acrida exaltata",en:"Slant-faced grasshopper",bn:"ঢালুমুখ ঘাসফড়িং",family:"Acrididae",habitat:"grass",noteEn:"Long, slant-faced head; recorded in Hathazari rice fields and grassy margins.",noteBn:"লম্বা ঢালু মুখ; হাটহাজারীর ধানক্ষেত ও ঘাসের কিনারায় নথিভুক্ত।"},
 {id:"atractomorpha-lata",sci:"Atractomorpha lata",en:"Atractomorpha grasshopper",bn:"অ্যাট্রাক্টোমরফা ঘাসফড়িং",family:"Pyrgomorphidae",habitat:"rice",noteEn:"One of six species COI-barcoded from Savar paddy fields (754 samples, 2022 study).",noteBn:"সাভারের ধানক্ষেত থেকে COI বারকোড করা ছয় প্রজাতির একটি (৭৫৪ নমুনা, ২০২২ গবেষণা)।"},
 {id:"oxya-fuscovittata",sci:"Oxya fuscovittata",en:"Oxya grasshopper",bn:"অক্সিয়া ঘাসফড়িং",family:"Acrididae",habitat:"rice",noteEn:"Reported for the first time from Bangladesh in the 2022 Savar COI study.",noteBn:"২০২২ সাভার COI গবেষণায় বাংলাদেশ থেকে প্রথমবার রিপোর্ট করা।"},
 {id:"chondracris-rosea",sci:"Chondracris rosea",en:"Citrus locust",bn:"সাইট্রাস পঙ্গপাল",family:"Acrididae",habitat:"grass",noteEn:"A large grasshopper; first Bangladesh report in the 2022 Savar study.",noteBn:"বড় ঘাসফড়িং; ২০২২ সাভার গবেষণায় বাংলাদেশে প্রথম রিপোর্ট।"},
 {id:"phlaeoba-tenebrosa",sci:"Phlaeoba tenebrosa",en:"Phlaeoba grasshopper",bn:"ফ্লিয়োবা ঘাসফড়িং",family:"Acrididae",habitat:"grass",noteEn:"First Bangladesh report in the 2022 Savar COI study.",noteBn:"২০২২ সাভার COI গবেষণায় বাংলাদেশে প্রথম রিপোর্ট।"},
 {id:"choroedocus-violaceipes",sci:"Choroedocus violaceipes",en:"Choroedocus grasshopper",bn:"কোরোডোকাস ঘাসফড়িং",family:"Acrididae",habitat:"grass",noteEn:"First Bangladesh report in the 2022 Savar COI study.",noteBn:"২০২২ সাভার COI গবেষণায় বাংলাদেশে প্রথম রিপোর্ট।"}
];
const FACTS=[
 {big:"20x",en:"A grasshopper can leap about 20 times its own body length, powered by energy stored in its hind legs like a catapult.",bn:"ঘাসফড়িং নিজের দেহের প্রায় ২০ গুণ দূরে লাফাতে পারে; পেছনের পায়ে জমা শক্তি গুলতির মতো কাজ করে।",src:"Canal & River Trust"},
 {big:"754",en:"Grasshopper samples collected from Savar paddy fields and COI-barcoded in a 2022 Bangladesh study; five of six species were first reports for the country.",bn:"সাভারের ধানক্ষেত থেকে সংগ্রহ করে COI বারকোড করা নমুনা (২০২২); ছয় প্রজাতির পাঁচটিই দেশে প্রথম রিপোর্ট।",src:"Bangladesh J. Zool. 50(2), 2022"},
 {big:"35",en:"Insect pest species (30 genera, 13 families) recorded over one year in Hathazari, Chattogram rice fields - grasshoppers among them.",bn:"হাটহাজারী, চট্টগ্রামের ধানক্ষেতে এক বছরে নথিভুক্ত পোকা প্রজাতি (৩০ গণ, ১৩ পরিবার) — ঘাসফড়িংসহ।",src:"Bangladesh J. Zool. 40(1), 2012"},
 {big:"5",en:"Typical number of moults: egg -> nymph (hopper) -> adult, with no pupa stage (incomplete metamorphosis).",bn:"সাধারণ খোলস বদলের সংখ্যা: ডিম → বাচ্চা → পূর্ণাঙ্গ, পিউপা ধাপ নেই (অসম্পূর্ণ রূপান্তর)।",src:"General biology"},
 {big:"1st",en:"A grasshopper hears through tympana on the first segment of its abdomen - ears on its belly, not its head.",bn:"ঘাসফড়িং উদরের প্রথম খণ্ডের টিমপানা দিয়ে শোনে — কান মাথায় নয়, পেটে।",src:"Wikipedia / Canal & River Trust"},
 {big:"159",en:"Rice insect pest species recorded in Bangladesh in classic counts, of which 20-23 were found more damaging (Alam 1977, cited 2012).",bn:"বাংলাদেশে নথিভুক্ত ধানের পোকা প্রজাতি (পুরনো হিসাব), যার ২০-২৩টি বেশি ক্ষতিকর (আলম ১৯৭৭)।",src:"Bangladesh J. Zool. 40(1), 2012"}
];
const QUIZ=[
 {qEn:"How far can a grasshopper leap, roughly?",qBn:"ঘাসফড়িং প্রায় কত দূরে লাফাতে পারে?",optsEn:["20x its body length","2x its body length","200x its body length","It cannot jump"],optsBn:["দেহের ২০ গুণ","দেহের ২ গুণ","দেহের ২০০ গুণ","লাফাতেই পারে না"],a:0,whyEn:"About 20 body lengths, catapult-powered hind legs.",whyBn:"প্রায় ২০ গুণ; পেছনের পা গুলতির মতো।"},
 {qEn:"Where are a grasshopper's ears?",qBn:"ঘাসফড়িংয়ের কান কোথায়?",optsEn:["First segment of the abdomen","On its head","On its antennae","On its wings"],optsBn:["উদরের প্রথম খণ্ডে","মাথায়","শুঁড়ে","ডানায়"],a:0,whyEn:"Tympana sit on the first abdominal segment.",whyBn:"টিমপানা উদরের প্রথম খণ্ডে থাকে।"},
 {qEn:"How does a male grasshopper sing?",qBn:"পুরুষ ঘাসফড়িং কীভাবে শব্দ করে?",optsEn:["Rubbing hind-leg pegs on a forewing vein","Vibrating its antennae","Clicking its jaws","Flapping wings only"],optsBn:["পেছনের পায়ের খাঁজ সামনের ডানার শিরায় ঘষে","শুঁড় কাঁপিয়ে","চোয়াল ঠুকে","শুধু ডানা ঝাপটিয়ে"],a:0,whyEn:"Stridulation: leg pegs against the forewing.",whyBn:"স্ট্রিডুলেশন: পায়ের খাঁজ ডানায় ঘষে।"},
 {qEn:"Grasshopper life cycle is:",qBn:"ঘাসফড়িংয়ের জীবনচক্র:",optsEn:["Egg, nymph, adult - no pupa","Egg, larva, pupa, adult","Egg, tadpole, adult","Adult only"],optsBn:["ডিম, বাচ্চা, পূর্ণাঙ্গ — পিউপা নেই","ডিম, লার্ভা, পিউপা, পূর্ণাঙ্গ","ডিম, ব্যাঙাচি, পূর্ণাঙ্গ","শুধু পূর্ণাঙ্গ"],a:0,whyEn:"Incomplete metamorphosis, about five moults.",whyBn:"অসম্পূর্ণ রূপান্তর, প্রায় পাঁচবার খোলস বদল।"},
 {qEn:"Which genus is the large rice grasshopper in Bangladesh?",qBn:"বাংলাদেশে বড় ধান-ঘাসফড়িং কোন গণের?",optsEn:["Hieroglyphus","Oxya only","Acrida only","Conocephalus"],optsBn:["Hieroglyphus","শুধু Oxya","শুধু Acrida","Conocephalus"],a:0,whyEn:"Hieroglyphus banian chews leaves, flowers and grain.",whyBn:"Hieroglyphus banian পাতা, ফুল ও ধান খায়।"},
 {qEn:"How many samples did the 2022 Savar COI study collect?",qBn:"২০২২ সাভার COI গবেষণায় কত নমুনা ছিল?",optsEn:["754","75","35","159"],optsBn:["৭৫৪","৭৫","৩৫","১৫৯"],a:0,whyEn:"754 samples, six species barcoded.",whyBn:"৭৫৪ নমুনা, ছয় প্রজাতি বারকোড করা।"},
 {qEn:"Grasshoppers belong to which suborder?",qBn:"ঘাসফড়িং কোন উপবর্গের?",optsEn:["Caelifera (short-horned)","Ensifera (long-horned)","Lepidoptera","Coleoptera"],optsBn:["Caelifera (ছোট শুঁড়)","Ensifera (লম্বা শুঁড়)","Lepidoptera","Coleoptera"],a:0,whyEn:"Short antennae = Caelifera; crickets/katydids are Ensifera.",whyBn:"ছোট শুঁড় = Caelifera; ঝিঁঝি/ক্যাটিডিড Ensifera।"},
 {qEn:"A female lays her eggs:",qBn:"স্ত্রী ঘাসফড়িং ডিম পাড়ে:",optsEn:["In a pod in the soil","On water","Inside a cocoon","On a leaf underside only"],optsBn:["মাটিতে পডে","পানিতে","গুটিতে","শুধু পাতার নিচে"],a:0,whyEn:"Egg pods are pushed into soil, sealed with froth.",whyBn:"ডিমের পড মাটিতে ঢুকিয়ে ফেনায় সিল করা হয়।"}
];
const STAGES=[
 {en:"Egg pod",bn:"ডিমের পড",dEn:"Female pushes her abdomen into soil and lays a froth-sealed pod of eggs.",dBn:"স্ত্রী উদর মাটিতে ঢুকিয়ে ফেনায় সিল করা ডিমের পড পাড়ে।"},
 {en:"Nymph (hopper)",bn:"বাচ্চা (হপার)",dEn:"Hatches as a wingless miniature adult; moults about five times, wing buds growing each time.",dBn:"ডানাহীন ছোট পূর্ণাঙ্গের মতো বের হয়; প্রায় পাঁচবার খোলস বদলায়, ডানার কুঁড়ি বড় হয়।"},
 {en:"Adult",bn:"পূর্ণাঙ্গ",dEn:"Final moult gives full wings; males sing by stridulation, females lay the next pod.",dBn:"শেষ খোলস বদলে পূর্ণ ডানা; পুরুষ শব্দ করে, স্ত্রী পরের পড পাড়ে।"}
];
function jumpCalc(bodyCm,humanCm){
 bodyCm=Number(bodyCm);humanCm=Number(humanCm);
 if(!isFinite(bodyCm)||bodyCm<=0||bodyCm>30)return{ok:false,error:"body"};
 if(!isFinite(humanCm)||humanCm<50||humanCm>250)return{ok:false,error:"human"};
 const leapCm=bodyCm*20, humanLeapM=humanCm*20/100;
 return{ok:true,leapCm:Math.round(leapCm*10)/10,leapM:Math.round(leapCm)/100,humanLeapM:Math.round(humanLeapM*10)/10,bodyCm,humanCm};
}
function searchSpecies(q,habitat){
 q=String(q||"").trim().toLowerCase();
 return SPECIES.filter(s=>(!habitat||habitat==="all"||s.habitat===habitat)&&(!q||(s.sci+" "+s.en+" "+s.bn+" "+s.family).toLowerCase().includes(q)));
}
function scoreQuiz(answers){
 let score=0;const detail=QUIZ.map((q,i)=>{const ok=answers&&answers[i]===q.a;if(ok)score++;return ok;});
 return{score,total:QUIZ.length,detail};
}
function validateSighting(place,date,count){
 place=String(place||"").trim();count=Number(count);
 if(place.length<2)return{ok:false,error:"place"};
 if(!/^\d{4}-\d{2}-\d{2}$/.test(String(date||"")))return{ok:false,error:"date"};
 if(!Number.isInteger(count)||count<1||count>10000)return{ok:false,error:"count"};
 return{ok:true,value:{place,date,count}};
}
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function exportLog(log){return JSON.stringify({app:"grasshopper-bd",version:1,log:log||[]},null,2);}
function importLog(text){
 try{const o=JSON.parse(text);if(!o||o.app!=="grasshopper-bd"||!Array.isArray(o.log))return{ok:false,error:"format"};
  const clean=[];for(const e of o.log){const v=validateSighting(e.place,e.date,e.count);if(!v.ok)return{ok:false,error:"entry"};clean.push(v.value);}
  return{ok:true,log:clean};}catch(e){return{ok:false,error:"json"};}
}
const Core={SPECIES,FACTS,QUIZ,STAGES,jumpCalc,searchSpecies,scoreQuiz,validateSighting,bnDigits,exportLog,importLog};
if(typeof module!=="undefined"&&module.exports)module.exports=Core;
if(typeof window!=="undefined")window.Core=Core;
