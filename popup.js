const ui = {
  root: document.documentElement,
  liveDot: document.getElementById("live-dot"),
  aiPill: document.getElementById("ai-pill"),
  updatePill: document.getElementById("update-pill"),
  themeName: document.getElementById("theme-name"),
  sniperBtn: document.getElementById("sniper-btn"),
  zenBtn: document.getElementById("zen-btn"),
  blurBtn: document.getElementById("blur-btn"),
  helpBtn: document.getElementById("help-btn"),
  settingsBtn: document.getElementById("settings-btn"),
  drawer: document.getElementById("drawer"),

  toggleBtn: document.getElementById("toggle-rtl-btn"),
  toggleText: document.getElementById("toggle-rtl-text"),
  pageWarning: document.getElementById("page-warning"),

  fontBtns: document.querySelectorAll(".font-btn"),
  animBtns: document.querySelectorAll(".anim-btn"),
  modeBtns: document.querySelectorAll(".seg-btn"),
  speedBtns: document.querySelectorAll(".spd-btn"),
  kbBtns: document.querySelectorAll(".kb-btn"),
  themeOrbs: document.querySelectorAll(".t-orb"),

  kbPe: document.getElementById("kb-pe"),
  kbYe: document.getElementById("kb-ye"),
  kbZh: document.getElementById("kb-zh"),
  kbCh: document.getElementById("kb-ch"),
  kbJe: document.getElementById("kb-je"),
  kbGa: document.getElementById("kb-ga"),
  kbExtra: document.getElementById("kb-extra"),
  kbResetBtn: document.getElementById("kb-reset-btn"),

  fsSlider: document.getElementById("fs-slider"),
  fsLabel: document.getElementById("fs-label"),
  lhSlider: document.getElementById("lh-slider"),
  lhLabel: document.getElementById("lh-label"),
  resetSiteBtn: document.getElementById("reset-site-btn"),
  resetSlidersBtn: document.getElementById("reset-sliders-btn"),
  openShortcutsBtn: document.getElementById("open-shortcuts-btn"),
  openHelpLink: document.getElementById("open-help-link"),

  rememberToggle: document.getElementById("remember-toggle"),
  faFontToggle: document.getElementById("fa-font-toggle"),
  animToggle: document.getElementById("anim-toggle"),
  tzToggle: document.getElementById("tz-toggle"),
  jalaliToggle: document.getElementById("jalali-toggle"),
  unitHoverToggle: document.getElementById("unit-hover-toggle"),
  codeToggle: document.getElementById("code-toggle"),
  rulerToggle: document.getElementById("ruler-toggle"),
  keySuggestToggle: document.getElementById("keysuggest-toggle"),
  bubbleToggle: document.getElementById("bubble-toggle"),
  barToggle: document.getElementById("bar-toggle"),
  warmToggle: document.getElementById("warm-toggle"),
  composerToggle: document.getElementById("composer-toggle"),
  aiToggle: document.getElementById("ai-toggle"),
  arabicToggle: document.getElementById("arabic-toggle"),
  digitsToggle: document.getElementById("digits-toggle")
};

let currentTab = null;
let currentHost = null;
let sniperActive = false;
let latestReleaseUrl = "https://github.com/paradox-labs-dev/PersiaWeb/releases/latest";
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

const KB_DEFAULTS = {
  "win-standard": { pe: "m", ye: "S", zh: "C", ch: "]", je: "[", ga: "'" },
  "win-legacy":   { pe: "\\", ye: "m", zh: "C", ch: "]", je: "[", ga: "'" },
  "mac-legacy":   { pe: "`", ye: ".", zh: "c", ch: "]", je: "[", ga: "'" }
};

const config = {
  enabled: false,
  fontFamily: "vazirmatn",
  persianOnlyFont: true,
  mode: "smart",
  animEnabled: true,
  animType: "parto",
  animSpeed: "normal",
  theme: "persian-night",
  kbLayout: "win-standard",
  kbCustom: {},
  autoRemember: true,
  codeCollapse: true,
  readingRuler: false,
  readingBar: false,
  warmPaper: false,
  zenMode: false,
  privacyBlur: false,
  keySuggest: true,
  smartBubble: true,
  jalaliHover: true,
  timezoneHover: true,
  unitHover: true,
  smartComposer: true,
  aiBoost: true,
  fontScale: 100,
  lineHeight: 0,
  polishArabic: false,
  polishDigits: false
};

