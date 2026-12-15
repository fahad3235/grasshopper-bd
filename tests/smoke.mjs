import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=11400+width%90;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu","--no-proxy-server",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;const http=await import("node:http");for(let i=0;i<75;i++){try{targets=await new Promise((res,rej)=>{http.get(`http://127.0.0.1:${port}/json`,r=>{let d="";r.on("data",c=>d+=c);r.on("end",()=>res(JSON.parse(d)));}).on("error",rej);});break;}catch{await new Promise(r=>setTimeout(r,200));}}if(!targets)throw new Error("chrome debug port unreachable "+port);
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  check(`${width} title`,await ev(`document.title.includes("Grasshopper BD")`));
  check(`${width} 5 tabs`,await ev(`document.querySelectorAll("#tabs button").length===5`));
  check(`${width} 6 fact cards`,await ev(`document.querySelectorAll("#tab-guide .card .big").length===6`));
  check(`${width} bangla present`,await ev(`document.body.textContent.includes("\u0998\u09be\u09b8\u09ab\u09a1\u09bc\u09bf\u0982")`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} 10 species`,await ev(`document.querySelectorAll("#spList .card").length===10`));
  await ev(`document.getElementById("q").value="Oxya";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} search Oxya=3`,await ev(`document.querySelectorAll("#spList .card").length===3`));
  await ev(`document.getElementById("q").value="";document.getElementById("q").dispatchEvent(new Event("input"));document.getElementById("hab").value="grass";document.getElementById("hab").dispatchEvent(new Event("change"))`);
  check(`${width} grass filter=4`,await ev(`document.querySelectorAll("#spList .card").length===4`));
  await ev(`document.querySelectorAll("#tabs button")[2].click();document.getElementById("jBtn").click()`);
  check(`${width} jump 80cm/33m`,await ev(`document.getElementById("jOut").textContent.includes("80")&&document.getElementById("jOut").textContent.includes("33")`));
  check(`${width} 3 stages`,await ev(`document.querySelectorAll("#stages .card").length===3`));
  await ev(`document.querySelectorAll("#tabs button")[3].click();document.getElementById("sAdd").click()`);
  check(`${width} empty place rejected`,await ev(`document.getElementById("sMsg").textContent.length>0`));
  await ev(`document.getElementById("sPlace").value="Savar paddy";document.getElementById("sAdd").click()`);
  check(`${width} sighting added`,await ev(`document.body.textContent.includes("Savar paddy")`));
  await ev(`document.querySelectorAll("#tabs button")[4].click()`);
  check(`${width} 32 quiz options`,await ev(`document.querySelectorAll("#tab-quiz input[type=radio]").length===32`));
  await ev(`document.querySelector('input[name=q0][value="0"]').click();document.getElementById("qBtn").click()`);
  check(`${width} quiz score 1`,await ev(`document.getElementById("qOut").textContent.includes("1/8")`));
  await ev(`document.getElementById("langBtn").click()`);
  check(`${width} BN digits`,await ev(`/[\u09e6-\u09ef]/.test(document.body.textContent)`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network requests`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);
process.exit(fail?1:0);
