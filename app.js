
const $ = (id) => document.getElementById(id);

const messages = $("messages");
const input = $("commandInput");
const sendBtn = $("sendBtn");
const micBtn = $("micBtn");
const status = $("systemStatus");
const listening = $("listeningLabel");

const API_BASE_URL = window.JARVIS_CONFIG?.API_BASE_URL;

const MEMORY_KEY = "jarvis_conversation_v1";

function loadConversation() {
  try {
    const saved = JSON.parse(localStorage.getItem(MEMORY_KEY));
    return Array.isArray(saved) ? saved.slice(-20) : [];
  } catch {
    return [];
  }
}

function saveConversation() {
  try {
    localStorage.setItem(
      MEMORY_KEY,
      JSON.stringify(conversation.slice(-20))
    );
  } catch (error) {
    console.error("Memory save failed:", error);
  }
}

let conversation = loadConversation();
let isBusy = false;

function addMessage(text, who = "assistant") {
  const el = document.createElement("div");
  el.className = "message " + who;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = who === "assistant" ? "J" : "A";

  const body = document.createElement("div");

  const speaker = document.createElement("div");
  speaker.className = "speaker";
  speaker.textContent = who === "assistant" ? "JARVIS" : "YOU";

  const p = document.createElement("p");
  p.textContent = text;

  body.append(speaker, p);
  el.append(avatar, body);
  messages.append(el);

  messages.scrollTop = messages.scrollHeight;
}

function speak(text) {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1.02;
  utterance.pitch = 0.92;

  window.speechSynthesis.speak(utterance);
}

async function respond(raw) {
  const question = raw.trim();

  if (!question || isBusy) return;

  if (!API_BASE_URL) {
    addMessage("Backend configuration is missing. Please check config.js.");
    return;
  }

  addMessage(question, "user");

  conversation.push({
    role: "user",
    content: question
  });
  saveConversation();

  input.value = "";
  isBusy = true;
  sendBtn.disabled = true;
  status.textContent = "JARVIS THINKING";
  listening.textContent = "PROCESSING REQUEST…";

  try {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messages: conversation
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || `Server error: ${response.status}`);
    }

    if (!data.reply) {
      throw new Error("The AI returned an empty response.");
    }

    conversation.push({
      role: "assistant",
      content: data.reply
    });
    saveConversation();

    addMessage(data.reply);
    speak(data.reply);

    status.textContent = "AI CORE ONLINE";

  } catch (error) {
    console.error("JARVIS error:", error);

    addMessage(
      "I couldn't connect to my AI service. " +
      (error.message || "Please check your internet connection and try again.")
    );

    status.textContent = "CONNECTION ERROR";

    // Remove the failed user message from conversation history.
    conversation.pop();

  } finally {
    isBusy = false;
    sendBtn.disabled = false;
    listening.textContent = "SYSTEM STANDBY";
  }
}

// Send button
sendBtn.addEventListener("click", () => {
  respond(input.value);
});

// Enter key
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    sendBtn.click();
  }
});

// Quick command buttons
document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => {
    respond(button.dataset.command);
  });
});

// Clear conversation
$("clearBtn").addEventListener("click", () => {
  conversation = [];
  localStorage.removeItem(MEMORY_KEY);
  messages.innerHTML = "";

  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }

  addMessage("Conversation cleared. JARVIS is ready.");
  status.textContent = "AI CORE ONLINE";
});

// Voice recognition
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

micBtn.addEventListener("click", () => {
  if (!SpeechRecognition) {
    addMessage(
      "Voice recognition is not supported by this browser. Please use text input."
    );
    return;
  }

  const recognition = new SpeechRecognition();

  recognition.lang = "en-IN";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  listening.textContent = "LISTENING…";

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    input.value = transcript;
    respond(transcript);
  };

  recognition.onerror = () => {
    addMessage("Microphone recognition stopped or permission was denied.");
    listening.textContent = "SYSTEM STANDBY";
  };

  recognition.onend = () => {
    if (!isBusy) {
      listening.textContent = "SYSTEM STANDBY";
    }
  };

  try {
    recognition.start();
  } catch (error) {
    addMessage("Unable to start microphone. Please try again.");
    listening.textContent = "SYSTEM STANDBY";
  }
});

// Register offline service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(console.error);
  });
}
// Restore saved conversation when JARVIS opens
if (conversation.length > 0) {
  conversation.forEach((message) => {
    addMessage(
      message.content,
      message.role === "assistant" ? "assistant" : "user"
    );
  });

  status.textContent = "MEMORY RESTORED";
} else {
  addMessage("Hello. JARVIS memory is online. How can I help you?");
}
status.textContent = API_BASE_URL
  ? "AI CORE READY"
  : "CONFIGURATION MISSING";
