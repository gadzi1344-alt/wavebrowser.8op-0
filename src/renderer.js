const $ = (id) => document.getElementById(id);
const browser = $("browser");
const home = $("home");
const address = $("address");
const status = $("status");

function normalizeAddress(value) {
  const text = value.trim();
  if (!text) return "";
  if (/^(https?:\/\/|about:)/i.test(text)) return text;
  if (/^(localhost|[\w-]+\.[a-z]{2,})(:\d+)?([/?#].*)?$/i.test(text)) return `https://${text}`;
  return `https://www.google.com/search?q=${encodeURIComponent(text)}`;
}

function navigate(value) {
  const target = normalizeAddress(value);
  if (!target) return;
  address.value = target;
  home.style.display = "none";
  browser.classList.add("visible");
  browser.src = target;
  status.textContent = "Загрузка…";
}

$("addressForm").addEventListener("submit", (event) => {
  event.preventDefault();
  navigate(address.value);
});
$("homeSearch").addEventListener("submit", (event) => {
  event.preventDefault();
  navigate($("homeQuery").value);
});
document.querySelectorAll(".quick-link").forEach((button) => {
  button.addEventListener("click", () => navigate(button.dataset.url));
});
$("backBtn").addEventListener("click", () => {
  if (browser.canGoBack()) browser.goBack();
});
$("forwardBtn").addEventListener("click", () => {
  if (browser.canGoForward()) browser.goForward();
});
$("reloadBtn").addEventListener("click", () => {
  if (browser.getURL() && browser.getURL() !== "about:blank") browser.reload();
});
$("bookmarkBtn").addEventListener("click", () => {
  const current = browser.getURL();
  if (current && current !== "about:blank") {
    status.textContent = `Закладка: ${current}`;
  } else {
    status.textContent = "Откройте страницу, чтобы добавить её в закладки";
  }
});
$("menuBtn").addEventListener("click", () => {
  status.textContent = "Меню WAVE — скоро появится";
});
$("minBtn").addEventListener("click", () => window.close());
$("closeBtn").addEventListener("click", () => window.close());

browser.addEventListener("did-start-loading", () => status.textContent = "Загрузка страницы…");
browser.addEventListener("did-stop-loading", () => {
  status.textContent = "Готово";
  if (browser.getURL() && browser.getURL() !== "about:blank") address.value = browser.getURL();
});
browser.addEventListener("did-navigate", (event) => address.value = event.url);
browser.addEventListener("page-title-updated", (event) => {
  $("homeTab").textContent = event.title || "Новая вкладка";
});
browser.addEventListener("new-window", (event) => {
  navigate(event.url);
});