const toFaNum = (n) => new Intl.NumberFormat("fa-IR").format(n);
const migrateTheme = (t) => (THEME_LABELS[t] ? t : t === "light" ? "turquoise-silk" : "persian-night");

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

function checkForUpdates() {
  chrome.runtime.sendMessage({ type: "GET_UPDATE_STATUS", force: false }, (resp) => {
    if (chrome.runtime.lastError || !resp?.ok || !resp.data) return;
    if (resp.data.hasUpdate) {
      latestReleaseUrl = resp.data.releaseUrl || latestReleaseUrl;
      ui.updatePill.textContent = `آپدیت v${resp.data.latestVersion} ↗`;
      ui.updatePill.classList.remove("hidden");
    }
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

function readCustomKeyboardFromUI() {
  const custom = {};
  [[ui.kbPe.value, "پ"], [ui.kbYe.value, "ئ"], [ui.kbZh.value, "ژ"], [ui.kbCh.value, "چ"], [ui.kbJe.value, "ج"], [ui.kbGa.value, "گ"]]
    .forEach(([en, fa]) => { if (en && en.length === 1) custom[en] = fa; });

  const extra = (ui.kbExtra.value || "").trim();
  if (extra) {
    extra.split(/[\s,،]+/).forEach((part) => {
      const idx = part.indexOf("=");
      if (idx > 0 && idx < part.length - 1) {
        const k = part.slice(0, idx).trim(), v = part.slice(idx + 1).trim();
        if (k.length === 1 && v.length >= 1) custom[k] = v;
      }
    });
  }
  return custom;
}

function syncKeyboardInputs() {
  const defs = KB_DEFAULTS[config.kbLayout] || KB_DEFAULTS["win-standard"];
  const findKeyFor = (fa, fb) => {
    const entry = Object.entries(config.kbCustom || {}).find(([, v]) => v === fa);
    return entry ? entry[0] : fb;
  };
  ui.kbPe.value = findKeyFor("پ", defs.pe);
  ui.kbYe.value = findKeyFor("ئ", defs.ye);
  ui.kbZh.value = findKeyFor("ژ", defs.zh);
  ui.kbCh.value = findKeyFor("چ", defs.ch);
  ui.kbJe.value = findKeyFor("ج", defs.je);
  ui.kbGa.value = findKeyFor("گ", defs.ga);

  const mainChars = new Set(["پ", "ئ", "ژ", "چ", "ج", "گ"]);
  ui.kbExtra.value = Object.entries(config.kbCustom || {})
    .filter(([, v]) => !mainChars.has(v))
    .map(([k, v]) => `${k}=${v}`)
    .join(" , ");
}

function syncUI() {
  config.theme = migrateTheme(config.theme);
  ui.root.dataset.theme = config.theme;
  ui.themeName.textContent = THEME_LABELS[config.theme] || "پرشیا وب";

  ui.liveDot.classList.toggle("on", config.enabled);
  ui.toggleBtn.classList.toggle("active", config.enabled);
  const fLabel = FONT_META[config.fontFamily]?.label || "وزیرمتن";
  ui.toggleText.textContent = config.enabled ? "فعال (ذخیره برای این سایت)" : `راست‌چین + ${fLabel}`;

  ui.sniperBtn.classList.toggle("active", sniperActive);
  ui.zenBtn.classList.toggle("active", config.zenMode);
  ui.blurBtn.classList.toggle("active", config.privacyBlur);

  ui.themeOrbs.forEach((o) => o.classList.toggle("active", o.dataset.theme === config.theme));
  ui.fontBtns.forEach((b) => b.classList.toggle("active", b.dataset.font === config.fontFamily));
  ui.animBtns.forEach((a) => a.classList.toggle("active", a.dataset.anim === config.animType));
  ui.modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === config.mode));
  ui.speedBtns.forEach((s) => s.classList.toggle("active", s.dataset.speed === config.animSpeed));
  ui.kbBtns.forEach((k) => k.classList.toggle("active", k.dataset.kb === config.kbLayout));

  ui.fsSlider.value = String(config.fontScale);
  ui.fsLabel.textContent = `${toFaNum(config.fontScale)}٪`;
  ui.lhSlider.value = String(config.lineHeight);
  ui.lhLabel.textContent = config.lineHeight > 0
    ? String(config.lineHeight).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])
    : "خودکار";

  ui.rememberToggle.checked = config.autoRemember;
  ui.faFontToggle.checked = config.persianOnlyFont;
  ui.animToggle.checked = config.animEnabled;
  ui.tzToggle.checked = config.timezoneHover;
  ui.jalaliToggle.checked = config.jalaliHover;
  ui.unitHoverToggle.checked = config.unitHover;
  ui.codeToggle.checked = config.codeCollapse;
  ui.rulerToggle.checked = config.readingRuler;
  ui.keySuggestToggle.checked = config.keySuggest;
  ui.bubbleToggle.checked = config.smartBubble;
  ui.barToggle.checked = config.readingBar;
  ui.warmToggle.checked = config.warmPaper;
  ui.composerToggle.checked = config.smartComposer;
  ui.aiToggle.checked = config.aiBoost;
  ui.arabicToggle.checked = config.polishArabic;
  ui.digitsToggle.checked = config.polishDigits;
}

