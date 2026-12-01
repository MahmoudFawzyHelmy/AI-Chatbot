const messageInput = document.querySelector(".message-input");
const chatBody = document.querySelector(".chat-body");
const sendMessageBtn = document.querySelector("#send-message");
const chatPopup = document.querySelector(".chatbot-popup");
const closeChatBtn = document.querySelector("#close-chatbot");
const openChatBtn = document.querySelector("#open-chatbot");
const emojiButton = document.querySelector("#emoji-button");
const emojiPicker = document.querySelector(".emoji-picker");
const attachFileBtn = document.querySelector("#attach-file");
const fileInput = document.querySelector("#file-input");
const attachmentPreview = document.querySelector(".attachment-preview");
const chatForm = document.querySelector(".chat-form");
// ccreate message element with dyamic  classes ad return it
const createMessageElement = (content, ...classes) => {
  const div = document.createElement("div");
  div.classList.add("message", ...classes);
  div.innerHTML = content;
  return div;
};
const userData = { message: null };

const botAvatar = () => `
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 1024 1024" class="bot-avatar" aria-hidden="true">
    <path d="M738.3 287.6H285.7c-59 0-106.8 47.8-106.8 106.8v303.1c0 59 47.8 106.8 106.8 106.8h81.5v111.1c0 .7.8 1.1 1.4.7l166.9-110.6 41.8-.8h117.4l43.6-.4c59 0 106.8-47.8 106.8-106.8V394.5c0-59-47.8-106.9-106.8-106.9zM351.7 448.2c0-29.5 23.9-53.5 53.5-53.5s53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5-53.5-23.9-53.5-53.5zm157.9 267.1c-67.8 0-123.8-47.5-132.3-109h264.6c-8.6 61.5-64.5 109-132.3 109zm110-213.7c-29.5 0-53.5-23.9-53.5-53.5s23.9-53.5 53.5-53.5 53.5 23.9 53.5 53.5-23.9 53.5-53.5 53.5zM867.2 644.5V453.1h26.5c19.4 0 35.1 15.7 35.1 35.1v121.1c0 19.4-15.7 35.1-35.1 35.1h-26.5zM95.2 609.4V488.2c0-19.4 15.7-35.1 35.1-35.1h26.5v191.3h-26.5c-19.4 0-35.1-15.7-35.1-35.1zM561.5 149.6c0 23.4-15.6 43.3-36.9 49.7v44.9h-30v-44.9c-21.4-6.5-36.9-26.3-36.9-49.7 0-28.6 23.3-51.9 51.9-51.9s51.9 23.3 51.9 51.9z"></path>
  </svg>`;

const scrollToLatest = () => {
  chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: "smooth" });
};

const getBotReply = (message) => {
  const text = message.toLowerCase();
  if (/hello|hi\b|hey|مرحبا|السلام|اهلا|أهلا/.test(text)) {
    return "أهلاً! سعيد إني أتواصل معاك. اسألني عن البرمجة، التصميم، أو نقدر نخطط لمشروعك معًا.";
  }
  if (/javascript|js/.test(text)) {
    return "JavaScript هي لغة البرمجة الأساسية لتفاعلات الويب. ابدأ بالأشياء والأسس، المتغيرات، الدوال، المصفوفات، ثم DOM وAsync/Await. هل تحب مثال عملي؟";
  }
  if (/html|css|frontend|ويب|واجهة/.test(text)) {
    return "لبداية Front-End ممتازة: HTML للبنية، CSS للتنسيق والتخطيط، وJavaScript للتفاعل. بعد كده اتعلم Git وابني مشروعًا متجاوبًا حقيقيًا.";
  }
  if (/خطة|تعلم|تعليم|تطوير/.test(text)) {
    return "ممكن نتبع خطة من 4 أسابيع:\n1. أسس HTML وCSS.\n2. JavaScript وDOM.\n3. مشروع متجاوب كامل.\n4. مراجعة وتحسين ومحاكاة نشر المشروع.\nابدأ بخطوة صغيرة كل يوم.";
  }
  if (/مشروع|فكرة|project/.test(text)) {
    return "قترح مشروع: لوحة مهام ذكية بتدعم التصنيفات، البحث، التخزين المحلي، وإضافة الوضع الليلي. سهل يبني أساس قوي ومعالج لتجربة مستخدم حقيقية.";
  }
  if (/شكرا|شكراً|thanks/.test(text)) {
    return "العفو! أي وقت تحب نبدأ فيه.";
  }
  if (/مين انت|من أنت|what are you|help/.test(text)) {
    return "أنا مساعد ذكي داخل واجهة الدردشة، جاهز أشرح وألخص وأساعدك تفكر في أفكار البرمجة والمشاريع.";
  }
  return "وصلتني رسالتك: «" + message + "».\nممكن توضح أكتر عايز مساعدة في إيه؟ أعرف أساعد في شرح البرمجة، اقتراح مشاريع، أو تنظيم أفكارك.";
};

