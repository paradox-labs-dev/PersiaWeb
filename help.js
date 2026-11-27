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
    H: "آ", C: "ژ", "?": "؟"
  },
  "mac-legacy": {
    "`": "پ", q: "ض", w: "ص", e: "ث", r: "ق", t: "ف", y: "غ", u: "ع", i: "ه", o: "خ", p: "ح", "[": "ج", "]": "چ",
    a: "ش", s: "س", d: "ی", f: "ب", g: "ل", h: "ا", j: "ت", k: "ن", l: "م", ";": "ک", "'": "گ",
    z: "ظ", x: "ط", c: "ژ", v: "ذ", b: "ز", n: "ر", m: "د", ",": "و", ".": "ئ",
    H: "آ", C: "ژ", "?": "؟"
  }
};

const FONT_FAMILIES = { vazirmatn: "Vazirmatn", estedad: "Estedad", iranyekan: "IRANYekan" };

function b64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function initHelp() {
  const saved = await chrome.storage.local.get(["pw_theme", "pw_fontFamily", "pw_kbLayout", "pw_kbCustom"]);
  const theme = saved.pw_theme || "persian-night";
  const fontKey = saved.pw_fontFamily || "vazirmatn";
  const kbLayout = saved.pw_kbLayout || "win-standard";
  const kbCustom = saved.pw_kbCustom || {};

  document.documentElement.dataset.theme = theme;
  const fam = FONT_FAMILIES[fontKey] || "Vazirmatn";
  document.documentElement.style.setProperty("--ui-font", `"${fam}", "Vazirmatn", Tahoma, sans-serif`);

  chrome.runtime.sendMessage({ type: "GET_FONT_FACES", fontKey }, async (resp) => {
    if (!chrome.runtime.lastError && resp?.ok && Array.isArray(resp.faces)) {
      await Promise.allSettled(
        resp.faces.map(async (f) => {
          const desc = { weight: f.weight || "400", style: "normal", display: "swap" };
          if (f.unicodeRange) desc.unicodeRange = f.unicodeRange;
          const face = new FontFace(fam, b64ToBytes(f.base64), desc);
          await face.load();
          document.fonts.add(face);
        })
      );
    }
  });

  const activeMap = { ...(KB_PRESETS[kbLayout] || KB_PRESETS["win-standard"]), ...kbCustom };
  const input = document.getElementById("kb-test-in");
  const out = document.getElementById("kb-test-out");

  input.addEventListener("input", () => {
    const v = input.value;
    if (!v) { out.textContent = "خروجی تبدیل‌شده اینجا نمایش داده می‌شود..."; return; }
    out.textContent = Array.from(v).map((c) => activeMap[c] ?? activeMap[c.toLowerCase()] ?? c).join("");
  });

  document.getElementById("edit-shortcuts").addEventListener("click", () => {
    chrome.tabs.create({ url: "chrome://extensions/shortcuts" });
  });
}

initHelp();
