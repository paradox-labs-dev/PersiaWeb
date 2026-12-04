const KB_PRESETS = {
  "win-standard": {
    q: "ض", w: "ص", e: "ث", r: "ق", t: "ف", y: "غ", u: "ع", i: "ه", o: "خ", p: "ح", "[": "ج", "]": "چ",
    a: "ش", s: "س", d: "ی", f: "ب", g: "ل", h: "ا", j: "ت", k: "ن", l: "م", ";": "ک", "'": "گ",
    z: "ظ", x: "ط", c: "ز", v: "ر", b: "ذ", n: "د", m: "پ", ",": "و",
    Q: "ً", W: "ٌ", E: "ٍ", T: "،", Y: "؛", A: "َ", S: "ئ", D: "ِ", F: "ّ", G: "ۀ",
    H: "آ", J: "ـ", K: "«", L: "»", C: "ژ", V: "ؤ", B: "\u200c", N: "أ", M: "ء", "?": "؟"
  },
  "win-legacy": {
    q: "ض", w: "ص", e: "ث", r: "ق", t: "ف", y: "غ", u: "ع", i: "ه", o: "خ", p: "ح", "[": "ج", "]": "چ", "\\": "پ",
    a: "ش", s: "س", d: "ی", f: "ب", g: "ل", h: "ا", j: "ت", k: "ن", l: "م", ";": "ک", "'": "گ",
    z: "ظ", x: "ط", c: "ز", v: "ر", b: "ذ", n: "د", m: "ئ", ",": "و",
    Q: "ً", W: "ٌ", E: "ٍ", T: "،", Y: "؛", A: "َ", S: "ُ", D: "ِ", F: "ّ", G: "ۀ",
    H: "آ", J: "ـ", K: "«", L: "»", C: "ژ", V: "ؤ", B: "إ", N: "أ", M: "ء", "?": "؟"
  },
  "mac-legacy": {
    "`": "پ", q: "ض", w: "ص", e: "ث", r: "ق", t: "ف", y: "غ", u: "ع", i: "ه", o: "خ", p: "ح", "[": "ج", "]": "چ",
    a: "ش", s: "س", d: "ی", f: "ب", g: "ل", h: "ا", j: "ت", k: "ن", l: "م", ";": "ک", "'": "گ",
    z: "ظ", x: "ط", c: "ژ", v: "ذ", b: "ز", n: "ر", m: "د", ",": "و", ".": "ئ",
    H: "آ", C: "ژ", "?": "؟"
  }
};

const FONT_FAMILIES = {
  vazirmatn: "Vazirmatn",
  estedad: "Estedad",
  iranyekan: "IRANYekan"
};

let activeKeyMap = { ...KB_PRESETS["win-standard"] };
const loadedFonts = new Set();

function b64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function loadFont(fontKey) {
  const fam = FONT_FAMILIES[fontKey] || "Vazirmatn";
  document.documentElement.style.setProperty("--ui-font", `"${fam}", "Vazirmatn", Tahoma, sans-serif`);
  if (loadedFonts.has(fontKey)) return;
  loadedFonts.add(fontKey);

  chrome.runtime.sendMessage({ type: "GET_FONT_FACES", fontKey }, async (resp) => {
    if (chrome.runtime.lastError || !resp?.ok || !Array.isArray(resp.faces)) return;
    await Promise.allSettled(
      resp.faces.map(async (f) => {
        const desc = { weight: f.weight || "400", style: "normal", display: "swap" };
        if (f.unicodeRange) desc.unicodeRange = f.unicodeRange;
        const face = new FontFace(fam, b64ToBytes(f.base64), desc);
        await face.load();
        document.fonts.add(face);
      })
    );
  });
}

function rebuildActiveKeyMap(kbLayout, kbCustom) {
  const base = KB_PRESETS[kbLayout] || KB_PRESETS["win-standard"];
  activeKeyMap = { ...base, ...(kbCustom && typeof kbCustom === "object" ? kbCustom : {}) };
}

function convertSample(text) {
  return Array.from(text).map((c) => activeKeyMap[c] ?? activeKeyMap[c.toLowerCase()] ?? c).join("");
}

async function initHelp() {
  const input = document.getElementById("kb-test-in");
  const out = document.getElementById("kb-test-out");
  const editBtn = document.getElementById("edit-shortcuts");

  const renderOutput = () => {
    const v = input.value;
    if (!v) {
      out.textContent = "خروجی تبدیل‌شده اینجا نمایش داده می‌شود...";
      return;
    }
    out.textContent = convertSample(v);
  };

  const applySaved = (saved) => {
    const theme = saved.pw_theme || "persian-night";
    const fontKey = saved.pw_fontFamily || "vazirmatn";
    document.documentElement.dataset.theme = theme;
    loadFont(fontKey);
    rebuildActiveKeyMap(saved.pw_kbLayout || "win-standard", saved.pw_kbCustom || {});
    renderOutput();
  };

  const initial = await chrome.storage.local.get(["pw_theme", "pw_fontFamily", "pw_kbLayout", "pw_kbCustom"]);
  applySaved(initial);

  // هماهنگی لحظه‌ای اگر کاربر در پاپ‌آپ تم، فونت یا کلید کیبورد را عوض کند
  chrome.storage.onChanged.addListener(async (changes, area) => {
    if (area !== "local") return;
    if (changes.pw_theme || changes.pw_fontFamily || changes.pw_kbLayout || changes.pw_kbCustom) {
      const updated = await chrome.storage.local.get(["pw_theme", "pw_fontFamily", "pw_kbLayout", "pw_kbCustom"]);
      applySaved(updated);
    }
  });

  input.addEventListener("input", renderOutput);

  editBtn.addEventListener("click", () => {
    const isEdge = navigator.userAgent.includes("Edg/");
    chrome.tabs.create({ url: isEdge ? "edge://extensions/shortcuts" : "chrome://extensions/shortcuts" });
  });
}

initHelp();