async function savePreferences() {
  const payload = {
    pw_fontFamily: config.fontFamily,
    pw_persianOnlyFont: config.persianOnlyFont,
    pw_mode: config.mode,
    pw_animEnabled: config.animEnabled,
    pw_animType: config.animType,
    pw_animSpeed: config.animSpeed,
    pw_theme: config.theme,
    pw_kbLayout: config.kbLayout,
    pw_kbCustom: config.kbCustom,
    pw_autoRemember: config.autoRemember,
    pw_codeCollapse: config.codeCollapse,
    pw_readingRuler: config.readingRuler,
    pw_readingBar: config.readingBar,
    pw_warmPaper: config.warmPaper,
    pw_keySuggest: config.keySuggest,
    pw_smartBubble: config.smartBubble,
    pw_jalaliHover: config.jalaliHover,
    pw_timezoneHover: config.timezoneHover,
    pw_unitHover: config.unitHover,
    pw_smartComposer: config.smartComposer,
    pw_aiBoost: config.aiBoost,
    pw_fontScale: config.fontScale,
    pw_lineHeight: config.lineHeight,
    pw_polishArabic: config.polishArabic,
    pw_polishDigits: config.polishDigits
  };

  if (currentHost && config.autoRemember) {
    const stored = await chrome.storage.local.get("pw_siteProfiles");
    const profiles = stored.pw_siteProfiles || {};
    profiles[currentHost] = {
      enabled: config.enabled,
      fontFamily: config.fontFamily,
      persianOnlyFont: config.persianOnlyFont,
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
    payload.pw_siteProfiles = profiles;
  }

  await chrome.storage.local.set(payload);
}

async function pushConfig({ forceAnimate = false, userInitiated = false } = {}) {
  syncUI();
  await savePreferences();
  await sendToTab({ type: "APPLY_CONFIG", config, forceAnimate, userInitiated });
}

const openHelpPage = () => chrome.tabs.create({ url: chrome.runtime.getURL("help.html") });
ui.helpBtn.addEventListener("click", openHelpPage);
ui.openHelpLink.addEventListener("click", openHelpPage);
ui.updatePill.addEventListener("click", () => chrome.tabs.create({ url: latestReleaseUrl }));

ui.openShortcutsBtn.addEventListener("click", () => {
  const isEdge = navigator.userAgent.includes("Edg/");
  chrome.tabs.create({ url: isEdge ? "edge://extensions/shortcuts" : "chrome://extensions/shortcuts" });
});

ui.resetSiteBtn.addEventListener("click", async () => {
  if (currentHost) {
    const stored = await chrome.storage.local.get("pw_siteProfiles");
    const profiles = stored.pw_siteProfiles || {};
    delete profiles[currentHost];
    await chrome.storage.local.set({ pw_siteProfiles: profiles });
  }
  config.enabled = false;
  config.fontScale = 100;
  config.lineHeight = 0;
  config.zenMode = false;
  config.warmPaper = false;
  config.readingRuler = false;
  config.readingBar = false;
  syncUI();
  await sendToTab({ type: "RESET_SITE_PROFILE" });
});

ui.settingsBtn.addEventListener("click", () => {
  const open = ui.drawer.classList.toggle("hidden") === false;
  ui.settingsBtn.classList.toggle("active", open);
});

ui.themeOrbs.forEach((orb) => orb.addEventListener("click", () => { config.theme = orb.dataset.theme; pushConfig(); }));
ui.toggleBtn.addEventListener("click", () => { config.enabled = !config.enabled; pushConfig({ forceAnimate: config.enabled, userInitiated: true }); });

ui.sniperBtn.addEventListener("click", async () => {
  const resp = await sendToTab({ type: "TOGGLE_SNIPER" });
  if (resp?.ok) { sniperActive = Boolean(resp.sniperActive); syncUI(); if (sniperActive) window.close(); }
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

ui.animBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    config.animType = btn.dataset.anim;
    config.animEnabled = true;
    pushConfig({ forceAnimate: config.enabled });
  });
});

