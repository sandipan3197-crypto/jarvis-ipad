// JARVIS AI add-on: add <script src="jarvis-ai.js"></script> before </body> in index.html
(() => {
  const WORKER_URL = "https://jarvis-ai.sandipan3197.workers.dev"; // e.g. https://jarvis-ai.yourname.workers.dev
  const BUILTIN = /^(what can you do|open legal workspace|create a reminder)/i;
  const history = [];

  const input = document.querySelector('input[placeholder^="Ask JARVIS"], textarea[placeholder^="Ask JARVIS"]');
  if (!input) return;
  const buttons = [...(input.parentElement ? input.parentElement.querySelectorAll("button") : [])];
  const sendBtn = buttons.find((b) => b.textContent.includes("➤")) || buttons[0];

  // Floating reply card (works whatever the page layout is)
  const box = document.createElement("div");
  box.style.cssText =
    "position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));" +
    "max-height:45vh;overflow:auto;padding:14px 16px;border-radius:14px;z-index:9999;display:none;" +
    "background:#0d1b30;color:#e8f1ff;border:1px solid #2f4a75;font:15px/1.5 -apple-system,system-ui,sans-serif;" +
    "white-space:pre-wrap;box-shadow:0 8px 30px rgba(0,0,0,.5)";
  const close = document.createElement("div");
  close.textContent = "✕";
  close.style.cssText = "position:sticky;top:0;float:right;cursor:pointer;padding:0 0 6px 12px;color:#8fb4ff";
  close.onclick = () => (box.style.display = "none");
  const text = document.createElement("div");
  box.append(close, text);
  document.body.appendChild(box);

  const show = (t) => { text.textContent = t; box.style.display = "block"; };

  async function ask(q) {
    show("JARVIS is thinking…");
    history.push({ role: "user", content: q });
    try {
      const r = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const j = await r.json();
      history.push({ role: "assistant", content: j.reply });
      show(j.reply);
    } catch (e) {
      history.pop();
      show("Could not reach the AI core. Check WORKER_URL in jarvis-ai.js.");
    }
  }

  function handle(e) {
    const q = input.value.trim();
    if (!q || BUILTIN.test(q)) return; // let built-in commands run as before
    e.preventDefault();
    e.stopImmediatePropagation();
    input.value = "";
    ask(q);
  }

  input.addEventListener("keydown", (e) => { if (e.key === "Enter") handle(e); }, true);
  if (sendBtn) sendBtn.addEventListener("click", handle, true);
})();
