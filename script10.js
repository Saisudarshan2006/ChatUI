const chatWindow = document.getElementById("chatWindow");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Simple bot replies
function botReply(message) {
  const reply = document.createElement("div");
  reply.classList.add("message", "bot-msg");
  reply.textContent = "🤖 Bot: " + message;
  chatWindow.appendChild(reply);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Send user message
function sendMessage() {
  const text = userInput.value.trim();
  if(!text) return;

  // User message
  const userMsg = document.createElement("div");
  userMsg.classList.add("message", "user-msg");
  userMsg.textContent = text;
  chatWindow.appendChild(userMsg);

  chatWindow.scrollTop = chatWindow.scrollHeight;
  userInput.value = "";

  // Simple bot reply after 0.5s
  setTimeout(() => {
    botReply("You said: " + text);
  }, 500);
}

// Event listeners
sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if(e.key === "Enter") sendMessage();
});
