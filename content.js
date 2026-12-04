(() => {
  if (window.__PERSIAWEB_V21__) return;
  window.__PERSIAWEB_V21__ = true;

  const PERSIAN_REGEX = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
  const ICON_FONT_REGEX = /icon|awesome|material|glyph|symbol|icomoon|codicon|mono|code|consolas|courier|fira|jetbrains|menlo|google symbols/i;
  const ICON_CLASS_REGEX = /(^|\s|-)(fa|fas|far|fab|fal|fad|bi|ri|ti|glyphicon|codicon|mat-icon|material-icons|material-symbols|google-symbols|ms-icon|gmat-icon)(\s|-|$)/i;
  const PERSIAN_UNICODE_RANGE = "U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200D";
  const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
  const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

  const AI_HOSTS = [
    "aistudio.google.com", "chatgpt.com", "chat.openai.com", "claude.ai",
    "gemini.google.com", "chat.deepseek.com", "perplexity.ai", "poe.com", "grok.com"
  ];

  const THEMES = {
    "persian-night": {
      label: "شب پارسی", mode: "dark", accent: "#2dd4bf", accent2: "#34d399", onAccent: "#042f2e",
      bg: "rgba(8, 11, 18, 0.95)", surface: "#131926", text: "#f8fafc",
      muted: "#94a3b8", border: "rgba(45, 212, 191, 0.22)", shadow: "0 16px 42px rgba(0, 0, 0, 0.62)"
    },
    "turquoise-silk": {
      label: "فیروزه نیشابور", mode: "light", accent: "#0f766e", accent2: "#0891b2", onAccent: "#ffffff",
      bg: "rgba(246, 251, 250, 0.96)", surface: "#e8f3f1", text: "#132a28",
      muted: "#54726f", border: "rgba(15, 118, 110, 0.18)", shadow: "0 14px 32px rgba(15, 118, 110, 0.14)"
    },
    "crimson-dusk": {
      label: "شفق اناری", mode: "dark", accent: "#fb7185", accent2: "#fbbf24", onAccent: "#2b0712",
      bg: "rgba(18, 10, 15, 0.95)", surface: "#24131d", text: "#fff1f2",
      muted: "#c49ca7", border: "rgba(251, 113, 133, 0.24)", shadow: "0 16px 42px rgba(0, 0, 0, 0.62)"
    },
    "royal-lapis": {
      label: "لاجورد اصفهان", mode: "dark", accent: "#60a5fa", accent2: "#fcd34d", onAccent: "#09142b",
      bg: "rgba(8, 14, 32, 0.95)", surface: "#111e42", text: "#eff6ff",
      muted: "#93aed6", border: "rgba(96, 165, 250, 0.24)", shadow: "0 16px 42px rgba(0, 0, 0, 0.62)"
    },
    "saffron-paper": {
      label: "کاغذ زعفرانی", mode: "light", accent: "#b45309", accent2: "#d97706", onAccent: "#ffffff",
      bg: "rgba(251, 247, 238, 0.97)", surface: "#f2e8d5", text: "#2c1d0e",
      muted: "#7c6248", border: "rgba(180, 83, 9, 0.18)", shadow: "0 14px 32px rgba(120, 62, 10, 0.14)"
    }
  };

  const FONT_CONFIG = {
    vazirmatn: { family: "Vazirmatn", faFamily: "Vazirmatn-FA", localFile: "fonts/Vazirmatn.woff2", stack: '"Vazirmatn", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' },
    estedad:   { family: "Estedad",   faFamily: "Estedad-FA",   localFile: "fonts/Estedad.woff2",   stack: '"Estedad", "Vazirmatn", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' },
    iranyekan: { family: "IRANYekan", faFamily: "IRANYekan-FA", localFile: "fonts/IRANYekan.woff2", stack: '"IRANYekan", "IranYekan", "IRANYekanX", "Vazirmatn", sans-serif' }
  };

  const ANIM_CLASSES = ["pw-anim-parto", "pw-anim-mowj", "pw-anim-bargh"];
  const SPEED_MAP = { slow: 1.45, normal: 1, fast: 0.56 };

  const SEMANTIC_TEXT_BLOCKS = new Set([
    "P", "H1", "H2", "H3", "H4", "H5", "H6", "LI", "BLOCKQUOTE", "DT", "DD", "FIGCAPTION", "CAPTION", "TD", "TH", "SUMMARY", "LEGEND"
  ]);

  const SKIP_TAGS = new Set([
    "SCRIPT", "STYLE", "NOSCRIPT", "SVG", "PATH", "CANVAS", "VIDEO", "AUDIO", "IFRAME", "OBJECT", "EMBED",
    "CODE", "PRE", "KBD", "SAMP", "MATH", "HR", "BR", "IMG", "PICTURE", "SOURCE", "HEAD", "META", "LINK", "OPTION",
    "MAT-ICON", "MS-CODE-BLOCK", "MS-ICON", "BUTTON"
  ]);

  const LAYOUT_LANDMARKS = new Set([
    "HTML", "BODY", "MAIN", "HEADER", "FOOTER", "NAV", "ASIDE", "FORM",
    "MS-NAVBAR", "MS-RUN-SETTINGS", "MS-TOOLBAR", "MS-HEADER"
  ]);

  const OUR_HOST_IDS = new Set([
    "pw-toast-host", "pw-hover-tooltip-host", "pw-selection-bar-host", "pw-key-suggest-host",
    "pw-sniper-ui-host", "pw-zen-exit-host", "pw-blur-exit-host", "pw-reading-bar-host",
    "pw-ruler-host", "pw-zoom-modal-host", "pw-cmd-palette-host"
  ]);

  const IS_AI_SITE = AI_HOSTS.some((h) => location.hostname === h || location.hostname.endsWith(`.${h}`));
  const IS_AISTUDIO = location.hostname === "aistudio.google.com";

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

  const state = {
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

  let observer = null;
  let rafPending = false;
  let lastRightClickEl = null;
  let lastZoomTriggerAt = 0;
  let lastPointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

  const fontPromises = new Map();
  const savedInlineStyles = new WeakMap();
  const savedFontStyles = new WeakMap();
  const styledDirElements = new Set();
  const styledFontElements = new Set();
  const originalTextMap = new WeakMap();
  const modifiedTextNodes = new Set();

  function migrateTheme(t) { return THEMES[t] ? t : t === "light" ? "turquoise-silk" : "persian-night"; }
  function getTheme() { return THEMES[migrateTheme(state.theme)]; }
  function toFaStr(val) { return String(val).replace(/\d/g, (d) => FA_DIGITS[Number(d)]); }
  function toAsciiDigits(str) {
    return String(str)
      .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
      .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
      .replace(/٫/g, ".").replace(/٬/g, ",");
  }
  function fmtFaNum(num, maxDec = 1) {
    return new Intl.NumberFormat("fa-IR", { maximumFractionDigits: maxDec }).format(Number(num.toFixed(maxDec)));
  }

  async function saveCurrentSiteProfile() {
    if (!state.autoRemember || !location.hostname) return;
    try {
      const host = location.hostname;
      const stored = await chrome.storage.local.get("pw_siteProfiles");
      const profiles = stored.pw_siteProfiles || {};
      profiles[host] = {
        enabled: state.enabled,
        fontFamily: state.fontFamily,
        persianOnlyFont: state.persianOnlyFont,
        mode: state.mode,
        fontScale: state.fontScale,
        lineHeight: state.lineHeight,
        zenMode: state.zenMode,
        warmPaper: state.warmPaper,
        readingBar: state.readingBar,
        readingRuler: state.readingRuler,
        codeCollapse: state.codeCollapse,
        polishArabic: state.polishArabic,
        polishDigits: state.polishDigits
      };
      await chrome.storage.local.set({ pw_siteProfiles: profiles });
    } catch {
      // ignore
    }
  }

  function syncRootVars() {
    const t = getTheme();
    const speed = SPEED_MAP[state.animSpeed] || 1;
    const fConf = FONT_CONFIG[state.fontFamily] || FONT_CONFIG.vazirmatn;
    document.documentElement.style.setProperty("--pw-accent", t.accent);
    document.documentElement.style.setProperty("--pw-accent-2", t.accent2);
    document.documentElement.style.setProperty("--pw-speed", String(speed));
    document.documentElement.style.setProperty("--pw-font-stack", fConf.stack);
    document.documentElement.dataset.pwMode = t.mode;
    document.documentElement.classList.toggle("pw-warm-active", Boolean(state.warmPaper));
    document.documentElement.classList.toggle("pw-font-all", !state.persianOnlyFont);
  }

  function base64ToUint8Array(base64) {
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function ensureFontLoaded(fontKey = state.fontFamily, persianOnly = state.persianOnlyFont) {
    const cacheKey = `${fontKey}:${persianOnly ? "fa" : "all"}`;
    if (fontPromises.has(cacheKey)) return fontPromises.get(cacheKey);

    const conf = FONT_CONFIG[fontKey] || FONT_CONFIG.vazirmatn;
    const targetFamily = persianOnly ? conf.faFamily : conf.family;

    const p = (async () => {
      try {
        const res = await fetch(chrome.runtime.getURL(conf.localFile));
        if (res.ok) {
          const desc = { weight: "100 900", style: "normal", display: "swap" };
          if (persianOnly) desc.unicodeRange = PERSIAN_UNICODE_RANGE;
          const face = new FontFace(targetFamily, await res.arrayBuffer(), desc);
          await face.load();
          document.fonts.add(face);
          return true;
        }
      } catch {
        // لود آنلاین
      }

      const resp = await new Promise((resolve) => {
        chrome.runtime.sendMessage({ type: "GET_FONT_FACES", fontKey }, (r) => resolve(chrome.runtime.lastError ? null : r));
      });

      if (resp?.ok && Array.isArray(resp.faces) && resp.faces.length) {
        const relevant = persianOnly
          ? resp.faces.filter((f) => !f.unicodeRange || /06[0-9a-f]{2}|fb50|fe70/i.test(f.unicodeRange))
          : resp.faces;
        const list = relevant.length ? relevant : resp.faces;

        await Promise.allSettled(
          list.map(async (f) => {
            const desc = { weight: f.weight || "400", style: "normal", display: "swap" };
            if (persianOnly) desc.unicodeRange = PERSIAN_UNICODE_RANGE;
            else if (f.unicodeRange) desc.unicodeRange = f.unicodeRange;
            const face = new FontFace(targetFamily, base64ToUint8Array(f.base64), desc);
            await face.load();
            document.fonts.add(face);
          })
        );
        return true;
      }
      return false;
    })();

    fontPromises.set(cacheKey, p);
    return p;
  }

  function showToast(text, duration = 2700) {
    const existing = document.getElementById("pw-toast-host");
    if (existing) existing.remove();
    const t = getTheme();
    const host = document.createElement("div");
    host.id = "pw-toast-host";
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>.toast{position:fixed;top:16px;right:16px;z-index:2147483647;direction:rtl;font-family:"Vazirmatn",Tahoma,sans-serif;font-size:12px;font-weight:500;color:${t.text};background:${t.bg};border:1px solid ${t.border};border-right:3px solid ${t.accent};box-shadow:${t.shadow};backdrop-filter:blur(14px);padding:9px 14px;border-radius:11px;max-width:350px;line-height:1.5;animation:tIn 0.22s cubic-bezier(0.22,1.2,0.36,1) forwards;}@keyframes tIn{from{opacity:0;transform:translateY(-8px) scale(0.96);}to{opacity:1;transform:translateY(0) scale(1);}}</style><div class="toast"></div>`;
    shadow.querySelector(".toast").textContent = text;
    document.documentElement.appendChild(host);
    setTimeout(() => host.remove(), duration);
  }

  function isOurHost(el) {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (OUR_HOST_IDS.has(cur.id) || cur.classList?.contains("pw-code-bar")) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function isExcludedFast(el) {
    if (!el || el.nodeType !== 1) return true;
    if (SKIP_TAGS.has(el.tagName) || isOurHost(el)) return true;
    if (el.closest('code, pre, kbd, samp, svg, math, button, [role="button"], [role="menuitem"], [role="tab"], mat-icon, ms-icon, ms-code-block, ms-navbar, ms-run-settings, ms-toolbar, .pw-code-bar')) {
      return true;
    }
    const cls = typeof el.className === "string" ? el.className : "";
    if (cls && ICON_CLASS_REGEX.test(cls)) return true;
    return false;
  }

  function isIconOrHiddenComputed(el, styleCache) {
    let st = styleCache.get(el);
    if (!st) { st = window.getComputedStyle(el); styleCache.set(el, st); }
    if (st.display === "none" || st.visibility === "hidden") return true;
    if (ICON_FONT_REGEX.test(st.fontFamily || "")) return true;
    return false;
  }

  function containsIconDescendant(el) {
    if (!el.children || el.children.length === 0) return false;
    return Boolean(el.querySelector('mat-icon, ms-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .google-symbols, [class*="material-symbols"], [class*="material-icons"]'));
  }

  function isHorizontalLayoutCached(el, styleCache) {
    let st = styleCache.get(el);
    if (!st) { st = window.getComputedStyle(el); styleCache.set(el, st); }
    const d = st.display;
    if (d === "grid" || d === "inline-grid" || d === "table" || d === "table-row") return true;
    if (d === "flex" || d === "inline-flex") return st.flexDirection === "row" || st.flexDirection === "row-reverse";
    return false;
  }

  function hasNonTextLayoutChildren(el, styleCache) {
    for (const child of el.children) {
      if (SKIP_TAGS.has(child.tagName)) continue;
      if (LAYOUT_LANDMARKS.has(child.tagName) || SEMANTIC_TEXT_BLOCKS.has(child.tagName)) return true;
      let st = styleCache.get(child);
      if (!st) { st = window.getComputedStyle(child); styleCache.set(child, st); }
      const d = st.display;
      if (d === "flex" || d === "grid" || d === "table" || d === "block") {
        if (child.tagName.includes("-") && child.children.length <= 2) continue;
        return true;
      }
    }
    return false;
  }

  function getNonCodeText(el) {
    if (!el.querySelector?.("code, pre, kbd, samp, script, style, mat-icon, ms-icon, button")) return (el.textContent || "").trim();
    let out = "";
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (n.parentElement?.closest("code, pre, kbd, samp, script, style, mat-icon, ms-icon, button, .material-symbols-outlined, .material-icons, .google-symbols")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = w.nextNode())) out += " " + n.nodeValue;
    return out.trim();
  }

  function isPersianDominant(text) {
    if (!text || !PERSIAN_REGEX.test(text)) return false;
    const fa = text.match(/[\u0600-\u06FF]/g) || [];
    if (fa.length < 2) return false;
    const en = text.match(/[a-zA-Z]/g) || [];
    const total = fa.length + en.length;
    const ratio = fa.length / total;
    const firstStrong = text.match(/([\u0600-\u06FF]|[a-zA-Z])/);
    const firstIsFa = Boolean(firstStrong && /[\u0600-\u06FF]/.test(firstStrong[1]));
    const faWords = (text.match(/[\u0600-\u06FF]{2,}/g) || []).length;
    return ratio >= 0.42 || (firstIsFa && fa.length >= 3 && ratio >= 0.25) || (faWords >= 2 && ratio >= 0.30);
  }

  function resolveBlockForTextNode(textNode, styleCache) {
    const start = textNode.parentElement;
    if (!start || isExcludedFast(start) || isIconOrHiddenComputed(start, styleCache)) return null;

    const sem = start.closest("p, h1, h2, h3, h4, h5, h6, li, blockquote, dt, dd, figcaption, td, th, summary, legend");
    if (sem && !isExcludedFast(sem) && !isHorizontalLayoutCached(sem, styleCache)) return sem;

    let cur = start;
    while (cur && cur.parentElement && !LAYOUT_LANDMARKS.has(cur.tagName)) {
      let st = styleCache.get(cur);
      if (!st) { st = window.getComputedStyle(cur); styleCache.set(cur, st); }
      if (st.display !== "inline" && st.display !== "contents") {
        if (!isHorizontalLayoutCached(cur, styleCache) && !hasNonTextLayoutChildren(cur, styleCache)) return cur;
        return cur === start ? null : start;
      }
      const parent = cur.parentElement;
      if (LAYOUT_LANDMARKS.has(parent.tagName) || isHorizontalLayoutCached(parent, styleCache) || hasNonTextLayoutChildren(parent, styleCache)) return cur;
      cur = parent;
    }
    return cur && !LAYOUT_LANDMARKS.has(cur.tagName) ? cur : start;
  }

  function isNativelyRtlPage() {
    if (document.documentElement.dir?.toLowerCase() === "rtl") return true;
    if (document.body?.dir?.toLowerCase() === "rtl") return true;
    return window.getComputedStyle(document.documentElement).direction === "rtl";
  }

  function collectTargetsBatch(root = document.body) {
    const allBlocks = new Set();
    const persianBlocks = new Set();
    const englishBlocks = new Set();
    const styleCache = new WeakMap();
    const layoutHints = new WeakMap();

    if (!root) return { allBlocks: [], persianBlocks: [], englishBlocks: [], layoutHints };

    const classifyBlock = (block) => {
      if (allBlocks.has(block)) return;
      allBlocks.add(block);
      const txt = getNonCodeText(block);
      if (isPersianDominant(txt)) persianBlocks.add(block);
      else if (/[a-zA-Z]{2,}/.test(txt)) englishBlocks.add(block);
    };

    const scanRoot = (container) => {
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
          const p = node.parentElement;
          if (!p || SKIP_TAGS.has(p.tagName)) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      let node;
      while ((node = walker.nextNode())) {
        const block = resolveBlockForTextNode(node, styleCache);
        if (!block || isIconOrHiddenComputed(block, styleCache)) continue;
        classifyBlock(block);
      }

      container.querySelectorAll?.('textarea, input[type="text"], input[type="search"], [contenteditable="true"]').forEach((el) => {
        if (isExcludedFast(el) || isIconOrHiddenComputed(el, styleCache)) return;
        allBlocks.add(el);
        const sample = (el.value || el.placeholder || el.textContent || "").trim();
        if (isPersianDominant(sample)) persianBlocks.add(el);
      });

      if (IS_AISTUDIO || container.querySelector?.("*")) {
        const els = container.getElementsByTagName ? container.getElementsByTagName("*") : [];
        if (els.length < 3500) {
          for (let i = 0; i < els.length; i++) {
            const el = els[i];
            if (el.tagName.includes("-") && el.shadowRoot && !OUR_HOST_IDS.has(el.id)) scanRoot(el.shadowRoot);
          }
        }
      }
    };

    scanRoot(root);

    if (IS_AISTUDIO) {
      document.querySelectorAll("ms-chat-turn ms-text-chunk, ms-chat-turn ms-thought-chunk, ms-chat-turn .turn-content p, ms-chat-turn .turn-content li, ms-chat-turn .user-prompt-container").forEach((el) => {
        if (isExcludedFast(el) || isIconOrHiddenComputed(el, styleCache)) return;
        if (el.querySelector("p, li, ms-code-block") && !SEMANTIC_TEXT_BLOCKS.has(el.tagName)) return;
        if (!(el.textContent || "").trim()) return;
        classifyBlock(el);
      });
    }

    allBlocks.forEach((el) => {
      const elSt = styleCache.get(el) || window.getComputedStyle(el);
      const origFont = elSt.fontFamily || "sans-serif";
      const hasIcons = containsIconDescendant(el);
      const parent = el.parentElement;
      let stretchCol = false, setWidthFull = false;
      const promoteBlock = elSt.display === "inline" && (el.tagName.includes("-") || el.parentElement?.classList?.contains("turn-content"));

      if (parent && !["BUTTON", "A", "INPUT", "SPAN"].includes(el.tagName)) {
        const pSt = styleCache.get(parent) || window.getComputedStyle(parent);
        if ((pSt.display === "flex" || pSt.display === "inline-flex") && (pSt.flexDirection === "column" || pSt.flexDirection === "column-reverse")) {
          stretchCol = true;
          if (elSt.width === "auto" && el.tagName !== "TEXTAREA") setWidthFull = true;
        }
      }
      layoutHints.set(el, { origFont, hasIcons, promoteBlock, stretchCol, setWidthFull });
    });

    return {
      allBlocks: Array.from(allBlocks),
      persianBlocks: Array.from(persianBlocks),
      englishBlocks: Array.from(englishBlocks),
      layoutHints
    };
  }

  function saveElInlineOnce(el) {
    if (savedInlineStyles.has(el)) return;
    savedInlineStyles.set(el, {
      direction: el.style.getPropertyValue("direction"), directionPrio: el.style.getPropertyPriority("direction"),
      textAlign: el.style.getPropertyValue("text-align"), textAlignPrio: el.style.getPropertyPriority("text-align"),
      unicodeBidi: el.style.getPropertyValue("unicode-bidi"), unicodeBidiPrio: el.style.getPropertyPriority("unicode-bidi"),
      alignSelf: el.style.getPropertyValue("align-self"), alignSelfPrio: el.style.getPropertyPriority("align-self"),
      display: el.style.getPropertyValue("display"), displayPrio: el.style.getPropertyPriority("display"),
      width: el.style.getPropertyValue("width"), widthPrio: el.style.getPropertyPriority("width")
    });
  }

  function applyRtlBatchItem(el, hint) {
    saveElInlineOnce(el);
    el.removeAttribute("data-pw-ltr");
    el.setAttribute("data-pw-rtl", "1");
    el.classList.add("pw-rtl-block");
    el.style.setProperty("direction", "rtl", "important");
    el.style.setProperty("unicode-bidi", "isolate", "important");
    el.style.setProperty("text-align", "right", "important");

    if (hint?.promoteBlock) el.style.setProperty("display", "block", "important");
    if (hint?.stretchCol) el.style.setProperty("align-self", "stretch", "important");
    if (hint?.setWidthFull) el.style.setProperty("width", "100%", "important");
    styledDirElements.add(el);
  }

  function lockEnglishLtr(el) {
    if (!el.closest('[data-pw-rtl="1"], .pw-rtl-list, .pw-rtl-table')) return;
    saveElInlineOnce(el);
    el.removeAttribute("data-pw-rtl");
    el.classList.remove("pw-rtl-block");
    el.setAttribute("data-pw-ltr", "1");
    el.style.setProperty("direction", "ltr", "important");
    el.style.setProperty("unicode-bidi", "isolate", "important");
    el.style.setProperty("text-align", "left", "important");
    styledDirElements.add(el);
  }

  function restoreDirSafe(el) {
    el.removeAttribute("data-pw-rtl");
    el.removeAttribute("data-pw-ltr");
    el.classList.remove("pw-rtl-block", ...ANIM_CLASSES);
    el.style.removeProperty("--pw-delay");

    const prev = savedInlineStyles.get(el);
    if (prev) {
      const r = (p, v, pr) => (v ? el.style.setProperty(p, v, pr) : el.style.removeProperty(p));
      r("direction", prev.direction, prev.directionPrio);
      r("text-align", prev.textAlign, prev.textAlignPrio);
      r("unicode-bidi", prev.unicodeBidi, prev.unicodeBidiPrio);
      r("align-self", prev.alignSelf, prev.alignSelfPrio);
      r("display", prev.display, prev.displayPrio);
      r("width", prev.width, prev.widthPrio);
      savedInlineStyles.delete(el);
    }
    styledDirElements.delete(el);
  }

  function clearAllDirs() {
    Array.from(styledDirElements).forEach(restoreDirSafe);
    document.querySelectorAll('[data-pw-rtl="1"], [data-pw-ltr="1"]').forEach(restoreDirSafe);
    document.querySelectorAll(".pw-rtl-list").forEach((el) => el.classList.remove("pw-rtl-list"));
    document.querySelectorAll(".pw-rtl-table").forEach((el) => el.classList.remove("pw-rtl-table"));
  }

  function applyFontBatchItem(el, hint) {
    if (hint?.hasIcons) return;
    const origFont = hint?.origFont || "sans-serif";
    if (ICON_FONT_REGEX.test(origFont)) return;

    const fConf = FONT_CONFIG[state.fontFamily] || FONT_CONFIG.vazirmatn;
    el.classList.add("pw-font-target");

    if (!savedFontStyles.has(el)) {
      savedFontStyles.set(el, {
        val: el.style.getPropertyValue("font-family"),
        prio: el.style.getPropertyPriority("font-family")
      });
    }

    if (state.persianOnlyFont) {
      const cleanOrig = origFont.replace(/"(?:Vazirmatn|Estedad|IRANYekan)(?:-FA)?",\s*/g, "");
      el.style.setProperty("font-family", `"${fConf.faFamily}", ${cleanOrig}`, "important");
    } else if (el.getRootNode() instanceof ShadowRoot) {
      el.style.setProperty("font-family", fConf.stack, "important");
    } else {
      const prev = savedFontStyles.get(el);
      if (prev?.val) el.style.setProperty("font-family", prev.val, prev.prio);
      else el.style.removeProperty("font-family");
    }

    styledFontElements.add(el);
  }

  function clearAllFonts() {
    styledFontElements.forEach((el) => {
      el.classList.remove("pw-font-target");
      const prev = savedFontStyles.get(el);
      if (prev) {
        if (prev.val) el.style.setProperty("font-family", prev.val, prev.prio);
        else el.style.removeProperty("font-family");
        savedFontStyles.delete(el);
      }
    });
    styledFontElements.clear();
    document.querySelectorAll(".pw-font-target").forEach((el) => el.classList.remove("pw-font-target"));
  }

  function applyListsAndTablesRtl(root = document.body, isAllMode = false) {
    if (!root) return;
    root.querySelectorAll("ul, ol").forEach((list) => {
      if (isOurHost(list) || list.closest("nav, header, footer, aside, ms-navbar, ms-run-settings")) return;
      if (isAllMode) { list.classList.add("pw-rtl-list"); return; }
      const items = Array.from(list.children).filter((c) => c.tagName === "LI");
      if (!items.length) return;
      const faItems = items.filter((li) => isPersianDominant(getNonCodeText(li))).length;
      if (faItems / items.length >= 0.5) list.classList.add("pw-rtl-list");
    });

    root.querySelectorAll("table").forEach((tbl) => {
      if (isOurHost(tbl) || tbl.closest("nav, header, footer, aside")) return;
      if (isAllMode) { tbl.classList.add("pw-rtl-table"); return; }
      const cells = Array.from(tbl.querySelectorAll("th, td"));
      if (!cells.length) return;
      const faCells = cells.filter((c) => isPersianDominant(getNonCodeText(c))).length;
      if (faCells / cells.length >= 0.45) tbl.classList.add("pw-rtl-table");
    });
  }

  function playBlockAnimation(blocks) {
    if (!state.animEnabled || !blocks.length) return;
    syncRootVars();

    const animClass = state.animType === "mowj" ? "pw-anim-mowj" : state.animType === "bargh" ? "pw-anim-bargh" : "pw-anim-parto";
    const speedMult = SPEED_MAP[state.animSpeed] || 1;
    const vh = window.innerHeight || 900;
    const visible = [];

    for (let i = 0; i < blocks.length; i++) {
      const el = blocks[i];
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.bottom >= 0 && r.top <= vh) {
        visible.push({ el, top: r.top, left: r.left });
        if (visible.length >= 28) break;
      }
    }

    if (!visible.length) return;
    visible.sort((a, b) => a.top - b.top || b.left - a.left);

    for (const { el } of visible) {
      el.classList.remove(...ANIM_CLASSES);
      el.style.removeProperty("--pw-delay");
    }

    void document.documentElement.offsetWidth;

    const stepMs = Math.round((visible.length > 16 ? 16 : 24) * speedMult);
    const maxDelay = Math.round(340 * speedMult);
    const cleanAfter = Math.round(740 * speedMult);

    visible.forEach(({ el }, idx) => {
      const delay = Math.min(idx * stepMs, maxDelay);
      el.style.setProperty("--pw-delay", `${delay}ms`);
      el.classList.add(animClass);

      const cleanup = () => {
        el.classList.remove(animClass);
        el.style.removeProperty("--pw-delay");
        el.removeEventListener("animationend", cleanup);
      };
      el.addEventListener("animationend", cleanup, { once: true });
      setTimeout(cleanup, delay + cleanAfter);
    });
  }

  function removeAllCodeBars() {
    document.querySelectorAll(".pw-code-bar").forEach((b) => b.remove());
    document.querySelectorAll("pre.pw-code-managed").forEach((pre) => {
      pre.classList.remove("pw-code-managed", "pw-code-collapsed");
      delete pre.dataset.pwCodeReady;
    });
  }

  function enhanceCodeBlocks(root = document.body) {
    if (!state.codeCollapse || !root) { removeAllCodeBars(); return; }
    root.querySelectorAll("pre").forEach((pre) => {
      if (isOurHost(pre) || pre.dataset.pwCodeReady === "1" || !pre.parentElement) return;
      const codeEl = pre.querySelector("code") || pre;
      const rawText = (codeEl.innerText || codeEl.textContent || "").trim();
      if (!rawText) return;
      const lines = rawText.split(/\r?\n/).length;
      if (lines < 5 && pre.getBoundingClientRect().height < 130) return;

      pre.dataset.pwCodeReady = "1";
      pre.classList.add("pw-code-managed");

      const langClass = (codeEl.className || pre.className || "").match(/language-([a-z0-9+#-]+)/i);
      const langLabel = langClass ? langClass[1].toUpperCase() : "کد";

      const bar = document.createElement("div");
      bar.className = "pw-code-bar";

      const meta = document.createElement("div");
      meta.className = "pw-code-meta";
      const dot = document.createElement("span");
      dot.className = "pw-code-dot";
      const info = document.createElement("span");
      info.textContent = `${langLabel} · ${toFaStr(lines)} خط`;
      meta.append(dot, info);

      const actions = document.createElement("div");
      actions.className = "pw-code-actions";

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "pw-code-btn";
      toggleBtn.textContent = "بستن ▴";
      toggleBtn.addEventListener("click", (e) => {
        e.preventDefault(); e.stopPropagation();
        const collapsed = pre.classList.toggle("pw-code-collapsed");
        toggleBtn.textContent = collapsed ? "باز کردن ▾" : "بستن ▴";
      });

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "pw-code-btn";
      copyBtn.textContent = "کپی";
      copyBtn.addEventListener("click", async (e) => {
        e.preventDefault(); e.stopPropagation();
        const txt = (pre.querySelector("code")?.innerText || pre.innerText || "").trim();
        try {
          await navigator.clipboard.writeText(txt);
          copyBtn.textContent = "کپی شد ✓";
          copyBtn.classList.add("copied");
          setTimeout(() => { copyBtn.textContent = "کپی"; copyBtn.classList.remove("copied"); }, 1600);
        } catch { showToast("خطا در کپی کردن کد."); }
      });

      actions.append(toggleBtn, copyBtn);
      bar.append(meta, actions);
      pre.parentElement.insertBefore(bar, pre);
    });
  }

  let rulerMoveHandler = null;
  function syncReadingRuler() {
    const existing = document.getElementById("pw-ruler-host");
    if (!state.readingRuler) {
      if (existing) existing.remove();
      if (rulerMoveHandler) { window.removeEventListener("mousemove", rulerMoveHandler); rulerMoveHandler = null; }
      return;
    }
    if (existing) existing.remove();
    const t = getTheme();
    const bandHalf = 28;
    const host = document.createElement("div");
    host.id = "pw-ruler-host";
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>.curtain{position:fixed;left:0;right:0;pointer-events:none;z-index:2147483641;background:${t.mode === "dark" ? "rgba(0,0,0,0.44)" : "rgba(15,23,42,0.20)"};will-change:height,top;}.top{top:0;height:0;border-bottom:1px solid color-mix(in srgb,${t.accent} 55%,transparent);}.bot{bottom:0;top:100vh;border-top:1px solid color-mix(in srgb,${t.accent} 55%,transparent);}</style><div class="curtain top" id="r-top"></div><div class="curtain bot" id="r-bot"></div>`;
    document.documentElement.appendChild(host);
    const topEl = shadow.getElementById("r-top"), botEl = shadow.getElementById("r-bot");
    const update = (y) => { topEl.style.height = `${Math.max(0, y - bandHalf)}px`; botEl.style.top = `${Math.min(window.innerHeight, y + bandHalf)}px`; };
    update(lastPointer.y || window.innerHeight / 2);

    let rafId = null;
    const onMove = (e) => { const y = e.clientY; if (rafId) return; rafId = requestAnimationFrame(() => { update(y); rafId = null; }); };
    if (rulerMoveHandler) window.removeEventListener("mousemove", rulerMoveHandler);
    rulerMoveHandler = onMove;
    window.addEventListener("mousemove", onMove, { passive: true });
  }

  let readingBarListener = null;
  function syncReadingBar() {
    const existing = document.getElementById("pw-reading-bar-host");
    if (!state.readingBar) {
      if (existing) existing.remove();
      if (readingBarListener) { window.removeEventListener("scroll", readingBarListener); readingBarListener = null; }
      return;
    }
    const t = getTheme();
    if (existing) existing.remove();
    const host = document.createElement("div");
    host.id = "pw-reading-bar-host";
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>.bar{position:fixed;top:0;right:0;left:0;height:2.5px;z-index:2147483647;pointer-events:none;}.fill{width:100%;height:100%;background:linear-gradient(90deg,${t.accent2},${t.accent});box-shadow:0 0 8px ${t.accent};transform-origin:right center;transform:scaleX(0);transition:transform 0.08s linear;}</style><div class="bar"><div class="fill" id="fill"></div></div>`;
    document.documentElement.appendChild(host);
    const fill = shadow.getElementById("fill");
    const update = () => {
      const doc = document.documentElement;
      const maxS = Math.max(1, doc.scrollHeight - window.innerHeight);
      fill.style.transform = `scaleX(${doc.scrollHeight <= window.innerHeight + 20 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxS))})`;
    };
    if (readingBarListener) window.removeEventListener("scroll", readingBarListener);
    readingBarListener = update;
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function syncZenMode() {
    document.documentElement.classList.toggle("pw-zen-active", Boolean(state.zenMode));
    const existing = document.getElementById("pw-zen-exit-host");
    if (!state.zenMode) { if (existing) existing.remove(); return; }
    if (existing) existing.remove();
    const t = getTheme();
    const host = document.createElement("div");
    host.id = "pw-zen-exit-host";
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>.pill{position:fixed;bottom:16px;right:16px;z-index:2147483646;direction:rtl;font-family:"Vazirmatn",Tahoma,sans-serif;font-size:11px;font-weight:600;color:${t.text};background:${t.bg};border:1px solid ${t.border};border-right:3px solid ${t.accent};box-shadow:${t.shadow};backdrop-filter:blur(12px);padding:6px 12px;border-radius:999px;cursor:pointer;}</style><button class="pill" id="exit">خروج از تمرکز (Alt+Z)</button>`;
    shadow.getElementById("exit").addEventListener("click", () => { state.zenMode = false; syncZenMode(); saveCurrentSiteProfile(); showToast("حالت تمرکز خاموش شد."); });
    document.documentElement.appendChild(host);
  }

  function syncPrivacyBlur() {
    document.documentElement.classList.toggle("pw-blur-active", Boolean(state.privacyBlur));
    const existing = document.getElementById("pw-blur-exit-host");
    if (!state.privacyBlur) { if (existing) existing.remove(); return; }
    if (existing) existing.remove();
    const t = getTheme();
    const host = document.createElement("div");
    host.id = "pw-blur-exit-host";
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>.pill{position:fixed;top:14px;left:16px;z-index:2147483646;direction:rtl;font-family:"Vazirmatn",Tahoma,sans-serif;font-size:11px;font-weight:600;color:${t.text};background:${t.bg};border:1px solid ${t.accent};box-shadow:${t.shadow};backdrop-filter:blur(12px);padding:6px 12px;border-radius:999px;cursor:pointer;}</style><button class="pill" id="exit">حریم خصوصی فعال · خروج (Alt+B)</button>`;
    shadow.getElementById("exit").addEventListener("click", () => { state.privacyBlur = false; syncPrivacyBlur(); showToast("حالت حریم خصوصی خاموش شد."); });
    document.documentElement.appendChild(host);
  }

  function closeZoomModal() {
    const existing = document.getElementById("pw-zoom-modal-host");
    if (existing) { existing.remove(); return true; }
    return false;
  }

  function resolveZoomTarget(el) {
    if (!el || el.nodeType !== 1 || isOurHost(el)) return null;
    const preferred = el.closest("blockquote, pre, table, ms-chat-turn, [data-message-author-role], article, p, li, h1, h2, h3, h4, h5, h6, td, th, figcaption");
    if (preferred && !isOurHost(preferred) && (preferred.innerText || "").trim().length >= 1) return preferred;
    let cur = el;
    while (cur && cur.parentElement && cur !== document.body && cur !== document.documentElement) {
      if (!isOurHost(cur) && (cur.innerText || "").trim().length >= 1) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function triggerBlockFullscreenZoom() {
    const now = Date.now();
    if (now - lastZoomTriggerAt < 240) return;
    lastZoomTriggerAt = now;
    if (closeZoomModal()) return;

    const sel = window.getSelection();
    const selectedText = (sel?.toString() || "").trim();
    const hovered = document.elementFromPoint(lastPointer.x, lastPointer.y);

    let clone = null, rawText = "";
    if (selectedText.length >= 1 && sel.rangeCount > 0) {
      rawText = selectedText;
      const wrap = document.createElement("div");
      wrap.appendChild(sel.getRangeAt(0).cloneContents());
      clone = wrap;
    } else {
      const target = resolveZoomTarget(hovered || lastRightClickEl);
      if (!target) { showToast("موس را روی یک متن ببرید و Alt+Q بزنید."); return; }
      rawText = (target.innerText || target.textContent || "").trim();
      if (!rawText) { showToast("متنی در این بخش پیدا نشد."); return; }
      clone = target.cloneNode(true);
    }

    ensureFontLoaded(state.fontFamily, false);
    const t = getTheme();
    const fConf = FONT_CONFIG[state.fontFamily] || FONT_CONFIG.vazirmatn;
    clone.querySelectorAll("script, style, iframe, .pw-code-bar, button, mat-icon, ms-icon").forEach((n) => n.remove());

    const len = rawText.length;
    let currentSize = len <= 25 ? 54 : len <= 80 ? 40 : len <= 220 ? 31 : len <= 550 ? 25 : len <= 1200 ? 21 : 18.5;
    let isRtl = isPersianDominant(rawText);

    const host = document.createElement("div");
    host.id = "pw-zoom-modal-host";
    const shadow = host.attachShadow({ mode: "open" });

    shadow.innerHTML = `
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .backdrop { position: fixed; inset: 0; z-index: 2147483647; background: ${t.mode === "dark" ? "rgba(4,6,12,0.86)" : "rgba(15,23,42,0.45)"}; backdrop-filter: blur(18px); display: flex; align-items: center; justify-content: center; padding: 24px; animation: bgIn 0.18s ease forwards; }
        .sheet { width: min(1060px, 95vw); max-height: 92vh; background: ${t.bg}; color: ${t.text}; border: 1px solid ${t.border}; border-top: 2.5px solid ${t.accent}; border-radius: 22px; box-shadow: ${t.shadow}; display: flex; flex-direction: column; overflow: hidden; animation: zoomIn 0.24s cubic-bezier(0.18, 1.15, 0.32, 1) forwards; }
        .toolbar { direction: rtl; font-family: "Vazirmatn", Tahoma, sans-serif; display: flex; align-items: center; justify-content: space-between; padding: 11px 18px; border-bottom: 1px solid ${t.border}; background: ${t.surface}; }
        .title { font-size: 12px; font-weight: 700; color: ${t.accent}; }
        .btns { display: flex; align-items: center; gap: 6px; }
        .btn { border: 1px solid ${t.border}; background: ${t.bg}; color: ${t.text}; font-family: inherit; font-size: 11.5px; font-weight: 700; padding: 5px 10px; border-radius: 8px; cursor: pointer; transition: 0.15s; }
        .btn:hover { border-color: ${t.accent}; color: ${t.accent}; }
        .btn.close { background: ${t.accent}; color: ${t.onAccent}; border-color: transparent; }
        .content { padding: 34px 44px; overflow-y: auto; font-family: ${fConf.stack}; line-height: 1.9; word-break: break-word; white-space: pre-wrap; }
        .content pre, .content code { direction: ltr !important; text-align: left !important; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace !important; background: ${t.surface}; border-radius: 10px; }
        .content pre { padding: 16px; overflow-x: auto; font-size: 0.72em; margin: 14px 0; }
        .content code { padding: 2px 6px; font-size: 0.85em; }
        .content a { color: ${t.accent}; text-decoration: underline; }
        .content ul, .content ol { padding-inline-start: 1.5em; margin: 10px 0; }
        .content p { margin-bottom: 0.75em; }
        .content table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 0.78em; }
        .content th, .content td { border: 1px solid ${t.border}; padding: 8px 12px; }
        @keyframes bgIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes zoomIn { from { opacity: 0; transform: scale(0.9) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
      </style>
      <div class="backdrop" id="backdrop">
        <div class="sheet">
          <div class="toolbar">
            <span class="title">نمای زوم تمام‌صفحه · پرشیا وب</span>
            <div class="btns">
              <button class="btn" id="z-minus">A-</button>
              <button class="btn" id="z-plus">A+</button>
              <button class="btn" id="z-dir">تغییر جهت</button>
              <button class="btn" id="z-copy">کپی تمیز</button>
              <button class="btn close" id="z-close">بستن (Esc)</button>
            </div>
          </div>
          <div class="content" id="content"></div>
        </div>
      </div>
    `;

    const contentEl = shadow.getElementById("content");
    clone.removeAttribute("style");
    clone.querySelectorAll("[style]").forEach((n) => {
      n.style.removeProperty("font-size"); n.style.removeProperty("color");
      n.style.removeProperty("background"); n.style.removeProperty("background-color");
      n.style.removeProperty("max-height");
    });
    contentEl.appendChild(clone);

    const applyTypo = () => {
      contentEl.style.fontSize = `${currentSize}px`;
      contentEl.style.direction = isRtl ? "rtl" : "ltr";
      contentEl.style.textAlign = len <= 25 ? "center" : isRtl ? "right" : "left";
    };
    applyTypo();

    shadow.getElementById("z-plus").addEventListener("click", () => { currentSize = Math.min(84, currentSize + 4); applyTypo(); });
    shadow.getElementById("z-minus").addEventListener("click", () => { currentSize = Math.max(14, currentSize - 4); applyTypo(); });
    shadow.getElementById("z-dir").addEventListener("click", () => { isRtl = !isRtl; applyTypo(); });
    shadow.getElementById("z-copy").addEventListener("click", () => { navigator.clipboard?.writeText(cleanPersianText(rawText)).catch(() => {}); showToast("متن تمیز کپی شد."); });
    shadow.getElementById("z-close").addEventListener("click", closeZoomModal);
    shadow.getElementById("backdrop").addEventListener("click", (e) => { if (e.target.id === "backdrop") closeZoomModal(); });
    document.documentElement.appendChild(host);
  }

  function closeCommandPalette() {
    const el = document.getElementById("pw-cmd-palette-host");
    if (el) { el.remove(); return true; }
    return false;
  }

  function openCommandPalette() {
    if (closeCommandPalette()) return;
    ensureFontLoaded(state.fontFamily, false);
    const t = getTheme();

    const commands = [
      { id: "rtl", title: state.enabled ? "غیرفعال کردن راست‌چین و فونت" : "فعال کردن راست‌چین و فونت فارسی", sub: "Alt + R", run: () => { state.enabled = !state.enabled; applyTransformation({ animate: state.enabled, allowFallbackToast: true }); saveCurrentSiteProfile(); } },
      { id: "zoom", title: "زوم تمام‌صفحه روی متن زیر موس", sub: "Alt + Q", run: () => triggerBlockFullscreenZoom() },
      { id: "sniper", title: "حالت نشانه‌گر دستی (کلیک روی بلاک)", sub: "Alt + S", run: () => { if (sniperActive) stopSniperMode(); else startSniperMode(); } },
      { id: "zen", title: state.zenMode ? "خاموش کردن حالت تمرکز مطالعه" : "روشن کردن حالت تمرکز مطالعه (Zen)", sub: "Alt + Z", run: () => { state.zenMode = !state.zenMode; syncZenMode(); saveCurrentSiteProfile(); } },
      { id: "blur", title: state.privacyBlur ? "خاموش کردن حریم خصوصی" : "روشن کردن حریم خصوصی فوری (Blur)", sub: "Alt + B", run: () => { state.privacyBlur = !state.privacyBlur; syncPrivacyBlur(); } },
      { id: "ruler", title: state.readingRuler ? "خاموش کردن خط‌کش مطالعه" : "روشن کردن خط‌کش تمرکز مطالعه", sub: "مطالعه", run: () => { state.readingRuler = !state.readingRuler; syncReadingRuler(); persistStateKeys({ pw_readingRuler: state.readingRuler }); saveCurrentSiteProfile(); } },
      { id: "warm", title: state.warmPaper ? "خاموش کردن کاغذ گرم شب" : "روشن کردن کاغذ گرم شب", sub: "چشم‌پسند", run: () => { state.warmPaper = !state.warmPaper; syncRootVars(); persistStateKeys({ pw_warmPaper: state.warmPaper }); saveCurrentSiteProfile(); } },
      { id: "f-vazir", title: "تغییر فونت به وزیرمتن", sub: "فونت", run: () => switchFontQuick("vazirmatn") },
      { id: "f-estedad", title: "تغییر فونت به استعداد", sub: "فونت", run: () => switchFontQuick("estedad") },
      { id: "f-yekan", title: "تغییر فونت به ایران یکان", sub: "فونت", run: () => switchFontQuick("iranyekan") },
      { id: "a-parto", title: "انیمیشن: پرتو (سه‌بعدی از راست)", sub: "انیمیشن", run: () => switchAnimQuick("parto") },
      { id: "a-mowj", title: "انیمیشن: موج (ابریشمی و شناور)", sub: "انیمیشن", run: () => switchAnimQuick("mowj") },
      { id: "a-bargh", title: "انیمیشن: برق (کشسان و سریع)", sub: "انیمیشن", run: () => switchAnimQuick("bargh") },
      ...Object.entries(THEMES).map(([k, v]) => ({
        id: `t-${k}`, title: `تغییر تم به ${v.label}`, sub: v.mode === "dark" ? "تیره" : "روشن",
        run: () => { state.theme = k; syncRootVars(); persistStateKeys({ pw_theme: k }); showToast(`تم ${v.label} فعال شد.`); }
      })),
      { id: "help", title: "باز کردن راهنمای کامل و تست کیبورد", sub: "راهنما", run: () => chrome.runtime.sendMessage({ type: "OPEN_HELP" }) }
    ];

    const host = document.createElement("div");
    host.id = "pw-cmd-palette-host";
    const shadow = host.attachShadow({ mode: "open" });

    shadow.innerHTML = `
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .bg { position: fixed; inset: 0; z-index: 2147483647; background: ${t.mode === "dark" ? "rgba(4,6,12,0.62)" : "rgba(15,23,42,0.28)"}; backdrop-filter: blur(8px); display: flex; align-items: flex-start; justify-content: center; padding-top: 13vh; }
        .box { width: min(500px, 92vw); direction: rtl; font-family: "Vazirmatn", Tahoma, sans-serif; background: ${t.bg}; color: ${t.text}; border: 1px solid ${t.border}; border-top: 2px solid ${t.accent}; border-radius: 16px; box-shadow: ${t.shadow}; overflow: hidden; animation: pop 0.16s cubic-bezier(0.2, 1.15, 0.32, 1); }
        .in-wrap { padding: 12px 14px; border-bottom: 1px solid ${t.border}; display: flex; align-items: center; gap: 8px; }
        input { flex: 1; border: none; background: transparent; color: ${t.text}; font-family: inherit; font-size: 13.5px; font-weight: 600; outline: none; }
        input::placeholder { color: ${t.muted}; font-weight: 400; }
        .esc { font-family: ui-monospace, monospace; font-size: 10px; color: ${t.muted}; background: ${t.surface}; padding: 2px 6px; border-radius: 5px; border: 1px solid ${t.border}; }
        .live { padding: 10px 14px; background: color-mix(in srgb, ${t.accent} 13%, transparent); border-bottom: 1px solid ${t.border}; display: none; align-items: center; justify-content: space-between; cursor: pointer; }
        .live.show { display: flex; }
        .live-m { font-size: 13px; font-weight: 800; color: ${t.accent}; }
        .live-s { font-size: 10.5px; color: ${t.muted}; }
        .list { max-height: 300px; overflow-y: auto; padding: 6px; display: flex; flex-direction: column; gap: 2px; }
        .row { width: 100%; border: none; background: transparent; color: ${t.text}; text-align: right; font-family: inherit; padding: 8px 11px; border-radius: 9px; cursor: pointer; display: flex; align-items: center; justify-content: space-between; font-size: 12px; font-weight: 600; }
        .row:hover, .row.sel { background: color-mix(in srgb, ${t.accent} 15%, transparent); color: ${t.accent}; }
        .sub { font-size: 10px; color: ${t.muted}; font-family: ui-monospace, "Vazirmatn", sans-serif; }
        @keyframes pop { from { opacity: 0; transform: translateY(-10px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
      </style>
      <div class="bg" id="bg">
        <div class="box">
          <div class="in-wrap">
            <input id="q" placeholder="جستجوی دستور، یا تایپ کن: 3:00 PM EST · 2026-11-27 · 100 Mbps · sghl" />
            <span class="esc">Esc</span>
          </div>
          <div class="live" id="live">
            <div><div class="live-m" id="lm"></div><div class="live-s" id="ls"></div></div>
            <span class="esc">Enter کپی</span>
          </div>
          <div class="list" id="list"></div>
        </div>
      </div>
    `;

    const input = shadow.getElementById("q"), listEl = shadow.getElementById("list");
    const liveEl = shadow.getElementById("live"), lm = shadow.getElementById("lm"), ls = shadow.getElementById("ls");
    let filtered = commands.slice(), selIdx = 0, liveCopyVal = null;

    const renderList = () => {
      listEl.innerHTML = "";
      filtered.forEach((cmd, i) => {
        const btn = document.createElement("button");
        btn.className = `row ${i === selIdx ? "sel" : ""}`;
        const tSpan = document.createElement("span"); tSpan.textContent = cmd.title;
        const sSpan = document.createElement("span"); sSpan.className = "sub"; sSpan.textContent = cmd.sub;
        btn.append(tSpan, sSpan);
        btn.addEventListener("click", () => { closeCommandPalette(); cmd.run(); });
        listEl.appendChild(btn);
      });
    };

    const updateQuery = () => {
      const q = input.value.trim();
      liveCopyVal = null; liveEl.classList.remove("show");
      if (q) {
        const smart = detectSmartInfo(q);
        if (smart) { lm.textContent = smart.main; ls.textContent = smart.sub; liveCopyVal = smart.copy; liveEl.classList.add("show"); }
        else if (looksLikeWrongKeyboard(q)) { const fa = enToFaLayout(q); lm.textContent = fa; ls.textContent = "تبدیل کیبورد انگلیسی به فارسی"; liveCopyVal = fa; liveEl.classList.add("show"); }
      }
      const low = q.toLowerCase();
      filtered = q ? commands.filter((c) => c.title.toLowerCase().includes(low) || c.sub.toLowerCase().includes(low)) : commands.slice();
      selIdx = 0; renderList();
    };

    liveEl.addEventListener("click", () => { if (liveCopyVal) { navigator.clipboard?.writeText(liveCopyVal).catch(() => {}); showToast(`کپی شد: ${liveCopyVal}`); } closeCommandPalette(); });
    input.addEventListener("input", updateQuery);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); closeCommandPalette(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); if (filtered.length) { selIdx = (selIdx + 1) % filtered.length; renderList(); } }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (filtered.length) { selIdx = (selIdx - 1 + filtered.length) % filtered.length; renderList(); } }
      else if (e.key === "Enter") {
        e.preventDefault();
        if (liveCopyVal && !filtered.length) { navigator.clipboard?.writeText(liveCopyVal).catch(() => {}); showToast(`کپی شد: ${liveCopyVal}`); closeCommandPalette(); }
        else if (filtered[selIdx]) { const run = filtered[selIdx].run; closeCommandPalette(); run(); }
        else if (liveCopyVal) { navigator.clipboard?.writeText(liveCopyVal).catch(() => {}); showToast(`کپی شد: ${liveCopyVal}`); closeCommandPalette(); }
      }
    });

    shadow.getElementById("bg").addEventListener("click", (e) => { if (e.target.id === "bg") closeCommandPalette(); });
    document.documentElement.appendChild(host);
    renderList();
    setTimeout(() => input.focus(), 10);
  }

  function persistStateKeys(obj) { try { chrome.storage.local.set(obj); } catch { /* ignore */ } }

  function switchFontQuick(fontKey) {
    state.fontFamily = fontKey; state.enabled = true;
    persistStateKeys({ pw_fontFamily: fontKey });
    applyTransformation({ animate: false, allowFallbackToast: false });
    saveCurrentSiteProfile();
    showToast(`فونت به ${FONT_CONFIG[fontKey]?.family || fontKey} تغییر کرد.`);
  }

  function switchAnimQuick(animKey) {
    state.animType = animKey; state.animEnabled = true;
    persistStateKeys({ pw_animType: animKey, pw_animEnabled: true });
    if (state.enabled) applyTransformation({ animate: true, allowFallbackToast: false });
    const names = { parto: "پرتو", mowj: "موج", bargh: "برق" };
    showToast(`انیمیشن روی «${names[animKey]}» تنظیم شد.`);
  }

  function applyReadingSliders() {
    if (state.enabled && state.lineHeight > 0) {
      document.documentElement.style.setProperty("--pw-lh", String(state.lineHeight));
      document.documentElement.classList.add("pw-lh-active");
    } else {
      document.documentElement.classList.remove("pw-lh-active");
      document.documentElement.style.removeProperty("--pw-lh");
    }

    const targets = document.querySelectorAll('.pw-font-target, [data-pw-rtl="1"]');
    if (!state.enabled || state.fontScale === 100) {
      targets.forEach((el) => { if (el.dataset.pwBaseFs) { el.style.removeProperty("font-size"); delete el.dataset.pwBaseFs; } });
      return;
    }

    const mult = state.fontScale / 100;
    const bases = [];
    targets.forEach((el) => {
      if (el.parentElement?.closest('.pw-font-target, [data-pw-rtl="1"]')) return;
      let base = parseFloat(el.dataset.pwBaseFs);
      if (!Number.isFinite(base)) {
        base = parseFloat(window.getComputedStyle(el).fontSize);
        if (Number.isFinite(base) && base > 0) el.dataset.pwBaseFs = String(base);
      }
      if (Number.isFinite(base)) bases.push([el, base]);
    });
    bases.forEach(([el, base]) => el.style.setProperty("font-size", `${(base * mult).toFixed(2)}px`, "important"));
  }

  function resetReadingSliders() {
    document.documentElement.classList.remove("pw-lh-active");
    document.documentElement.style.removeProperty("--pw-lh");
    document.querySelectorAll("[data-pw-base-fs]").forEach((el) => { el.style.removeProperty("font-size"); delete el.dataset.pwBaseFs; });
  }

  function toPersianDigitsSafe(str) {
    return str.replace(/\b\d+\b/g, (match, offset, full) => {
      const before = full.slice(Math.max(0, offset - 8), offset);
      if (/(https?:|www\.|@|[a-zA-Z]$)/.test(before)) return match;
      return match.replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
    });
  }

  function cleanPersianText(str) {
    return str
      .replace(/[\u064A\u0649]/g, "ی").replace(/\u0643/g, "ک")
      .replace(/\b(ن?می)\s+([\u0600-\u06FF]{2,})/g, "$1\u200c$2")
      .replace(/([\u0600-\u06FF]{2,})\s+(ها|های|هایی|هایم|هایت|هایش|تر|ترین)\b/g, "$1\u200c$2")
      .replace(/\*{1,3}([^*]+)\*{1,3}/g, "$1").replace(/^#{1,6}\s+/gm, "").trim();
  }

  function restorePersianPolish() {
    modifiedTextNodes.forEach((node) => { const orig = originalTextMap.get(node); if (typeof orig === "string") node.nodeValue = orig; });
    modifiedTextNodes.clear();
  }

  function applyPersianPolish(root = document.body) {
    if (!state.enabled || (!state.polishArabic && !state.polishDigits)) { restorePersianPolish(); return; }
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || SKIP_TAGS.has(p.tagName) || isOurHost(p)) return NodeFilter.FILTER_REJECT;
        if (p.closest('code, pre, kbd, samp, textarea, input, [contenteditable="true"], svg, math, ms-code-block, mat-icon, ms-icon, button')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) {
      const orig = originalTextMap.has(node) ? originalTextMap.get(node) : node.nodeValue;
      let next = orig;
      if (state.polishArabic && /[\u064A\u0649\u0643]/.test(next)) next = next.replace(/[\u064A\u0649]/g, "ی").replace(/\u0643/g, "ک");
      if (state.polishDigits && PERSIAN_REGEX.test(next) && /\d/.test(next)) next = toPersianDigitsSafe(next);
      if (next !== orig) {
        if (!originalTextMap.has(node)) originalTextMap.set(node, orig);
        if (node.nodeValue !== next) node.nodeValue = next;
        modifiedTextNodes.add(node);
      } else if (modifiedTextNodes.has(node)) { node.nodeValue = orig; modifiedTextNodes.delete(node); }
    }
  }

  function applyTransformation({ animate = true, allowFallbackToast = false } = {}) {
    syncRootVars();
    syncZenMode();
    syncPrivacyBlur();
    syncReadingBar();
    syncReadingRuler();

    if (state.codeCollapse) enhanceCodeBlocks(document.body);
    else removeAllCodeBars();

    if (!state.enabled) { removeTransformation(); return { count: 0 }; }

    document.documentElement.classList.add("pw-active", "pw-font-enabled");
    ensureFontLoaded(state.fontFamily, state.persianOnlyFont);

    clearAllDirs();
    clearAllFonts();

    const nativeRtl = isNativelyRtlPage();
    const { allBlocks, persianBlocks, englishBlocks, layoutHints } = collectTargetsBatch(document.body);

    const fontList = state.persianOnlyFont ? persianBlocks : allBlocks;
    fontList.forEach((el) => applyFontBatchItem(el, layoutHints.get(el)));

    let targetRtl = [];
    if (nativeRtl && state.mode === "smart") {
      targetRtl = [];
      if (allowFallbackToast) showToast("این سایت از قبل راست‌چین است — فونت فارسی اعمال شد.");
    } else if (state.mode === "all") {
      targetRtl = allBlocks;
    } else {
      targetRtl = persianBlocks;
      if (persianBlocks.length === 0 && allowFallbackToast) {
        showToast("متن فارسی یافت نشد — متن‌های انگلیسی دست‌نخورده ماندند.");
      }
    }

    targetRtl.forEach((el) => applyRtlBatchItem(el, layoutHints.get(el)));
    if (targetRtl.length > 0) {
      applyListsAndTablesRtl(document.body, state.mode === "all");
      if (state.mode === "smart") englishBlocks.forEach(lockEnglishLtr);
    }

    applyReadingSliders();
    applyPersianPolish(document.body);

    if (animate && targetRtl.length > 0) playBlockAnimation(targetRtl);

    startObserver();
    return { count: targetRtl.length };
  }

  function removeTransformation() {
    stopObserver();
    restorePersianPolish();
    resetReadingSliders();
    clearAllDirs();
    clearAllFonts();
    document.documentElement.classList.remove("pw-active", "pw-font-enabled", "pw-font-all");
  }

  function startObserver() {
    if (observer || !document.body) return;
    const isStreamingAI = IS_AI_SITE && state.aiBoost;
    observer = new MutationObserver((mutations) => {
      const relevant = mutations.some((m) => (m.addedNodes?.length > 0) || (isStreamingAI && m.type === "characterData"));
      if (!relevant || rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        setTimeout(() => {
          rafPending = false;
          if (state.codeCollapse) enhanceCodeBlocks(document.body);
          if (!state.enabled) return;
          const nativeRtl = isNativelyRtlPage();
          const { allBlocks, persianBlocks, englishBlocks, layoutHints } = collectTargetsBatch(document.body);
          const fontList = state.persianOnlyFont ? persianBlocks : allBlocks;
          fontList.forEach((el) => {
            if (!el.classList.contains("pw-font-target")) applyFontBatchItem(el, layoutHints.get(el));
          });
          if (!(nativeRtl && state.mode === "smart")) {
            const rtlList = state.mode === "all" ? allBlocks : persianBlocks;
            rtlList.forEach((el) => { if (el.getAttribute("data-pw-rtl") !== "1") applyRtlBatchItem(el, layoutHints.get(el)); });
            if (rtlList.length > 0) {
              applyListsAndTablesRtl(document.body, state.mode === "all");
              if (state.mode === "smart") englishBlocks.forEach(lockEnglishLtr);
            }
          }
          applyReadingSliders();
          if (state.polishArabic || state.polishDigits) applyPersianPolish(document.body);
        }, isStreamingAI ? 110 : 300);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: isStreamingAI });
  }

  function stopObserver() {
    if (observer) { observer.disconnect(); observer = null; }
    rafPending = false;
  }

  function getActiveKeyMaps() {
    const base = KB_PRESETS[state.kbLayout] || KB_PRESETS["win-standard"];
    const enToFa = { ...base };
    if (state.kbCustom && typeof state.kbCustom === "object") {
      Object.entries(state.kbCustom).forEach(([enKey, faChar]) => { if (enKey && faChar) enToFa[enKey] = faChar; });
    }
    const faToEn = {};
    Object.entries(enToFa).forEach(([en, fa]) => { if (!faToEn[fa]) faToEn[fa] = en; });
    faToEn["ي"] = faToEn["ی"] || "d";
    faToEn["ك"] = faToEn["ک"] || ";";
    return { enToFa, faToEn };
  }

  const COMMON_FA = new Set([
    "سلام","خوبی","خوبم","خوب","چطوری","من","تو","ما","شما","او","این","اون","آن","است","هست","نیست","بود","شد","شده","میشه",
    "می","میخوام","میخواهم","برای","برام","دارم","داره","دارد","خیلی","عالی","ممنون","مرسی","لطفا","چرا","چطور","کجا","چقدر","همه",
    "هیچ","فقط","ولی","اما","چون","اگر","اگه","باشه","بله","نه","آره","بگو","بده","کن","بکن","بزن","ببین","برو","بیا","اینجا","اونجا",
    "امروز","فردا","دیروز","الان","بعد","قبل","درباره","سایت","صفحه","متن","فونت","عکس","کد","کار","زمان","تاریخ","چیز","یکی","روی",
    "توی","داخل","جدید","قدیمی","بزرگ","کوچیک","زیاد","کم","درست","اشتباه","فارسی","انگلیسی","مانی","ایران","پرشیا","وب","که","به",
    "را","از","با","در","تا","هم","یا","چه","کی","پس","باز","دیگه","بیشتر","بهتر","بد","واقعا","اصلا","حتما","فکر","میکنم","میکنه",
    "نمیشه","نمیکنه","نداره","ندارم","میگم","میگه","باید","شاید","همین","همان","چند","تست","لوگو","طراحی","چیه","پدر","پسر","پنج","پیام"
  ]);

  const COMMON_EN = new Set([
    "the","and","for","you","are","with","this","that","from","have","not","but","what","how","why","who","can","will","hello","hi",
    "please","write","code","make","create","help","good","great","thanks","test","google","react","python","javascript","css","html",
    "api","json","file","update","fix","add","show","get","set","new","all","one","two","is","it","in","to","of","on","my","me","we",
    "they","he","she","do","does","did","was","were","be","been","just","like","want","need","use","work","name","time","day","date",
    "text","font","logo","design","icon","app","web","chrome","extension","minimal","dark","light","theme","color","english",
    "npm","src","btn","svg","png","jpg","pdf","url","rgb","rtl","ltr","xml","sql","php","cmd","git","dir","var","const","let","int","str","def"
  ]);

  function enToFaLayout(text) {
    const { enToFa } = getActiveKeyMaps();
    return Array.from(text).map((ch) => enToFa[ch] ?? enToFa[ch.toLowerCase()] ?? ch).join("");
  }

  function convertKeyboardLayout(text) {
    if (!text) return "";
    const { enToFa, faToEn } = getActiveKeyMaps();
    const faCount = (text.match(/[\u0600-\u06FF]/g) || []).length;
    const enCount = (text.match(/[a-zA-Z]/g) || []).length;
    if (faCount > enCount) return Array.from(text).map((ch) => faToEn[ch] ?? ch).join("");
    return Array.from(text).map((ch) => enToFa[ch] ?? enToFa[ch.toLowerCase()] ?? ch).join("");
  }

  function looksLikeWrongKeyboard(text) {
    const t = (text || "").trim();
    if (t.length < 3 || t.length > 260 || PERSIAN_REGEX.test(t)) return false;
    if (/(https?:\/\/|www\.|@|=>|\{\}|\(\))/.test(t)) return false;
    const tokens = t.split(/\s+/).filter(Boolean);
    if (!tokens.length) return false;
    let score = 0;
    for (const tok of tokens) {
      const low = tok.toLowerCase();
      if (/[a-z][,;'[\]\\`][a-z]|[,;'[\]\\`][a-z]{2,}|[a-z]{2,}[;'[\]\\`]/i.test(low)) score += 3.0;
      const faTok = enToFaLayout(tok).replace(/[.!؟،]+$/, "");
      if (COMMON_FA.has(faTok)) score += 2.6;
      const cleanEn = low.replace(/^[^a-z]+|[^a-z]+$/g, "");
      if (COMMON_EN.has(cleanEn)) score -= 2.5;
      else if (cleanEn.length >= 3 && !/[aeiouy]/.test(cleanEn)) score += 1.6;
    }
    return score >= 2.2;
  }

  function pulseElement(el) {
    if (!el?.classList) return;
    el.classList.remove("pw-keyfix-pulse");
    void el.offsetWidth;
    el.classList.add("pw-keyfix-pulse");
    setTimeout(() => el.classList.remove("pw-keyfix-pulse"), 500);
  }

  function replaceEditableText(el, newText) {
    if (!el) return;
    if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") {
      const setter = Object.getOwnPropertyDescriptor(
        el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, "value"
      )?.set;
      if (setter) setter.call(el, newText);
      else el.value = newText;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (el.isContentEditable) {
      el.focus();
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(el);
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("insertText", false, newText);
    }
    el.setAttribute("dir", "auto");
    pulseElement(el);
  }

  let activeSuggestTarget = null, activeSuggestConverted = "", dismissedRawText = "", suggestTimer = null;
  function hideKeySuggestion() { activeSuggestTarget = null; activeSuggestConverted = ""; const el = document.getElementById("pw-key-suggest-host"); if (el) el.remove(); }

  function showKeySuggestion(target, converted) {
    const prev = document.getElementById("pw-key-suggest-host");
    if (prev) prev.remove();
    activeSuggestTarget = target;
    activeSuggestConverted = converted;
    const r = target.getBoundingClientRect(), t = getTheme();
    const preview = converted.length > 34 ? converted.slice(0, 34) + "…" : converted;
    const top = r.top > 56 ? r.top - 42 : Math.min(window.innerHeight - 48, r.bottom + 8);
    const left = Math.max(12, Math.min(window.innerWidth - 315, r.right - 295));

    const host = document.createElement("div");
    host.id = "pw-key-suggest-host";
    const shadow = host.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>.bar{position:fixed;left:${left}px;top:${top}px;z-index:2147483647;direction:rtl;font-family:"Vazirmatn",Tahoma,sans-serif;display:flex;align-items:center;gap:7px;padding:5px 9px;border-radius:10px;background:${t.bg};color:${t.text};border:1px solid ${t.accent};box-shadow:${t.shadow};backdrop-filter:blur(14px);animation:pop 0.16s cubic-bezier(0.22,1.2,0.36,1);}.txt{font-size:11px;font-weight:600;max-width:175px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}.apply{border:none;background:${t.accent};color:${t.onAccent};font-family:inherit;font-size:10px;font-weight:800;padding:3px 8px;border-radius:6px;cursor:pointer;}.cls{border:none;background:transparent;color:${t.muted};font-size:13px;cursor:pointer;padding:0 3px;}@keyframes pop{from{opacity:0;transform:translateY(4px) scale(0.96);}to{opacity:1;transform:translateY(0) scale(1);}}</style><div class="bar"><span class="txt" id="pv"></span><button class="apply" id="go">تبدیل (Tab)</button><button class="cls" id="no">×</button></div>`;
    shadow.getElementById("pv").textContent = `← ${preview}`;
    shadow.getElementById("go").addEventListener("mousedown", (e) => { e.preventDefault(); replaceEditableText(target, converted); hideKeySuggestion(); });
    shadow.getElementById("no").addEventListener("mousedown", (e) => { e.preventDefault(); dismissedRawText = getEditableText(target); hideKeySuggestion(); });
    document.documentElement.appendChild(host);
  }

  function getEditableText(el) {
    if (!el) return "";
    if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") return el.value || "";
    if (el.isContentEditable) return el.innerText || el.textContent || "";
    return "";
  }

  function resolveEditableFromEvent(e) {
    const raw = (e.composedPath && e.composedPath()[0]) || e.target;
    if (!raw || raw.nodeType !== 1 || isOurHost(raw)) return null;
    if (raw.tagName === "TEXTAREA" || raw.tagName === "INPUT") {
      if (raw.tagName === "INPUT" && !["text", "search", "url", ""].includes((raw.type || "").toLowerCase())) return null;
      return raw;
    }
    return raw.closest?.('[contenteditable="true"]') || null;
  }

  function applySmartComposer(el) {
    if (!state.smartComposer || !el || isOurHost(el)) return;
    if (el.tagName === "TEXTAREA" || el.tagName === "INPUT") { el.setAttribute("dir", "auto"); el.style.unicodeBidi = "plaintext"; return; }
    if (el.isContentEditable) {
      el.setAttribute("dir", "auto");
      el.querySelectorAll("p, div").forEach((b) => { if (!b.getAttribute("dir")) b.setAttribute("dir", "auto"); });
    }
  }

  document.addEventListener("focusin", (e) => { const el = resolveEditableFromEvent(e); if (el) applySmartComposer(el); }, true);

  document.addEventListener("input", (e) => {
    const el = resolveEditableFromEvent(e);
    if (!el) return;
    applySmartComposer(el);
    if (!state.keySuggest) return;
    clearTimeout(suggestTimer);
    suggestTimer = setTimeout(() => {
      const val = getEditableText(el).trim();
      if (!val || val === dismissedRawText) { hideKeySuggestion(); return; }
      if (looksLikeWrongKeyboard(val)) showKeySuggestion(el, enToFaLayout(val));
      else hideKeySuggestion();
    }, 220);
  }, true);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (closeCommandPalette()) return; if (closeZoomModal()) return; }
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === "KeyK") { e.preventDefault(); openCommandPalette(); return; }
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === "KeyQ") { e.preventDefault(); triggerBlockFullscreenZoom(); return; }
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === "KeyB") {
      e.preventDefault();
      state.privacyBlur = !state.privacyBlur;
      syncPrivacyBlur();
      showToast(state.privacyBlur ? "حالت حریم خصوصی فعال شد (موس روی هر خط آن را واضح می‌کند)" : "حالت حریم خصوصی خاموش شد.");
      return;
    }
    if (activeSuggestTarget && e.key === "Tab" && !e.shiftKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault(); e.stopPropagation();
      replaceEditableText(activeSuggestTarget, activeSuggestConverted);
      hideKeySuggestion();
    } else if (activeSuggestTarget && e.key === "Escape") {
      dismissedRawText = getEditableText(activeSuggestTarget);
      hideKeySuggestion();
    }
  }, true);

  document.addEventListener("focusout", () => { setTimeout(hideKeySuggestion, 180); }, true);

  function fixKeyboardManual(fallbackText = "") {
    const active = document.activeElement;
    if (active && (active.tagName === "TEXTAREA" || active.tagName === "INPUT")) {
      const start = active.selectionStart ?? 0, end = active.selectionEnd ?? 0;
      const hasSel = end > start;
      const src = hasSel ? active.value.slice(start, end) : active.value;
      if (!src.trim()) { showToast("متنی برای اصلاح وجود ندارد."); return; }
      const fixed = convertKeyboardLayout(src);
      replaceEditableText(active, hasSel ? active.value.slice(0, start) + fixed + active.value.slice(end) : fixed);
      showToast("متن کیبورد اشتباه اصلاح شد.");
      return;
    }
    const sel = window.getSelection();
    const raw = (sel?.toString() || fallbackText || "").trim();
    if (!raw) { showToast("متنی انتخاب نشده است."); return; }
    const fixed = convertKeyboardLayout(raw);
    navigator.clipboard?.writeText(fixed).catch(() => {});
    showToast(`اصلاح و کپی شد: «${fixed.slice(0, 70)}»`, 4200);
  }

  const TZ_OFFSETS = {
    utc: 0, gmt: 0, est: -300, edt: -240, et: -300, cst: -360, cdt: -300, ct: -360,
    mst: -420, mdt: -360, mt: -420, pst: -480, pdt: -420, pt: -480,
    bst: 60, cet: 60, cest: 120, eet: 120, eest: 180, trt: 180, gst: 240, ist: 330, jst: 540, kst: 540, aest: 600
  };

  function parseTimezoneToTehran(str) {
    if (!str || str.length > 90) return null;
    const s = toAsciiDigits(str).trim();
    const m = s.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\s*(UTC|GMT|EST|EDT|CST|CDT|MST|MDT|PST|PDT|BST|CET|CEST|EET|EEST|IST|JST|KST|AEST|GST|TRT|ET|PT|CT|MT)(?:([+-])(\d{1,2})(?::?(\d{2}))?)?\b/i);
    if (!m) return null;
    let hh = Number(m[1]);
    const mm = Number(m[2] || 0), ampm = (m[3] || "").toLowerCase(), tz = m[4].toLowerCase();
    if (mm > 59 || hh > 23) return null;
    if (ampm) {
      if (hh < 1 || hh > 12) return null;
      if (ampm === "pm" && hh !== 12) hh += 12;
      else if (ampm === "am" && hh === 12) hh = 0;
    } else if (m[2] === undefined && m[5] === undefined) return null;

    let offset = TZ_OFFSETS[tz] ?? 0;
    if ((tz === "utc" || tz === "gmt") && m[5]) offset = (m[5] === "+" ? 1 : -1) * (Number(m[6]) * 60 + Number(m[7] || 0));

    let tehranMin = hh * 60 + mm - offset + 210;
    let dayShift = 0;
    while (tehranMin >= 1440) { tehranMin -= 1440; dayShift++; }
    while (tehranMin < 0) { tehranMin += 1440; dayShift--; }
    const th = String(Math.floor(tehranMin / 60)).padStart(2, "0"), tm = String(tehranMin % 60).padStart(2, "0");
    const shiftTxt = dayShift > 0 ? " (روز بعد)" : dayShift < 0 ? " (روز قبل)" : "";
    const out = `${toFaStr(th)}:${toFaStr(tm)} به وقت تهران${shiftTxt}`;
    return { kind: "time", main: out, sub: `${m[0]} ← ساعت ایران (UTC+۳:۳۰)`, copy: out };
  }

  const JALALI_MONTHS = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
  const FA_WEEKDAYS = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنج‌شنبه", "جمعه", "شنبه"];
  const EN_MONTHS = {
    jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
    may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8,
    sep: 9, sept: 9, september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12
  };
  const FA_GREGORIAN_MONTHS = {
    "ژانویه": 1, "فوریه": 2, "مارس": 3, "آوریل": 4, "آپریل": 4, "مه": 5,
    "ژوئن": 6, "ژوئیه": 7, "جولای": 7, "اوت": 8, "آگوست": 8,
    "سپتامبر": 9, "اکتبر": 10, "نوامبر": 11, "دسامبر": 12
  };
  const FA_GREG_REGEX = new RegExp(`(?:^|[^\\d])(\\d{1,2})\\s+(${Object.keys(FA_GREGORIAN_MONTHS).join("|")})(?:\\s+(19\\d{2}|20\\d{2}))?(?!\\d)`);

  function gregorianToJalali(gy, gm, gd) {
    const gdm = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
    const gy2 = gm > 2 ? gy + 1 : gy;
    let days = 355666 + 365 * gy + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) + gd + gdm[gm - 1];
    let jy = -1595 + 33 * Math.floor(days / 12053);
    days %= 12053;
    jy += 4 * Math.floor(days / 1461);
    days %= 1461;
    if (days > 365) { jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
    const jm = days < 186 ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
    const jd = days < 186 ? 1 + (days % 31) : 1 + ((days - 186) % 30);
    return { jy, jm, jd };
  }

  function isValidGregorian(y, m, d) {
    if (y < 1900 || y > 2099 || m < 1 || m > 12 || d < 1 || d > 31) return false;
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
  }

  function parseSmartDate(str) {
    if (!str || str.length > 140) return null;
    const s = toAsciiDigits(str).trim();
    const now = new Date();

    let m = s.match(/(?:^|[^\d])(19\d{2}|20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})(?!\d)/);
    if (m && isValidGregorian(+m[1], +m[2], +m[3])) return { y: +m[1], m: +m[2], d: +m[3], rel: false };

    m = s.match(FA_GREG_REGEX);
    if (m) { const d = +m[1], mo = FA_GREGORIAN_MONTHS[m[2]], y = m[3] ? +m[3] : now.getFullYear(); if (mo && isValidGregorian(y, mo, d)) return { y, m: mo, d, rel: false }; }

    m = s.match(/\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:(?:,|\s)+\s*(19\d{2}|20\d{2}))?\b/i);
    if (m) { const mo = EN_MONTHS[m[1].toLowerCase()], d = +m[2], y = m[3] ? +m[3] : now.getFullYear(); if (mo && isValidGregorian(y, mo, d)) return { y, m: mo, d, rel: false }; }

    m = s.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\.?(?:,?\s+(19\d{2}|20\d{2}))?\b/i);
    if (m) { const d = +m[1], mo = EN_MONTHS[m[2].toLowerCase()], y = m[3] ? +m[3] : now.getFullYear(); if (mo && isValidGregorian(y, mo, d)) return { y, m: mo, d, rel: false }; }

    if (/\byesterday\b/i.test(s)) { const dt = new Date(now.getTime() - 86400000); return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate(), rel: true }; }
    if (/\btomorrow\b/i.test(s)) { const dt = new Date(now.getTime() + 86400000); return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate(), rel: true }; }
    if (/\blast\s+week\b/i.test(s)) { const dt = new Date(now.getTime() - 7 * 86400000); return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate(), rel: true }; }

    m = s.match(/\b(\d{1,3})\s*(d|day|days|w|wk|wks|week|weeks|mo|month|months|y|yr|yrs|year|years)\s+ago\b/i);
    if (m) {
      const v = +m[1], u = m[2].toLowerCase();
      const days = u.startsWith("d") ? v : u.startsWith("w") ? v * 7 : u.startsWith("mo") ? v * 30 : v * 365;
      const dt = new Date(now.getTime() - days * 86400000);
      return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate(), rel: true };
    }

    m = s.match(/(?:^|[^\d])(\d{1,2})([-/.])(\d{1,2})\2(19\d{2}|20\d{2})(?!\d)/);
    if (m) {
      const a = +m[1], sep = m[2], b = +m[3], y = +m[4];
      const mo = a > 12 ? b : b > 12 ? a : sep === "." ? b : a;
      const d = a > 12 ? a : b > 12 ? b : sep === "." ? a : b;
      if (isValidGregorian(y, mo, d)) return { y, m: mo, d, rel: false };
    }
    return null;
  }

  function formatJalaliObj({ y, m, d, rel }) {
    const { jy, jm, jd } = gregorianToJalali(y, m, d);
    const wd = FA_WEEKDAYS[new Date(y, m - 1, d).getDay()];
    const pad = (n) => toFaStr(String(n).padStart(2, "0"));
    return {
      main: `${wd}، ${toFaStr(jd)} ${JALALI_MONTHS[jm - 1]} ${toFaStr(jy)}`,
      sub: `${rel ? "تقریبی · " : ""}شمسی: ${toFaStr(jy)}/${pad(jm)}/${pad(jd)}`,
      copy: `${toFaStr(jy)}/${pad(jm)}/${pad(jd)} (${wd}، ${toFaStr(jd)} ${JALALI_MONTHS[jm - 1]} ${toFaStr(jy)})`
    };
  }

  function parseForeignUnit(str) {
    if (!str || str.length > 100) return null;
    const s = toAsciiDigits(str).trim();
    const num = (v) => Number(String(v).replace(/,/g, ""));
    let m;

    m = s.match(/\b(\d{1,2})\s*(?:ft|feet|')\s*(\d{1,2}(?:\.\d+)?)\s*(?:in|inches|")/i);
    if (m) return { main: `${fmtFaNum((num(m[1]) * 12 + num(m[2])) * 2.54, 1)} سانتی‌متر`, sub: `${m[0]} ← قد و طول` };
    m = s.match(/(-?\d+(?:\.\d+)?)\s*°\s*F\b|(-?\d+(?:\.\d+)?)\s*(?:deg(?:rees?)?\s*F|fahrenheit)\b/i);
    if (m) return { main: `${fmtFaNum((num(m[1] ?? m[2]) - 32) * 5 / 9, 1)}° سانتی‌گراد`, sub: `${m[0]} ← دما` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:kelvin|°K)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) - 273.15, 1)}° سانتی‌گراد`, sub: `${m[0]} ← دما` };

    m = s.match(/\bMach\s*(\d+(?:\.\d+)?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1234.8, 0)} کیلومتر بر ساعت`, sub: `${m[0]} ← سرعت صوت` };
    m = s.match(/\b(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?\s*mph\b/i);
    if (m) { const v = num(m[1] + (m[2] ? `.${m[2]}` : "")); return { main: `${fmtFaNum(v * 1.60934, 1)} کیلومتر بر ساعت`, sub: `${m[0]} ← سرعت` }; }
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:knots?|kts?|kn)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1.852, 1)} کیلومتر بر ساعت`, sub: `${m[0]} ← سرعت دریایی` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:ft\/s|fps)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 0.3048, 2)} متر بر ثانیه`, sub: `${m[0]} ← سرعت` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*mpg\b/i);
    if (m && num(m[1]) > 0) return { main: `${fmtFaNum(235.215 / num(m[1]), 1)} لیتر در ۱۰۰ کیلومتر`, sub: `${m[0]} ← مصرف سوخت` };

    m = s.match(/\b(\d+(?:\.\d+)?)\s*Gbps\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 125, 1)} مگابایت بر ثانیه`, sub: `${m[0]} ← سرعت دانلود` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*Mbps\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) / 8, 2)} مگابایت بر ثانیه`, sub: `${m[0]} ← سرعت دانلود` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*Kbps\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) / 8, 1)} کیلوبایت بر ثانیه`, sub: `${m[0]} ← سرعت دانلود` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*TiB\b/);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1.0995, 2)} ترابایت (TB)`, sub: `${m[0]} ← حافظه` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*GiB\b/);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1.0737, 2)} گیگابایت (GB)`, sub: `${m[0]} ← حافظه` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*MiB\b/);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1.0486, 2)} مگابایت (MB)`, sub: `${m[0]} ← حافظه` };

    m = s.match(/\b(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?\s*(?:sq\.?\s*ft|ft²|ft2|square\s+feet)\b/i);
    if (m) { const v = num(m[1] + (m[2] ? `.${m[2]}` : "")); return { main: `${fmtFaNum(v * 0.092903, 2)} متر مربع`, sub: `${m[0]} ← مساحت` }; }
    m = s.match(/\b(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?\s*(?:sq\.?\s*mi|mi²|square\s+miles?)\b/i);
    if (m) { const v = num(m[1] + (m[2] ? `.${m[2]}` : "")); return { main: `${fmtFaNum(v * 2.58999, 2)} کیلومتر مربع`, sub: `${m[0]} ← مساحت` }; }
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:sq\.?\s*yd|yd²|square\s+yards?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 0.836127, 2)} متر مربع`, sub: `${m[0]} ← مساحت` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:sq\.?\s*in|in²|square\s+inch(?:es)?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 6.4516, 2)} سانتی‌متر مربع`, sub: `${m[0]} ← مساحت` };
    m = s.match(/\b(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?\s*acres?\b/i);
    if (m) { const v = num(m[1] + (m[2] ? `.${m[2]}` : "")); return { main: `${fmtFaNum(v * 4046.86, 0)} متر مربع (${fmtFaNum(v * 0.4047, 2)} هکتار)`, sub: `${m[0]} ← مساحت` }; }
    m = s.match(/\b(\d+(?:\.\d+)?)\s*hectares?\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 10000, 0)} متر مربع`, sub: `${m[0]} ← مساحت` };

    m = s.match(/\b(\d+(?:\.\d+)?)\s*fl\.?\s*oz\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 29.5735, 0)} میلی‌لیتر`, sub: `${m[0]} ← حجم مایع` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:gallons?|gal)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 3.78541, 2)} لیتر`, sub: `${m[0]} ← حجم` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:quarts?|qt)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 0.946353, 2)} لیتر`, sub: `${m[0]} ← حجم` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:pints?|pt)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 473.176, 0)} میلی‌لیتر`, sub: `${m[0]} ← حجم` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*cups?\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 236.588, 0)} میلی‌لیتر`, sub: `${m[0]} ← پیمانه آشپزی` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:tbsp|tablespoons?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 14.787, 0)} میلی‌لیتر`, sub: `${m[0]} ← قاشق غذاخوری` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:tsp|teaspoons?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 4.929, 1)} میلی‌لیتر`, sub: `${m[0]} ← قاشق چای‌خوری` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:barrels?|bbl)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 158.987, 1)} لیتر`, sub: `${m[0]} ← بشکه نفت` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:cu\.?\s*ft|ft³|cubic\s+feet)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 28.3168, 1)} لیتر`, sub: `${m[0]} ← حجم` };

    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:troy\s+oz|ozt|troy\s+ounces?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 31.1035, 2)} گرم`, sub: `${m[0]} ← اونس طلا` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*stone\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 6.35029, 1)} کیلوگرم`, sub: `${m[0]} ← وزن` };
    m = s.match(/\b(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?\s*(?:lbs?|pounds?)\b/i);
    if (m) { const v = num(m[1] + (m[2] ? `.${m[2]}` : "")); return { main: `${fmtFaNum(v * 0.453592, 2)} کیلوگرم`, sub: `${m[0]} ← وزن` }; }
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:oz|ounces?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 28.3495, 1)} گرم`, sub: `${m[0]} ← وزن` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:carats?|ct)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 0.2, 2)} گرم`, sub: `${m[0]} ← قیراط` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*grains?\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 0.0648, 2)} گرم`, sub: `${m[0]} ← وزن` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:short\s+tons?|US\s+tons?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 907.185, 0)} کیلوگرم`, sub: `${m[0]} ← تن آمریکایی` };

    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:nautical\s+miles?|nmi)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1.852, 2)} کیلومتر`, sub: `${m[0]} ← مایل دریایی` };
    m = s.match(/\b(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?\s*(?:miles?|mi)\b/i);
    if (m) { const v = num(m[1] + (m[2] ? `.${m[2]}` : "")); return { main: `${fmtFaNum(v * 1.60934, 2)} کیلومتر`, sub: `${m[0]} ← مسافت` }; }
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:yards?|yds?|yd)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 0.9144, 2)} متر`, sub: `${m[0]} ← طول` };
    m = s.match(/\b(\d{1,3}(?:,\d{3})*|\d+)(?:\.(\d+))?\s*(?:ft|feet|foot)\b/i);
    if (m) { const v = num(m[1] + (m[2] ? `.${m[2]}` : "")); return { main: `${fmtFaNum(v * 0.3048, 2)} متر`, sub: `${m[0]} ← طول` }; }
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:inches|inch)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 2.54, 2)} سانتی‌متر`, sub: `${m[0]} ← طول` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:light[\s-]?years?)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 9.461, 2)} تریلیون کیلومتر`, sub: `${m[0]} ← سال نوری` };

    m = s.match(/\b(\d+(?:\.\d+)?)\s*psi\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 0.0689476, 2)} بار`, sub: `${m[0]} ← فشار` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*atm\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1.01325, 2)} بار`, sub: `${m[0]} ← فشار اتمسفر` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*inHg\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 33.8639, 1)} هکتوپاسکال`, sub: `${m[0]} ← فشار هوا` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:hp|bhp|horsepower)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 0.7457, 2)} کیلووات`, sub: `${m[0]} ← توان موتور` };
    m = s.match(/\b(\d{1,3}(?:,\d{3})*|\d+)\s*BTU\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1.055, 1)} کیلوژول`, sub: `${m[0]} ← انرژی حرارتی` };
    m = s.match(/\b(\d+(?:\.\d+)?)\s*(?:ft[\s-]?lbs?|lb[\s-]?ft)\b/i);
    if (m) return { main: `${fmtFaNum(num(m[1]) * 1.35582, 1)} نیوتن‌متر`, sub: `${m[0]} ← گشتاور` };

    m = s.match(/\b(\d+(?:\.\d+)?)(K|M|B)\b/);
    if (m) {
      const v = num(m[1]);
      if (m[2] === "K") return { main: `${fmtFaNum(v * 1000, 0)}`, sub: `${m[0]} ← ${fmtFaNum(v, 1)} هزار` };
      if (m[2] === "M") return { main: `${fmtFaNum(v, 2)} میلیون`, sub: `${m[0]} ← عدد فارسی` };
      if (m[2] === "B") return { main: `${fmtFaNum(v, 2)} میلیارد`, sub: `${m[0]} ← عدد فارسی` };
    }
    return null;
  }

  function detectSmartInfo(snippet) {
    if (!snippet) return null;
    if (state.timezoneHover) { const tz = parseTimezoneToTehran(snippet); if (tz) return tz; }
    if (state.jalaliHover) { const dt = parseSmartDate(snippet); if (dt) { const j = formatJalaliObj(dt); return { kind: "date", main: j.main, sub: j.sub, copy: j.copy }; } }
    if (state.unitHover) { const u = parseForeignUnit(snippet); if (u) return { kind: "unit", main: u.main, sub: u.sub, copy: u.main }; }
    return null;
  }

  let hoverHideTimer = null, hoverMoveTimer = null;
  function hideHoverTooltip() { const el = document.getElementById("pw-hover-tooltip-host"); if (el) el.remove(); }

  function showHoverTooltip(mainText, subText, x, y) {
    hideHoverTooltip();
    const t = getTheme();
    const host = document.createElement("div");
    host.id = "pw-hover-tooltip-host";
    const shadow = host.attachShadow({ mode: "open" });
    const left = Math.max(12, Math.min(window.innerWidth - 260, x - 95));
    const top = Math.max(12, y - 58);

    shadow.innerHTML = `<style>.tip{position:fixed;left:${left}px;top:${top}px;z-index:2147483647;pointer-events:none;direction:rtl;font-family:"Vazirmatn",Tahoma,sans-serif;background:${t.bg};color:${t.text};border:1px solid ${t.border};border-right:3px solid ${t.accent};box-shadow:${t.shadow};backdrop-filter:blur(14px);border-radius:10px;padding:6px 11px;display:flex;flex-direction:column;gap:1px;animation:pop 0.15s ease-out;}.m{font-size:11.5px;font-weight:700;}.s{font-size:9.5px;color:${t.muted};}@keyframes pop{from{opacity:0;transform:translateY(4px) scale(0.96);}to{opacity:1;transform:translateY(0) scale(1);}}</style><div class="tip"><span class="m" id="m"></span><span class="s" id="s"></span></div>`;
    shadow.getElementById("m").textContent = mainText;
    shadow.getElementById("s").textContent = subText;
    document.documentElement.appendChild(host);
    clearTimeout(hoverHideTimer);
    hoverHideTimer = setTimeout(hideHoverTooltip, 3800);
  }

  document.addEventListener("mousemove", (e) => {
    lastPointer.x = e.clientX;
    lastPointer.y = e.clientY;
    if ((!state.jalaliHover && !state.unitHover && !state.timezoneHover) || sniperActive || isOurHost(e.target)) return;
    clearTimeout(hoverMoveTimer);
    hoverMoveTimer = setTimeout(() => {
      const candidates = [];
      const timeEl = e.target?.closest?.("time, relative-time, [datetime], [data-time]");
      if (timeEl) {
        [timeEl.getAttribute("datetime"), timeEl.getAttribute("data-time"), timeEl.getAttribute("title"), timeEl.textContent]
          .forEach((a) => { if (a && a.trim()) candidates.push(a.trim()); });
      }
      const elText = (e.target?.innerText || e.target?.textContent || "").trim();
      if (elText && elText.length <= 95) candidates.push(elText);
      else if (e.target?.parentElement) {
        const pText = (e.target.parentElement.innerText || "").trim();
        if (pText && pText.length <= 60) candidates.push(pText);
      }
      if (document.caretRangeFromPoint) {
        const range = document.caretRangeFromPoint(e.clientX, e.clientY);
        if (range && range.startContainer?.nodeType === 3) {
          const text = range.startContainer.nodeValue || "";
          const off = range.startOffset || 0;
          candidates.push(text.slice(Math.max(0, off - 34), Math.min(text.length, off + 34)));
        }
      }
      for (const snippet of candidates) {
        const info = detectSmartInfo(snippet);
        if (info) { showHoverTooltip(info.main, info.sub, e.clientX, e.clientY); return; }
      }
      hideHoverTooltip();
    }, 115);
  }, { passive: true });

  function hideSelectionBar() { const el = document.getElementById("pw-selection-bar-host"); if (el) el.remove(); }
  document.addEventListener("mousedown", (e) => { if (!isOurHost(e.target)) hideSelectionBar(); });

  document.addEventListener("mouseup", (e) => {
    if (!state.smartBubble || sniperActive || isOurHost(e.target)) return;
    setTimeout(() => {
      const sel = window.getSelection();
      const text = (sel?.toString() || "").trim();
      if (!text) { hideSelectionBar(); return; }
      const range = sel.rangeCount > 0 ? sel.getRangeAt(0) : null;
      if (!range) return;
      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;

      hideHoverTooltip();
      const t = getTheme();
      const info = text.length <= 95 ? detectSmartInfo(text) : null;
      const isWrongKb = !info && looksLikeWrongKeyboard(text);

      const host = document.createElement("div");
      host.id = "pw-selection-bar-host";
      const shadow = host.attachShadow({ mode: "open" });

      const top = rect.top > 52 ? rect.top - 42 : Math.min(window.innerHeight - 46, rect.bottom + 8);
      const left = Math.max(12, Math.min(window.innerWidth - 285, rect.left + rect.width / 2 - 125));

      let html = "";
      if (info) html = `<span class="info" id="info-txt"></span><button class="act" id="copy-info">کپی</button>`;
      else if (isWrongKb) html = `<span class="info" id="kb-txt"></span><button class="act" id="kb-go">اصلاح</button>`;
      else html = `<button class="act" id="rtl-go">راست‌چین</button><button class="sec" id="zoom-go">زوم (Alt+Q)</button><button class="sec" id="clean-copy">کپی تمیز</button>`;

      shadow.innerHTML = `<style>.bar{position:fixed;left:${left}px;top:${top}px;z-index:2147483647;direction:rtl;font-family:"Vazirmatn",Tahoma,sans-serif;display:flex;align-items:center;gap:5px;padding:5px 7px;border-radius:10px;background:${t.bg};color:${t.text};border:1px solid ${t.border};border-bottom:2px solid ${t.accent};box-shadow:${t.shadow};backdrop-filter:blur(14px);animation:pop 0.16s cubic-bezier(0.22,1.2,0.36,1);}.info{font-size:11px;font-weight:700;padding:0 4px;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}button{border:none;font-family:inherit;font-size:10.2px;font-weight:700;padding:4px 8px;border-radius:7px;cursor:pointer;transition:0.15s;}.act{background:${t.accent};color:${t.onAccent};}.sec{background:${t.surface};color:${t.text};border:1px solid ${t.border};}button:hover{opacity:0.88;}@keyframes pop{from{opacity:0;transform:translateY(5px) scale(0.95);}to{opacity:1;transform:translateY(0) scale(1);}}</style><div class="bar">${html}</div>`;

      if (info) {
        shadow.getElementById("info-txt").textContent = info.main;
        shadow.getElementById("copy-info").addEventListener("click", () => { navigator.clipboard?.writeText(info.copy).catch(() => {}); hideSelectionBar(); showToast(`کپی شد: ${info.main}`); });
      } else if (isWrongKb) {
        shadow.getElementById("kb-txt").textContent = enToFaLayout(text);
        shadow.getElementById("kb-go").addEventListener("click", () => { fixKeyboardManual(text); hideSelectionBar(); });
      } else {
        shadow.getElementById("rtl-go").addEventListener("click", () => {
          const anchor = sel.anchorNode, sc = new WeakMap();
          const blk = anchor?.nodeType === 3 ? resolveBlockForTextNode(anchor, sc) : resolveSniperTarget(anchor);
          if (blk) {
            syncRootVars();
            document.documentElement.classList.add("pw-active", "pw-font-enabled");
            ensureFontLoaded(state.fontFamily, state.persianOnlyFont);
            applyRtlBatchItem(blk, {});
            applyFontBatchItem(blk, { origFont: window.getComputedStyle(blk).fontFamily, hasIcons: containsIconDescendant(blk) });
            playBlockAnimation([blk]);
          }
          hideSelectionBar();
        });
        shadow.getElementById("zoom-go").addEventListener("click", () => { hideSelectionBar(); triggerBlockFullscreenZoom(); });
        shadow.getElementById("clean-copy").addEventListener("click", () => { navigator.clipboard?.writeText(cleanPersianText(text)).catch(() => {}); hideSelectionBar(); showToast("متن فارسی تمیز کپی شد."); });
      }

      hideSelectionBar();
      document.documentElement.appendChild(host);
    }, 30);
  });

  let sniperActive = false, sniperHoveredEl = null, sniperHost = null;

  function resolveSniperTarget(el) {
    if (!el || el.nodeType !== 1 || isOurHost(el) || LAYOUT_LANDMARKS.has(el.tagName)) return null;
    const sem = el.closest("p, h1, h2, h3, h4, h5, h6, li, blockquote, td, th");
    if (sem && !isExcludedFast(sem)) return sem;
    let cur = el;
    const sc = new WeakMap();
    while (cur && cur.parentElement && !LAYOUT_LANDMARKS.has(cur.tagName)) {
      const d = window.getComputedStyle(cur).display;
      if (d !== "inline" && !isHorizontalLayoutCached(cur, sc)) return cur;
      cur = cur.parentElement;
    }
    return el;
  }

  function onSniperMove(e) {
    const target = resolveSniperTarget(e.target);
    sniperHoveredEl = target;
    if (!sniperHost?.shadowRoot) return;
    const box = sniperHost.shadowRoot.getElementById("highlight");
    if (!target) { box.style.opacity = "0"; return; }
    const r = target.getBoundingClientRect();
    box.style.opacity = "1";
    box.style.left = `${r.left - 3}px`; box.style.top = `${r.top - 3}px`;
    box.style.width = `${r.width + 6}px`; box.style.height = `${r.height + 6}px`;
  }

  function onSniperClick(e) {
    if (isOurHost(e.target)) return;
    e.preventDefault(); e.stopPropagation();
    const target = sniperHoveredEl || resolveSniperTarget(e.target);
    if (!target) return;
    syncRootVars();
    document.documentElement.classList.add("pw-active", "pw-font-enabled");
    ensureFontLoaded(state.fontFamily, state.persianOnlyFont);
    if (target.getAttribute("data-pw-rtl") === "1") {
      restoreDirSafe(target); target.classList.remove("pw-font-target");
      showToast("جهت بلاک به حالت عادی برگشت.");
    } else {
      applyRtlBatchItem(target, {});
      applyFontBatchItem(target, { origFont: window.getComputedStyle(target).fontFamily, hasIcons: containsIconDescendant(target) });
      playBlockAnimation([target]);
      showToast("بلاک انتخابی راست‌چین شد.");
    }
  }

  function onSniperKeydown(e) { if (e.key === "Escape") stopSniperMode(); }

  function startSniperMode() {
    if (sniperActive) return;
    sniperActive = true;
    const t = getTheme();
    sniperHost = document.createElement("div");
    sniperHost.id = "pw-sniper-ui-host";
    const shadow = sniperHost.attachShadow({ mode: "open" });
    shadow.innerHTML = `<style>.highlight{position:fixed;z-index:2147483645;pointer-events:none;border:2px dashed ${t.accent};background:color-mix(in srgb,${t.accent} 10%,transparent);border-radius:8px;opacity:0;transition:all 0.08s ease-out;}.bar{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;direction:rtl;font-family:"Vazirmatn",Tahoma,sans-serif;font-size:11.5px;font-weight:600;color:${t.text};background:${t.bg};border:1px solid ${t.accent};box-shadow:${t.shadow};backdrop-filter:blur(12px);padding:7px 14px;border-radius:999px;display:flex;align-items:center;gap:10px;}button{border:none;background:${t.accent};color:${t.onAccent};font-family:inherit;font-size:10.5px;font-weight:800;padding:3px 10px;border-radius:999px;cursor:pointer;}</style><div class="highlight" id="highlight"></div><div class="bar"><span>روی هر بلاک کلیک کنید (خروج: Esc)</span><button id="exit-btn">خروج</button></div>`;
    shadow.getElementById("exit-btn").addEventListener("click", stopSniperMode);
    document.documentElement.appendChild(sniperHost);
    document.addEventListener("mousemove", onSniperMove, true);
    document.addEventListener("click", onSniperClick, true);
    document.addEventListener("keydown", onSniperKeydown, true);
  }

  function stopSniperMode() {
    if (!sniperActive) return;
    sniperActive = false; sniperHoveredEl = null;
    document.removeEventListener("mousemove", onSniperMove, true);
    document.removeEventListener("click", onSniperClick, true);
    document.removeEventListener("keydown", onSniperKeydown, true);
    if (sniperHost) { sniperHost.remove(); sniperHost = null; }
  }

  document.addEventListener("contextmenu", (e) => { lastRightClickEl = e.target; }, true);

  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (!msg?.type) return;

    if (msg.type === "GET_STATE") { sendResponse({ ok: true, state, isAISite: IS_AI_SITE, sniperActive }); return; }
    if (msg.type === "SHOW_TOAST") { showToast(msg.text, msg.duration || 3000); sendResponse({ ok: true }); return; }

    if (msg.type === "RESET_SITE_PROFILE") {
      state.enabled = false;
      state.fontScale = 100;
      state.lineHeight = 0;
      state.zenMode = false;
      state.warmPaper = false;
      state.readingRuler = false;
      state.readingBar = false;
      applyTransformation({ animate: false });
      showToast("حافظه تنظیمات این سایت پاک شد.");
      sendResponse({ ok: true, state });
      return;
    }

    if (msg.type === "APPLY_CONFIG") {
      const prevEnabled = state.enabled, prevMode = state.mode, prevAnim = state.animType;
      Object.assign(state, msg.config);
      state.theme = migrateTheme(state.theme);
      syncRootVars();
      const shouldAnimate = state.enabled && (!prevEnabled || prevMode !== state.mode || prevAnim !== state.animType || msg.forceAnimate);
      const res = applyTransformation({ animate: shouldAnimate, allowFallbackToast: Boolean(msg.userInitiated) });
      saveCurrentSiteProfile();
      sendResponse({ ok: true, state, isAISite: IS_AI_SITE, sniperActive, count: res?.count || 0 });
      return;
    }

    if (msg.type === "TOGGLE_SNIPER") {
      if (sniperActive) stopSniperMode(); else startSniperMode();
      sendResponse({ ok: true, sniperActive });
      return;
    }

    if (msg.type === "CONTEXT_RTL_SELECTION") {
      const sel = window.getSelection();
      let target = null;
      const sc = new WeakMap();
      if (sel && sel.rangeCount > 0 && sel.toString().trim()) {
        const node = sel.anchorNode;
        target = node?.nodeType === 3 ? resolveBlockForTextNode(node, sc) : resolveSniperTarget(node);
      } else if (lastRightClickEl) target = resolveSniperTarget(lastRightClickEl);

      if (target) {
        syncRootVars();
        document.documentElement.classList.add("pw-active", "pw-font-enabled");
        ensureFontLoaded(state.fontFamily, state.persianOnlyFont);
        if (target.getAttribute("data-pw-rtl") === "1") {
          restoreDirSafe(target); target.classList.remove("pw-font-target");
          showToast("بخش انتخاب‌شده به حالت عادی برگشت.");
        } else {
          applyRtlBatchItem(target, {});
          applyFontBatchItem(target, { origFont: window.getComputedStyle(target).fontFamily, hasIcons: containsIconDescendant(target) });
          playBlockAnimation([target]);
          showToast("بخش انتخاب‌شده راست‌چین شد.");
        }
      }
      sendResponse({ ok: true });
      return;
    }

    if (msg.type === "CONTEXT_FIX_KEYBOARD") { fixKeyboardManual(msg.text || ""); sendResponse({ ok: true }); return; }

    if (msg.type === "COMMAND") {
      if (msg.command === "toggle-rtl") {
        state.enabled = !state.enabled;
        applyTransformation({ animate: state.enabled, allowFallbackToast: true });
        saveCurrentSiteProfile();
        showToast(state.enabled ? "راست‌چین و فونت برای این سایت فعال و ذخیره شد." : "راست‌چین برای این سایت خاموش شد.");
      } else if (msg.command === "zoom-block") {
        triggerBlockFullscreenZoom();
      } else if (msg.command === "open-palette") {
        openCommandPalette();
      } else if (msg.command === "toggle-sniper") {
        if (sniperActive) stopSniperMode(); else startSniperMode();
      } else if (msg.command === "toggle-zen") {
        state.zenMode = !state.zenMode; syncZenMode(); saveCurrentSiteProfile();
        showToast(state.zenMode ? "حالت تمرکز مطالعه فعال شد." : "حالت تمرکز خاموش شد.");
      } else if (msg.command === "toggle-blur") {
        state.privacyBlur = !state.privacyBlur; syncPrivacyBlur();
        showToast(state.privacyBlur ? "حالت حریم خصوصی فعال شد." : "حالت حریم خصوصی خاموش شد.");
      }
      sendResponse({ ok: true, state, sniperActive });
    }
  });

  async function initFromStorage() {
    try {
      const host = location.hostname;
      const saved = await chrome.storage.local.get([
        "pw_fontFamily", "pw_persianOnlyFont", "pw_mode", "pw_animEnabled", "pw_animType",
        "pw_animSpeed", "pw_theme", "pw_kbLayout", "pw_kbCustom", "pw_autoRemember",
        "pw_codeCollapse", "pw_readingRuler", "pw_readingBar", "pw_warmPaper",
        "pw_keySuggest", "pw_smartBubble", "pw_jalaliHover", "pw_timezoneHover",
        "pw_unitHover", "pw_smartComposer", "pw_aiBoost", "pw_fontScale",
        "pw_lineHeight", "pw_polishArabic", "pw_polishDigits", "pw_siteProfiles"
      ]);

      const copyBool = (k, sk) => { if (typeof saved[sk] === "boolean") state[k] = saved[sk]; };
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

      if (saved.pw_fontFamily) state.fontFamily = saved.pw_fontFamily;
      if (saved.pw_mode) state.mode = saved.pw_mode;
      if (saved.pw_animType) state.animType = saved.pw_animType;
      if (saved.pw_animSpeed) state.animSpeed = saved.pw_animSpeed;
      if (saved.pw_theme) state.theme = migrateTheme(saved.pw_theme);
      if (saved.pw_kbLayout) state.kbLayout = saved.pw_kbLayout;
      if (saved.pw_kbCustom && typeof saved.pw_kbCustom === "object") state.kbCustom = saved.pw_kbCustom;
      if (typeof saved.pw_fontScale === "number") state.fontScale = saved.pw_fontScale;
      if (typeof saved.pw_lineHeight === "number") state.lineHeight = saved.pw_lineHeight;

      const profiles = saved.pw_siteProfiles || {};
      if (state.autoRemember && profiles[host]) {
        Object.assign(state, profiles[host]);
      }

      syncRootVars();
      syncReadingBar();
      syncReadingRuler();
      syncZenMode();
      syncPrivacyBlur();

      if (state.codeCollapse) { enhanceCodeBlocks(document.body); startObserver(); }

      if (state.enabled) {
        applyTransformation({ animate: false, allowFallbackToast: false });
        setTimeout(() => { if (state.enabled) applyTransformation({ animate: false, allowFallbackToast: false }); }, 700);
        setTimeout(() => { if (state.enabled) applyTransformation({ animate: false, allowFallbackToast: false }); }, 1700);
      }
    } catch {
      // ignore
    }
  }

  initFromStorage();
})();
