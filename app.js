const $=id=>document.getElementById(id);
const messages=$("messages");
function addMessage(text,who="assistant"){const el=document.createElement("div");el.className="message "+who;const avatar=document.createElement("div");avatar.className="avatar";avatar.textContent=who==="assistant"?"J":"A";const body=document.createElement("div");const speaker=document.createElement("div");speaker.className="speaker";speaker.textContent=who==="assistant"?"JARVIS":"YOU";const p=document.createElement("p");p.textContent=text;body.append(speaker,p);el.append(avatar,body);messages.append(el);messages.scrollTop=messages.scrollHeight}
function respond(raw){const q=raw.trim();if(!q)return;addMessage(q,"user");const s=q.toLowerCase();let answer;
if(/what can you do|capabilit|^help/.test(s)) answer="I can handle local demo commands, speak responses aloud, open your legal workspace panel, and guide you through setting up Shortcuts. Full AI reasoning, cloud memory and connected accounts are not yet configured.";
else if(/legal|case|court|advocat/.test(s)) answer="Legal workspace selected. Planned tools: case diary, hearing preparation, legal research, drafting and document analysis. In this prototype, no client files are uploaded or processed.";
else if(/reminder|remind/.test(s)) answer="Reminder workflow requested. Next step: create an Apple Shortcut named “JARVIS – Add Reminder” and connect it to this command interface. This prototype cannot create an iPad reminder directly yet.";
else if(/task/.test(s)) answer="Your task centre is ready for integration. The current prototype has no Reminders permission or account connection.";
else if(/briefing|today|tomorrow/.test(s)) answer="Daily briefing is not connected yet. Phase 3 will connect Calendar and Reminders through Apple Shortcuts.";
else if(/hello|hi jarvis|hey jarvis/.test(s)) answer="Hello. JARVIS local core is online. Awaiting your instruction.";
else answer="I received your command. The local prototype is working, but advanced AI is not connected. The next build step is to add a secure AI backend and Apple Shortcuts actions.";
addMessage(answer);if(window.speechSynthesis){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(answer);u.rate=1.02;u.pitch=.92;speechSynthesis.speak(u)}}
$("sendBtn").addEventListener("click",()=>{respond($("commandInput").value);$("commandInput").value=""});
$("commandInput").addEventListener("keydown",e=>{if(e.key==="Enter")$("sendBtn").click()});
document.querySelectorAll("[data-command]").forEach(b=>b.addEventListener("click",()=>respond(b.dataset.command)));
$("clearBtn").addEventListener("click",()=>{messages.innerHTML="";addMessage("Activity cleared. Local core remains online.")});
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
$("micBtn").addEventListener("click",()=>{if(!SpeechRecognition){addMessage("Voice recognition is not exposed by this browser. Use text input for now; voice output remains available where supported.");return}const r=new SpeechRecognition();r.lang="en-IN";r.interimResults=false;r.maxAlternatives=1;$("listeningLabel").textContent="LISTENING…";r.onresult=e=>{$("commandInput").value=e.results[0][0].transcript;respond($("commandInput").value);$("commandInput").value=""};r.onerror=()=>addMessage("Microphone recognition stopped or permission was denied.");r.onend=()=>$("listeningLabel").textContent="SYSTEM STANDBY";r.start()});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));