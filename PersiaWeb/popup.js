const ui = {
  root: document.documentElement,
  liveDot: document.getElementById("live-dot"),
  aiPill: document.getElementById("ai-pill"),
  themeName: document.getElementById("theme-name"),
  sniperBtn: document.getElementById("sniper-btn"),
  zenBtn: document.getElementById("zen-btn"),
  blurBtn: document.getElementById("blur-btn"),
  settingsBtn: document.getElementById("settings-btn"),
  drawer: document.getElementById("drawer"),

  toggleBtn: document.getElementById("toggle-rtl-btn"),
  toggleText: document.getElementById("toggle-rtl-text"),
  pageWarning: document.getElementById("page-warning"),

  fontBtns: document.querySelectorAll(".font-btn"),
  modeBtns: document.querySelectorAll(".seg-btn"),
  speedBtns: document.querySelectorAll(".spd-btn"),
  themeOrbs: document.querySelectorAll(".t-orb"),

  fsSlider: document.getElementById("fs-slider"),
  fsLabel: document.getElementById("fs-label"),
  lhSlider: document.getElementById("lh-slider"),
  lhLabel: document.getElementById("lh-label"),
  resetSlidersBtn: document.getElementById("reset-sliders-btn"),

  codeToggle: document.getElementById("code-toggle"),
  rulerToggle: document.getElementById("ruler-toggle"),
  partoToggle: document.getElementById("parto-toggle"),
  keySuggestToggle: document.getElementById("keysuggest-toggle"),
  bubbleToggle: document.getElementById("bubble-toggle"),
  jalaliToggle: document.getElementById("jalali-toggle"),
  unitHoverToggle: document.getElementById("unit-hover-toggle"),
  barToggle: document.getElementById("bar-toggle"),
  warmToggle: document.getElementById("warm-toggle"),
  composerToggle: document.getElementById("composer-toggle"),
  aiToggle: document.getElementById("ai-toggle"),
  arabicToggle: document.getElementById("arabic-toggle"),
  digitsToggle: document.getElementById("digits-toggle"),
  profileToggle: document.getElementById("profile-toggle")
};

let currentTab = null;
let currentHost = null;
let sniperActive = false;
const popupLoadedFonts = new Set();

const THEME_LABELS = {
  "persian-night": "تم شب پارسی",
  "turquoise-silk": "تم فیروزه نیشابور",
  "crimson-dusk": "تم شفق اناری",
  "royal-lapis": "تم لاجورد اصفهان",
  "saffron-paper": "تم کاغذ زعفرانی"
};

const FONT_META = {
  vazirmatn: { family: "Vazirmatn", label: "وزیرمتن" },
  estedad:   { family: "Estedad",   label: "استعداد" },
  iranyekan: { family: "IRANYekan", label: "ایران یکان" }
};

const config = {
  enabled: false,
  fontFamily: "vazirmatn",
  mode: "smart",
  partoAnim: true,
  animSpeed: "normal",
  theme: "persian-night",
  codeCollapse: true,
  readingRuler: false,
  readingBar: false,
  warmPaper: false,
  zenMode: false,
  privacyBlur: false,
  keySuggest: true,
  smartBubble: true,
  jalaliHover: true,
  unitHover: true,
  smartComposer: true,
  aiBoost: true,
  fontScale: 100,
  lineHeight: 0,
  polishArabic: false,
  polishDigits: false,
  siteProfile: false
};

const toFaNum = (n) => new Intl.NumberFormat("fa-IR").format(n);

