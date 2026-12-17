const STORAGE_KEY = "minab-bot-data-v1";
const SETTINGS_KEY = "minab-bot-settings-v1";

const translations = {
  fa: {
    newChat: "گفت‌وگوی جدید", recent: "گفت‌وگوهای اخیر", privacyTitle: "حریم خصوصی، اولویت ماست",
    privacyCopy: "گفت‌وگوها فقط در همین مرورگر ذخیره می‌شوند.", settings: "تنظیمات اتصال",
    developerCredit: "ساخته شده توسط کامیونیتی برنامه‌نویسی شهید مصطفی علیخانی",
    notConfigured: "مدل پیکربندی نشده", assistant: "دستیار MINAB", offlineReady: "آماده اتصال",
    privateSession: "ذخیره محلی", enterToSend: "برای ارسال Enter بزن",
    disclaimer: "MINAB BOT ممکن است اشتباه کند. پاسخ‌های مهم را بررسی کنید.", connection: "اتصال",
    connectionSettings: "تنظیمات هوش مصنوعی",
    settingsIntro: "برای دریافت پاسخ واقعی، یک API سازگار با قالب OpenAI معرفی کنید. اطلاعات اتصال فقط در این مرورگر می‌ماند.",
    endpoint: "نشانی API", endpointHint: "نشانی کامل chat completions؛ برای نمونه، آدرس محلی سرویس خودتان.",
    modelName: "نام مدل", apiKey: "کلید API (اختیاری)", keyWarning: "کلید در حافظه محلی مرورگر ذخیره می‌شود؛ برای استفاده عمومی، اتصال را پشت یک سرور امن خودتان قرار دهید.",
    clearConnection: "پاک‌کردن اتصال", testConnection: "بررسی اتصال", saveSettings: "ذخیره تنظیمات",
    greeting: "هوش مصنوعی، با سلیقه‌ی تو.",
    welcomeCopy: "من MINAB هستم؛ رابطی برای گفت‌وگو با مدل دلخواهت. پیام‌ها پس از ارسال به سرویس انتخابی تو می‌روند. برای شروع، اتصال را تنظیم کن یا یکی از پیشنهادها را انتخاب کن.",
    suggestion1: "یک موضوع پیچیده را ساده توضیح بده", suggestion2: "این متن را خلاصه کن", suggestion3: "برای یادگیری یک مهارت برنامه‌ریزی کن",
    modelReady: "مدل متصل", modelConfigured: "اتصال تنظیم شده", modelUnconfigured: "آماده اتصال", thinking: "در حال دریافت پاسخ…",
    connectionNeeded: "برای دریافت پاسخ، ابتدا API مدل را در تنظیمات اتصال وارد کنید.",
    invalidEndpoint: "نشانی API معتبر نیست. از HTTPS یا نشانی localhost استفاده کنید.",
    networkError: "اتصال برقرار نشد؛ نشانی سرویس، دسترسی شبکه و تنظیم CORS را بررسی کنید.",
    missingModel: "نام مدل را وارد کنید.", requestFailed: "پاسخی از سرویس دریافت نشد.",
    connectionSaved: "تنظیمات اتصال ذخیره شد.", connectionCleared: "تنظیمات اتصال پاک شد.",
    connectionTestOk: "اتصال موفق بود.", connectionTestFailed: "بررسی اتصال ناموفق بود.",
    deletedChat: "گفت‌وگو حذف شد.", emptyChat: "گفت‌وگوی جدید", copy: "کپی", copied: "کپی شد",
    fileUnsupported: "فقط فایل‌های متنی TXT، MD، CSV و JSON پشتیبانی می‌شوند.",
    fileTooLarge: "حجم فایل باید کمتر از ۱۰۰ کیلوبایت باشد.", fileAdded: "متن فایل به پیام اضافه شد.",
    fileReadFailed: "خواندن فایل ممکن نشد.", emptyInput: "ابتدا پیام خود را بنویسید.",
    untitled: "گفت‌وگوی جدید", requestErrorTitle: "مشکل در ارتباط با مدل",
    language: "فا", user: "شما", assistantRole: "MINAB", lightTheme: "پوسته روشن", darkTheme: "پوسته تیره",
    clearHistory: "حذف همه گفت‌وگوها", historyCleared: "تاریخچه گفت‌وگوها حذف شد.",
  },
  en: {
    newChat: "New chat", recent: "Recent chats", privacyTitle: "Privacy comes first",
    privacyCopy: "Conversations stay in this browser.", settings: "Connection settings",
    developerCredit: "Built by the Shahid Mostafa Alikhani Programming Community",
    notConfigured: "No model configured", assistant: "MINAB Assistant", offlineReady: "Ready to connect",
    privateSession: "Local history", enterToSend: "Press Enter to send",
    disclaimer: "MINAB BOT can make mistakes. Check important answers.", connection: "CONNECTION",
    connectionSettings: "AI connection settings",
    settingsIntro: "Connect an OpenAI-compatible API to get real responses. Connection details stay in this browser.",
    endpoint: "API endpoint", endpointHint: "Full chat completions URL, for example your own local service.",
    modelName: "Model name", apiKey: "API key (optional)", keyWarning: "The key is stored in this browser only. For public use, put your connection behind your own secure server.",
    clearConnection: "Clear connection", testConnection: "Test connection", saveSettings: "Save settings",
    greeting: "AI, tailored to you.",
    welcomeCopy: "I'm MINAB, an interface for chatting with the model you choose. Messages are sent to that service when you submit them. Configure your connection or pick a suggestion to get started.",
    suggestion1: "Explain a complex topic simply", suggestion2: "Summarize this text", suggestion3: "Plan how to learn a new skill",
    modelReady: "Model connected", modelConfigured: "Configured, not yet verified", modelUnconfigured: "Ready to connect", thinking: "Waiting for a response…",
    connectionNeeded: "Connect a model API in settings before sending a message.",
    invalidEndpoint: "Enter a valid API URL. Use HTTPS or a localhost URL.",
    networkError: "Could not connect. Check the service URL, network access, and CORS settings.",
    missingModel: "Enter a model name.", requestFailed: "The service did not return a response.",
    connectionSaved: "Connection settings saved.", connectionCleared: "Connection settings cleared.",
    connectionTestOk: "Connection successful.", connectionTestFailed: "Connection test failed.",
    deletedChat: "Conversation deleted.", emptyChat: "New chat", copy: "Copy", copied: "Copied",
    fileUnsupported: "Only TXT, MD, CSV, and JSON text files are supported.",
    fileTooLarge: "The file must be smaller than 100 KB.", fileAdded: "File text added to your message.",
    fileReadFailed: "Could not read the file.", emptyInput: "Write a message first.",
    untitled: "New chat", requestErrorTitle: "Could not reach the model",
    language: "EN", user: "You", assistantRole: "MINAB", lightTheme: "Light theme", darkTheme: "Dark theme",
    clearHistory: "Clear all chats", historyCleared: "Conversation history cleared.",
  },
};