ui.modeBtns.forEach((btn) => btn.addEventListener("click", () => { config.mode = btn.dataset.mode; pushConfig({ forceAnimate: config.enabled, userInitiated: true }); }));
ui.speedBtns.forEach((btn) => btn.addEventListener("click", () => { config.animSpeed = btn.dataset.speed; pushConfig(); }));

ui.kbBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    config.kbLayout = btn.dataset.kb;
    config.kbCustom = {};
    syncKeyboardInputs();
    pushConfig();
  });
});

[ui.kbPe, ui.kbYe, ui.kbZh, ui.kbCh, ui.kbJe, ui.kbGa, ui.kbExtra].forEach((inp) => {
  inp.addEventListener("input", () => { config.kbCustom = readCustomKeyboardFromUI(); pushConfig(); });
});

ui.kbResetBtn.addEventListener("click", () => { config.kbCustom = {}; syncKeyboardInputs(); pushConfig(); });

ui.fsSlider.addEventListener("input", () => { config.fontScale = Number(ui.fsSlider.value); if (!config.enabled) config.enabled = true; pushConfig(); });
ui.lhSlider.addEventListener("input", () => { const v = Number(ui.lhSlider.value); config.lineHeight = v > 0 && v < 1.3 ? 1.4 : v; if (!config.enabled) config.enabled = true; pushConfig(); });
ui.resetSlidersBtn.addEventListener("click", () => { config.fontScale = 100; config.lineHeight = 0; pushConfig(); });

ui.rememberToggle.addEventListener("change", () => { config.autoRemember = ui.rememberToggle.checked; pushConfig(); });
ui.faFontToggle.addEventListener("change", () => { config.persianOnlyFont = ui.faFontToggle.checked; pushConfig(); });
ui.animToggle.addEventListener("change", () => { config.animEnabled = ui.animToggle.checked; pushConfig(); });
ui.tzToggle.addEventListener("change", () => { config.timezoneHover = ui.tzToggle.checked; pushConfig(); });
ui.jalaliToggle.addEventListener("change", () => { config.jalaliHover = ui.jalaliToggle.checked; pushConfig(); });
ui.unitHoverToggle.addEventListener("change", () => { config.unitHover = ui.unitHoverToggle.checked; pushConfig(); });
ui.codeToggle.addEventListener("change", () => { config.codeCollapse = ui.codeToggle.checked; pushConfig(); });
ui.rulerToggle.addEventListener("change", () => { config.readingRuler = ui.rulerToggle.checked; pushConfig(); });
ui.keySuggestToggle.addEventListener("change", () => { config.keySuggest = ui.keySuggestToggle.checked; pushConfig(); });
ui.bubbleToggle.addEventListener("change", () => { config.smartBubble = ui.bubbleToggle.checked; pushConfig(); });
ui.barToggle.addEventListener("change", () => { config.readingBar = ui.barToggle.checked; pushConfig(); });
ui.warmToggle.addEventListener("change", () => { config.warmPaper = ui.warmToggle.checked; pushConfig(); });
ui.composerToggle.addEventListener("change", () => { config.smartComposer = ui.composerToggle.checked; pushConfig(); });
ui.aiToggle.addEventListener("change", () => { config.aiBoost = ui.aiToggle.checked; pushConfig(); });
ui.arabicToggle.addEventListener("change", () => { config.polishArabic = ui.arabicToggle.checked; if (config.polishArabic && !config.enabled) config.enabled = true; pushConfig(); });
ui.digitsToggle.addEventListener("change", () => { config.polishDigits = ui.digitsToggle.checked; if (config.polishDigits && !config.enabled) config.enabled = true; pushConfig(); });