function migrateTheme(t) {
  if (THEME_LABELS[t]) return t;
  if (t === "light") return "turquoise-silk";
  return "persian-night";
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function loadPopupFont(fontKey = "vazirmatn") {
  const meta = FONT_META[fontKey] || FONT_META.vazirmatn;
  ui.root.style.setProperty("--ui-font", `"${meta.family}", "Vazirmatn", "Segoe UI", Tahoma, sans-serif`);
  if (popupLoadedFonts.has(fontKey)) return;
  popupLoadedFonts.add(fontKey);

  chrome.runtime.sendMessage({ type: "GET_FONT_FACES", fontKey }, async (resp) => {
    if (chrome.runtime.lastError || !resp?.ok || !Array.isArray(resp.faces)) return;
    await Promise.allSettled(
      resp.faces.map(async (f) => {
        const desc = { weight: f.weight || "400", style: "normal", display: "swap" };
        if (f.unicodeRange) desc.unicodeRange = f.unicodeRange;
        const face = new FontFace(meta.family, base64ToBytes(f.base64), desc);
        await face.load();
        document.fonts.add(face);
      })
    );
  });
}

function isSupportedTab(tab) {
  return Boolean(tab?.id && tab.url && /^https?:\/\//i.test(tab.url));
}

async function sendToTab(payload) {
  if (!isSupportedTab(currentTab)) {
    ui.pageWarning.textContent = "روی صفحات سیستمی مرورگر قابل اجرا نیست.";
    ui.pageWarning.classList.remove("hidden");
    return null;
  }
  ui.pageWarning.classList.add("hidden");
  try {
    return await chrome.tabs.sendMessage(currentTab.id, payload);
  } catch {
    try {
      await chrome.scripting.insertCSS({ target: { tabId: currentTab.id }, files: ["content.css"] });
      await chrome.scripting.executeScript({ target: { tabId: currentTab.id }, files: ["content.js"] });
      return await chrome.tabs.sendMessage(currentTab.id, payload);
    } catch {
      ui.pageWarning.textContent = "امکان اجرا روی این صفحه وجود ندارد.";
      ui.pageWarning.classList.remove("hidden");
      return null;
    }
  }
}

function syncUI() {
  config.theme = migrateTheme(config.theme);
  ui.root.dataset.theme = config.theme;
  ui.themeName.textContent = THEME_LABELS[config.theme] || "پرشیا وب";

  ui.liveDot.classList.toggle("on", config.enabled);
  ui.toggleBtn.classList.toggle("active", config.enabled);
  const fLabel = FONT_META[config.fontFamily]?.label || "وزیرمتن";
  ui.toggleText.textContent = config.enabled ? "فعال (کلیک برای بازگشت)" : `راست‌چین + ${fLabel}`;

  ui.sniperBtn.classList.toggle("active", sniperActive);
  ui.zenBtn.classList.toggle("active", config.zenMode);
  ui.blurBtn.classList.toggle("active", config.privacyBlur);

  ui.themeOrbs.forEach((o) => o.classList.toggle("active", o.dataset.theme === config.theme));
  ui.fontBtns.forEach((b) => b.classList.toggle("active", b.dataset.font === config.fontFamily));
  ui.modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === config.mode));
  ui.speedBtns.forEach((s) => s.classList.toggle("active", s.dataset.speed === config.animSpeed));

  ui.fsSlider.value = String(config.fontScale);
  ui.fsLabel.textContent = `${toFaNum(config.fontScale)}٪`;
  ui.lhSlider.value = String(config.lineHeight);
  ui.lhLabel.textContent = config.lineHeight > 0
    ? String(config.lineHeight).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])
    : "خودکار";

  ui.codeToggle.checked = config.codeCollapse;
  ui.rulerToggle.checked = config.readingRuler;
  ui.partoToggle.checked = config.partoAnim;
  ui.keySuggestToggle.checked = config.keySuggest;
  ui.bubbleToggle.checked = config.smartBubble;
  ui.jalaliToggle.checked = config.jalaliHover;
  ui.unitHoverToggle.checked = config.unitHover;
  ui.barToggle.checked = config.readingBar;
  ui.warmToggle.checked = config.warmPaper;
  ui.composerToggle.checked = config.smartComposer;
  ui.aiToggle.checked = config.aiBoost;
  ui.arabicToggle.checked = config.polishArabic;
  ui.digitsToggle.checked = config.polishDigits;
  ui.profileToggle.checked = config.siteProfile;
}