const $ = (selector) => document.querySelector(selector);
const conversation = $("#conversation");
const chatScroll = $("#chatScroll");
const messageInput = $("#messageInput");
const settingsDialog = $("#settingsDialog");
let locale = localStorage.getItem("minab-bot-locale") || "fa";
let activeChatId = null;
let chats = loadJson(STORAGE_KEY, []);
let settings = loadJson(SETTINGS_KEY, { endpoint: "", model: "", apiKey: "" });
let busy = false;
let verifiedSettings = "";

function loadJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function t(key) {
  return translations[locale][key] || key;
}

function settingsFingerprint(value = settings) {
  return JSON.stringify(value);
}

function isConnectionVerified() {
  return Boolean(settings.endpoint && settings.model && verifiedSettings === settingsFingerprint());
}

function saveChats() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
}

function currentChat() {
  return chats.find((chat) => chat.id === activeChatId);
}

function createChat() {
  const chat = { id: crypto.randomUUID(), title: t("untitled"), updatedAt: Date.now(), messages: [] };
  chats.unshift(chat);
  activeChatId = chat.id;
  saveChats();
  render();
  messageInput.focus();
}

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function renderSidebar() {
  const list = $("#conversationList");
  list.replaceChildren();
  chats.forEach((chat) => {
    const row = document.createElement("div");
    row.className = `conversation-row${chat.id === activeChatId ? " active" : ""}`;
    const select = document.createElement("button");
    select.className = "conversation-select";
    select.type = "button";
    select.innerHTML = `<svg viewBox="0 0 24 24"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></svg><span>${escapeText(chat.title)}</span>`;
    select.addEventListener("click", () => {
      activeChatId = chat.id;
      render();
      closeSidebar();
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-chat";
    remove.title = locale === "fa" ? "حذف گفت‌وگو" : "Delete conversation";
    remove.setAttribute("aria-label", remove.title);
    remove.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"/></svg>`;
    remove.addEventListener("click", () => {
      chats = chats.filter((item) => item.id !== chat.id);
      if (activeChatId === chat.id) activeChatId = null;
      saveChats();
      render();
      showToast(t("deletedChat"));
    });
    row.append(select, remove);
    list.append(row);
  });
}

function renderWelcome() {
  conversation.className = "conversation welcome";
  conversation.innerHTML = `
    <div class="welcome-content">
      <div class="welcome-symbol"><div class="welcome-ring ring-one"></div><div class="welcome-ring ring-two"></div><span class="welcome-core"><svg viewBox="0 0 42 42" fill="none"><path d="m11 28 10-17 10 17M15 22h12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21" cy="21" r="2.5" fill="currentColor"/></svg></span><i class="spark spark-a"></i><i class="spark spark-b"></i><i class="spark spark-c"></i></div>
      <span class="welcome-kicker"><span></span> ${locale === "fa" ? "هوشمندانه‌تر فکر کن" : "THINK A LITTLE FURTHER"}</span>
      <h1>${t("greeting")}</h1>
      <p class="welcome-copy">${t("welcomeCopy")}</p>
      <div class="suggestion-grid">
        ${["suggestion1", "suggestion2", "suggestion3"].map((key, index) => `<button class="suggestion-card" type="button" data-prompt="${escapeText(t(key))}"><span class="suggestion-icon icon-${index}">${suggestionIcon(index)}</span><span>${t(key)}</span><svg class="suggestion-arrow" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></button>`).join("")}
      </div>
      <button class="configure-link" type="button" id="welcomeSettings"><span class="configure-dot"></span>${settings.endpoint && settings.model ? (isConnectionVerified() ? t("modelReady") : t("modelConfigured")) : t("connectionNeeded")}<svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></button>
    </div>`;
  conversation.querySelectorAll(".suggestion-card").forEach((button) => {
    button.addEventListener("click", () => {
      messageInput.value = button.dataset.prompt;
      resizeInput();
      messageInput.focus();
    });
  });
  $("#welcomeSettings").addEventListener("click", openSettings);
}

function suggestionIcon(index) {
  const icons = [
    '<svg viewBox="0 0 24 24"><path d="M12 3 4 14h7l-1 7 10-12h-7l1-6Z"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  ];
  return icons[index];
}

function renderMessage(message) {
  const item = document.createElement("article");
  item.className = `message ${message.role === "user" ? "user-message" : "assistant-message"}${message.error ? " error-message" : ""}`;
  const avatar = message.role === "user"
    ? `<span class="avatar user-avatar">${locale === "fa" ? "م" : "Y"}</span>`
    : `<span class="avatar ai-avatar"><svg viewBox="0 0 24 24"><path d="m5 17 7-12 7 12M8 12h8" /></svg></span>`;
  item.innerHTML = `<div class="message-avatar">${avatar}</div><div class="message-body"><div class="message-meta"><strong>${message.role === "user" ? t("user") : message.error ? t("requestErrorTitle") : t("assistantRole")}</strong><span>${formatTime(message.createdAt)}</span></div><div class="message-text"></div>${message.role === "assistant" && !message.error ? `<button class="copy-button" type="button"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>${t("copy")}</button>` : ""}</div>`;
  item.querySelector(".message-text").textContent = message.content;
  const copy = item.querySelector(".copy-button");
  if (copy) copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      showToast(t("copied"));
    } catch {
      showToast(locale === "fa" ? "کپی در این مرورگر در دسترس نیست." : "Clipboard access is unavailable.");
    }
  });
  conversation.append(item);
}