const showThinkingIndicator = () => {
  const messageContent = `${botAvatar()}
    <div class="message-text">
      <div class="thinking-indicator" aria-label="Thinking">
        <div class="dot"></div><div class="dot"></div><div class="dot"></div>
      </div>
    </div>`;
  const incomingMessageDiv = createMessageElement(messageContent, "bot-message");
  incomingMessageDiv.classList.add("thinking");
  chatBody.appendChild(incomingMessageDiv);
  scrollToLatest();
  return incomingMessageDiv;
};

const showBotReply = (reply, thinkingElement) => {
  thinkingElement.remove();
  const messageContent = `${botAvatar()}<div class="message-text"></div>`;
  const incomingMessageDiv = createMessageElement(messageContent, "bot-message");
  incomingMessageDiv.querySelector(".message-text").textContent = reply;
  chatBody.appendChild(incomingMessageDiv);
  scrollToLatest();
};

// handle outgoing user message
const handelOutgoingMessage = (e) => {
  e.preventDefault();
  const message = messageInput.value.trim();
  if (!message) return;
  userData.message = message;
  messageInput.value = "";
  messageInput.style.height = "48px";
  emojiPicker.hidden = true;
  emojiButton.setAttribute("aria-expanded", "false");
  const suggestionList = document.querySelector(".suggestion-list");
  if (suggestionList) suggestionList.remove();
  // create and display user mesage

  const messageContent = `<div class="message-text"></div>`;
  const outgoingMessageDiv = createMessageElement(
    messageContent,
    "user-message",
  );
  outgoingMessageDiv.querySelector(".message-text").textContent =
    userData.message;
  chatBody.appendChild(outgoingMessageDiv);
  scrollToLatest();

  // bot response
  const thinkingElement = showThinkingIndicator();
  setTimeout(() => {
    showBotReply(getBotReply(userData.message), thinkingElement);
  }, 650);
};

// handle enter key press
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    handelOutgoingMessage(e);
  }
});

chatForm.addEventListener("submit", handelOutgoingMessage);

messageInput.addEventListener("input", () => {
  messageInput.style.height = "48px";
  messageInput.style.height = `${Math.min(messageInput.scrollHeight, 112)}px`;
});

closeChatBtn.addEventListener("click", () => {
  chatPopup.classList.add("minimized");
  openChatBtn.classList.add("visible");
});

openChatBtn.addEventListener("click", () => {
  chatPopup.classList.remove("minimized");
  openChatBtn.classList.remove("visible");
  messageInput.focus();
});

emojiButton.addEventListener("click", () => {
  emojiPicker.hidden = !emojiPicker.hidden;
  emojiButton.setAttribute("aria-expanded", String(!emojiPicker.hidden));
});

emojiPicker.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;
  messageInput.value += e.target.textContent;
  messageInput.dispatchEvent(new Event("input"));
  emojiPicker.hidden = true;
  emojiButton.setAttribute("aria-expanded", "false");
  messageInput.focus();
});

attachFileBtn.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;
  attachmentPreview.textContent = `تم إرفاق: ${file.name}`;
  attachmentPreview.hidden = false;
});

document.querySelectorAll(".suggestion-list button").forEach((button) => {
  button.addEventListener("click", () => {
    messageInput.value = button.dataset.prompt;
    handelOutgoingMessage(new Event("submit"));
  });
});
