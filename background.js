const FONT_CACHE_NAME = "pw-fonts-v22";
const UPDATE_CACHE_KEY = "pw_github_update_v22";
const UPDATE_TTL_MS = 12 * 60 * 60 * 1000;
const GITHUB_RELEASES_API = "https://api.github.com/repos/paradox-labs-dev/PersiaWeb/releases/latest";

const FONT_CSS_SOURCES = {
  vazirmatn: [
    "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;700&display=swap",
    "https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css"
  ],
  estedad: [
    "https://fonts.googleapis.com/css2?family=Estedad:wght@400;500;700&display=swap"
  ],
  iranyekan: [
    "https://cdn.jsdelivr.net/gh/AmirAbbasVafaee/persian-fonts-cdn@main/css/iran-yekan.css",
    "https://raw.githubusercontent.com/AmirAbbasVafaee/persian-fonts-cdn/main/css/iran-yekan.css"
  ]
};

const memFontFaces = new Map();

async function fetchWithTimeout(url, timeoutMs = 7000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res;
  } finally {
    clearTimeout(timer);
  }
}

function isNewerVersion(latest, current) {
  const parse = (v) => String(v || "0").replace(/^v/i, "").split(".").map((n) => parseInt(n, 10) || 0);
  const a = parse(latest), b = parse(current);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] || 0) > (b[i] || 0)) return true;
    if ((a[i] || 0) < (b[i] || 0)) return false;
  }
  return false;
}

async function checkGithubUpdate(force = false) {
  const current = chrome.runtime.getManifest().version;
  const stored = await chrome.storage.local.get(UPDATE_CACHE_KEY);
  const cached = stored[UPDATE_CACHE_KEY];

  if (!force && cached && Date.now() - cached.checkedAt < UPDATE_TTL_MS) {
    return { ...cached, hasUpdate: isNewerVersion(cached.latestVersion, current) };
  }

  try {
    const res = await fetchWithTimeout(GITHUB_RELEASES_API, 5000);
    const json = await res.json();
    const latestVersion = (json?.tag_name || "").replace(/^v/i, "").trim();
    const releaseUrl = json?.html_url || "https://github.com/paradox-labs-dev/PersiaWeb/releases/latest";
    const data = {
      latestVersion,
      releaseUrl,
      checkedAt: Date.now(),
      hasUpdate: Boolean(latestVersion && isNewerVersion(latestVersion, current))
    };
    await chrome.storage.local.set({ [UPDATE_CACHE_KEY]: data });
    return data;
  } catch {
    return cached
      ? { ...cached, hasUpdate: isNewerVersion(cached.latestVersion, current) }
      : { hasUpdate: false, latestVersion: current, releaseUrl: "https://github.com/paradox-labs-dev/PersiaWeb/releases" };
  }
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunk = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function parseFontFacesFromCSS(cssText, baseUrl) {
  const blocks = cssText.match(/@font-face\s*\{[^}]+\}/gi) || [];
  const persianFirst = [];
  const latinOthers = [];

  for (const block of blocks) {
    const urlMatch = block.match(/url\(\s*['"]?([^'")]+?\.woff2[^'")\s]*)['"]?\s*\)/i);
    if (!urlMatch) continue;
    let absUrl;
    try { absUrl = new URL(urlMatch[1], baseUrl).href; } catch { continue; }

    const weightMatch = block.match(/font-weight\s*:\s*([^;}\n]+)/i);
    const rangeMatch = block.match(/unicode-range\s*:\s*([^;}\n]+)/i);
    const styleMatch = block.match(/font-style\s*:\s*([^;}\n]+)/i);

    const weightRaw = (weightMatch?.[1] || "400").trim();
    const style = (styleMatch?.[1] || "normal").trim();
    if (style !== "normal") continue;

    const isVar = /\d+\s+\d+/.test(weightRaw);
    if (!isVar && !/^(normal|400|500|700|bold)$/i.test(weightRaw)) continue;

    const unicodeRange = rangeMatch ? rangeMatch[1].trim() : undefined;
    const item = {
      url: absUrl,
      weight: weightRaw === "normal" ? "400" : weightRaw === "bold" ? "700" : weightRaw,
      unicodeRange
    };

    if (!unicodeRange || /06[0-9a-f]{2}|fb50|fe70/i.test(unicodeRange)) {
      persianFirst.push(item);
    } else if (/0000-00ff/i.test(unicodeRange)) {
      latinOthers.push(item);
    }
  }

  return [...persianFirst, ...latinOthers];
}

async function fetchCachedBytes(cache, url) {
  let res = await cache.match(url);
  if (!res) {
    res = await fetchWithTimeout(url, 8000);
    await cache.put(url, res.clone());
  }
  return await res.arrayBuffer();
}