function formatTime(timestamp) {
  if (!timestamp) return "";
  return new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en", { hour: "2-digit", minute: "2-digit" }).format(new Date(timestamp));
}

function render() {
  renderSidebar();
  const chat = currentChat();
  if (!chat || chat.messages.length === 0) {
    renderWelcome();
  } else {
    conversation.className = "conversation";
    conversation.replaceChildren();
    chat.messages.forEach(renderMessage);
    if (busy) {
      const loading = document.createElement("div");
      loading.className = "typing-indicator";
      loading.innerHTML = `<span class="avatar ai-avatar"><svg viewBox="0 0 24 24"><path d="m5 17 7-12 7 12M8 12h8" /></svg></span><span>${t("thinking")}</span><i></i><i></i><i></i>`;
      conversation.append(loading);
    }
  }
  $("#activeModel").textContent = settings.model || t("assistant");
  $("#connectionSummary").textContent = settings.model || t("notConfigured");
  $("#modelState").innerHTML = `<i class="status-dot${isConnectionVerified() ? " connected" : ""}"></i><span>${settings.endpoint && settings.model ? (isConnectionVerified() ? t("modelReady") : t("modelConfigured")) : t("offlineReady")}</span>`;
  $("#messageInput").placeholder = locale === "fa" ? "هر چیزی که در ذهنته بپرس..." : "Ask anything on your mind...";
  $("#messageInput").setAttribute("aria-label", locale === "fa" ? "پیام شما" : "Your message");
  $("#toggleLanguage").textContent = t("language");
  $("#toggleLanguage").title = locale === "fa" ? "Switch language" : "تغییر زبان";
  $("#toggleTheme").title = document.body.classList.contains("light-theme") ? t("darkTheme") : t("lightTheme");
  chatScroll.scrollTop = chatScroll.scrollHeight;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("visible"), 3200);
}