async function savePreferences() {
  const payload = {
    pw_fontFamily: config.fontFamily,
    pw_mode: config.mode,
    pw_partoAnim: config.partoAnim,
    pw_animSpeed: config.animSpeed,
    pw_theme: config.theme,
    pw_codeCollapse: config.codeCollapse,
    pw_readingRuler: config.readingRuler,
    pw_readingBar: config.readingBar,
    pw_warmPaper: config.warmPaper,
    pw_keySuggest: config.keySuggest,
    pw_smartBubble: config.smartBubble,
    pw_jalaliHover: config.jalaliHover,
    pw_unitHover: config.unitHover,
    pw_smartComposer: config.smartComposer,
    pw_aiBoost: config.aiBoost,
    pw_fontScale: config.fontScale,
    pw_lineHeight: config.lineHeight,
    pw_polishArabic: config.polishArabic,
    pw_polishDigits: config.polishDigits
  };

  if (currentHost) {
    const stored = await chrome.storage.local.get("pw_siteProfiles");
    const profiles = stored.pw_siteProfiles || {};
    if (config.siteProfile) {
      profiles[currentHost] = {
        enabled: config.enabled,
        fontFamily: config.fontFamily,
        mode: config.mode,
        fontScale: config.fontScale,
        lineHeight: config.lineHeight,
        zenMode: config.zenMode,
        warmPaper: config.warmPaper,
        readingBar: config.readingBar,
        readingRuler: config.readingRuler,
        codeCollapse: config.codeCollapse,
        polishArabic: config.polishArabic,
        polishDigits: config.polishDigits
      };
    } else {
      delete profiles[currentHost];
    }
    payload.pw_siteProfiles = profiles;
  }

  await chrome.storage.local.set(payload);
}

async function pushConfig({ forceAnimate = false, userInitiated = false } = {}) {
  syncUI();
  await savePreferences();
  await sendToTab({ type: "APPLY_CONFIG", config, forceAnimate, userInitiated });
}

// رویدادها
ui.settingsBtn.addEventListener("click", () => {
  const open = ui.drawer.classList.toggle("hidden") === false;
  ui.settingsBtn.classList.toggle("active", open);
});

ui.themeOrbs.forEach((orb) => {
  orb.addEventListener("click", () => {
    config.theme = orb.dataset.theme;
    pushConfig();
  });
});

// دکمه واحد: راست‌چین + تغییر فونت + پرتو خودکار
ui.toggleBtn.addEventListener("click", () => {
  config.enabled = !config.enabled;
  pushConfig({ forceAnimate: config.enabled, userInitiated: true });
});

ui.sniperBtn.addEventListener("click", async () => {
  const resp = await sendToTab({ type: "TOGGLE_SNIPER" });
  if (resp?.ok) {
    sniperActive = Boolean(resp.sniperActive);
    syncUI();
    if (sniperActive) window.close();
  }
});

ui.zenBtn.addEventListener("click", () => { config.zenMode = !config.zenMode; pushConfig(); });
ui.blurBtn.addEventListener("click", () => { config.privacyBlur = !config.privacyBlur; pushConfig(); });

ui.fontBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    config.fontFamily = btn.dataset.font;
    loadPopupFont(config.fontFamily);
    if (!config.enabled) config.enabled = true;
    pushConfig({ forceAnimate: false, userInitiated: true });
  });
});

ui.modeBtns.forEach((btn) => btn.addEventListener("click", () => { config.mode = btn.dataset.mode; pushConfig({ forceAnimate: config.enabled, userInitiated: true }); }));
ui.speedBtns.forEach((btn) => btn.addEventListener("click", () => { config.animSpeed = btn.dataset.speed; pushConfig(); }));

ui.fsSlider.addEventListener("input", () => { config.fontScale = Number(ui.fsSlider.value); if (!config.enabled) config.enabled = true; pushConfig(); });
ui.lhSlider.addEventListener("input", () => { const v = Number(ui.lhSlider.value); config.lineHeight = v > 0 && v < 1.3 ? 1.4 : v; if (!config.enabled) config.enabled = true; pushConfig(); });
ui.resetSlidersBtn.addEventListener("click", () => { config.fontScale = 100; config.lineHeight = 0; pushConfig(); });