async function getFontFaces(fontKey) {
  if (memFontFaces.has(fontKey)) return memFontFaces.get(fontKey);
  const cssUrls = FONT_CSS_SOURCES[fontKey];
  if (!cssUrls) return [];
  const cache = await caches.open(FONT_CACHE_NAME);

  for (const cssUrl of cssUrls) {
    try {
      let cssRes = await cache.match(cssUrl);
      if (!cssRes) {
        cssRes = await fetchWithTimeout(cssUrl, 7000);
        await cache.put(cssUrl, cssRes.clone());
      }
      const cssText = await cssRes.text();
      const entries = parseFontFacesFromCSS(cssText, cssUrl);
      if (!entries.length) continue;

      const settled = await Promise.allSettled(
        entries.slice(0, 6).map(async (item) => {
          const buf = await fetchCachedBytes(cache, item.url);
          if (!buf || buf.byteLength < 500) throw new Error("small");
          return {
            weight: item.weight,
            unicodeRange: item.unicodeRange,
            base64: arrayBufferToBase64(buf)
          };
        })
      );

      const faces = settled.filter((s) => s.status === "fulfilled").map((s) => s.value);
      if (faces.length > 0) {
        memFontFaces.set(fontKey, faces);
        return faces;
      }
    } catch {
      // منبع بعدی
    }
  }
  return [];
}

async function sendToTabSafe(tabId, payload) {
  try {
    return await chrome.tabs.sendMessage(tabId, payload);
  } catch {
    try {
      await chrome.scripting.insertCSS({ target: { tabId }, files: ["content.css"] });
      await chrome.scripting.executeScript({ target: { tabId }, files: ["content.js"] });
      return await chrome.tabs.sendMessage(tabId, payload);
    } catch {
      return null;
    }
  }
}

function setupContextMenus() {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: "pw-root", title: "پرشیا وب", contexts: ["page", "selection", "editable"] });
    chrome.contextMenus.create({ id: "pw-rtl", parentId: "pw-root", title: "راست‌چین این بخش", contexts: ["page", "selection", "editable"] });
    chrome.contextMenus.create({ id: "pw-zoom", parentId: "pw-root", title: "زوم تمام‌صفحه روی این متن (Alt+Q)", contexts: ["page", "selection"] });
    chrome.contextMenus.create({ id: "pw-palette", parentId: "pw-root", title: "پالت دستورات سریع (Alt+K)", contexts: ["page", "selection"] });
    chrome.contextMenus.create({ id: "pw-keyfix", parentId: "pw-root", title: "اصلاح کیبورد اشتباه (EN ↔ فارسی)", contexts: ["selection", "editable"] });
    chrome.contextMenus.create({ id: "pw-sniper", parentId: "pw-root", title: "نشانه‌گر دستی (کلیک روی بلاک)", contexts: ["page", "selection"] });
    chrome.contextMenus.create({ id: "pw-blur", parentId: "pw-root", title: "حالت حریم خصوصی (Alt+B)", contexts: ["page", "selection"] });
  });
}

chrome.runtime.onInstalled.addListener(setupContextMenus);
chrome.runtime.onStartup.addListener(setupContextMenus);

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (!tab?.id || !tab.url || !/^https?:\/\//i.test(tab.url)) return;
  if (info.menuItemId === "pw-rtl") await sendToTabSafe(tab.id, { type: "CONTEXT_RTL_SELECTION" });
  else if (info.menuItemId === "pw-zoom") await sendToTabSafe(tab.id, { type: "COMMAND", command: "zoom-block" });
  else if (info.menuItemId === "pw-palette") await sendToTabSafe(tab.id, { type: "COMMAND", command: "open-palette" });
  else if (info.menuItemId === "pw-keyfix") await sendToTabSafe(tab.id, { type: "CONTEXT_FIX_KEYBOARD", text: info.selectionText || "" });
  else if (info.menuItemId === "pw-sniper") await sendToTabSafe(tab.id, { type: "COMMAND", command: "toggle-sniper" });
  else if (info.menuItemId === "pw-blur") await sendToTabSafe(tab.id, { type: "COMMAND", command: "toggle-blur" });
});

chrome.commands.onCommand.addListener(async (command) => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url || !/^https?:\/\//i.test(tab.url)) return;
  await sendToTabSafe(tab.id, { type: "COMMAND", command });
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type === "GET_FONT_FACES") {
    getFontFaces(message.fontKey)
      .then((faces) => sendResponse({ ok: faces.length > 0, faces }))
      .catch(() => sendResponse({ ok: false, faces: [] }));
    return true;
  }
  if (message?.type === "GET_UPDATE_STATUS") {
    checkGithubUpdate(Boolean(message.force))
      .then((data) => sendResponse({ ok: true, data }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  }
  if (message?.type === "OPEN_HELP") {
    chrome.tabs.create({ url: chrome.runtime.getURL("help.html") });
    sendResponse({ ok: true });
  }
});