async function init() {
  loadPopupFont("vazirmatn");
  checkForUpdates();

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  currentTab = tab || null;

  const saved = await chrome.storage.local.get([
    "pw_fontFamily", "pw_persianOnlyFont", "pw_mode", "pw_animEnabled", "pw_animType",
    "pw_animSpeed", "pw_theme", "pw_kbLayout", "pw_kbCustom", "pw_autoRemember",
    "pw_codeCollapse", "pw_readingRuler", "pw_readingBar", "pw_warmPaper",
    "pw_keySuggest", "pw_smartBubble", "pw_jalaliHover", "pw_timezoneHover",
    "pw_unitHover", "pw_smartComposer", "pw_aiBoost", "pw_fontScale",
    "pw_lineHeight", "pw_polishArabic", "pw_polishDigits", "pw_siteProfiles"
  ]);

  const copyBool = (k, sk) => { if (typeof saved[sk] === "boolean") config[k] = saved[sk]; };
  copyBool("persianOnlyFont", "pw_persianOnlyFont");
  copyBool("animEnabled", "pw_animEnabled");
  copyBool("autoRemember", "pw_autoRemember");
  copyBool("codeCollapse", "pw_codeCollapse");
  copyBool("readingRuler", "pw_readingRuler");
  copyBool("readingBar", "pw_readingBar");
  copyBool("warmPaper", "pw_warmPaper");
  copyBool("keySuggest", "pw_keySuggest");
  copyBool("smartBubble", "pw_smartBubble");
  copyBool("jalaliHover", "pw_jalaliHover");
  copyBool("timezoneHover", "pw_timezoneHover");
  copyBool("unitHover", "pw_unitHover");
  copyBool("smartComposer", "pw_smartComposer");
  copyBool("aiBoost", "pw_aiBoost");
  copyBool("polishArabic", "pw_polishArabic");
  copyBool("polishDigits", "pw_polishDigits");

  if (saved.pw_fontFamily) config.fontFamily = saved.pw_fontFamily;
  if (saved.pw_mode) config.mode = saved.pw_mode;
  if (saved.pw_animType) config.animType = saved.pw_animType;
  if (saved.pw_animSpeed) config.animSpeed = saved.pw_animSpeed;
  if (saved.pw_theme) config.theme = migrateTheme(saved.pw_theme);
  if (saved.pw_kbLayout) config.kbLayout = saved.pw_kbLayout;
  if (saved.pw_kbCustom && typeof saved.pw_kbCustom === "object") config.kbCustom = saved.pw_kbCustom;
  if (typeof saved.pw_fontScale === "number") config.fontScale = saved.pw_fontScale;
  if (typeof saved.pw_lineHeight === "number") config.lineHeight = saved.pw_lineHeight;

  loadPopupFont(config.fontFamily);
  syncKeyboardInputs();

  if (isSupportedTab(currentTab)) {
    try {
      currentHost = new URL(currentTab.url).hostname;
      const profiles = saved.pw_siteProfiles || {};
      if (config.autoRemember && profiles[currentHost]) {
        Object.assign(config, profiles[currentHost]);
      }
    } catch { currentHost = null; }

    const resp = await sendToTab({ type: "GET_STATE" });
    if (resp?.ok && resp.state) {
      Object.assign(config, resp.state);
      sniperActive = Boolean(resp.sniperActive);
      ui.aiPill.classList.toggle("hidden", !resp.isAISite);
      syncKeyboardInputs();
    }
  } else {
    ui.resetSiteBtn.disabled = true;
  }

  syncUI();
}

init();