function endpointIsSafe(value) {
  try {
    const url = new URL(value);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    return (url.protocol === "https:" || (url.protocol === "http:" && local))
      && !url.username && !url.password;
  } catch {
    return false;
  }
}

function openSettings() {
  $("#endpointInput").value = settings.endpoint || "";
  $("#modelInput").value = settings.model || "";
  $("#apiKeyInput").value = settings.apiKey || "";
  $("#settingsStatus").textContent = "";
  settingsDialog.showModal();
}

function getSettingsForm() {
  return {
    endpoint: $("#endpointInput").value.trim(),
    model: $("#modelInput").value.trim(),
    apiKey: $("#apiKeyInput").value.trim(),
  };
}

async function requestCompletion(messages, configuration = settings) {
  if (!configuration.endpoint || !configuration.model) throw new Error(t("connectionNeeded"));
  if (!endpointIsSafe(configuration.endpoint)) throw new Error(t("invalidEndpoint"));
  const headers = { "Content-Type": "application/json" };
  if (configuration.apiKey) headers.Authorization = `Bearer ${configuration.apiKey}`;
  let response;
  try {
    response = await fetch(configuration.endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify({ model: configuration.model, messages, stream: false }),
    });
  } catch {
    throw new Error(t("networkError"));
  }
  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(detail.slice(0, 240) || `${t("requestFailed")} (${response.status})`);
  }
  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) throw new Error(t("requestFailed"));
  return content.trim();
}

async function sendMessage(text = messageInput.value) {
  const content = text.trim();
  if (!content || busy) {
    if (!content) showToast(t("emptyInput"));
    return;
  }
  if (!settings.endpoint || !settings.model) {
    openSettings();
    showToast(t("connectionNeeded"));
    return;
  }
  if (!currentChat()) createChat();
  const chat = currentChat();
  const message = { role: "user", content, createdAt: Date.now() };
  chat.messages.push(message);
  chat.updatedAt = Date.now();
  if (chat.title === t("untitled") || chat.title === "گفت‌وگوی جدید" || chat.title === "New chat") {
    chat.title = content.slice(0, 34) + (content.length > 34 ? "…" : "");
  }
  messageInput.value = "";
  resizeInput();
  busy = true;
  saveChats();
  render();
  try {
    const history = chat.messages
      .filter((item) => !item.error)
      .map(({ role, content: textContent }) => ({ role, content: textContent }));
    const answer = await requestCompletion(history);
    verifiedSettings = settingsFingerprint();
    chat.messages.push({ role: "assistant", content: answer, createdAt: Date.now() });
  } catch (error) {
    chat.messages.push({ role: "assistant", content: error.message || t("requestFailed"), error: true, createdAt: Date.now() });
  } finally {
    busy = false;
    chat.updatedAt = Date.now();
    saveChats();
    render();
  }
}