ui.codeToggle.addEventListener("change", () => { config.codeCollapse = ui.codeToggle.checked; pushConfig(); });
ui.rulerToggle.addEventListener("change", () => { config.readingRuler = ui.rulerToggle.checked; pushConfig(); });
ui.partoToggle.addEventListener("change", () => { config.partoAnim = ui.partoToggle.checked; pushConfig(); });
ui.keySuggestToggle.addEventListener("change", () => { config.keySuggest = ui.keySuggestToggle.checked; pushConfig(); });
ui.bubbleToggle.addEventListener("change", () => { config.smartBubble = ui.bubbleToggle.checked; pushConfig(); });
ui.jalaliToggle.addEventListener("change", () => { config.jalaliHover = ui.jalaliToggle.checked; pushConfig(); });
ui.unitHoverToggle.addEventListener("change", () => { config.unitHover = ui.unitHoverToggle.checked; pushConfig(); });
ui.barToggle.addEventListener("change", () => { config.readingBar = ui.barToggle.checked; pushConfig(); });
ui.warmToggle.addEventListener("change", () => { config.warmPaper = ui.warmToggle.checked; pushConfig(); });
ui.composerToggle.addEventListener("change", () => { config.smartComposer = ui.composerToggle.checked; pushConfig(); });
ui.aiToggle.addEventListener("change", () => { config.aiBoost = ui.aiToggle.checked; pushConfig(); });

ui.arabicToggle.addEventListener("change", () => { config.polishArabic = ui.arabicToggle.checked; if (config.polishArabic && !config.enabled) config.enabled = true; pushConfig(); });
ui.digitsToggle.addEventListener("change", () => { config.polishDigits = ui.digitsToggle.checked; if (config.polishDigits && !config.enabled) config.enabled = true; pushConfig(); });
ui.profileToggle.addEventListener("change", () => { config.siteProfile = ui.profileToggle.checked; if (config.siteProfile && !config.enabled) config.enabled = true; pushConfig({ forceAnimate: config.siteProfile, userInitiated: true }); });

async function init() {
  loadPopupFont("vazirmatn");

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  currentTab = tab || null;

  const saved = await chrome.storage.local.get([
    "pw_fontFamily", "pw_mode", "pw_partoAnim", "pw_animSpeed", "pw_theme",
    "pw_codeCollapse", "pw_readingRuler", "pw_readingBar", "pw_warmPaper",
    "pw_keySuggest", "pw_smartBubble", "pw_jalaliHover", "pw_unitHover",
    "pw_smartComposer", "pw_aiBoost", "pw_fontScale", "pw_lineHeight",
    "pw_polishArabic", "pw_polishDigits", "pw_siteProfiles"
  ]);

  const copyBool = (k, sk) => { if (typeof saved[sk] === "boolean") config[k] = saved[sk]; };
  copyBool("partoAnim", "pw_partoAnim");
  copyBool("codeCollapse", "pw_codeCollapse");
  copyBool("readingRuler", "pw_readingRuler");
  copyBool("readingBar", "pw_readingBar");
  copyBool("warmPaper", "pw_warmPaper");
  copyBool("keySuggest", "pw_keySuggest");
  copyBool("smartBubble", "pw_smartBubble");
  copyBool("jalaliHover", "pw_jalaliHover");
  copyBool("unitHover", "pw_unitHover");
  copyBool("smartComposer", "pw_smartComposer");
  copyBool("aiBoost", "pw_aiBoost");
  copyBool("polishArabic", "pw_polishArabic");
  copyBool("polishDigits", "pw_polishDigits");

  if (saved.pw_fontFamily) config.fontFamily = saved.pw_fontFamily;
  if (saved.pw_mode) config.mode = saved.pw_mode;
  if (saved.pw_animSpeed) config.animSpeed = saved.pw_animSpeed;
  if (saved.pw_theme) config.theme = migrateTheme(saved.pw_theme);
  if (typeof saved.pw_fontScale === "number") config.fontScale = saved.pw_fontScale;
  if (typeof saved.pw_lineHeight === "number") config.lineHeight = saved.pw_lineHeight;

  loadPopupFont(config.fontFamily);

  if (isSupportedTab(currentTab)) {
    try {
      currentHost = new URL(currentTab.url).hostname;
      const profiles = saved.pw_siteProfiles || {};
      if (profiles[currentHost]) {
        config.siteProfile = true;
        Object.assign(config, profiles[currentHost]);
      }
    } catch {
      currentHost = null;
    }

    const resp = await sendToTab({ type: "GET_STATE" });
    if (resp?.ok && resp.state) {
      Object.assign(config, resp.state);
      sniperActive = Boolean(resp.sniperActive);
      ui.aiPill.classList.toggle("hidden", !resp.isAISite);
    }
  } else {
    ui.profileToggle.disabled = true;
  }

  syncUI();
}

init();

document.getElementById("open-shortcuts-btn")?.addEventListener("click", () => {
  chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
});
