const modal = document.getElementById("helpModal");
const requestBtns = document.querySelectorAll(".request-btn");
const closeBtn = document.getElementById("closeModal");
const form = document.getElementById("helpForm");

// Open form modal
requestBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    modal.style.display = "flex";
  });
});

// Close modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Handle form submission
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.elements[0].value;
  const email = form.elements[1].value;
  const issue = form.elements[2].value;
  const message = form.elements[3].value;

  const request = {
    name,
    email,
    issue,
    message,
    time: new Date().toLocaleString(),
  };

  let requests = JSON.parse(localStorage.getItem("helpRequests")) || [];
  requests.push(request);
  localStorage.setItem("helpRequests", JSON.stringify(requests));

  alert("✅ Your help request has been submitted!");
  form.reset();
  modal.style.display = "none";
});


// ========== DARK MODE ==========
const toggleBtn = document.getElementById("darkModeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", document.body.classList.contains("dark-mode"));
});

// Load dark mode preference
if (localStorage.getItem("darkMode") === "true") {
  document.body.classList.add("dark-mode");
}


// ========== CHAT BOX ==========
const openChatBtn = document.getElementById("openChatBtn");
const chatBox = document.getElementById("chatBox");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
const closeChat = document.getElementById("closeChat");

openChatBtn.addEventListener("click", () => {
  chatBox.style.display = "flex";
});

closeChat.addEventListener("click", () => {
  chatBox.style.display = "none";
});

// Load previous chats
let savedChats = JSON.parse(localStorage.getItem("anonymousChats")) || [];
savedChats.forEach(msg => {
  appendChat(msg);
});

chatForm.addEventListener("submit", e => {
  e.preventDefault();
  const msg = chatInput.value.trim();
  if (msg !== "") {
    appendChat(msg);
    savedChats.push(msg);
    localStorage.setItem("anonymousChats", JSON.stringify(savedChats));
    chatInput.value = "";
  }
});

function appendChat(message) {
  const div = document.createElement("div");
  div.textContent = `🗨️ ${message}`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