function resizeInput() {
  messageInput.style.height = "auto";
  messageInput.style.height = `${Math.min(messageInput.scrollHeight, 180)}px`;
}

function closeSidebar() {
  $("#sidebar").classList.remove("open");
  $("#sidebarBackdrop").classList.remove("visible");
}

function applyLocale() {
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[locale][key]) element.textContent = translations[locale][key];
  });
  render();
}

$("#newChat").addEventListener("click", createChat);
$("#openSettings").addEventListener("click", openSettings);
$("#closeSettings").addEventListener("click", () => settingsDialog.close());
$("#settingsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const next = getSettingsForm();
  if (!next.endpoint || !endpointIsSafe(next.endpoint)) {
    $("#settingsStatus").textContent = t("invalidEndpoint");
    return;
  }
  if (!next.model) {
    $("#settingsStatus").textContent = t("missingModel");
    return;
  }
  settings = next;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  settingsDialog.close();
  render();
  showToast(t("connectionSaved"));
});
$("#clearSettings").addEventListener("click", () => {
  settings = { endpoint: "", model: "", apiKey: "" };
  verifiedSettings = "";
  localStorage.removeItem(SETTINGS_KEY);
  settingsDialog.close();
  render();
  showToast(t("connectionCleared"));
});
$("#clearHistory").addEventListener("click", () => {
  if (!window.confirm(`${t("clearHistory")}?`)) return;
  chats = [];
  activeChatId = null;
  saveChats();
  render();
  showToast(t("historyCleared"));
});
$("#testConnection").addEventListener("click", async () => {
  const candidate = getSettingsForm();
  const status = $("#settingsStatus");
  if (!candidate.model) {
    status.textContent = t("missingModel");
    return;
  }
  if (!candidate.endpoint || !endpointIsSafe(candidate.endpoint)) {
    status.textContent = t("invalidEndpoint");
    return;
  }
  status.textContent = t("thinking");
  try {
    await requestCompletion([{ role: "user", content: "Reply with OK." }], candidate);
    verifiedSettings = settingsFingerprint(candidate);
    render();
    status.textContent = t("connectionTestOk");
  } catch (error) {
    status.textContent = `${t("connectionTestFailed")} ${error.message}`;
  }
});
$("#chatForm").addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage();
});
messageInput.addEventListener("input", resizeInput);
messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});
$("#toggleTheme").addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  localStorage.setItem("minab-bot-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
  render();
});
$("#toggleLanguage").addEventListener("click", () => {
  locale = locale === "fa" ? "en" : "fa";
  localStorage.setItem("minab-bot-locale", locale);
  applyLocale();
});
$("#openSidebar").addEventListener("click", () => {
  $("#sidebar").classList.add("open");
  $("#sidebarBackdrop").classList.add("visible");
});
$("#closeSidebar").addEventListener("click", closeSidebar);
$("#sidebarBackdrop").addEventListener("click", closeSidebar);
$("#attachButton").addEventListener("click", () => $("#fileInput").click());
$("#fileInput").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;
  if (!/\.(txt|md|csv|json)$/i.test(file.name)) return showToast(t("fileUnsupported"));
  if (file.size > 100 * 1024) return showToast(t("fileTooLarge"));
  try {
    const content = await file.text();
    messageInput.value = `${messageInput.value}${messageInput.value ? "\n\n" : ""}[${file.name}]\n${content}`;
    resizeInput();
    messageInput.focus();
    showToast(t("fileAdded"));
  } catch {
    showToast(t("fileReadFailed"));
  }
});
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    createChat();
  }
  if (event.key === "Escape") closeSidebar();
});

const savedTheme = localStorage.getItem("minab-bot-theme");
if (savedTheme === "light") document.body.classList.add("light-theme");
applyLocale();
