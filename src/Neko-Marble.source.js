// ==UserScript==
// @name         Neko Marble
// @name:zh-CN   Neko Marble
// @name:zh-TW   Neko Marble
// @name:ja       Neko Marble
// @name:es       Neko Marble
// @name:ru       Neko Marble
// @namespace    neko-marble
// @version      1.1.0
// @updateURL    https://raw.githubusercontent.com/AzulCat7720/Neko-Marble/main/Neko-Marble.user.js
// @downloadURL  https://raw.githubusercontent.com/AzulCat7720/Neko-Marble/main/Neko-Marble.user.js
// @description  Wplace helper script
// @description:zh-CN  Wplace的辅助脚本
// @description:zh-TW  Wplace 的輔助腳本
// @description:ja  Wplace の補助スクリプト
// @description:es  Script auxiliar para Wplace
// @description:ru  Вспомогательный скрипт для Wplace
// @author       Seris0 (original), AzulCat7720 (CN fork), Neko Marble contributors
// @license      MPL-2.0
// @homepageURL  https://github.com/AzulCat7720/Neko-Marble
// @icon         data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMTAwMCAxMDAwIj4KICA8ZGVmcz4KICAgIDxzdHlsZT4KICAgICAgLmNscy0xe2ZpbGw6IzAwMDAwMH0KICAgICAgLmNscy0ye2ZpbGw6I2ZmZmZmZn0KICAgICAgLmNscy0ze2ZpbGw6bm9uZTtzdHJva2U6I2ZmZmZmZjtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLW1pdGVybGltaXQ6MTB9CiAgICA8L3N0eWxlPgogIDwvZGVmcz4KICA8dGl0bGU+QXJ0Ym9hcmQgMTwvdGl0bGU+CiAgPGcgaWQ9IkxheWVyXzEiIGRhdGEtbmFtZT0iTGF5ZXIgMSI+CiAgICA8ZyBpZD0i5aSn6YOoIj4KICAgICAgPGcgaWQ9Iui6q+S9kyI+CiAgICAgICAgPGNpcmNsZSBjeD0iNDMxLjI5MiIgY3k9Ijc1MS40ODkiIHI9IjUyMC43NzYiIGNsYXNzPSJjbHMtMSIvPgogICAgICAgIDxwYXRoIGQ9Ik00MTYuODg2IDIzMC45MDggQzQxNi44ODYgMjMwLjkwOCAzMTguNTM2IDIzMi41MDcgMjkzLjcwNSAyMDguNDcyIEMyNjguODc0IDE4NC40MzggMTMyLjkgNS43NDUgMTMyLjkgNS43NDUgQzEzMi45IDUuNzQ1IDgyLjcyOSAtNzMuNTA0IDQ0LjYzMyAzNTYuNjk0IEM0NC4xMTUgMzYzLjU1IDM5Ljc3MSA0MDkuODE5IDI3Ljk3NiA0MjIuMDAzIEMzOS45MSA0MTAuMTExIDE2Ny40NDMgMjQ3LjQyMyA0MTYuODg2IDIzMC45MDggWiIgY2xhc3M9ImNscy0xIi8+CiAgICAgICAgPHBhdGggZD0iTTYwNS4xNDYgMjYwLjQzOSBDNzA5Ljg5MiAzMDkuMTA0IDcxNS4xMjYgMjcyLjk3OCA5NjguMzUyIDE2Ni42ODQgQzk2OC4zNTIgMTY2LjY4NCAxMDY0LjA3MyAxMDQuNjY2IDkyMi41NzQgNTQ5LjQ5NCBDOTIxLjI3MyA1NTQuNDQxIDkyMi43MzIgNTc4Ljc0MSA5MjIuNzMyIDU3OC43NDEgWiIgY2xhc3M9ImNscy0xIi8+CiAgICAgIDwvZz4KICAgICAgPGcgaWQ9IuiAs+W7kyI+CiAgICAgICAgPHBhdGggZD0iTTEyOC4yNTUgOTIuMTk0IEMxNjIuNjA1IDgxLjkzMiAyODMuMDE3IDIyNi43MDQgMjM1LjIzMSAyNTQuNzA0IEMxODcuNDE3IDI4Mi43MiA5My43MTMgMzI0LjQ4NiA5NC4xMjggMjk2Ljk0NCBDOTQuNTQ0IDI2OS40MDEgMTAxLjE5MyAxMDIuMDEgMTI4LjI1NSA5Mi4xOTQgWiIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBhdGggZD0iTTk1MC4wOTQgMjI3LjU3NiBDOTc4LjU5MiAyNDkuMzI3IDkzMi4yODggNDMxLjg0OCA4ODEuNTQzIDQwOS42NTggQzgzMC43NjggMzg3LjQ1NSA3NDEuODg4IDMzNi4yMTcgNzY0LjQxMSAzMjAuMzU5IEM3ODYuOTM0IDMwNC41MDEgOTI2LjI0MyAyMTEuNDU3IDk1MC4wOTQgMjI3LjU3NiBaIiBjbGFzcz0iY2xzLTIiLz4KICAgICAgPC9nPgogICAgPC9nPgogICAgPGcgaWQ9IuS6lOWumCI+CiAgICAgIDxnIGlkPSLnnLwiPgogICAgICAgIDxwYXRoIGQ9Ik0yOTIuMTQ5IDM4Ny4zMiBDMjk2LjczMiAzNzAuMjE1IDMxNC4zMTQgMzYwLjA2NCAzMzEuNDIgMzY0LjY0NyBDMzQ4LjUyNSAzNjkuMjMxIDM1OC42NzYgMzg2LjgxMyAzNTQuMDkzIDQwMy45MTggQzM0OS41MDkgNDIxLjAyNCAzMzEuOTI3IDQzMS4xNzUgMzE0LjgyMiA0MjYuNTkyIEMyOTcuNzE2IDQyMi4wMDggMjg3LjU2NSA0MDQuNDI2IDI5Mi4xNDkgMzg3LjMyIFoiIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwb2x5Z29uIHBvaW50cz0iMjkyLjE0OSwzODcuMzIgMzU0LjA5Myw0MDMuOTE4IDMxNy4zOSw1NDAuODk2IDI1NS40NDUsNTI0LjI5OCIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBhdGggZD0iTTI1NS40NDUgNTI0LjI5OCBDMjYwLjAyOSA1MDcuMTkzIDI3Ny42MTEgNDk3LjA0MiAyOTQuNzE3IDUwMS42MjUgQzMxMS44MjIgNTA2LjIwOCAzMjEuOTczIDUyMy43OTEgMzE3LjM5IDU0MC44OTYgQzMxMi44MDYgNTU4LjAwMiAyOTUuMjI0IDU2OC4xNTMgMjc4LjExOSA1NjMuNTY5IEMyNjEuMDEzIDU1OC45ODYgMjUwLjg2MiA1NDEuNDA0IDI1NS40NDUgNTI0LjI5OCBaIiBjbGFzcz0iY2xzLTIiLz4KICAgICAgICA8cGF0aCBkPSJNNjI5LjU1MSA0NTUuODA5IEM2NDAuMzY0IDQxNS40NTMgNzAxLjU3MyA0MzEuMTkxIDY5MS42ODcgNDcxLjY1OCBDNjgxLjUzNCA1MTMuMjE1IDYxOC41MTIgNDk3LjAwOCA2MjkuNTUxIDQ1NS44MDkgWiIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBvbHlnb24gcG9pbnRzPSI2MjkuNTUxLDQ1NS44MDkgNjkxLjQ5NSw0NzIuNDA3IDY1NC43OTIsNjA5LjM4NSA1OTIuODQ4LDU5Mi43ODciIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwYXRoIGQ9Ik01OTIuODQ4IDU5Mi43ODcgQzYwMy42NjEgNTUyLjQzMSA2NjQuODcgNTY4LjE2OCA2NTQuOTg0IDYwOC42MzYgQzY0NC44MzEgNjUwLjE5MyA1ODEuODA5IDYzMy45ODUgNTkyLjg0OCA1OTIuNzg3IFoiIGNsYXNzPSJjbHMtMiIvPgogICAgICA8L2c+CiAgICAgIDxnPgogICAgICAgIDxjaXJjbGUgY3g9IjQ3NC4xMDEiIGN5PSI3NDIuNTk5IiByPSIzLjk0NSIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPGNpcmNsZSBjeD0iMzc4LjkiIGN5PSI3MTcuNyIgcj0iMy45NDUiIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwb2x5bGluZSBpZD0i5Zi0IiBwb2ludHM9IjM3OC45LDcxNy43MDIgNDQwLjY5OCw2ODUuODkyIDQ3NC4xMDEsNzQyLjU5OSIgY2xhc3M9ImNscy0zIi8+CiAgICAgIDwvZz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo=
// @match        *://*.wplace.live/*
// @grant        GM_addStyle
// @grant        GM.setValue
// @grant        GM_getValue
// @grant        GM_xmlhttpRequest
// @connect      nominatim.openstreetmap.org
// @connect      wplace.live
// @connect      backend.wplace.live
// ==/UserScript==

// Wplace  --> https://wplace.live
// License --> https://www.mozilla.org/en-US/MPL/2.0/

(() => {
  /**
   * i18n core.
   * Locale tables are injected by tools/build.mjs from src/locales/*.json.
   * The source text doubles as the message id; a missing translation falls back to
   * the source text, so the script still runs (in Simplified Chinese) without a table.
   */
  const NEKO_I18N = /*__NEKO_I18N__*/ null;
  const __nekoSupportedLocales = ["zh-Hans", "zh-Hant", "en", "es", "ja", "ru"];
  function __nekoNormalizeLocale(value) {
    const raw = String(value || "")
      .trim()
      .toLowerCase()
      .replace(/_/g, "-");
    if (raw.indexOf("zh") === 0) return /hant|tw|hk|mo/.test(raw) ? "zh-Hant" : "zh-Hans";
    if (raw.indexOf("en") === 0) return "en";
    if (raw.indexOf("es") === 0) return "es";
    if (raw.indexOf("ja") === 0) return "ja";
    if (raw.indexOf("ru") === 0) return "ru";
    return "en";
  }
  function __nekoGetLanguageSetting() {
    let value = null;
    try {
      if (typeof GM_getValue === "function") {
        const raw = GM_getValue("nmLanguage", null);
        if (raw !== null) value = typeof raw === "string" ? raw : String(raw);
      }
    } catch (e) {}
    if (value === null) {
      try {
        value = localStorage.getItem("nmLanguage");
      } catch (e) {}
    }
    return value || "auto";
  }
  function __nekoResolveLocale(setting) {
    const value = String(setting || "auto");
    if (value !== "auto") return __nekoNormalizeLocale(value);
    const languages = [];
    try {
      if (navigator.languages && navigator.languages.length) {
        for (let i = 0; i < navigator.languages.length; i++) languages.push(navigator.languages[i]);
      } else if (navigator.language) {
        languages.push(navigator.language);
      }
    } catch (e) {}
    for (let i = 0; i < languages.length; i++) {
      const locale = __nekoNormalizeLocale(languages[i]);
      if (__nekoSupportedLocales.indexOf(locale) >= 0) return locale;
    }
    return "en";
  }
  const __nekoChains = {
    "zh-Hans": ["zh-Hans"],
    "zh-Hant": ["zh-Hant", "zh-Hans"],
    en: ["en"],
    es: ["es", "en"],
    ja: ["ja", "en"],
    ru: ["ru", "en"],
  };
  function __nekoLocaleChain(locale) {
    return __nekoChains[locale] || [locale, "en", "zh-Hans"];
  }
  const __nekoLocale = __nekoResolveLocale(__nekoGetLanguageSetting());
  const __nekoTCache = new Map();
  function __nekoT(key, values) {
    let text = __nekoTCache.get(key);
    if (text === undefined) {
      text = null;
      try {
        const locales = NEKO_I18N && NEKO_I18N.locales;
        if (locales) {
          const chain = __nekoLocaleChain(__nekoLocale);
          for (let i = 0; i < chain.length; i++) {
            const table = locales[chain[i]] && locales[chain[i]].strings;
            if (table && Object.prototype.hasOwnProperty.call(table, key)) {
              text = table[key];
              break;
            }
          }
        }
      } catch (e) {}
      if (text == null) text = key;
      __nekoTCache.set(key, text);
    }
    if (values && values.length) {
      text = text.replace(/\{(\d+)\}/g, (match, index) => {
        const value = values[Number(index)];
        return value == null ? match : String(value);
      });
    }
    return text;
  }
  try {
    window.__nekoLocale = __nekoLocale;
    window.__nekoT = __nekoT;
  } catch (e) {}
  var e,
    n = Object.defineProperty,
    t = Object.getOwnPropertyNames,
    r = (e) => {
      throw TypeError(e);
    },
    o = (e, n) =>
      function () {
        return (e && (n = (0, e[t(e)[0]])((e = 0))), n);
      },
    a = (e, t) => {
      for (var r in t) n(e, r, { get: t[r], enumerable: !0 });
    },
    i = (e, n, t) =>
      n.has(e) ? r("Cannot add the same private member more than once") : n instanceof WeakSet ? n.add(e) : n.set(e, t),
    s = (e, n, t) => (
      ((e, n) => {
        n.has(e) || r("Cannot access private method");
      })(e, n),
      t
    ),
    l = {};
  function d(e) {
    const n = document.createElement("div");
    return ((n.textContent = e), n.innerHTML);
  }
  function c(e, n) {
    return [(parseInt(e[0]) % 4) * 1e3 + parseInt(n[0]), (parseInt(e[1]) % 4) * 1e3 + parseInt(n[1])];
  }
  function m(e, n) {
    return ((e % n) + n) % n;
  }
  // 调试开关在运行期会被 p() 高频查询。缓存读取结果，避免每条日志都同步访问
  // GM 存储 / localStorage 并 JSON.parse；设置面板保存时同步刷新缓存。
  var nmDebugLoggingCache = null;
  // 站点会持续产生 DOM 变更；MutationObserver 回调里避免每次做全文档查询。
  var nmColorMoveButton = null,
    nmBottomDock = null,
    nmColorMoveGate = 0,
    nmBottomDockGate = 0;
  function getDebugLoggingEnabled() {
    if (null !== nmDebugLoggingCache) return nmDebugLoggingCache;
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmDebugLoggingEnabled", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmDebugLoggingEnabled");
        null !== n && (e = JSON.parse(n));
      }
      return (nmDebugLoggingCache = null !== e && e);
    } catch (e) {
      return (nmDebugLoggingCache = !1);
    }
  }
  function saveDebugLoggingEnabled(e) {
    try {
      nmDebugLoggingCache = !!e;
      const n = JSON.stringify(e);
      ("undefined" != typeof GM_setValue && GM_setValue("nmDebugLoggingEnabled", n),
        localStorage.setItem("nmDebugLoggingEnabled", n));
    } catch (e) {}
  }
  function p(...e) {
    if (!getDebugLoggingEnabled()) return;
    try {
      console.log(...e);
    } catch (e) {}
  }
  /** 复用 Intl.NumberFormat 实例（构造开销大，且旧代码频繁 new） */
  var nmNumberFormat = new Intl.NumberFormat();
  function fmtNum(e) {
    return nmNumberFormat.format(e);
  }
  /** 焦点在输入控件内时不触发单键快捷键。 */
  function nmIsTypingTarget(e) {
    const t = e && e.target;
    if (!t || !t.tagName) return !1;
    const n = t.tagName.toLowerCase();
    return "input" === n || "textarea" === n || "select" === n || !!t.isContentEditable;
  }
  /** 读取 localStorage 里的 JSON 数组；解析失败或类型不符时返回安全默认值。 */
  function readJSONArray(e, n) {
    try {
      const t = JSON.parse(localStorage.getItem(e) ?? "null");
      if (Array.isArray(t)) return t;
    } catch (err) {
      console.warn("Failed to read JSON array:", e, err);
    }
    return Array.isArray(n) ? n.slice() : [];
  }
  /** 读取 localStorage 里的 JSON 布尔值（坏 JSON 时使用 fallback）。 */
  function readJSONBool(e, n) {
    try {
      const t = JSON.parse(localStorage.getItem(e) ?? "null");
      if ("boolean" == typeof t) return t;
      if (null !== t) return !!t;
    } catch (err) {
      console.warn("Failed to read JSON value:", e, err);
    }
    return !!n;
  }
  /** 轻量 HTML 转义：第三方/用户数据插入 innerHTML 前使用。 */
  function nmEscapeHtml(e) {
    return String(e == null ? "" : e).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]
    );
  }
  function u(e, n) {
    if (0 === e) return n[0];
    let t = "";
    const r = n.length;
    for (; e > 0;) ((t = n[e % r] + t), (e = Math.floor(e / r)));
    return t;
  }
  function h(e) {
    // 分块调用 String.fromCharCode：比逐字符拼接的 O(n²) 快得多，也不会撑爆调用栈。
    let n = "";
    const nmChunk = 8192;
    for (let t = 0; t < e.length; t += nmChunk)
      n += String.fromCharCode.apply(null, Array.prototype.slice.call(e, t, t + nmChunk));
    return btoa(n);
  }
  function g(e) {
    const n = atob(e),
      t = new Uint8Array(n.length);
    for (let e = 0; e < n.length; e++) t[e] = n.charCodeAt(e);
    return t;
  }
  function b(e) {
    if (4 !== e.length) return;
    const n = 2048e3;
    return {
      t: ((1e3 * e[0] + e[2]) / n) * 360 - 180,
      lat:
        ((t = (1e3 * e[1] + e[3]) / n),
        (360 * (Math.atan(Math.exp(Math.PI - 2 * Math.PI * t)) - Math.PI / 4)) / Math.PI),
    };
    var t;
  }
  a(l, {
    o: () => g,
    i: () => b,
    l: () => e,
    p: () => p,
    u: () => d,
    m: () => getDebugLoggingEnabled,
    h: () => m,
    v: () => u,
    k: () => saveDebugLoggingEnabled,
    $: () => c,
    M: () => h,
  });
  var f = o({
    "src/utils.js"() {
      e = [
        { name: "Transparent", rgb: [0, 0, 0], free: !0 },
        { name: "Black", rgb: [0, 0, 0], free: !0 },
        { name: "Dark Gray", rgb: [60, 60, 60], free: !0 },
        { name: "Gray", rgb: [120, 120, 120], free: !0 },
        { name: "Light Gray", rgb: [210, 210, 210], free: !0 },
        { name: "White", rgb: [255, 255, 255], free: !0 },
        { name: "Deep Red", rgb: [96, 0, 24], free: !0 },
        { name: "Red", rgb: [237, 28, 36], free: !0 },
        { name: "Orange", rgb: [255, 127, 39], free: !0 },
        { name: "Gold", rgb: [246, 170, 9], free: !0 },
        { name: "Yellow", rgb: [249, 221, 59], free: !0 },
        { name: "Light Yellow", rgb: [255, 250, 188], free: !0 },
        { name: "Dark Green", rgb: [14, 185, 104], free: !0 },
        { name: "Green", rgb: [19, 230, 123], free: !0 },
        { name: "Light Green", rgb: [135, 255, 94], free: !0 },
        { name: "Dark Teal", rgb: [12, 129, 110], free: !0 },
        { name: "Teal", rgb: [16, 174, 166], free: !0 },
        { name: "Light Teal", rgb: [19, 225, 190], free: !0 },
        { name: "Dark Blue", rgb: [40, 80, 158], free: !0 },
        { name: "Blue", rgb: [64, 147, 228], free: !0 },
        { name: "Cyan", rgb: [96, 247, 242], free: !0 },
        { name: "Indigo", rgb: [107, 80, 246], free: !0 },
        { name: "Light Indigo", rgb: [153, 177, 251], free: !0 },
        { name: "Dark Purple", rgb: [120, 12, 153], free: !0 },
        { name: "Purple", rgb: [170, 56, 185], free: !0 },
        { name: "Light Purple", rgb: [224, 159, 249], free: !0 },
        { name: "Dark Pink", rgb: [203, 0, 122], free: !0 },
        { name: "Pink", rgb: [236, 31, 128], free: !0 },
        { name: "Light Pink", rgb: [243, 141, 169], free: !0 },
        { name: "Dark Brown", rgb: [104, 70, 52], free: !0 },
        { name: "Brown", rgb: [149, 104, 42], free: !0 },
        { name: "Beige", rgb: [248, 178, 119], free: !0 },
        { name: "Medium Gray", rgb: [170, 170, 170], free: !1 },
        { name: "Dark Red", rgb: [165, 14, 30], free: !1 },
        { name: "Light Red", rgb: [250, 128, 114], free: !1 },
        { name: "Dark Orange", rgb: [228, 92, 26], free: !1 },
        { name: "Light Tan", rgb: [214, 181, 148], free: !1 },
        { name: "Dark Goldenrod", rgb: [156, 132, 49], free: !1 },
        { name: "Goldenrod", rgb: [197, 173, 49], free: !1 },
        { name: "Light Goldenrod", rgb: [232, 212, 95], free: !1 },
        { name: "Dark Olive", rgb: [74, 107, 58], free: !1 },
        { name: "Olive", rgb: [90, 148, 74], free: !1 },
        { name: "Light Olive", rgb: [132, 197, 115], free: !1 },
        { name: "Dark Cyan", rgb: [15, 121, 159], free: !1 },
        { name: "Light Cyan", rgb: [187, 250, 242], free: !1 },
        { name: "Light Blue", rgb: [125, 199, 255], free: !1 },
        { name: "Dark Indigo", rgb: [77, 49, 184], free: !1 },
        { name: "Dark Slate Blue", rgb: [74, 66, 132], free: !1 },
        { name: "Slate Blue", rgb: [122, 113, 196], free: !1 },
        { name: "Light Slate Blue", rgb: [181, 174, 241], free: !1 },
        { name: "Light Brown", rgb: [219, 164, 99], free: !1 },
        { name: "Dark Beige", rgb: [209, 128, 81], free: !1 },
        { name: "Light Beige", rgb: [255, 197, 165], free: !1 },
        { name: "Dark Peach", rgb: [155, 82, 73], free: !1 },
        { name: "Peach", rgb: [209, 128, 120], free: !1 },
        { name: "Light Peach", rgb: [250, 182, 164], free: !1 },
        { name: "Dark Tan", rgb: [123, 99, 82], free: !1 },
        { name: "Tan", rgb: [156, 132, 107], free: !1 },
        { name: "Dark Slate", rgb: [51, 57, 65], free: !1 },
        { name: "Slate", rgb: [109, 117, 141], free: !1 },
        { name: "Light Slate", rgb: [179, 185, 209], free: !1 },
        { name: "Dark Stone", rgb: [109, 100, 63], free: !1 },
        { name: "Stone", rgb: [148, 140, 107], free: !1 },
        { name: "Light Stone", rgb: [205, 197, 158], free: !1 },
      ];
    },
  });
  function x() {
    Promise.resolve()
      .then(() => (oe(), B))
      .then((e) => {
        e.S && e.S();
      })
      .catch(() => {});
  }
  function v() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmNavigationMethod", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmNavigationMethod");
        null !== n && (e = JSON.parse(n));
      }
      if (null !== e) return (p("Navigation method setting loaded:", e), e);
    } catch (e) {
      console.warn("Failed to load navigation method setting:", e);
    }
    return (p("Using default navigation method setting: flyto"), "flyto");
  }
  function y() {
    try {
      if ("undefined" != typeof GM_getValue) {
        const e = GM_getValue("nmDragMode", null);
        if (null !== e) return JSON.parse(e);
      }
      const e = localStorage.getItem("nmDragMode");
      return null === e || JSON.parse(e);
    } catch (e) {
      return (console.error("Failed to load drag mode setting:", e), !0);
    }
  }
  function w(e) {
    try {
      const n = JSON.stringify(e);
      ("undefined" != typeof GM_setValue && GM_setValue("nmDragMode", n),
        localStorage.setItem("nmDragMode", n),
        p("Drag mode setting saved:", e));
    } catch (e) {
      console.error("Failed to save drag mode setting:", e);
    }
  }
  var k,
    C,
    S,
    $,
    E,
    T,
    M,
    I,
    z,
    L,
    F,
    N,
    A,
    O = o({
      "src/settingsManager.js"() {
        f();
      },
    }),
    B = {},
    j = null;
  function D() {
    try {
      (Date.now(),
        p("[Tile Cache] Canvas change detected - scheduling cache invalidation"),
        j && clearTimeout(j),
        (j = setTimeout(function () {
          ((j = null), q());
        }, 1500)));
    } catch (e) {
      console.warn("Failed to invalidate tile cache on canvas change:", e);
    }
  }
  /** 合成参数版本号：设置保存时递增，作为瓦片缓存键的一部分。 */
  let nmCompositeVersion = 0;
  /**
   * 合成结果还依赖准星设置与错误地图/增强开关。把这些值拼进缓存键，
   * 设置变化时旧缓存自然 miss，不再需要“保存设置就清空 500 条缓存”。
   */
  function nmCompositeSettingsKey() {
    try {
      if (!we) return "";
      const e = we.nmCrosshairSettings ? we.nmCrosshairSettings() : null,
        n = (e && e.color) || {};
      return [
        nmCompositeVersion,
        n.rgb ? n.rgb.join(",") : "",
        null == n.alpha ? "" : n.alpha,
        e ? e.radius : "",
        e && e.border ? 1 : 0,
        e && e.enhancedSize ? 1 : 0,
        we.kn ? 1 : 0,
        we.hn ? 1 : 0,
        we.Mn ? 1 : 0,
      ].join(":");
    } catch (e) {
      return "0";
    }
  }
  /**
   * 限制并发地映射数组，保持结果顺序；用于模板瓦片批量解码，
   * 避免一个模板几百块瓦片同时 createImageBitmap。
   */
  async function nmMapLimit(e, n, t) {
    const r = new Array(e.length);
    let o = 0;
    const a = Math.max(1, Math.min(n, e.length || 1)),
      i = async () => {
        for (;;) {
          const n = o++;
          if (n >= e.length) return;
          r[n] = await t(e[n], n);
        }
      };
    return (await Promise.all(Array.from({ length: a }, i)), r);
  }
  /**
   * 模板签名只与模板自身颜色设置有关，按模板缓存，
   * 避免每个瓦片都对所有模板的禁用/增强色集合做 Array.from + join。
   * 模板颜色设置变化时会调用 Ue() 递增 nmVersion，缓存自然失效。
   */
  function nmTemplateSignature(e) {
    if (e.nmSigVersion !== e.nmVersion || e.nmSig === void 0) {
      const n = e.Re ? e.Re() : [],
        t = Array.from(e.enhancedColors || []);
      ((e.nmSig = `${e.C || 0}_${e.Ne || ""}_${e.displayName || ""}_${n.join(";")}_${t.join(";")}`),
        (e.nmSigVersion = e.nmVersion));
    }
    return e.nmSig;
  }
  function _(e, n, t) {
    const r = Array.isArray(e)
      ? e[0].toString().padStart(4, "0") + "," + e[1].toString().padStart(4, "0")
      : e.toString();
    let o = "";
    n &&
      n.length > 0 &&
      (o = n
        .filter((e) => !1 !== e.enabled)
        .map(nmTemplateSignature)
        .sort()
        .join("|"));
    let a = "nodata";
    return (t && t.size && (a = `${t.size}_${t.type}`), `${r}_${o}_${a}_${nmCompositeSettingsKey()}`);
  }
  // 旧实现为每个瓦片额外维护时间戳 Map（只写不读），LRU 顺序已由 T 的插入顺序维护。
  function H(e, n) {
    if (!E) return;
    try {
      // Map 的插入顺序即 LRU 顺序：命中/写入时移动到末尾，淘汰时从头部 O(1) 删除。
      // 旧实现每次超出上限都对全部时间戳排序，瓦片密集加载时会产生额外卡顿。
      if (T.has(e)) T.delete(e);
      T.set(e, n);
      let evicted = 0;
      while (T.size > L) {
        const oldest = T.keys().next().value;
        (T.delete(oldest), evicted++);
      }
      evicted > 0 && p(`[Tile Cache] Evicted ${evicted} LRU entries, cache size now: ${T.size}`);
      (I + z) % 50 == 0 && P();
    } catch (e) {
      console.warn("Failed to store tile in smart cache:", e);
    }
  }
  function V(e) {
    if (!E) return null;
    if (T.has(e)) {
      const n = T.get(e);
      (T.delete(e), T.set(e, n), I++, p(`[Tile Cache] HIT for key: ${e.substring(0, 20)}...`));
      return n;
    }
    return (z++, p(`[Tile Cache] MISS for key: ${e.substring(0, 20)}...`), null);
  }
  function P() {
    try {
      const e = { T: I, N: z };
      localStorage.setItem(N, JSON.stringify(e));
    } catch (e) {
      console.warn("Failed to save cache statistics:", e);
    }
  }
  function q() {
    (T.clear(), (I = 0), (z = 0), P(), p("[Tile Cache] Cache cleared"));
  }
  function J() {
    const e = I + z > 0 ? ((I / (I + z)) * 100).toFixed(1) : "0.0";
    return { enabled: E, size: T.size, O: L, T: I, N: z, I: `${e}%` };
  }
  function R() {
    return (
      (function (e) {
        try {
          const n = JSON.stringify(e);
          ("undefined" != typeof GM_setValue && GM_setValue("nmSmartTileCache", n),
            localStorage.setItem("nmSmartTileCache", n),
            p("🧠 Smart tile cache setting saved:", e));
        } catch (e) {
          console.error("Failed to save smart tile cache setting:", e);
        }
      })((E = !E)),
      E || q(),
      p("[Tile Cache] Toggled " + (E ? __nekoT("开") : __nekoT("关"))),
      E
    );
  }
  function Y() {
    E && T.size > 0 && (p("[Tile Cache] Invalidating cache due to visual settings change"), q());
  }
  let nmTilePassthroughEnabled = null;
  function nmTilePassthroughOn() {
    // 实验开关：默认关闭，只有显式开启时才跳过无模板瓦片的合成。
    null === nmTilePassthroughEnabled &&
      (nmTilePassthroughEnabled = readJSONBool("nmTilePassthrough", !1));
    return nmTilePassthroughEnabled;
  }
  function U(e) {
    ((function () {
      E = (function () {
        try {
          let e = null;
          if ("undefined" != typeof GM_getValue) {
            const n = GM_getValue("nmSmartTileCache", null);
            null !== n && (e = JSON.parse(n));
          }
          if (null === e) {
            const n = localStorage.getItem("nmSmartTileCache");
            null !== n && (e = JSON.parse(n));
          }
          if (null !== e) return (p("🧠 Smart tile cache setting loaded:", e), e);
        } catch (e) {
          console.warn("Failed to load smart tile cache setting:", e);
        }
        return (p("🧠 Using default smart tile cache setting: true"), !0);
      })();
      try {
        localStorage.getItem(A) !== F &&
          (p("[Tile Cache] Version mismatch, clearing cache"), q(), localStorage.setItem(A, F));
        const e = JSON.parse(localStorage.getItem(N) || '{"hits":0,"misses":0}');
        ((I = e.T || 0), (z = e.N || 0), p(`[Tile Cache] Initialized - Enabled: ${E}, Cache size: ${T.size}`));
      } catch (e) {
        (console.warn("Failed to initialize smart tile cache:", e), q());
      }
    })(),
      (k = (function () {
        try {
          let e = null;
          if ("undefined" != typeof GM_getValue) {
            const n = GM_getValue("nmTileRefreshPaused", null);
            null !== n && (e = JSON.parse(n));
          }
          if (null === e) {
            const n = localStorage.getItem("nmTileRefreshPaused");
            null !== n && (e = JSON.parse(n));
          }
          if (null !== e) return (p("⏸️ Tile refresh pause setting loaded:", e), e);
        } catch (e) {
          console.warn("Failed to load tile refresh pause setting:", e);
        }
        return (p("⏸️ Using default tile refresh pause setting: false"), !1);
      })()),
      C ||
        ((C = e.D.bind(e)),
        (e.D = async function (e, n, native) {
          if (native) return C(e, n, !0);
          const t = _(n, this.F, e);
          if (!k && E) {
            const e = V(t);
            if (e) return e;
          }
          const r = await C(e, n);
          if (!k && !$ && E && this.Mn) {
            H(t, r);
            const e = Array.isArray(n)
              ? n[0].toString().padStart(4, "0") + "," + n[1].toString().padStart(4, "0")
              : n.toString();
            if ((S.set(e, r), S.size > 100)) {
              const e = S.keys().next().value;
              S.delete(e);
            }
          }
          return r;
        })),
      W(e),
      p("[Tile Manager] Initialized with cache and pause functionality. Paused:", k));
  }
  function W(e) {
    k
      ? (e.D = function (e, n, native) {
          if (native) return C(e, n, !0);
          const t = Array.isArray(n)
            ? n[0].toString().padStart(4, "0") + "," + n[1].toString().padStart(4, "0")
            : n.toString();
          return S.has(t)
            ? (p("🧊 [Tile Refresh Paused] Using frozen tile cache for:", t), S.get(t))
            : (p("⏸️ [Tile Refresh Paused] No cache for tile:", t, "- returning original"), e);
        })
      : C &&
        (e.D = async function (e, n, native) {
          if (native) return C(e, n, !0);
          const t = _(n, this.F, e);
          if (E) {
            const e = V(t);
            if (e) return e;
          }
          const r = await C(e, n);
          if (!k && !$ && E && this.Mn) {
            H(t, r);
            const e = Array.isArray(n)
              ? n[0].toString().padStart(4, "0") + "," + n[1].toString().padStart(4, "0")
              : n.toString();
            if ((S.set(e, r), S.size > 100)) {
              const e = S.keys().next().value;
              S.delete(e);
            }
          }
          return r;
        });
  }
  function Z(e) {
    return (
      k
        ? p("▶️ [Resume Tiles] Resuming live tile processing")
        : (p(`🧊 [Tile Cache] Currently cached tiles: ${S.size}`),
          S.size > 0 &&
            p(
              `🧊 [Tile Cache] Sample cached tiles: ${Array.from(S.keys()).slice(0, 5).join(", ")}${S.size > 5 ? "..." : ""}`
            ),
          p("🧊 [Freeze Tiles] Freezing current template view with cached tiles")),
      (function (e) {
        try {
          const n = JSON.stringify(e);
          ("undefined" != typeof GM_setValue && GM_setValue("nmTileRefreshPaused", n),
            localStorage.setItem("nmTileRefreshPaused", n),
            p("⏸️ Tile refresh pause setting saved:", e));
        } catch (e) {
          console.error("Failed to save tile refresh pause setting:", e);
        }
      })((k = !k)),
      W(e),
      p("⏸️ Tile refresh pause toggled. Now paused:", k),
      k
    );
  }
  function X() {
    return k;
  }
  async function K(e, n, t) {
    return C ? (p("Force Refresh - Processing single tile:", t), await C(n, t)) : n;
  }
  function Q() {
    return { paused: k, _: S.size, message: k ? __nekoT("瓦片处理已暂停。已缓存 {0} 个瓦片。", [S.size]) : __nekoT("瓦片处理进行中") };
  }
  function ee() {
    return S.size;
  }
  function ne() {
    const e = S.size;
    (S.clear(), p(`Cleared frozen tile cache (${e} tiles removed)`));
  }
  a(B, {
    G: () => ne,
    A: () => K,
    L: () => ee,
    P: () => J,
    j: () => Q,
    B: () => U,
    S: () => Y,
    J: () => X,
    R: () => D,
    V: () => R,
    H: () => Z,
  });
  var te,
    re,
    oe = o({
      "src/tileManager.js"() {
        (f(),
          O(),
          (k = !1),
          (C = null),
          (S = new Map()),
          ($ = !1),
          (E = !0),
          (T = new Map()),
          (I = 0),
          (z = 0),
          (L = 500),
          (F = "1.0"),
          (N = "nmSmartTileCacheStats"),
          (A = "nmSmartTileCacheVersion"));
      },
    }),
    ae =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-map-pin"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    ie =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-upload"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>',
    se =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-pause"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>',
    le =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-play"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>',
    de = class {
      constructor(e, n) {
        (i(this, te),
          (this.name = e),
          (this.version = n),
          (this.U = null),
          (this.W = "nm-G"),
          (this.Y = null),
          (this.q = null),
          (this.X = []),
          (this.__nmStatusTimer = null),
          (this.__nmStatusPending = null),
          (this.__nmStatusLast = null));
      }
      K(e) {
        this.U = e;
      }
      Z() {
        return (this.X.length > 0 && (this.q = this.X.pop()), this);
      }
      ee(e) {
        (e?.appendChild(this.Y), (this.Y = null), (this.q = null), (this.X = []));
      }
      ne(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "div", {}, e)), this);
      }
      te(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "p", {}, e)), this);
      }
      oe(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "small", {}, e)), this);
      }
      ae(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "img", {}, e)), this);
      }
      re(e, n = {}, t = () => {}) {
        return (t(this, s(this, te, re).call(this, "h" + e, {}, n)), this);
      }
      ie(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "hr", {}, e)), this);
      }
      se(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "br", {}, e)), this);
      }
      le(e = {}, n = () => {}) {
        const t = s(this, te, re).call(this, "label", { textContent: e.textContent ?? "" });
        delete e.textContent;
        const r = s(this, te, re).call(this, "input", { type: "checkbox" }, e);
        return (t.insertBefore(r, t.firstChild), this.Z(), n(this, t, r), this);
      }
      ce(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "button", {}, e)), this);
      }
      de(e = {}, n = () => {}) {
        const t = e.title ?? e.textContent ?? __nekoT("帮助: 无说明");
        (delete e.textContent, (e.title = __nekoT("帮助: {0}", [t])));
        const r = {
          textContent: "?",
          className: "nm-12",
          onclick: () => {
            this.pe(this.W, t);
          },
        };
        return (n(this, s(this, te, re).call(this, "button", r, e)), this);
      }
      ue(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "input", {}, e)), this);
      }
      me(e = {}, n = () => {}) {
        const t = e.textContent ?? "";
        delete e.textContent;
        const r = s(this, te, re).call(this, "div"),
          o = s(this, te, re).call(
            this,
            "input",
            {
              type: "file",
              style:
                "display: none !important; visibility: hidden !important; position: absolute !important; left: -9999px !important; width: 0 !important; height: 0 !important; opacity: 0 !important;",
            },
            e
          );
        this.Z();
        const a = s(this, te, re).call(this, "button");
        this.ne({ innerHTML: ie }).Z();
        const i = s(this, te, re).call(this, "span", { textContent: t });
        return (
          this.Z(),
          this.Z(),
          this.Z(),
          o.setAttribute("tabindex", "-1"),
          o.setAttribute("aria-hidden", "true"),
          a.addEventListener("click", () => {
            o.click();
          }),
          o.addEventListener("change", () => {
            ((a.style.maxWidth = `${a.offsetWidth}px`),
              o.files.length > 0 ? (i.textContent = o.files[0].name) : (i.textContent = t));
          }),
          n(this, r, o, a),
          this
        );
      }
      ge(e = {}, n = () => {}) {
        return (n(this, s(this, te, re).call(this, "textarea", {}, e)), this);
      }
      pe(e, n, t = !1) {
        const r = document.getElementById(e.replace(/^#/, ""));
        if (!r) return;
        if (r instanceof HTMLInputElement) {
          String(r.value) !== String(n) && (r.value = n);
          return;
        }
        if (t) {
          if (r.__nmLastText === n) return;
          ((r.__nmLastText = n), (r.textContent = n));
        } else {
          if (r.__nmLastHtml === n) return;
          ((r.__nmLastHtml = n), (r.innerHTML = n));
        }
      }
      be() {
        if (this.fe) {
          const { he: e, xe: n, ve: t, ye: r, we: o, ke: a, $e: i, Me: s, Se: l, nmBlur, nmPointerCancel } = this.fe;
          (n && t && n.removeEventListener("mousedown", t),
            n && r && n.removeEventListener("touchstart", r),
            o && document.removeEventListener("mousemove", o),
            a && document.removeEventListener("touchmove", a),
            i && document.removeEventListener("mouseup", i),
            s && document.removeEventListener("touchend", s),
            l && document.removeEventListener("touchcancel", l),
            nmBlur && window.removeEventListener("blur", nmBlur),
            nmPointerCancel && document.removeEventListener("pointercancel", nmPointerCancel),
            (this.fe = null));
        }
      }
      Ce(e, n) {
        this.be();
        let t,
          r = !1,
          o = 0,
          a = null,
          i = 0,
          s = 0,
          l = 0,
          d = 0;
        e = document.querySelector("#" == e?.[0] ? e : "#" + e);
        const c = document.querySelector("#" == n?.[0] ? n : "#" + n);
        if (!e || !c)
          return void this.Te(__nekoT("无法拖动! {0} {1}{2}未找到!", [e ? "" : "moveMe", e || c ? "" : __nekoT("和 "), c ? "" : "iMoveThings "]));
        const m = () => {
          if (r) {
            const n = Math.abs(i - l),
              t = Math.abs(s - d);
            ((n > 0.5 || t > 0.5) &&
              ((i = l),
              (s = d),
              (e.style.transform = `translate(${i}px, ${s}px)`),
              (e.style.left = "0px"),
              (e.style.top = "0px"),
              (e.style.right = "")),
              (a = requestAnimationFrame(m)));
          }
        };
        let p = null;
        const u = (n, u) => {
            ((r = !0), (p = e.getBoundingClientRect()), (t = n - p.left), (o = u - p.top));
            const h = window.getComputedStyle(e).transform;
            if (h && "none" !== h) {
              const e = new DOMMatrix(h);
              ((i = e.m41), (s = e.m42));
            } else ((i = p.left), (s = p.top));
            ((l = i),
              (d = s),
              (document.body.style.userSelect = "none"),
              c.classList.add("dragging"),
              a && cancelAnimationFrame(a),
              m());
          },
          h = () => {
            ((r = !1),
              a && (cancelAnimationFrame(a), (a = null)),
              (document.body.style.userSelect = ""),
              c.classList.remove("dragging"));
          },
          g = (e) => {
            const n = ["BUTTON", "INPUT", "TEXTAREA", "SELECT", "A", "VIDEO", "AUDIO"];
            let t = e;
            for (; t && t !== c.parentElement;) {
              if (n.includes(t.tagName)) return !0;
              const e = window.getComputedStyle(t);
              if ("pointer" === e.cursor) return !0;
              if (
                "IMG" === t.tagName &&
                ("pointer" === t.style.cursor || t.alt?.includes("Click to") || t.onclick || t.addEventListener)
              )
                return !0;
              if (
                "auto" === e.overflowY ||
                "scroll" === e.overflowY ||
                "auto" === e.overflowX ||
                "scroll" === e.overflowX
              )
                return t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth;
              t = t.parentElement;
            }
            return !1;
          },
          b = (n, t) => {
            const r = window.innerWidth,
              o = window.innerHeight,
              a = e.getBoundingClientRect(),
              i = 25 - a.width,
              s = r - 25,
              c = 25 - a.height,
              m = o - 25;
            ((l = Math.max(i, Math.min(n, s))), (d = Math.max(c, Math.min(t, m))));
          },
          f = function (e) {
            g(e.target) || (e.preventDefault(), u(e.clientX, e.clientY));
          },
          x = function (e) {
            if (g(e.target)) return;
            const n = e?.touches?.[0];
            n && (u(n.clientX, n.clientY), e.preventDefault());
          },
          v = function (e) {
            if (r && p) {
              const n = e.clientX - t,
                r = e.clientY - o;
              b(n, r);
            }
          },
          y = function (e) {
            if (r && p) {
              const n = e?.touches?.[0];
              if (!n) return;
              const r = n.clientX - t,
                a = n.clientY - o;
              (b(r, a), e.preventDefault());
            }
          };
        (c.addEventListener("mousedown", f),
          c.addEventListener("touchstart", x, { passive: !1 }),
          document.addEventListener("mousemove", v, { passive: !0 }),
          document.addEventListener("touchmove", y, { passive: !1 }),
          document.addEventListener("mouseup", h),
          document.addEventListener("touchend", h),
          document.addEventListener("touchcancel", h),
          // 窗口外松开 / alt-tab 时 mouseup 不会到达页面，补 blur 与 pointercancel 兜底。
          window.addEventListener("blur", h),
          document.addEventListener("pointercancel", h),
          (this.fe = {
            he: e,
            xe: c,
            ve: f,
            ye: x,
            we: v,
            ke: y,
            $e: h,
            Me: h,
            Se: h,
            nmBlur: h,
            nmPointerCancel: h,
          }));
      }
      ze(e) {
        // 瓦片批量处理时 ze() 会被每个瓦片调用；合并为每 150ms 最多一次 DOM 写入，
        // 并跳过重复文案，避免状态栏反复 innerHTML / 触发 MutationObserver。
        this.__nmStatusPending = e;
        if (this.__nmStatusTimer) return;
        this.__nmStatusTimer = setTimeout(() => {
          this.__nmStatusTimer = null;
          const n = this.__nmStatusPending;
          this.__nmStatusPending = null;
          if (null == n || n === this.__nmStatusLast) return;
          this.__nmStatusLast = n;
          this.pe(this.W, __nekoT("状态: ") + n, !0);
        }, 150);
      }
      Te(e) {
        (this.__nmStatusTimer && (clearTimeout(this.__nmStatusTimer), (this.__nmStatusTimer = null)),
          (this.__nmStatusPending = null),
          (this.__nmStatusLast = "Error: " + e),
          console.error(`${this.name}: ${e}`),
          this.pe(this.W, "Error: " + e, !0));
      }
    };
  ((te = new WeakSet()),
    (re = function (e, n = {}, t = {}) {
      const r = document.createElement(e);
      r.setAttribute("data-neko-marble", "1");
      this.Y ? (this.q?.appendChild(r), this.X.push(this.q), (this.q = r)) : ((this.Y = r), (this.q = r));
      for (const [e, t] of Object.entries(n)) r[e] = t;
      for (const [e, n] of Object.entries(t)) r[e] = n;
      return r;
    }),
    f());
  var ce,
    me,
    pe,
    ue = class {
      constructor({
        displayName: e = __nekoT("我的模板"),
        C: n = 0,
        Ne: t = "",
        url: r = "",
        file: o = null,
        coords: a = null,
        Oe: i = null,
        Ie: s = 1e3,
      } = {}) {
        ((this.displayName = e),
          (this.C = n),
          (this.Ne = t),
          (this.url = r),
          (this.file = o),
          (this.coords = a),
          (this.Oe = i),
          (this.Ie = s),
          (this.pixelCount = 0),
          (this.disabledColors = new Set()),
          (this.enhancedColors = new Set()),
          (this.Ee = new Map()),
          (this.De = !1),
          (this.nmVersion = 0),
          (this.nmSigVersion = -1),
          (this.nmSig = void 0));
      }
      async Fe(e, n) {
        let t;
        try {
          // 超时 Promise 必须在位图先完成时清理，否则 30 秒后产生一次未处理的 rejection。
          let nmDecodeTimer = null;
          t = await Promise.race([
            createImageBitmap(this.file),
            new Promise((e, n) => {
              nmDecodeTimer = setTimeout(
                () => n(new Error(__nekoT("图片解码超时（30 秒），请换一张更小的图片或 PNG/JPG 重试"))),
                3e4
              );
            }),
          ]).finally(() => clearTimeout(nmDecodeTimer));
        } catch (r) {
          const e = new Image(),
            n = document.createElement("canvas"),
            o = n.getContext("2d");
          (await new Promise((t, r) => {
            const a = setTimeout(
                () => r(new Error(__nekoT("图片加载超时（30 秒），请换一张更小的图片或 PNG/JPG 重试"))),
                3e4
              ),
              // objectURL 必须释放，否则每处理一次模板就泄漏一张原图 Blob。
              nmObjectUrl = URL.createObjectURL(this.file);
            ((e.onload = () => {
              (clearTimeout(a),
                URL.revokeObjectURL(nmObjectUrl),
                (n.width = e.width),
                (n.height = e.height),
                o.drawImage(e, 0, 0),
                t());
            }),
              (e.onerror = () => {
                (clearTimeout(a),
                  URL.revokeObjectURL(nmObjectUrl),
                  r(new Error(__nekoT("图片解码失败：格式不受支持或文件已损坏"))));
              }),
              (e.src = nmObjectUrl));
          }),
            (t = { width: n.width, height: n.height, canvas: n, _e: o }));
        }
        const r = t.width,
          o = t.height;
        ((this.imageWidth = r), (this.imageHeight = o));
        const a = r * o;
        let i = 0,
          s = 0;
        const l = document.createElement("canvas");
        ((l.width = r), (l.height = o));
        const d = l.getContext("2d");
        ((d.imageSmoothingEnabled = !1), t.canvas ? d.drawImage(t.canvas, 0, 0) : d.drawImage(t, 0, 0));
        const c = d.getImageData(0, 0, r, o).data;
        let m = Date.now();
        for (let e = 0; e < c.length; e += 4)
          (!(65535 & e) && Date.now() - m >= 16 && ((m = Date.now()), await new Promise((e) => setTimeout(e, 0))),
            c[e + 3] >= 64 ? i++ : s++);
        ((this.pixelCount = a), (this.validPixelCount = i), (this.transparentPixelCount = s));
        const p = {},
          u = {},
          h = document.createElement("canvas"),
          g = h.getContext("2d", { alpha: !0, willReadFrequently: !0 }),
          // 禁用色位图映射只依赖 this.disabledColors，构建一次即可，避免每个分块重复解析。
          nmDisabledMap = new Map();
        for (const e of this.disabledColors) {
          const [n, t, r] = e.split(",").map(Number);
          nmDisabledMap.set((n << 16) | (t << 8) | r, !0);
        }
        ((g.imageSmoothingEnabled = !1),
          Math.ceil((o + this.coords[3] - this.coords[3]) / this.Ie),
          Math.ceil((r + this.coords[2] - this.coords[2]) / this.Ie));
        for (let e = this.coords[3]; e < o + this.coords[3];) {
          const a = Math.min(this.Ie - (e % this.Ie), o - (e - this.coords[3]));
          if (n)
            try {
              n(Math.min(99, Math.round(((e - this.coords[3]) / o) * 100)));
            } catch (t) {}
          for (let n = this.coords[2]; n < r + this.coords[2];) {
            await new Promise((e) => setTimeout(e, 0));
            const o = Math.min(this.Ie - (n % this.Ie), r - (n - this.coords[2])),
              i = 3 * o,
              s = 3 * a;
            ((h.width === i && h.height === s) || ((h.width = i), (h.height = s), (g.imageSmoothingEnabled = !1)),
              g.clearRect(0, 0, i, s),
              t.canvas
                ? g.drawImage(t.canvas, n - this.coords[2], e - this.coords[3], o, a, 0, 0, 3 * o, 3 * a)
                : g.drawImage(t, n - this.coords[2], e - this.coords[3], o, a, 0, 0, 3 * o, 3 * a));
            const l = g.getImageData(0, 0, i, s),
              d = l.data,
              c = nmDisabledMap;
            for (let e = 0; e < d.length; e += 4) {
              !(65535 & e) && Date.now() - m >= 16 && ((m = Date.now()), await new Promise((e) => setTimeout(e, 0)));
              const n = d[e],
                t = d[e + 1],
                r = d[e + 2],
                o = e / 4,
                a = o % i,
                s = Math.floor(o / i),
                l = (n << 16) | (t << 8) | r,
                p = c.has(l);
              222 === n && 250 === t && 206 === r
                ? (a + s) % 2 == 0
                  ? ((d[e] = 0), (d[e + 1] = 0), (d[e + 2] = 0), (d[e + 3] = 32))
                  : (d[e + 3] = 0)
                : p
                  ? (d[e + 3] = 0)
                  : (a % 3 == 1 && s % 3 == 1) || (d[e + 3] = 0);
            }
            g.putImageData(l, 0, 0);
            const b = `${(this.coords[0] + Math.floor(n / 1e3)).toString().padStart(4, "0")},${(this.coords[1] + Math.floor(e / 1e3)).toString().padStart(4, "0")},${(n % 1e3).toString().padStart(3, "0")},${(e % 1e3).toString().padStart(3, "0")}`;
            try {
              p[b] = await createImageBitmap(h);
            } catch (t) {
              const f = h.cloneNode(!0);
              (f.getContext("2d").drawImage(h, 0, 0), (p[b] = f));
            }
            try {
              let e;
              if (h.convertToBlob) {
                const n = await h.convertToBlob({ type: "image/png" });
                e = await new Promise((e, t) => {
                  const r = new FileReader();
                  ((r.onload = () => {
                    const n = String(r.result || "");
                    e(n.slice(n.indexOf(",") + 1));
                  }),
                    (r.onerror = () => t(r.error || new Error(__nekoT("读取 PNG 数据失败")))),
                    r.readAsDataURL(n));
                });
              } else e = h.toDataURL("image/png").split(",")[1];
              u[b] = e;
            } catch (t) {
              const e = h.toDataURL("image/png");
              u[b] = e.split(",")[1];
            }
            n += o;
          }
          e += a;
        }
        return { Le: p, Pe: u };
      }
      je(e) {
        const n = e.join(",");
        (this.disabledColors.add(n), this.nmVersion++);
      }
      Be(e) {
        const n = e.join(",");
        (this.disabledColors.delete(n), this.nmVersion++);
      }
      // 同时支持 Je([r,g,b]) 与 Je(r,g,b)：合成热路径按分量传递，省掉每像素的数组分配与 join。
      Je(e, n, t) {
        const nmArr = void 0 === n ? e : null,
          key = nmArr ? nmArr.join(",") : `${e},${n},${t}`,
          r = nmArr ? nmArr[0] : e,
          g = nmArr ? nmArr[1] : n,
          b = nmArr ? nmArr[2] : t;
        return this.disabledColors.size > 0 && (this.disabledColors.has(key) || this.disabledColors.has(De(r, g, b)));
      }
      Re() {
        return Array.from(this.disabledColors);
      }
      Ve(e) {
        ((this.disabledColors = new Set(e)), this.nmVersion++);
      }
      He(e) {
        const n = `${e[0]},${e[1]},${e[2]}`;
        (this.enhancedColors.add(n), this.Ue());
      }
      We(e) {
        const n = `${e[0]},${e[1]},${e[2]}`;
        (this.enhancedColors.delete(n), this.Ue());
      }
      Ye(e, n, t) {
        const nmArr = void 0 === n ? e : null,
          key = nmArr ? `${nmArr[0]},${nmArr[1]},${nmArr[2]}` : `${e},${n},${t}`,
          r = nmArr ? nmArr[0] : e,
          g = nmArr ? nmArr[1] : n,
          b = nmArr ? nmArr[2] : t;
        return this.enhancedColors.size > 0 && (this.enhancedColors.has(key) || this.enhancedColors.has(De(r, g, b)));
      }
      qe() {
        return Array.from(this.enhancedColors);
      }
      Xe(e) {
        ((this.enhancedColors = new Set(e || [])), this.Ue());
      }
      async Ke() {
        if (!this.Oe) throw new Error("No chunked tiles available to apply color filter");
        const e = {};
        for (const [n, t] of Object.entries(this.Oe)) {
          const r = document.createElement("canvas"),
            o = r.getContext("2d", { willReadFrequently: !0 });
          let a, i;
          (void 0 !== t.width ? ((a = t.width), (i = t.height)) : ((a = t.width || 300), (i = t.height || 300)),
            (r.width = a),
            (r.height = i),
            (o.imageSmoothingEnabled = !1),
            o.clearRect(0, 0, a, i),
            o.drawImage(t, 0, 0));
          const s = o.getImageData(0, 0, a, i);
          for (let e = 0; e < i; e++)
            for (let n = 0; n < a; n++) {
              const t = 4 * (e * a + n);
              if (n % 3 != 1 || e % 3 != 1) continue;
              const r = s.data[t],
                o = s.data[t + 1],
                i = s.data[t + 2];
              0 !== s.data[t + 3] && this.Je([r, o, i]) && (s.data[t + 3] = 0);
            }
          o.putImageData(s, 0, 0);
          try {
            e[n] = await createImageBitmap(r);
          } catch (t) {
            (console.warn("createImageBitmap failed for tile, using canvas directly"), (e[n] = r.cloneNode(!0)));
          }
        }
        return e;
      }
      Ue() {
        ((this.De = !1), this.Ee.clear(), this.nmVersion++);
      }
      en() {
        try {
          let e = null;
          if ("undefined" != typeof GM_getValue) {
            const n = GM_getValue("nmCrosshairColor", null);
            n && (e = JSON.parse(n));
          }
          if (!e) {
            const n = localStorage.getItem("nmCrosshairColor");
            n && (e = JSON.parse(n));
          }
          if (e) return e;
        } catch (e) {
          console.warn("Failed to load crosshair color:", e);
        }
        return { name: "Red", rgb: [255, 0, 0], alpha: 255 };
      }
      Qe() {
        console.group("🔲 [BORDER SETTING] Loading border configuration");
        try {
          let e = null,
            n = "none";
          if ("undefined" != typeof GM_getValue) {
            const t = GM_getValue("nmCrosshairBorder", null);
            (p("TamperMonkey raw value:", t), null !== t && ((e = JSON.parse(t)), (n = "TamperMonkey")));
          }
          if (null === e) {
            const t = localStorage.getItem("nmCrosshairBorder");
            (p("localStorage raw value:", t), null !== t && ((e = JSON.parse(t)), (n = "localStorage")));
          }
          if (null !== e) return (p(`Border setting loaded from ${n}:`, e), e);
        } catch (e) {
          console.error("❌ Failed to load border setting:", e);
        }
        return (p("Using default border setting: false (no saved value found)"), !1);
      }
    };
  (f(),
    oe(),
    (ce = new WeakSet()),
    (me = async function () {
      if (!this.nn) return void console.error("❌ Cannot store templates: this.templatesJSON is null/undefined");
      const e = JSON.stringify(this.nn),
        n = Date.now();
      try {
        if ("undefined" != typeof GM && GM.setValue) {
          const t = 9e5;
          if (e.length > t) {
            const r = Math.ceil(e.length / t),
              nmPrevCount = (await GM.getValue("nmTemplates_chunkCount", 0)) || 0;
            try {
              await GM.deleteValue?.("nmTemplates");
            } catch (e) {}
            // 先清孤儿分块，再写全部分块，最后写 count 作为提交标记：
            // 中途中断不会留下「有计数无分块」或旧分块残留。
            for (let i = 0; i < Math.max(nmPrevCount, r); i++)
              try {
                await GM.deleteValue(`nmTemplates_part_${i}`);
              } catch (e) {}
            for (let n = 0; n < r; n++) await GM.setValue(`nmTemplates_part_${n}`, e.slice(n * t, (n + 1) * t));
            (await GM.setValue("nmTemplates_chunkCount", r),
              await GM.setValue("nmTemplates_timestamp", n),
              p(`Templates stored in TamperMonkey (chunked x${r})`));
          } else {
            (await GM.setValue("nmTemplates", e), await GM.setValue("nmTemplates_timestamp", n));
            try {
              const e = await GM.getValue("nmTemplates_chunkCount", 0);
              for (let n = 0; n < e; n++) await GM.deleteValue(`nmTemplates_part_${n}`);
              await GM.deleteValue("nmTemplates_chunkCount");
            } catch (e) {}
          }
          return;
        }
        if ("undefined" != typeof GM_setValue)
          return (GM_setValue("nmTemplates", e), void GM_setValue("nmTemplates_timestamp", n));
      } catch (e) {
        console.warn("⚠️ TamperMonkey storage failed:", e);
      }
      try {
        const t = 9e5;
        if (e.length > t) {
          const r = Math.ceil(e.length / t),
            nmPrevCount = parseInt(localStorage.getItem("nmTemplates_chunkCount") || "0", 10) || 0;
          try {
            localStorage.removeItem("nmTemplates");
          } catch (e) {}
          for (let i = 0; i < Math.max(nmPrevCount, r); i++)
            try {
              localStorage.removeItem(`nmTemplates_part_${i}`);
            } catch (e) {}
          for (let n = 0; n < r; n++) localStorage.setItem(`nmTemplates_part_${n}`, e.slice(n * t, (n + 1) * t));
          (localStorage.setItem("nmTemplates_chunkCount", String(r)),
            localStorage.setItem("nmTemplates_timestamp", n.toString()),
            p(`Templates stored in localStorage (chunked x${r})`));
        } else {
          (localStorage.setItem("nmTemplates", e), localStorage.setItem("nmTemplates_timestamp", n.toString()));
          const t = parseInt(localStorage.getItem("nmTemplates_chunkCount") || "0");
          for (let e = 0; e < t; e++) localStorage.removeItem(`nmTemplates_part_${e}`);
          localStorage.removeItem("nmTemplates_chunkCount");
        }
      } catch (e) {
        (console.error("❌ All storage methods failed:", e), alert(__nekoT("严重错误：无法保存模板。请检查浏览器权限。")));
      }
    }),
    (pe = async function (e) {
      (p("Parsing Neko Marble..."), (this.nn = e));
      const n = e.templates;
      if ((p(`Neko Marble length: ${Object.keys(n).length}`), Object.keys(n).length > 0))
        for (const e in n) {
          const t = e,
            r = n[e];
          if (n.hasOwnProperty(e)) {
            const e = t.split(" "),
              n = Number(e?.[0]),
              o = e?.[1] || "0",
              a = r.name || __nekoT("模板 {0}", [n || ""]),
              i = r?.coords?.split(", ").map(Number),
              s = r.tiles,
              l = {},
              c = await nmMapLimit(Object.entries(s), 24, async ([e, n]) => {
                const t = g(n),
                  r = new Blob([t], { type: "image/png" });
                return [e, await createImageBitmap(r)];
              });
            for (const [e, n] of c) l[e] = n;
            const m = new ue({ displayName: a, C: n || this.F?.length || 0, Ne: o || "", coords: i });
            ((m.Oe = l), (m.pixelCount = r.pixelCount || 0));
            const p = r.disabledColors;
            p && Array.isArray(p) && m.Ve(p);
            const u = r.enhancedColors;
            (u && Array.isArray(u) && m.Xe(u), this.F.push(m));
          }
        }
    }),
    f(),
    oe(),
    f(),
    oe(),
    O(),
    O(),
    O(),
    O(),
    "undefined" != typeof window && ((window.nekoLog = p), (window.nekoDebugEnabled = getDebugLoggingEnabled)));
  var he = GM_info.script.name.toString(),
    ge = GM_info.script.version.toString();
  function be(e, n, t = 16) {
    try {
      if (unsafeWindow.nekoMap && "function" == typeof unsafeWindow.nekoMap.flyTo)
        return void unsafeWindow.nekoMap.flyTo({ center: [n, e], zoom: t });
    } catch (e) {}
    try {
      const r = new URL(location.href);
      (r.searchParams.set("lat", String(e)),
        r.searchParams.set("lng", String(n)),
        r.searchParams.set("zoom", String(t)),
        (location.href = r.href));
    } catch (r) {
      location.href = "https://wplace.live/?lat=" + e + "&lng=" + n + "&zoom=" + t;
    }
  }
  !(function (e) {
    const n = document.createElement("script");
    (n.setAttribute("nm-13", he),
      n.setAttribute("nm-_", "color: cornflowerblue;"),
      (n.textContent = `(${e})();`),
      document.documentElement?.appendChild(n),
      n.remove());
  })(() => {
    const e = document.currentScript,
      n = e?.getAttribute("nm-13") || "Neko Marble",
      t = e?.getAttribute("nm-_") || "",
      r = new Map();
    (!(function () {
      var e = Map.prototype.values,
        n = !1;
      function t() {
        if (!n) {
          n = !0;
          try {
            Map.prototype.values = e;
          } catch (e) {}
          // 找到 nekoMap 后立即停止观察，不再空转 15 秒。
          try {
            o && o.disconnect();
          } catch (e) {}
        }
      }
      try {
        var r = 0;
        Map.prototype.values = function () {
          if (!n) {
            var a = Date.now();
            // 直接迭代 entries，避免每次探测都把整张 Map 物化成数组；找到即停。
            if (a - r > 250)
              try {
                r = a;
                for (const [nmKey, nmVal] of this.entries()) {
                  if (!(nmVal && nmVal.maps instanceof Set)) continue;
                  let nmMap = null;
                  for (const nmCandidate of nmVal.maps) {
                    if (nmCandidate && "function" == typeof nmCandidate.flyTo) {
                      nmMap = nmCandidate;
                      break;
                    }
                  }
                  if (nmMap) {
                    ((window.nekoMap = nmMap), t());
                    break;
                  }
                }
              } catch (e) {}
          }
          return e.call(this);
        };
      } catch (e) {}
      var o = new MutationObserver(function () {
        window.nekoMap && t();
      });
      try {
        o.observe(document.body, { childList: !0, subtree: !0 });
      } catch (e) {}
      setTimeout(function () {
        try {
          o.disconnect();
        } catch (e) {}
        t();
      }, 15e3);
    })(),
      window.addEventListener("message", (e) => {
        if (e.origin !== location.origin) return;
        const { source: o, endpoint: a, blobID: i, blobData: s, blink: l } = e.data;
        if ("neko-marble" == o && i && s && !a) {
          const e = r.get(i);
          ("function" == typeof e
            ? e(s)
            : console.warn(
                `%c${n}%c: Attempted to retrieve a blob (%s) from queue, but the blobID was not a function! Skipping...`,
                t,
                "",
                i
              ),
            r.delete(i));
        }
      }));
    const o = window.fetch;
    window.fetch = async function (...e) {
      const a = await o.apply(this, e);
      const s = (e[0] instanceof Request ? e[0]?.url : e[0]) || "ignore",
        l = (e[1]?.method || "GET").toUpperCase(),
        h = !(e[0] instanceof Request);
      ("PUT" !== l && "POST" !== l) ||
        window.postMessage({ source: "neko-marble-canvas-change", method: l, endpoint: s }, location.origin);
      const d = a.headers.get("content-type") || "";
      if (d.includes("application/json")) {
        // 页面端只消费 /me、/pixel、/tiles、/robots 的 JSON。旧实现会 clone 并
        // JSON.parse 站点所有 JSON 响应，在频繁请求时造成明显主线程开销。
        const kind = String(s)
          .split("?")[0]
          .split("/")
          .filter((e) => e && isNaN(Number(e)) && !e.includes("."))
          .pop();
        if ("me" === kind || "pixel" === kind || "tiles" === kind || "robots" === kind) {
          const i = a.clone();
          i.json()
            .then((e) => {
              window.postMessage({ source: "neko-marble", endpoint: s, jsonData: e }, location.origin);
            })
            .catch((e) => {
              console.error(`%c${n}%c: Failed to parse JSON: `, t, "", e);
            });
        }
      } else if ("GET" === l && d.includes("image/") && /\/tiles\/[^/]+\/[^/?#]+\.(?:png|webp|jpe?g)(?:[?#]|$)/.test(s))
        try {
          const i = a.clone(),
            e = Date.now(),
            n = await i.blob();
          return n.size
            ? await new Promise((t) => {
                const o = crypto.randomUUID();
                (r.set(o, (e) => {
                  const r = new Response(e, {
                    headers: {
                      "Cache-Control": "no-store",
                      "Content-Type": a.headers.get("content-type") || "image/png",
                    },
                    status: a.status,
                    statusText: a.statusText,
                  });
                  try {
                    Object.defineProperty(r, "url", { value: s, configurable: !0 });
                  } catch (e) {}
                  t(r);
                }),
                  window.postMessage(
                    {
                      source: "neko-marble",
                      endpoint: s,
                      blobID: o,
                      blobData: n,
                      blink: e,
                      nmNative: h,
                    },
                    location.origin
                  ),
                  setTimeout(() => {
                    r.has(o) && (r.delete(o), t(a));
                  }, 5e3));
              })
            : a;
        } catch (e) {
          return (console.error(`%c${n}%c: Failed to process blob, falling back to original response:`, t, "", e), a);
        }
      return a;
    };
  });
  (GM_addStyle("/* Neko Marble base styles (namespaced from upstream Skirk Marble) */\n#nm--{position:fixed;background:linear-gradient(135deg,#0f172a,#1e293b);color:#f1f5f9;padding:12px;border-radius:16px;border:1px solid #334155;box-shadow:0 25px 50px -12px #000000b3,0 0 0 1px #ffffff0d;backdrop-filter:blur(16px);z-index:9000;transition:all .3s ease,transform 0s;max-width:320px;width:auto;will-change:transform;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform-style:preserve-3d;-webkit-transform-style:preserve-3d}#nm-s,#nm-- hr,#nm-m,#nm-5{transition:opacity .2s ease,height .2s ease}div#nm--{font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;letter-spacing:-.01em;display:flex;flex-direction:column;gap:.5rem;padding:.5rem}#nm-V{margin-bottom:.5em;background:linear-gradient(90deg,#475569,#64748b,#475569);border-radius:4px;cursor:grab;width:100%;height:6px;position:relative;opacity:.8;transition:opacity .2s ease}#nm-V:hover{opacity:1}#nm-V.dragging{cursor:grabbing}#nm--:has(#nm-V.dragging){pointer-events:none;user-select:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none}#nm-V.dragging{pointer-events:auto}#nm-z{margin-bottom:.5em}#nm-z[style*=\"text-align: center\"]{display:flex;flex-direction:column;align-items:center;justify-content:center}#nm--[style*=\"padding: 5px\"]{width:auto!important;max-width:100px;min-width:150px}#nm-z[style*=\"text-align: center\"] img{display:block;margin:0 auto}#nm-V{transition:margin-bottom .2s ease}#nm-- h1{display:inline-block;font-size:x-large;font-weight:700;vertical-align:middle}#nm-m input[type=checkbox]{vertical-align:middle;margin-right:.5ch}#nm-m label{margin-right:.5ch}.nm-12{border:white 1px solid;height:1.5em;width:1.5em;margin-top:2px;text-align:center;line-height:1em;padding:0!important;background-color:#2190ed!important}#nm-- .nm-12{background-color:#2190ed!important;grid-row:unset!important;grid-column:unset!important;transform:none!important;transition:none!important}#nm-- .nm-12:hover,#nm-- .nm-12:active{background-color:#2190ed!important;transform:none!important}#nm-H{vertical-align:middle}#nm-H svg{width:50%;margin:0 auto;fill:#111}div:has(>#nm-button-teleport){display:flex;gap:.5ch}#nm-button-favorite svg,#nm-button-template svg{height:1em;margin:2px auto 0;text-align:center;line-height:1em;vertical-align:bottom}#nm-A input[type=number]{appearance:auto;-moz-appearance:textfield;width:3.2ch;margin-left:.3ch;background-color:#0003;padding:0 .2ch;font-size:small}#nm-A input[type=number]::-webkit-outer-spin-button,#nm-A input[type=number]::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}#nm-1{display:flex;flex-direction:row;flex-wrap:wrap;align-content:center;justify-content:center;align-items:center;gap:1ch}#nm-j,input[type=file][id*=template]{display:none!important;visibility:hidden!important;position:absolute!important;left:-9999px!important;top:-9999px!important;width:0!important;height:0!important;opacity:0!important;z-index:-9999!important;pointer-events:none!important}#nm-G{font-size:.85rem;background:#1e293b;border:1px solid #475569;color:#cbd5e1;padding:.5rem;height:3.75em;width:100%;border-radius:8px;font-family:inherit;resize:vertical;min-height:3.75em;max-height:15em}#nm-5{display:flex;justify-content:space-between}#nm-- small{font-size:x-small;color:#d3d3d3}#nm-s,#nm-m,#nm-A,#nm-1,#nm-G{margin-top:.5em}#nm-i{background:linear-gradient(45deg,#475569,#6366f1,#8b5cf6,#3b82f6,#64748b,#475569);background-size:300% 300%;animation:colorShift 3s ease-in-out infinite;font-weight:700;position:relative;overflow:hidden;width:100%}#nm-i:hover,#nm-i:focus-visible{animation-duration:1s;transform:scale(1.05)}@keyframes colorShift{0%{background-position:0% 50%}50%{background-position:100% 50%}to{background-position:0% 50%}}#nm-h{box-shadow:0 10px 30px #00000080;border:2px solid rgba(255,255,255,.1)}#nm-h::-webkit-scrollbar{width:8px}#nm-h::-webkit-scrollbar-track{background:#ffffff1a;border-radius:4px}#nm-h::-webkit-scrollbar-thumb{background:#ffffff4d;border-radius:4px}#nm-h::-webkit-scrollbar-thumb:hover{background:#ffffff80}#nm-W:invalid,#nm-X:invalid,#nm-Y:invalid,#nm-Z:invalid{border:none!important;box-shadow:none!important;outline:none!important}#nm-P{font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;user-select:none;cursor:default;transition:all .2s cubic-bezier(.4,0,.2,1);position:relative;overflow:hidden}#nm-P:hover{transform:translateY(-2px);box-shadow:0 8px 25px #0006}#nm-P:before{content:\"\";position:absolute;inset:0;background:linear-gradient(135deg,#3b82f61a,#10b9811a);opacity:0;transition:opacity .2s ease}#nm-P:hover:before{opacity:1}#nm-v{display:flex;align-items:center;justify-content:center;gap:.5rem}#nm-v h1{font-weight:900;font-size:1.5rem}#nm-- img{height:2rem;transition:opacity .2s ease}#nm-T{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:.5rem;margin-top:3px;user-select:none}#nm-T #nm-B{display:flex;gap:.5rem;align-items:center}#nm-s{display:flex;flex-direction:column;gap:.375rem}#nm-s>div{display:flex;align-items:center;gap:.375rem}#nm-A{display:flex;flex-direction:column;gap:.5rem}#nm-M{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.5rem}#nm-A #nm-D{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;align-items:center;gap:.5rem}#nm-A #nm-D p{display:none}#nm-A #nm-D input{width:100%;height:2.2rem;background:#1e293b;border:1px solid #475569;color:#f1f5f9;padding:0 .5rem;font-size:.9rem;border-radius:8px;transition:all .2s ease;font-family:inherit}#nm-A #nm-D input:focus{border-color:#3b82f6;box-shadow:0 0 0 3px #3b82f633;outline:none}#nm-A #nm-D input::placeholder{color:#94a3b8;font-weight:500}#nm-1{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:auto auto auto auto;align-items:stretch;gap:.25rem}div:has(>#nm-j){grid-column:1 / span 3;grid-row:1}#nm-i{grid-column:1 / span 3}div:has(>#nm-j)>button{width:100%;height:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-sizing:border-box}#nm-I{grid-row:2;grid-column:1}#nm-J{grid-row:2;grid-column:2}#nm-l{grid-row:2;grid-column:3;background-color:#50a9f1!important;transition:all .3s ease!important;font-size:.85rem;padding:.125rem .25rem}#nm-l:hover{background-color:#f57c00!important;transform:translateY(-1px)}#nm-l:active,#nm-l:focus-visible{background-color:#ef6c00!important}#nm-l.paused{background-color:#4caf50!important}#nm-l.paused:hover{background-color:#45a049!important}#nm-l.paused:active,#nm-l.paused:focus-visible{background-color:#3d8b40!important}#nm-- button{display:flex;justify-content:center;align-items:center;gap:.25rem;padding:.125rem .5rem;background-color:#2190ed;border-radius:.25rem;transition:background-color .25s;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}#nm-- button:hover,#nm-- button:focus-visible{background-color:#3b9def}#nm-- button:active,#nm-- button:disabled{background-color:#50a9f1}#nm-- button:disabled{text-decoration:line-through}#nm-- button#nm-button-enable{background-color:#21c060}#nm-- button#nm-button-enable:hover{background-color:#1daa55}#nm-- button#nm-button-enable:active,#nm-- button#nm-button-enable:focus-visible{background-color:#19944a}#nm-- button#nm-button-disable{background-color:#d63838}#nm-- button#nm-button-disable:hover{background-color:#cb2a2a}#nm-- button#nm-button-disable:active,#nm-- button#nm-button-disable:focus-visible{background-color:#b62525}\n"),
    GM_addStyle(
      '/* @md3-theme */\n/* ============================================================\n   Neko Marble · Material Design 3\n   ------------------------------------------------------------\n   蓝色种子色的 MD3 配色 / 形状 / 海拔 / 字体阶梯。\n   默认深色;未手动设置时跟随系统(prefers-color-scheme),可在设置中\n   切换到浅色/深色并记忆,或恢复为跟随系统。\n   旧的 --neko-* / --neko-slate-* / --neko-blue-* / --neko-cf-* 全部桥接到\n   MD3 角色色,保证既有标记与内联样式继续生效。\n   ============================================================ */\n\n/* ------------------------------------------------------------\n   1. 设计令牌\n   ------------------------------------------------------------ */\n:root {\n  /* 字体 */\n  --neko-md-font: Roboto, "Google Sans", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Segoe UI", system-ui, -apple-system, sans-serif;\n  --neko-md-font-mono: "Roboto Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n\n  /* 形状 */\n  --neko-md-shape-xs: 4px;\n  --neko-md-shape-sm: 8px;\n  --neko-md-shape-md: 12px;\n  --neko-md-shape-lg: 16px;\n  --neko-md-shape-xl: 28px;\n  --neko-md-shape-full: 999px;\n\n  /* 海拔 */\n  --neko-md-elev-1: 0 1px 2px 0 rgba(0, 0, 0, 0.30), 0 1px 3px 1px rgba(0, 0, 0, 0.15);\n  --neko-md-elev-2: 0 1px 2px 0 rgba(0, 0, 0, 0.30), 0 2px 6px 2px rgba(0, 0, 0, 0.15);\n  --neko-md-elev-3: 0 1px 3px 0 rgba(0, 0, 0, 0.30), 0 4px 8px 3px rgba(0, 0, 0, 0.15);\n  --neko-md-elev-4: 0 2px 3px 0 rgba(0, 0, 0, 0.30), 0 6px 10px 4px rgba(0, 0, 0, 0.15);\n  --neko-md-elev-5: 0 4px 4px 0 rgba(0, 0, 0, 0.30), 0 8px 12px 6px rgba(0, 0, 0, 0.15);\n\n  /* 状态层透明度 */\n  --neko-md-hover: 0.08;\n  --neko-md-focus: 0.10;\n  --neko-md-pressed: 0.10;\n\n  /* 动效 */\n  --neko-md-ease: cubic-bezier(0.2, 0, 0, 1);\n  --neko-md-ease-emph: cubic-bezier(0.05, 0.7, 0.1, 1);\n  --neko-md-dur-short: 150ms;\n  --neko-md-dur-med: 250ms;\n\n  /* ---- 颜色角色:深色 ---- */\n  --neko-md-primary: #A3C9FF;\n  --neko-md-on-primary: #002E5A;\n  --neko-md-primary-container: #00457C;\n  --neko-md-on-primary-container: #D3E3FF;\n  --neko-md-inverse-primary: #0056A4;\n\n  --neko-md-secondary: #B4C8E2;\n  --neko-md-on-secondary: #1F3145;\n  --neko-md-secondary-container: #36495E;\n  --neko-md-on-secondary-container: #D0E4FF;\n\n  --neko-md-tertiary: #86D2DC;\n  --neko-md-on-tertiary: #00363D;\n  --neko-md-tertiary-container: #004F58;\n  --neko-md-on-tertiary-container: #A1EFFA;\n\n  --neko-md-error: #FFB4AB;\n  --neko-md-on-error: #690005;\n  --neko-md-error-container: #93000A;\n  --neko-md-on-error-container: #FFDAD6;\n\n  --neko-md-success: #7BDFA0;\n  --neko-md-on-success: #00391C;\n  --neko-md-success-container: #00522B;\n  --neko-md-on-success-container: #97F7BC;\n\n  --neko-md-warning: #F4BF4F;\n  --neko-md-on-warning: #3F2E00;\n  --neko-md-warning-container: #5C4200;\n  --neko-md-on-warning-container: #FFDF9C;\n\n  --neko-md-surface: #0F1418;\n  --neko-md-surface-dim: #0F1418;\n  --neko-md-surface-bright: #383A40;\n  --neko-md-surface-container-lowest: #0A0F14;\n  --neko-md-surface-container-low: #191C20;\n  --neko-md-surface-container: #1E2126;\n  --neko-md-surface-container-high: #282B30;\n  --neko-md-surface-container-highest: #34373C;\n  --neko-md-card-surface: #1E2126;\n  --neko-md-card-surface-hover: #262A30;\n\n  /* 日志/状态栏专用表面:深色模式略亮,浅色模式比卡片更深 */\n  --neko-md-log-surface: #34373C;\n\n  --neko-md-on-surface: #E3E2E8;\n  --neko-md-on-surface-variant: #C5C6CD;\n  --neko-md-outline: #8F9197;\n  --neko-md-outline-variant: #44474D;\n\n  --neko-md-inverse-surface: #E3E2E8;\n  --neko-md-inverse-on-surface: #303136;\n  --neko-md-scrim: rgba(0, 0, 0, 0.32);\n\n  /* ---- 中性色阶(旧 slate 变量用) ---- */\n  --neko-md-n50: #F4F6FA;\n  --neko-md-n100: #E3E2E8;\n  --neko-md-n200: #D4D5DC;\n  --neko-md-n300: #C5C6CD;\n  --neko-md-n400: #A7A9B1;\n  --neko-md-n500: #8F9197;\n  --neko-md-n550: #7C7F86;\n  --neko-md-n600: #6B6E75;\n  --neko-md-n700: #4A4D54;\n  --neko-md-n750: #3B3E45;\n  --neko-md-n800: #2A2D33;\n  --neko-md-n900: #202329;\n  --neko-md-n950: #121519;\n  --neko-md-blue-400: #A3C9FF;\n  --neko-md-blue-500: #8AB6F5;\n  --neko-md-blue-600: #6AA1E6;\n  --neko-md-blue-700: #4C8BD6;\n  --neko-md-green-400: #8FE3B0;\n  --neko-md-green-500: #6BD79A;\n  --neko-md-green-600: #4CC98A;\n  --neko-md-green-700: #33B478;\n  --neko-md-red-400: #FFB4AB;\n  --neko-md-red-500: #FF897D;\n  --neko-md-red-600: #DE3730;\n  --neko-md-red-700: #BA1A1A;\n}\n\n:root[data-neko-theme="light"] {\n    --neko-md-primary: #0056A4;\n    --neko-md-on-primary: #FFFFFF;\n    --neko-md-primary-container: #D3E3FF;\n    --neko-md-on-primary-container: #001A41;\n    --neko-md-inverse-primary: #A3C9FF;\n\n    --neko-md-secondary: #4D6076;\n    --neko-md-on-secondary: #FFFFFF;\n    --neko-md-secondary-container: #D0E4FF;\n    --neko-md-on-secondary-container: #0B1B2B;\n\n    --neko-md-tertiary: #006975;\n    --neko-md-on-tertiary: #FFFFFF;\n    --neko-md-tertiary-container: #A1EFFA;\n    --neko-md-on-tertiary-container: #001F24;\n\n    --neko-md-error: #BA1A1A;\n    --neko-md-on-error: #FFFFFF;\n    --neko-md-error-container: #FFDAD6;\n    --neko-md-on-error-container: #410002;\n\n    --neko-md-success: #1F7A46;\n    --neko-md-on-success: #FFFFFF;\n    --neko-md-success-container: #B1F3C6;\n    --neko-md-on-success-container: #00210F;\n\n    --neko-md-warning: #7A5900;\n    --neko-md-on-warning: #FFFFFF;\n    --neko-md-warning-container: #FFDF9C;\n    --neko-md-on-warning-container: #241A00;\n\n    --neko-md-surface: #FAF8FF;\n    --neko-md-surface-dim: #DAD9E0;\n    --neko-md-surface-bright: #FAF8FF;\n    --neko-md-surface-container-lowest: #FFFFFF;\n    --neko-md-surface-container-low: #F4F2FA;\n    --neko-md-surface-container: #EEEDF4;\n    --neko-md-surface-container-high: #E9E7EE;\n    --neko-md-surface-container-highest: #E3E2E8;\n    --neko-md-card-surface: #E2E0EA;\n    --neko-md-card-surface-hover: #D9D7E3;\n\n    --neko-md-log-surface: #DEDDE5;\n\n    --neko-md-on-surface: #191C20;\n    --neko-md-on-surface-variant: #44474D;\n    --neko-md-outline: #75777D;\n    --neko-md-outline-variant: #C5C6CD;\n\n    --neko-md-inverse-surface: #2E3136;\n    --neko-md-inverse-on-surface: #F1EFF7;\n    --neko-md-scrim: rgba(0, 0, 0, 0.32);\n\n    --neko-md-n50: #FFFFFF;\n    --neko-md-n100: #191C20;\n    --neko-md-n200: #2E3136;\n    --neko-md-n300: #44474D;\n    --neko-md-n400: #5C5F65;\n    --neko-md-n500: #75777D;\n    --neko-md-n550: #8A8C92;\n    --neko-md-n600: #B9BBC1;\n    --neko-md-n700: #D3D4DA;\n    --neko-md-n750: #DEDFE5;\n    --neko-md-n800: #EEEDF4;\n    --neko-md-n900: #FAF8FF;\n    --neko-md-n950: #FFFFFF;\n    --neko-md-blue-400: #0056A4;\n    --neko-md-blue-500: #2C6DB8;\n    --neko-md-blue-600: #1B5FA0;\n    --neko-md-blue-700: #00437F;\n    --neko-md-green-400: #1F7A46;\n    --neko-md-green-500: #166B3D;\n    --neko-md-green-600: #0F5C33;\n    --neko-md-green-700: #0A4D2A;\n    --neko-md-red-400: #BA1A1A;\n    --neko-md-red-500: #A31515;\n    --neko-md-red-600: #8C1010;\n    --neko-md-red-700: #6E0B0B;\n}\n\n/* ------------------------------------------------------------\n   2. 旧令牌桥接(颜色过滤/准星设置等运行期注入的 :root 会覆盖,\n      故统一加 !important)\n   ------------------------------------------------------------ */\n:root {\n  --neko-slate-50: var(--neko-md-n50) !important;\n  --neko-slate-100: var(--neko-md-n100) !important;\n  --neko-slate-200: var(--neko-md-n200) !important;\n  --neko-slate-300: var(--neko-md-n300) !important;\n  --neko-slate-400: var(--neko-md-n400) !important;\n  --neko-slate-500: var(--neko-md-n500) !important;\n  --neko-slate-550: var(--neko-md-n550) !important;\n  --neko-slate-600: var(--neko-md-n600) !important;\n  --neko-slate-700: var(--neko-md-n700) !important;\n  --neko-slate-750: var(--neko-md-n750) !important;\n  --neko-slate-800: var(--neko-md-n800) !important;\n  --neko-slate-900: var(--neko-md-n900) !important;\n  --neko-slate-950: var(--neko-md-n950) !important;\n\n  --neko-blue-400: var(--neko-md-blue-400) !important;\n  --neko-blue-500: var(--neko-md-blue-500) !important;\n  --neko-blue-600: var(--neko-md-blue-600) !important;\n  --neko-blue-700: var(--neko-md-blue-700) !important;\n\n  --neko-emerald-400: var(--neko-md-green-400) !important;\n  --neko-emerald-500: var(--neko-md-green-500) !important;\n  --neko-emerald-600: var(--neko-md-green-600) !important;\n  --neko-emerald-700: var(--neko-md-green-700) !important;\n\n  --neko-red-400: var(--neko-md-red-400) !important;\n  --neko-red-500: var(--neko-md-red-500) !important;\n  --neko-red-600: var(--neko-md-red-600) !important;\n  --neko-red-700: var(--neko-md-red-700) !important;\n\n  --neko-text-primary: var(--neko-md-on-surface) !important;\n  --neko-text-secondary: var(--neko-md-on-surface-variant) !important;\n  --neko-radius-box: var(--neko-md-shape-md) !important;\n\n  --neko-cf-bg: var(--neko-md-surface-container) !important;\n  --neko-cf-card: var(--neko-md-surface-container-high) !important;\n  --neko-cf-border: var(--neko-md-outline-variant) !important;\n  --neko-cf-muted: var(--neko-md-on-surface-variant) !important;\n  --neko-cf-text: var(--neko-md-on-surface) !important;\n  --neko-cf-text-muted: var(--neko-md-on-surface-variant) !important;\n\n  --neko-bg: var(--neko-md-surface-container) !important;\n  --neko-card: var(--neko-md-surface-container-high) !important;\n  --neko-card-hover: var(--neko-md-surface-container-highest) !important;\n  --neko-border: var(--neko-md-outline-variant) !important;\n  --neko-text: var(--neko-md-on-surface) !important;\n  --neko-text-muted: var(--neko-md-on-surface-variant) !important;\n  --neko-accent: var(--neko-md-primary) !important;\n  --neko-accent-hover: var(--neko-md-primary) !important;\n  --neko-success: var(--neko-md-success) !important;\n  --neko-warn: var(--neko-md-warning) !important;\n  --neko-error: var(--neko-md-error) !important;\n  --neko-radius: var(--neko-md-shape-lg) !important;\n  --neko-shadow: var(--neko-md-elev-3) !important;\n  --neko-font: var(--neko-md-font) !important;\n}\n\n/* ------------------------------------------------------------\n   3. 基础\n   ------------------------------------------------------------ */\n#nm--,\n#nm-3,\n#nm-F,\n#nm-1G,\n#nm-1A,\n#nm-0,\n#nm-h,\n#nm-23,\n#nm-25,\n#nm-P,\n#nm-1X,\n#nm-Q,\n#nm-g,\n#neko-search-draggable,\n#neko-location-modal,\n#neko-location-dialog,\n.nmcf-overlay,\n.nmcd-container,\n.nmcd-overlay-backdrop {\n  font-family: var(--neko-md-font) !important;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n  color-scheme: dark;\n}\n\n:root[data-neko-theme="light"] #nm--,\n:root[data-neko-theme="light"] #nm-3,\n:root[data-neko-theme="light"] #nm-F,\n:root[data-neko-theme="light"] #nm-1G,\n:root[data-neko-theme="light"] #nm-1A,\n:root[data-neko-theme="light"] #nm-0,\n:root[data-neko-theme="light"] #nm-h,\n:root[data-neko-theme="light"] #nm-23,\n:root[data-neko-theme="light"] #nm-25,\n:root[data-neko-theme="light"] #nm-P,\n:root[data-neko-theme="light"] #nm-1X,\n:root[data-neko-theme="light"] #nm-Q,\n:root[data-neko-theme="light"] #nm-g,\n:root[data-neko-theme="light"] #neko-search-draggable,\n:root[data-neko-theme="light"] #neko-location-modal,\n:root[data-neko-theme="light"] #neko-location-dialog,\n:root[data-neko-theme="light"] .nmcf-overlay,\n:root[data-neko-theme="light"] .nmcd-container,\n:root[data-neko-theme="light"] .nmcd-overlay-backdrop {\n    color-scheme: light;\n  }\n\n#nm-- ::selection,\n#nm-3 ::selection,\n#nm-0 ::selection,\n.nmcf-overlay ::selection,\n#neko-search-draggable ::selection {\n  background: color-mix(in srgb, var(--neko-md-primary) 30%, transparent);\n  color: var(--neko-md-on-surface);\n}\n\n#nm-- :focus-visible,\n#nm-3 :focus-visible,\n#nm-F :focus-visible,\n#nm-1G :focus-visible,\n#nm-1A :focus-visible,\n#nm-0 :focus-visible,\n#nm-h :focus-visible,\n#neko-search-draggable :focus-visible,\n#neko-location-dialog :focus-visible,\n.nmcf-overlay :focus-visible,\n.nmcd-container :focus-visible {\n  outline: 3px solid color-mix(in srgb, var(--neko-md-primary) 55%, transparent) !important;\n  outline-offset: 2px;\n}\n\n#nm-- ::-webkit-scrollbar,\n#nm-3 ::-webkit-scrollbar,\n#nm-F ::-webkit-scrollbar,\n#nm-1G ::-webkit-scrollbar,\n#nm-1A ::-webkit-scrollbar,\n#nm-0 ::-webkit-scrollbar,\n#nm-h ::-webkit-scrollbar,\n#neko-search-draggable ::-webkit-scrollbar,\n#neko-search-results::-webkit-scrollbar,\n.nmcf-overlay ::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n#nm-- ::-webkit-scrollbar-thumb,\n#nm-3 ::-webkit-scrollbar-thumb,\n#nm-F ::-webkit-scrollbar-thumb,\n#nm-1G ::-webkit-scrollbar-thumb,\n#nm-1A ::-webkit-scrollbar-thumb,\n#nm-0 ::-webkit-scrollbar-thumb,\n#nm-h ::-webkit-scrollbar-thumb,\n#neko-search-draggable ::-webkit-scrollbar-thumb,\n.nmcf-overlay ::-webkit-scrollbar-thumb {\n  background: var(--neko-md-outline-variant) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n}\n#nm-- ::-webkit-scrollbar-thumb:hover,\n#nm-3 ::-webkit-scrollbar-thumb:hover,\n#nm-0 ::-webkit-scrollbar-thumb:hover,\n.nmcf-overlay ::-webkit-scrollbar-thumb:hover {\n  background: var(--neko-md-outline) !important;\n}\n#nm-- ::-webkit-scrollbar-track,\n#nm-3 ::-webkit-scrollbar-track,\n.nmcf-overlay ::-webkit-scrollbar-track,\n#neko-search-results::-webkit-scrollbar-track {\n  background: transparent !important;\n}\n\n/* 字体角色:模态/弹窗标题 = M3 title-large */\n#nm-- .nm-hdr h1,\n#nm-3 h3,\n#nm-F h3,\n#nm-1G h3,\n#nm-1A h3,\n#nm-0 h2,\n#neko-search-draggable .hdr h3,\n#neko-location-dialog h3,\n.nmcf-overlay h2,\n.nmcd-title {\n  font: 500 22px/28px var(--neko-md-font) !important;\n  letter-spacing: 0 !important;\n  background: none !important;\n  -webkit-background-clip: border-box !important;\n  background-clip: border-box !important;\n  -webkit-text-fill-color: var(--neko-md-on-surface) !important;\n  color: var(--neko-md-on-surface) !important;\n  text-shadow: none !important;\n}\n\n/* ------------------------------------------------------------\n   4. 主面板 #nm--\n   ------------------------------------------------------------ */\n#nm-- {\n  width: 320px;\n  max-width: calc(100vw - 100px);\n  max-height: calc(100vh - 20px);\n  background: var(--neko-md-surface-container-low) !important;\n  color: var(--neko-md-on-surface) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n  box-shadow: var(--neko-md-elev-3) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  font-family: var(--neko-md-font) !important;\n  font-size: 13px;\n  line-height: 20px;\n  display: flex;\n  flex-direction: column;\n  overflow-x: hidden;\n  overflow-y: auto;\n  transition: width var(--neko-md-dur-med) var(--neko-md-ease), box-shadow var(--neko-md-dur-med) var(--neko-md-ease);\n}\n\n/* 面板自身滚动条 */\n#nm--::-webkit-scrollbar {\n  width: 8px;\n}\n#nm--::-webkit-scrollbar-thumb {\n  background: var(--neko-md-outline-variant);\n  border-radius: var(--neko-md-shape-full);\n}\n#nm--::-webkit-scrollbar-thumb:hover {\n  background: var(--neko-md-outline);\n}\n#nm--::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n/* 标题栏 */\n#nm-- .nm-hdr {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 12px 8px 12px 14px;\n  cursor: move;\n  user-select: none;\n  background: var(--neko-md-surface-container-high) !important;\n  border-bottom: 1px solid var(--neko-md-outline-variant) !important;\n  border-radius: var(--neko-md-shape-xl) var(--neko-md-shape-xl) 0 0;\n  flex-shrink: 0;\n  position: sticky;\n  top: 0;\n  z-index: 2;\n  backdrop-filter: none !important;\n}\n#nm-- .nm-hdr img {\n  width: 28px !important;\n  height: 28px !important;\n  border-radius: var(--neko-md-shape-sm) !important;\n  flex-shrink: 0;\n  cursor: pointer;\n  background: var(--neko-md-surface-container-highest);\n}\n#nm-- .nm-hdr h1 {\n  flex: 1 1 auto;\n  min-width: 0;\n  margin: 0 !important;\n  font: 500 15px/22px var(--neko-md-font) !important;\n  letter-spacing: 0 !important;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  color: var(--neko-md-on-surface) !important;\n  background: none !important;\n  -webkit-text-fill-color: var(--neko-md-on-surface) !important;\n}\n#nm-- .nm-version {\n  flex: 0 1 auto;\n  font: 500 10px/14px var(--neko-md-font);\n  letter-spacing: 0.3px;\n  color: var(--neko-md-on-surface-variant) !important;\n  white-space: nowrap;\n  padding: 1px 6px;\n  border-radius: var(--neko-md-shape-full);\n  background: var(--neko-md-surface-container-highest);\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n#nm-- .nm-toggle {\n  background: transparent !important;\n  border: none !important;\n  color: var(--neko-md-on-surface-variant) !important;\n  cursor: pointer;\n  font-size: 14px;\n  padding: 0;\n  width: 34px;\n  height: 34px;\n  border-radius: var(--neko-md-shape-full) !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n  flex-shrink: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n#nm-- .nm-toggle:hover {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;\n  color: var(--neko-md-on-surface) !important;\n}\n#nm-- .nm-toggle:active {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 12%, transparent) !important;\n}\n\n/* 折叠态 */\n#nm--.nm-collapsed {\n  width: 72px !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n}\n#nm--.nm-collapsed .nm-version,\n#nm--.nm-collapsed .nm-toggle {\n  display: none;\n}\n#nm--.nm-collapsed .nm-hdr h1 {\n  display: none !important;\n}\n#nm--.nm-collapsed .nm-hdr {\n  justify-content: center;\n  padding: 12px 8px;\n  border-radius: var(--neko-md-shape-xl);\n  border-bottom: none !important;\n}\n#nm--.nm-collapsed .nm-hdr img {\n  width: 32px !important;\n  height: 32px !important;\n  border-radius: var(--neko-md-shape-full) !important;\n}\n\n#nm-v {\n  display: none;\n}\n\n/* 分区标题 */\n/* 分区标题(信息 / 模板)及其 SVG 图标已移除 */\n#nm-- #nm-T {\n  display: none !important;\n}\n\n/* 信息行 */\n#nm-s {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 0 12px 8px;\n}\n#nm-s > div {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 10px 12px;\n  background: var(--neko-md-surface-container-high) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-md) !important;\n  font: 400 12px/16px var(--neko-md-font);\n  color: var(--neko-md-on-surface-variant) !important;\n}\n#nm-s > div svg {\n  width: 16px;\n  height: 16px;\n  color: var(--neko-md-on-surface-variant) !important;\n  flex-shrink: 0;\n  vertical-align: middle;\n  margin-right: 8px;\n}\n#nm-s b {\n  color: var(--neko-md-on-surface-variant) !important;\n  font-weight: 500;\n}\n#nm-s > div > div:last-child,\n#nm-s > div > p,\n#nm-s > div > span {\n  color: var(--neko-md-on-surface) !important;\n  font-weight: 500;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n/* 模板区 */\n#nm-m {\n  padding: 0 12px 4px;\n  display: flex;\n  flex-direction: column;\n}\n#nm-A {\n  display: flex;\n  flex-direction: column;\n  background: var(--neko-md-surface-container-high) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-lg) !important;\n  padding: 12px;\n  gap: 10px;\n}\n#nm-M {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--neko-md-outline-variant) !important;\n}\n#nm-M > div {\n  flex-shrink: 0;\n}\n#nm-M > div svg {\n  width: 32px;\n  height: 32px;\n  color: var(--neko-md-primary) !important;\n}\n#nm-M p {\n  flex: 1;\n  margin: 0;\n  color: var(--neko-md-on-surface-variant) !important;\n  font-size: 12px;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n#nm-H {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  flex-shrink: 0;\n  height: 32px;\n  padding: 0 12px;\n  border: 1px solid var(--neko-md-outline) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  background: transparent !important;\n  color: var(--neko-md-primary) !important;\n  font: 500 12px/16px var(--neko-md-font) !important;\n  white-space: nowrap;\n  cursor: pointer;\n  box-shadow: none !important;\n  transform: none !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-H:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n  transform: none !important;\n  box-shadow: none !important;\n}\n#nm-H svg {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n}\n#nm-D {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: nowrap;\n}\n#nm-D p {\n  margin: 0;\n  color: var(--neko-md-on-surface-variant) !important;\n  font-size: 11px !important;\n  flex-shrink: 0;\n}\n#nm-D input {\n  flex: 1 1 0;\n  min-width: 0;\n  width: auto;\n  height: 30px !important;\n  padding: 4px 6px !important;\n  font-size: 11px !important;\n  line-height: 16px !important;\n  text-align: center;\n}\n#nm-D input::placeholder {\n  font-size: 10px !important;\n  opacity: 0.85 !important;\n}\n#nm-D input::-webkit-outer-spin-button,\n#nm-D input::-webkit-inner-spin-button {\n  -webkit-appearance: none;\n  margin: 0;\n}\n#nm-D input[type="number"] {\n  appearance: textfield;\n  -moz-appearance: textfield;\n}\n\n/* 颜色菜单 */\n#nm-23 {\n  border: none !important;\n  background: var(--neko-md-surface-container-high) !important;\n  border-radius: var(--neko-md-shape-lg) !important;\n  box-shadow: var(--neko-md-elev-2) !important;\n}\n#nm-23-resize-handle {\n  background: var(--neko-md-outline-variant) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n}\n#nm-25 .nm-27 {\n  background: var(--neko-md-surface-container-highest) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-sm) !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-25 .nm-27:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 12%, var(--neko-md-surface-container-highest)) !important;\n}\n#nm-1P:hover {\n  background: var(--neko-md-surface-container-highest) !important;\n}\n#nm-1P:active {\n  background: color-mix(in srgb, var(--neko-md-primary) 16%, var(--neko-md-surface-container-highest)) !important;\n}\n\n/* ------------------------------------------------------------\n   5. 按钮与输入(M3 组件)\n   ------------------------------------------------------------ */\n#nm-- button,\n#nm-3 button,\n#nm-F button,\n#nm-1G button,\n#nm-1A button,\n#nm-0 button,\n#nm-h button,\n#nm-23 button,\n.nmcf-overlay button,\n.nmcd-container button,\n#neko-search-draggable button,\n#neko-location-dialog button,\n#neko-location-dialog input,\n.nmcf-input {\n  font-family: var(--neko-md-font) !important;\n}\n\n/* 文本输入框 / 文本框 */\n#nm-- input[type="number"],\n#nm-- input[type="text"],\n#nm-- input[type="search"],\n#nm-0 input[type="text"],\n#nm-0 input[type="number"],\n#nm-0 .nm-t,\n#nm-3 input[type="text"],\n#nm-3 input[type="number"],\n#nm-3 input[type="search"],\n#nm-F input,\n#nm-j,\n#nm-output-status,\n#neko-search-input,\n.neko-favorites-filter,\n#neko-location-dialog input,\n.nmcf-input,\n#nm-h input[type="text"],\n#nm-h input[type="number"],\n#nm-h input[type="search"],\n#nm-h select,\n#nm-24,\n#nm-O {\n  padding: 10px 12px !important;\n  background: transparent !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  border-radius: var(--neko-md-shape-xs) !important;\n  color: var(--neko-md-on-surface) !important;\n  font: 400 13px/20px var(--neko-md-font) !important;\n  outline: none !important;\n  box-shadow: none !important;\n  box-sizing: border-box;\n  transition: border-color var(--neko-md-dur-short) var(--neko-md-ease), box-shadow var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-- input[type="number"]:focus,\n#nm-- input[type="text"]:focus,\n#nm-- input[type="search"]:focus,\n#nm-0 input:focus,\n#nm-3 input:focus,\n#nm-j:focus,\n#nm-output-status:focus,\n#neko-search-input:focus,\n.neko-favorites-filter:focus,\n#neko-location-dialog input:focus,\n.nmcf-input:focus,\n#nm-h input:focus,\n#nm-h select:focus,\n#nm-O:focus,\n#nm-24:focus {\n  border-color: var(--neko-md-primary) !important;\n  box-shadow: inset 0 0 0 1px var(--neko-md-primary) !important;\n}\n#nm-- input::placeholder,\n#nm-0 input::placeholder,\n#neko-search-input::placeholder,\n.neko-favorites-filter::placeholder,\n#neko-location-dialog input::placeholder,\n.nmcf-input::placeholder {\n  color: var(--neko-md-on-surface-variant) !important;\n  opacity: 0.8 !important;\n}\n#nm-G,\n#nm-output-status {\n  width: 100%;\n  min-height: 40px;\n  padding: 10px 12px !important;\n  background: var(--neko-md-log-surface) !important;\n  border: 1px solid transparent !important;\n  border-radius: var(--neko-md-shape-xs) !important;\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 400 12px/18px var(--neko-md-font-mono) !important;\n  resize: vertical;\n  outline: none !important;\n  box-shadow: none !important;\n  box-sizing: border-box;\n}\n#nm-G:focus,\n#nm-output-status:focus {\n  border-color: var(--neko-md-primary) !important;\n  box-shadow: inset 0 0 0 1px var(--neko-md-primary) !important;\n}\n#nm-j {\n  text-align: left;\n  color: var(--neko-md-on-surface-variant) !important;\n  border-style: solid !important;\n  cursor: pointer;\n}\n#nm-j:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n}\n\n/* 选择框 / 原生下拉项 */\n#nm-- select,\n#nm-3 select,\n#nm-h select,\n#nm-0 select,\n#neko-location-dialog select,\n.nmcf-overlay select {\n  padding: 8px 32px 8px 12px;\n  background-color: var(--neko-md-surface-container-highest) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  border-radius: var(--neko-md-shape-xs) !important;\n  color: var(--neko-md-on-surface) !important;\n  font: 400 13px/20px var(--neko-md-font) !important;\n  appearance: none;\n  -webkit-appearance: none;\n  background-image: linear-gradient(45deg, transparent 50%, var(--neko-md-on-surface-variant) 50%), linear-gradient(135deg, var(--neko-md-on-surface-variant) 50%, transparent 50%);\n  background-position: calc(100% - 16px) 50%, calc(100% - 11px) 50%;\n  background-size: 5px 5px, 5px 5px;\n  background-repeat: no-repeat;\n  cursor: pointer;\n}\n#nm-24 option,\n#nm-h select option,\n#nm-- select option,\n#nm-3 select option,\n.nmcf-overlay select option {\n  background: var(--neko-md-surface-container-high) !important;\n  color: var(--neko-md-on-surface) !important;\n}\n\n/* 复选框 / 滑块 */\n#nm-h input[type="checkbox"],\n#nm-0 input[type="checkbox"],\n#neko-search-draggable input[type="checkbox"],\n#nm-- input[type="checkbox"],\n.nmcf-overlay input[type="checkbox"],\n#neko-location-dialog input[type="checkbox"] {\n  accent-color: var(--neko-md-primary) !important;\n  width: 18px;\n  height: 18px;\n  cursor: pointer;\n}\n#nm-0 input[type="range"],\n#nm-- input[type="range"],\n#nm-h input[type="range"] {\n  -webkit-appearance: none;\n  appearance: none;\n  height: 20px !important;\n  background: transparent !important;\n  border-radius: var(--neko-md-shape-full);\n  cursor: pointer;\n}\n#nm-0 input[type="range"]::-webkit-slider-runnable-track,\n#nm-- input[type="range"]::-webkit-slider-runnable-track,\n#nm-h input[type="range"]::-webkit-slider-runnable-track {\n  height: 4px;\n  border-radius: var(--neko-md-shape-full);\n  background: color-mix(in srgb, var(--neko-md-on-surface) 26%, transparent) !important;\n}\n#nm-0 input[type="range"]::-webkit-slider-thumb,\n#nm-- input[type="range"]::-webkit-slider-thumb,\n#nm-h input[type="range"]::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  width: 18px;\n  height: 18px;\n  margin-top: -7px;\n  border-radius: 50%;\n  background: var(--neko-md-primary) !important;\n  border: none !important;\n  box-shadow: none !important;\n}\n#nm-0 input[type="range"]::-moz-range-track,\n#nm-- input[type="range"]::-moz-range-track,\n#nm-h input[type="range"]::-moz-range-track {\n  height: 4px;\n  border-radius: var(--neko-md-shape-full);\n  background: color-mix(in srgb, var(--neko-md-on-surface) 26%, transparent);\n}\n#nm-0 input[type="range"]::-moz-range-progress,\n#nm-- input[type="range"]::-moz-range-progress,\n#nm-h input[type="range"]::-moz-range-progress {\n  height: 4px;\n  border-radius: var(--neko-md-shape-full);\n  background: var(--neko-md-primary);\n}\n#nm-0 input[type="range"]::-moz-range-thumb,\n#nm-- input[type="range"]::-moz-range-thumb,\n#nm-h input[type="range"]::-moz-range-thumb {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background: var(--neko-md-primary) !important;\n  border: none !important;\n}\n\n/* 底部操作按钮区 */\n#nm-1 {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 2px;\n  padding-top: 4px;\n  border-top: none !important;\n}\n#nm-I,\n#nm-J,\n#nm-l,\n#nm-i {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  flex: 1 1 calc(50% - 4px);\n  min-height: 40px;\n  padding: 10px 16px;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  cursor: pointer;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  letter-spacing: 0.1px;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), box-shadow var(--neko-md-dur-short) var(--neko-md-ease);\n  box-sizing: border-box;\n  box-shadow: none !important;\n}\n#nm-I {\n  background: var(--neko-md-primary) !important;\n  color: var(--neko-md-on-primary) !important;\n}\n#nm-I:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 84%, #ffffff) !important;\n  box-shadow: var(--neko-md-elev-1) !important;\n}\n#nm-J {\n  background: var(--neko-md-secondary-container) !important;\n  color: var(--neko-md-on-secondary-container) !important;\n}\n#nm-J:hover {\n  background: color-mix(in srgb, var(--neko-md-secondary-container) 92%, var(--neko-md-on-secondary-container)) !important;\n}\n#nm-l {\n  background: transparent !important;\n  color: var(--neko-md-primary) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n}\n#nm-l:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n}\n#nm-l.paused {\n  background: var(--neko-md-warning-container) !important;\n  color: var(--neko-md-on-warning-container) !important;\n  border-color: transparent !important;\n}\n#nm-i {\n  background: var(--neko-md-tertiary-container) !important;\n  color: var(--neko-md-on-tertiary-container) !important;\n}\n#nm-i:hover {\n  background: color-mix(in srgb, var(--neko-md-tertiary-container) 92%, var(--neko-md-on-tertiary-container)) !important;\n}\n#nm-I svg,\n#nm-J svg,\n#nm-l svg,\n#nm-i svg {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n\n/* 模板栏：统一背景容器（坐标卡 + 上传/创建/管理按钮） */\n#nm-- #nm-template-section {\n  margin: 0 0 4px;\n  padding: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  background: var(--neko-md-surface-container-high) !important;\n  border-radius: var(--neko-md-shape-lg) !important;\n}\n#nm-- #nm-template-section #nm-A {\n  background: transparent !important;\n  border: none !important;\n  padding: 0 !important;\n}\n#nm-- #nm-template-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n/* 上传模板控件(#nm-1 内由隐藏 file input + 按钮[图标+文件名]组成) */\n#nm-1 > div, #nm-template-actions > div {\n  flex: 1 1 100%;\n  display: flex;\n  min-width: 0;\n}\n#nm-1 > div > button, #nm-template-actions > div > button {\n  flex: 1;\n  width: 100%;\n  min-height: 40px;\n  padding: 10px 16px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  background: var(--neko-md-secondary-container) !important;\n  color: var(--neko-md-on-secondary-container) !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  box-shadow: none !important;\n  cursor: pointer;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), box-shadow var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-1 > div > button:hover, #nm-template-actions > div > button:hover {\n  background: color-mix(in srgb, var(--neko-md-secondary-container) 92%, var(--neko-md-on-secondary-container)) !important;\n  box-shadow: var(--neko-md-elev-1) !important;\n  transform: none !important;\n}\n#nm-1 > div > button > div, #nm-template-actions > div > button > div {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n#nm-1 > div > button svg, #nm-template-actions > div > button svg {\n  width: 18px;\n  height: 18px;\n}\n#nm-1 > div > button > span, #nm-template-actions > div > button > span {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* 设置弹窗(#nm-0)底部操作按钮 */\n#nm-0 > div:last-child > div > button {\n  min-height: 40px;\n  flex: 1;\n  padding: 10px 24px !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  background: transparent !important;\n  color: var(--neko-md-primary) !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  cursor: pointer;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-0 > div:last-child > div > button:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n  transform: none !important;\n  box-shadow: none !important;\n}\n#nm-0 > div:last-child > div > button:last-child {\n  background: var(--neko-md-primary) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-primary) !important;\n}\n#nm-0 > div:last-child > div > button:last-child:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 92%, var(--neko-md-on-primary)) !important;\n}\n\n/* 设置弹窗内的拖动模式分段按钮 */\n#nm-0 div[style*="--neko-slate-900"] {\n  background: var(--neko-md-surface-container-highest) !important;\n  border: 1px solid var(--neko-md-outline-variant) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  padding: 4px !important;\n  gap: 4px !important;\n}\n#nm-0 div[style*="--neko-slate-900"] button {\n  min-height: 36px;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  background: transparent !important;\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  cursor: pointer;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-0 div[style*="--neko-slate-900"] button[style*="linear-gradient"] {\n  background: var(--neko-md-secondary-container) !important;\n  color: var(--neko-md-on-secondary-container) !important;\n}\n\n/* 颜色过滤 / 错误像素 / 导入弹窗中的旧渐变按钮 → M3 tonal 按钮 */\n#nm-h button[style*="linear-gradient"]:not(.nmcf-btn),\n#nm-1G button[style*="linear-gradient"],\n#nm-1A button[style*="linear-gradient"],\n#nm-F button[style*="linear-gradient"] {\n  background: var(--neko-md-secondary-container) !important;\n  border: 1px solid transparent !important;\n  color: var(--neko-md-on-secondary-container) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  box-shadow: none !important;\n  font-family: var(--neko-md-font) !important;\n  font-weight: 500 !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-h button[style*="linear-gradient"]:not(.nmcf-btn):hover,\n#nm-1G button[style*="linear-gradient"]:hover,\n#nm-1A button[style*="linear-gradient"]:hover,\n#nm-F button[style*="linear-gradient"]:hover {\n  background: color-mix(in srgb, var(--neko-md-secondary-container) 92%, var(--neko-md-on-secondary-container)) !important;\n}\n\n/* 颜色过滤:全部启用 / 全部禁用 —— 语义色 */\n#nm-h button[style*="var(--neko-success)"]:not(.nmcf-btn),\n#nm-3 > div > div:last-child > button[style*="var(--neko-md-success-container)"] {\n  background: var(--neko-md-success-container) !important;\n  border: none !important;\n  color: var(--neko-md-on-success-container) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  box-shadow: none !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  padding: 10px 20px !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-h button[style*="var(--neko-success)"]:not(.nmcf-btn):hover,\n#nm-3 > div > div:last-child > button[style*="var(--neko-md-success-container)"]:hover {\n  background: color-mix(in srgb, var(--neko-md-success-container) 90%, var(--neko-md-on-success-container)) !important;\n}\n#nm-h button[style*="var(--neko-error)"]:not(.nmcf-btn),\n#nm-3 > div > div:last-child > button[style*="var(--neko-md-error-container)"] {\n  background: var(--neko-md-error-container) !important;\n  border: none !important;\n  color: var(--neko-md-on-error-container) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  box-shadow: none !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  padding: 10px 20px !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-h button[style*="var(--neko-error)"]:not(.nmcf-btn):hover,\n#nm-3 > div > div:last-child > button[style*="var(--neko-md-error-container)"]:hover {\n  background: color-mix(in srgb, var(--neko-md-error-container) 90%, var(--neko-md-on-error-container)) !important;\n}\n\n/* 颜色过滤卡片里的“禁用 / 启用”小按钮 */\n#nm-h button[style*="#dc2626"],\n#nm-h button[style*="#16a34a"] {\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  padding: 2px 10px !important;\n  font: 500 11px/16px var(--neko-md-font) !important;\n}\n\n/* 状态输出 */\n#nm-output-status {\n  width: 100%;\n  box-sizing: border-box;\n}\n\n/* 底部快捷按钮 */\n#nm-5 {\n  position: relative;\n  margin-top: 14px;\n  padding-bottom: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  flex-shrink: 0;\n}\n#nm-5 > div:first-child {\n  display: flex;\n  gap: 8px;\n}\n/* 通用小图标按钮(帮助等) */\n.nm-12 {\n  flex: 0 0 auto;\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  background: transparent !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  color: var(--neko-md-on-surface-variant) !important;\n  font-size: 13px;\n  cursor: pointer;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), color var(--neko-md-dur-short) var(--neko-md-ease);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.nm-12:hover {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;\n  color: var(--neko-md-on-surface) !important;\n  transform: none !important;\n}\n.nm-12 svg {\n  width: 16px;\n  height: 16px;\n}\n\n/* 主面板底部快捷按钮:等宽 M3 填充 tonal 图标按钮 */\n#nm-5 .nm-12 {\n  flex: 1 1 0;\n  width: auto;\n  min-width: 0;\n  height: 40px;\n  border-radius: var(--neko-md-shape-md) !important;\n  background: var(--neko-md-surface-container-highest) !important;\n  color: var(--neko-md-on-surface-variant) !important;\n}\n#nm-5 .nm-12:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 14%, var(--neko-md-surface-container-highest)) !important;\n  color: var(--neko-md-primary) !important;\n  box-shadow: var(--neko-md-elev-1) !important;\n}\n#nm-5 .nm-12 svg {\n  width: 20px;\n  height: 20px;\n}\n#nm-5 > div:last-child {\n  position: absolute;\n  left: 16px;\n  right: 16px;\n  bottom: 3px;\n  text-align: left;\n  padding: 0;\n  line-height: 12px;\n  color: var(--neko-md-on-surface-variant) !important;\n  font-size: 11px !important;\n  opacity: 0.7;\n  user-select: text;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ------------------------------------------------------------\n   6. 迷你进度追踪器 / 顶部进度条\n   ------------------------------------------------------------ */\n#nm-P {\n  background: var(--neko-md-surface-container-high) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-lg) !important;\n  box-shadow: var(--neko-md-elev-2) !important;\n  backdrop-filter: none !important;\n  padding: 12px 14px !important;\n  font-family: var(--neko-md-font) !important;\n}\n#nm-P .tracker-title {\n  color: var(--neko-md-on-surface) !important;\n  font: 500 13px/18px var(--neko-md-font) !important;\n}\n#nm-P .tracker-pixels {\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 400 12px/16px var(--neko-md-font) !important;\n}\n#nm-P .tracker-progress {\n  height: 4px !important;\n  background: var(--neko-md-surface-container-highest) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n}\n#nm-P .tracker-bar {\n  background: var(--neko-md-primary) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n}\n#nm-P .tracker-left {\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 500 11px/16px var(--neko-md-font) !important;\n}\n\n#nm-1X {\n  background: var(--neko-md-surface-container-high) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  box-shadow: var(--neko-md-elev-2) !important;\n  backdrop-filter: none !important;\n  color: var(--neko-md-on-surface) !important;\n  font-family: var(--neko-md-font) !important;\n}\n\n/* ------------------------------------------------------------\n   7. 模态框(模板管理 / 导入 / 错误像素 / 缺失像素)\n   ------------------------------------------------------------ */\n#nm-3,\n#nm-F,\n#nm-1G,\n#nm-1A {\n  background: var(--neko-md-scrim) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n#nm-3 > div,\n#nm-F > div,\n#nm-1G > div,\n#nm-1A > div {\n  background: var(--neko-md-surface-container-high) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n  box-shadow: var(--neko-md-elev-3) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  font-family: var(--neko-md-font) !important;\n  overflow: hidden;\n}\n\n/* 模态头部 */\n#nm-3 > div > div:first-child,\n#nm-F > div > div:first-child,\n#nm-1G > div > div:first-child,\n#nm-1A > div > div:first-child {\n  background: var(--neko-md-surface-container-high) !important;\n  border-bottom: 1px solid var(--neko-md-outline-variant) !important;\n  padding: 16px 20px !important;\n}\n#nm-1G > div > div:first-child h3 {\n  -webkit-text-fill-color: var(--neko-md-error) !important;\n  color: var(--neko-md-error) !important;\n}\n#nm-1A > div > div:first-child h3 {\n  -webkit-text-fill-color: var(--neko-md-warning) !important;\n  color: var(--neko-md-warning) !important;\n}\n\n/* 模态内容区 */\n#nm-3 > div > div:nth-child(2),\n#nm-F > div > div:nth-child(2),\n#nm-1G > div > div:nth-child(2),\n#nm-1A > div > div:nth-child(2) {\n  background: transparent !important;\n  padding: 16px 20px !important;\n}\n\n/* 模态底部操作条 */\n#nm-3 > div > div:last-child,\n#nm-F > div > div:last-child,\n#nm-1G > div > div:last-child,\n#nm-1A > div > div:last-child {\n  background: var(--neko-md-surface-container) !important;\n  border-top: 1px solid var(--neko-md-outline-variant) !important;\n  padding: 12px 20px !important;\n  gap: 8px !important;\n}\n\n/* 关闭按钮 → 图标按钮 */\n#nm-3 .nm-2n,\n#nm-1G .nm-2n,\n#nm-1A .nm-2n {\n  color: var(--neko-md-on-surface-variant) !important;\n  background: transparent !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  width: 40px !important;\n  height: 40px !important;\n  padding: 0 !important;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-3 .nm-2n:hover,\n#nm-1G .nm-2n:hover,\n#nm-1A .nm-2n:hover {\n  color: var(--neko-md-on-surface) !important;\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;\n}\n\n/* 模板卡片 */\n#nm-3 .nm-27 {\n  background: var(--neko-md-card-surface) !important;\n  border: 1px solid var(--neko-md-outline-variant) !important;\n  border-radius: var(--neko-md-shape-md) !important;\n  box-shadow: none !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), border-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-3 .nm-27:hover {\n  background: var(--neko-md-card-surface-hover) !important;\n  border-color: var(--neko-md-primary) !important;\n}\n#nm-3 .nm-27 button,\n#nm-3 .nm-27 input {\n  font-family: var(--neko-md-font);\n}\n\n/* 模板卡片内的操作按钮 */\n#nm-3 .templateInfoControls button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 8px 16px;\n  min-height: 36px;\n  background: transparent !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  color: var(--neko-md-primary) !important;\n  font: 500 12px/16px var(--neko-md-font) !important;\n  cursor: pointer;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-3 .templateInfoControls button:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n  transform: none !important;\n}\n#nm-3 .templateInfoControls button[style*="linear-gradient"],\n#nm-3 button[style*="linear-gradient"] {\n  background: var(--neko-md-primary) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-primary) !important;\n}\n#nm-3 .templateInfoControls button[style*="linear-gradient"]:hover,\n#nm-3 button[style*="linear-gradient"]:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 92%, var(--neko-md-on-primary)) !important;\n}\n\n/* ------------------------------------------------------------\n   管理模板面板(#nm-3)补全:文字色 / 图标按钮 / 状态切换\n   ------------------------------------------------------------ */\n#nm-3 > div,\n#nm-3 .nm-27 {\n  color: var(--neko-md-on-surface) !important;\n}\n\n/* 旧内联文字色 → MD3 角色色 */\n#nm-3 [style*="color: #f9fafb"],\n#nm-3 [style*="color: #e2e8f0"],\n#nm-3 [style*="color: #d1d5db"] {\n  color: var(--neko-md-on-surface) !important;\n}\n#nm-3 [style*="color: #94a3b8"],\n#nm-3 [style*="color: #6b7280"] {\n  color: var(--neko-md-on-surface-variant) !important;\n}\n#nm-3 [style*="color: #60a5fa"] {\n  color: var(--neko-md-primary) !important;\n}\n#nm-3 [style*="color: #ef4444"] {\n  color: var(--neko-md-error) !important;\n}\n\n/* 卡片图标按钮(导出 / 飞行 / 删除) → M3 圆形 tonal 按钮 */\n#nm-3 .nm-27 button[style*="width: 40px"] {\n  width: 40px !important;\n  height: 40px !important;\n  padding: 0 !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  background: var(--neko-md-secondary-container) !important;\n  color: var(--neko-md-on-secondary-container) !important;\n  box-shadow: none !important;\n  transform: none !important;\n  transition: box-shadow var(--neko-md-dur-short) var(--neko-md-ease), background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-3 .nm-27 button[style*="width: 40px"]:hover {\n  box-shadow: var(--neko-md-elev-1) !important;\n  transform: none !important;\n}\n#nm-3 .nm-27 button[style*="width: 40px"] svg {\n  width: 20px;\n  height: 20px;\n}\n#nm-3 .nm-27 button[data-nm-action="export"] {\n  background: var(--neko-md-success-container) !important;\n  color: var(--neko-md-on-success-container) !important;\n}\n#nm-3 .nm-27 button[data-nm-action="fly"] {\n  background: var(--neko-md-primary-container) !important;\n  color: var(--neko-md-on-primary-container) !important;\n}\n#nm-3 .nm-27 button[data-nm-action="delete"] {\n  background: var(--neko-md-error-container) !important;\n  color: var(--neko-md-on-error-container) !important;\n}\n\n/* 卡片左上角的重命名按钮 */\n#nm-3 .nm-27 button[style*="width: 32px"] {\n  width: 32px !important;\n  height: 32px !important;\n  padding: 0 !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  background: transparent !important;\n  color: var(--neko-md-on-surface-variant) !important;\n  box-shadow: none !important;\n  transform: none !important;\n}\n#nm-3 .nm-27 button[style*="width: 32px"]:hover {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;\n  color: var(--neko-md-on-surface) !important;\n}\n\n/* 每张模板卡片的 已启用 / 已禁用 切换按钮 */\n#nm-3 .nm-27 button[style*="padding: 0 16px"] {\n  min-height: 40px;\n  border: none !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  box-shadow: none !important;\n  transform: none !important;\n}\n#nm-3 .nm-27 button[style*="padding: 0 16px"][style*="#10b981"],\n#nm-3 .nm-27 button[style*="padding: 0 16px"][style*="#059669"] {\n  background: var(--neko-md-success-container) !important;\n  color: var(--neko-md-on-success-container) !important;\n}\n#nm-3 .nm-27 button[style*="padding: 0 16px"][style*="#4b5563"],\n#nm-3 .nm-27 button[style*="padding: 0 16px"][style*="#374151"] {\n  background: var(--neko-md-surface-container-highest) !important;\n  color: var(--neko-md-on-surface-variant) !important;\n}\n#nm-3 .nm-27 button[style*="padding: 0 16px"][style*="var(--neko-md-success-container)"] {\n  background: var(--neko-md-success-container) !important;\n  color: var(--neko-md-on-success-container) !important;\n}\n#nm-3 .nm-27 button[style*="padding: 0 16px"][style*="var(--neko-md-surface-container-highest)"] {\n  background: var(--neko-md-surface-container-highest) !important;\n  color: var(--neko-md-on-surface-variant) !important;\n}\n\n/* 错误 / 缺失像素条目 */\n#nm-1G > div > div:nth-child(2) > div > div,\n#nm-1A > div > div:nth-child(2) > div > div {\n  background: var(--neko-md-surface-container-highest) !important;\n  border: 1px solid transparent !important;\n  border-radius: var(--neko-md-shape-md) !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-1G > div > div:nth-child(2) > div > div:hover,\n#nm-1A > div > div:nth-child(2) > div > div:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, var(--neko-md-surface-container-highest)) !important;\n}\n\n/* 导入模板拖放区 */\n#nm-F > div > div:nth-child(3) {\n  border: 2px dashed var(--neko-md-outline-variant) !important;\n  background: var(--neko-md-surface-container-lowest) !important;\n  border-radius: var(--neko-md-shape-lg) !important;\n  transition: border-color var(--neko-md-dur-short) var(--neko-md-ease), background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-F > div > div:nth-child(3):hover {\n  border-color: var(--neko-md-primary) !important;\n  background: color-mix(in srgb, var(--neko-md-primary) 5%, var(--neko-md-surface-container-lowest)) !important;\n}\n#nm-F > div > div:nth-child(3) p {\n  color: var(--neko-md-on-surface-variant) !important;\n}\n#nm-F > div > button {\n  color: var(--neko-md-on-surface-variant) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n}\n#nm-F > div > button:hover {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;\n  color: var(--neko-md-on-surface) !important;\n}\n\n/* 模态内的通用按钮 → M3 outlined / filled */\n#nm-3 > div > div:last-child > button,\n#nm-F > div > div:last-child > button,\n#nm-1G > div > div:last-child > button,\n#nm-1A > div > div:last-child > button,\n#nm-3 > div > button {\n  min-height: 40px;\n  padding: 10px 24px !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  background: transparent !important;\n  color: var(--neko-md-primary) !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  cursor: pointer;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-3 > div > div:last-child > button:hover,\n#nm-F > div > div:last-child > button:hover,\n#nm-1G > div > div:last-child > button:hover,\n#nm-1A > div > div:last-child > button:hover,\n#nm-3 > div > button:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n}\n\n/* ------------------------------------------------------------\n   8. 地点搜索窗口\n   ------------------------------------------------------------ */\n#neko-search-draggable {\n  background: var(--neko-md-surface-container-high) !important;\n  color: var(--neko-md-on-surface) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n  box-shadow: var(--neko-md-elev-3) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  font-family: var(--neko-md-font) !important;\n}\n#neko-search-draggable .drag-handle {\n  background: transparent !important;\n  border-radius: var(--neko-md-shape-xl) var(--neko-md-shape-xl) 0 0 !important;\n  height: 24px;\n  opacity: 1;\n}\n#neko-search-draggable .drag-handle::before {\n  width: 32px;\n  height: 4px;\n  border-radius: var(--neko-md-shape-full);\n  background: var(--neko-md-outline-variant) !important;\n  opacity: 1;\n}\n#neko-search-draggable .hdr h3 {\n  color: var(--neko-md-on-surface) !important;\n  font: 500 20px/26px var(--neko-md-font) !important;\n  letter-spacing: 0 !important;\n}\n#neko-search-draggable .hdr h3 img,\n#neko-search-draggable .neko-icon {\n  width: 24px !important;\n  height: 24px !important;\n  border-radius: var(--neko-md-shape-sm) !important;\n  margin-right: 0 !important;\n}\n#neko-search-draggable .hdr button {\n  width: auto !important;\n  height: 36px !important;\n  padding: 0 16px !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  background: transparent !important;\n  color: var(--neko-md-primary) !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n  transform: none !important;\n}\n#neko-search-draggable .hdr button:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n  color: var(--neko-md-primary) !important;\n  transform: none !important;\n}\n#neko-search-draggable #neko-location-btn {\n  background: var(--neko-md-primary) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-primary) !important;\n}\n#neko-search-draggable #neko-location-btn:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 92%, var(--neko-md-on-primary)) !important;\n  color: var(--neko-md-on-primary) !important;\n}\n#neko-search-draggable #neko-search-close {\n  background: transparent !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-surface-variant) !important;\n}\n#neko-search-draggable #neko-search-close:hover {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;\n  color: var(--neko-md-on-surface) !important;\n}\n\n.neko-search-result {\n  border-radius: var(--neko-md-shape-md) !important;\n  border: 1px solid transparent !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n.neko-search-result:hover {\n  background: var(--neko-md-surface-container-highest) !important;\n  border-color: transparent !important;\n  transform: none !important;\n}\n.neko-result-name {\n  color: var(--neko-md-on-surface) !important;\n  font: 500 14px/20px var(--neko-md-font) !important;\n}\n.neko-result-address {\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 400 12px/16px var(--neko-md-font) !important;\n}\n.neko-result-address.secondary {\n  color: var(--neko-md-on-surface) !important;\n}\n.neko-favorite-star {\n  color: var(--neko-md-on-surface-variant) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  transition: color var(--neko-md-dur-short) var(--neko-md-ease), background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n.neko-favorite-star:hover {\n  color: var(--neko-md-warning) !important;\n  background: color-mix(in srgb, var(--neko-md-warning) 12%, transparent) !important;\n  transform: none !important;\n}\n.neko-favorite-star.favorited {\n  color: var(--neko-md-warning) !important;\n}\n.neko-loading,\n.neko-no-results {\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 400 13px/20px var(--neko-md-font) !important;\n}\n\n#neko-favorites-menu {\n  border-top: 1px solid var(--neko-md-outline-variant) !important;\n}\n#neko-favorites-title {\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 500 12px/16px var(--neko-md-font) !important;\n  letter-spacing: 0.5px;\n}\n#neko-favorites-title:hover {\n  color: var(--neko-md-on-surface) !important;\n}\n#neko-favorites-count {\n  background: var(--neko-md-secondary-container) !important;\n  color: var(--neko-md-on-secondary-container) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  padding: 2px 8px !important;\n  font: 500 11px/16px var(--neko-md-font) !important;\n}\n#neko-clear-favorites {\n  background: transparent !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  color: var(--neko-md-primary) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  padding: 4px 12px !important;\n  font: 500 11px/16px var(--neko-md-font) !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-clear-favorites:hover {\n  color: var(--neko-md-error) !important;\n  background: color-mix(in srgb, var(--neko-md-error) 10%, transparent) !important;\n}\n.neko-favorite-item {\n  border-radius: var(--neko-md-shape-md) !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n.neko-favorite-item:hover {\n  background: var(--neko-md-surface-container-highest) !important;\n}\n.neko-favorite-remove {\n  color: var(--neko-md-on-surface-variant) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n}\n.neko-favorite-remove:hover {\n  color: var(--neko-md-error) !important;\n  background: color-mix(in srgb, var(--neko-md-error) 10%, transparent) !important;\n}\n\n/* 自定义地点弹窗 */\n#neko-location-modal {\n  background: var(--neko-md-scrim) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n#neko-location-dialog {\n  background: var(--neko-md-surface-container-high) !important;\n  color: var(--neko-md-on-surface) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n  box-shadow: var(--neko-md-elev-3) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  font-family: var(--neko-md-font) !important;\n  padding: 24px !important;\n}\n#neko-location-dialog h3 {\n  color: var(--neko-md-on-surface) !important;\n  font: 500 22px/28px var(--neko-md-font) !important;\n  margin-bottom: 20px !important;\n}\n#neko-location-dialog label {\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 500 12px/16px var(--neko-md-font) !important;\n  letter-spacing: 0.5px;\n  margin-bottom: 6px !important;\n}\n#neko-location-dialog input[readonly] {\n  background: var(--neko-md-surface-container) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-surface-variant) !important;\n  cursor: not-allowed;\n}\n#neko-location-dialog .button-group {\n  gap: 8px !important;\n  margin-top: 24px !important;\n}\n#neko-location-dialog button {\n  min-height: 40px;\n  padding: 10px 24px !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  background: transparent !important;\n  color: var(--neko-md-primary) !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  cursor: pointer;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-location-dialog button:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n}\n#neko-location-dialog .btn-primary {\n  background: var(--neko-md-primary) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-primary) !important;\n}\n#neko-location-dialog .btn-primary:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 92%, var(--neko-md-on-primary)) !important;\n}\n#neko-location-dialog .btn-secondary {\n  background: var(--neko-md-secondary-container) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-secondary-container) !important;\n}\n#neko-location-dialog .btn-secondary:hover {\n  background: color-mix(in srgb, var(--neko-md-secondary-container) 92%, var(--neko-md-on-secondary-container)) !important;\n}\n\n/* ------------------------------------------------------------\n   9. 准星设置弹窗 #nm-0\n   ------------------------------------------------------------ */\n#nm-0 {\n  background: var(--neko-md-surface-container-high) !important;\n  color: var(--neko-md-on-surface) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n  box-shadow: var(--neko-md-elev-3) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  font-family: var(--neko-md-font) !important;\n}\n#nm-0 > div:first-child {\n  background: none !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n}\n#nm-0 > div[style*="cursor: move"] {\n  background: var(--neko-md-surface-container-high) !important;\n  border-bottom: 1px solid var(--neko-md-outline-variant) !important;\n  border-radius: var(--neko-md-shape-xl) var(--neko-md-shape-xl) 0 0 !important;\n}\n#nm-0 h2 {\n  color: var(--neko-md-on-surface) !important;\n  font: 500 22px/28px var(--neko-md-font) !important;\n  -webkit-text-fill-color: var(--neko-md-on-surface) !important;\n  background: none !important;\n  letter-spacing: 0 !important;\n}\n#nm-0 > div[style*="cursor: move"] button {\n  background: transparent !important;\n  border: none !important;\n  color: var(--neko-md-on-surface-variant) !important;\n  width: 40px !important;\n  height: 40px !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  font-size: 18px !important;\n  box-shadow: none !important;\n  transform: none !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-0 > div[style*="cursor: move"] button:hover {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;\n  color: var(--neko-md-on-surface) !important;\n}\n#nm-0 p {\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 400 13px/20px var(--neko-md-font) !important;\n}\n/* 设置内的分区卡片:去掉旧渐变,改为 M3 表面容器 */\n#nm-0 div[style*="linear-gradient"]:not([style*="cursor: move"]):not([style*="inset: 0"]) {\n  background: var(--neko-md-surface-container-highest) !important;\n  border: 1px solid var(--neko-md-outline-variant) !important;\n  border-radius: var(--neko-md-shape-lg) !important;\n  box-shadow: none !important;\n}\n#nm-0 div[style*="text-align: center"][style*="border"] {\n  background: var(--neko-md-surface-container-highest) !important;\n  border: 1px solid var(--neko-md-outline-variant) !important;\n  border-radius: var(--neko-md-shape-md) !important;\n}\n#nm-o {\n  color: var(--neko-md-on-surface) !important;\n  font: 500 16px/24px var(--neko-md-font) !important;\n  letter-spacing: 0 !important;\n}\n#nm-c {\n  border-radius: var(--neko-md-shape-md) !important;\n  border: 2px solid var(--neko-md-outline) !important;\n  box-shadow: none !important;\n  transform: none !important;\n}\n#nm-0 .nm-t {\n  background: var(--neko-md-surface-container-highest) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  border-radius: var(--neko-md-shape-xs) !important;\n  color: var(--neko-md-on-surface) !important;\n}\n\n/* ------------------------------------------------------------\n   10. 颜色过滤弹窗\n   ------------------------------------------------------------ */\n.nmcf-overlay {\n  background: var(--neko-md-surface-container-high) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n  box-shadow: var(--neko-md-elev-3) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  font-family: var(--neko-md-font) !important;\n}\n.nmcf-overlay::before {\n  display: none !important;\n}\n.nmcf-header {\n  background: var(--neko-md-surface-container-high) !important;\n  border-bottom: 1px solid var(--neko-md-outline-variant) !important;\n}\n.nmcf-footer {\n  background: var(--neko-md-surface-container) !important;\n  border-top: 1px solid var(--neko-md-outline-variant) !important;\n}\n.nmcf-overlay h2 {\n  color: var(--neko-md-on-surface) !important;\n  font: 500 22px/28px var(--neko-md-font) !important;\n  -webkit-text-fill-color: var(--neko-md-on-surface) !important;\n  background: none !important;\n}\n.nmcf-card {\n  border-radius: var(--neko-md-shape-md) !important;\n  box-shadow: var(--neko-md-elev-1) !important;\n  transition: box-shadow var(--neko-md-dur-short) var(--neko-md-ease), transform var(--neko-md-dur-short) var(--neko-md-ease);\n}\n.nmcf-card:hover {\n  box-shadow: var(--neko-md-elev-2) !important;\n  transform: translateY(-1px);\n}\n.nmcf-btn {\n  border-radius: var(--neko-md-shape-full) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  background: transparent !important;\n  color: var(--neko-md-primary) !important;\n  box-shadow: none !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  transform: none !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n.nmcf-btn::before {\n  display: none !important;\n}\n.nmcf-btn:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n  transform: none !important;\n  box-shadow: none !important;\n}\n.nmcf-btn.primary {\n  background: var(--neko-md-primary) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-primary) !important;\n}\n.nmcf-btn.primary:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 92%, var(--neko-md-on-primary)) !important;\n}\n.nmcf-btn.success {\n  background: var(--neko-md-success) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-success) !important;\n}\n.nmcf-btn.success:hover {\n  background: color-mix(in srgb, var(--neko-md-success) 92%, var(--neko-md-on-success)) !important;\n}\n.nmcf-input {\n  border-radius: var(--neko-md-shape-xs) !important;\n  background: transparent !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  color: var(--neko-md-on-surface) !important;\n  font-family: var(--neko-md-font) !important;\n}\n.nmcf-input:focus {\n  border-color: var(--neko-md-primary) !important;\n  box-shadow: inset 0 0 0 1px var(--neko-md-primary) !important;\n}\n/* 颜色过滤搜索框:左侧搜索图标、右侧清除按钮各留出内边距,避免与提示文字重叠 */\n.nmcf-overlay input#nm-O[type="text"] {\n  padding: 12px 48px 12px 46px !important;\n  font-size: 13px !important;\n}\n.nmcf-color-name,\n.nmcf-compact-name {\n  font-family: var(--neko-md-font) !important;\n}\n.nmcf-muted,\n.no-results-msg {\n  color: var(--neko-md-on-surface-variant) !important;\n}\n\n/* ------------------------------------------------------------\n   11. 确认对话框 nmcd-*\n   ------------------------------------------------------------ */\n.nmcd-overlay-backdrop {\n  background: var(--neko-md-scrim) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  font-family: var(--neko-md-font) !important;\n}\n.nmcd-container {\n  background: var(--neko-md-surface-container-high) !important;\n  color: var(--neko-md-on-surface) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-xl) !important;\n  box-shadow: var(--neko-md-elev-3) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n.nmcd-container::before {\n  display: none !important;\n}\n.nmcd-header {\n  background: var(--neko-md-surface-container-high) !important;\n  border-bottom: 1px solid var(--neko-md-outline-variant) !important;\n  padding: 24px 24px 8px !important;\n}\n.nmcd-title {\n  color: var(--neko-md-on-surface) !important;\n  -webkit-text-fill-color: var(--neko-md-on-surface) !important;\n  background: none !important;\n  text-align: center;\n}\n.nmcd-content {\n  padding: 8px 24px 16px !important;\n}\n.nmcd-message {\n  color: var(--neko-md-on-surface-variant) !important;\n  font: 400 14px/20px var(--neko-md-font) !important;\n}\n.nmcd-footer {\n  background: var(--neko-md-surface-container) !important;\n  border-top: 1px solid var(--neko-md-outline-variant) !important;\n  padding: 16px 24px 20px !important;\n  gap: 8px !important;\n}\n.nmcd-btn {\n  border-radius: var(--neko-md-shape-full) !important;\n  border: 1px solid var(--neko-md-outline) !important;\n  background: transparent !important;\n  color: var(--neko-md-primary) !important;\n  font: 500 13px/20px var(--neko-md-font) !important;\n  transform: none !important;\n  box-shadow: none !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n.nmcd-btn::before {\n  display: none !important;\n}\n.nmcd-btn:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent) !important;\n  transform: none !important;\n  box-shadow: none !important;\n}\n.nmcd-btn-danger {\n  background: var(--neko-md-error) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-error) !important;\n}\n.nmcd-btn-danger:hover {\n  background: color-mix(in srgb, var(--neko-md-error) 88%, var(--neko-md-on-error)) !important;\n}\n.nmcd-btn-secondary {\n  background: var(--neko-md-secondary-container) !important;\n  border-color: transparent !important;\n  color: var(--neko-md-on-secondary-container) !important;\n}\n.nmcd-btn-secondary:hover {\n  background: color-mix(in srgb, var(--neko-md-secondary-container) 92%, var(--neko-md-on-secondary-container)) !important;\n}\n\n/* ------------------------------------------------------------\n   12. 站点附加按钮 / 角标 / 残余渐变文字\n   ------------------------------------------------------------ */\n#nm-Q {\n  border: none !important;\n  background: var(--neko-md-secondary-container) !important;\n  color: var(--neko-md-on-secondary-container) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n  font: 500 12px/16px var(--neko-md-font) !important;\n  padding: 8px 16px !important;\n  box-shadow: var(--neko-md-elev-1) !important;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#nm-Q:hover {\n  background: color-mix(in srgb, var(--neko-md-secondary-container) 92%, var(--neko-md-on-secondary-container)) !important;\n}\n#nm-1L,\n#nm-1E {\n  color: var(--neko-md-on-surface) !important;\n  border-radius: var(--neko-md-shape-full) !important;\n}\n#nm-1L:hover,\n#nm-1E:hover {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;\n}\n#nm-y {\n  background: var(--neko-md-surface-container-high) !important;\n  color: var(--neko-md-on-surface-variant) !important;\n  border: none !important;\n  border-radius: var(--neko-md-shape-sm) !important;\n  font-family: var(--neko-md-font) !important;\n}\n#nm-g {\n  gap: 10px !important;\n}\n\n/* 残留的渐变文字(background-clip: text)统一改为角色色 */\n#nm-0 [style*="background-clip: text"],\n#nm-3 [style*="background-clip: text"],\n#nm-1G [style*="background-clip: text"],\n#nm-1A [style*="background-clip: text"],\n.nmcf-overlay [style*="background-clip: text"],\n.nmcd-container [style*="background-clip: text"],\n#nm-- [style*="background-clip: text"],\n#neko-search-draggable [style*="background-clip: text"] {\n  background: none !important;\n  -webkit-background-clip: border-box !important;\n  background-clip: border-box !important;\n  -webkit-text-fill-color: inherit !important;\n  color: inherit !important;\n}\n\n/* ------------------------------------------------------------\n   12.4 移动端模式:仅保留主操作按钮与模板模块\n   ------------------------------------------------------------ */\n#nm--.nm-mobile #nm-s,\n#nm--.nm-mobile #nm-T,\n#nm--.nm-mobile #nm-G,\n#nm--.nm-mobile #nm-23 {\n  display: none !important;\n}\n#nm--.nm-mobile #nm-5 > div:last-child {\n  display: none !important;\n}\n/* 移动端模式:隐藏页面右下角的瓦片/像素坐标角标 */\nhtml.nm-mobile #nm-y {\n  display: none !important;\n}\n#nm--.nm-mobile #nm-m {\n  padding-bottom: 8px;\n}\n#nm--.nm-mobile #nm-A {\n  padding: 10px;\n  gap: 8px;\n}\n#nm--.nm-mobile #nm-M {\n  padding-bottom: 10px;\n}\n#nm--.nm-mobile #nm-1 {\n  margin-top: 4px;\n  padding-top: 8px;\n}\n\n/* ------------------------------------------------------------\n   12.5 面板内 SVG 图标对齐\n   ------------------------------------------------------------ */\n.nmcf-btn,\n#nm-clear-storage {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n}\n.nmcf-btn svg,\n#nm-clear-storage svg,\n#nm-1P svg,\n#nm-1L svg,\n#nm-1E svg,\n#nm-a svg,\n#neko-favorites-toggle svg,\n.neko-favorite-star svg,\n#neko-favorites-title > svg {\n  flex-shrink: 0;\n  vertical-align: middle;\n}\n#neko-favorites-toggle {\n  display: inline-flex;\n  align-items: center;\n}\n.neko-favorite-star {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.neko-favorite-star.favorited svg {\n  fill: currentColor;\n}\n/* 色块上的水滴/眼睛徽标统一白色,适配任意底色 */\n.nmcf-overlay .nmcf-card svg {\n  color: #fff;\n  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.45));\n}\n\n/* ------------------------------------------------------------\n   13. 响应式 / 无障碍\n   ------------------------------------------------------------ */\n@media (max-width: 520px) {\n  #nm-- {\n    width: min(320px, calc(100vw - 100px));\n    max-width: calc(100vw - 100px);\n  }\n  #nm-D {\n    flex-wrap: wrap;\n  }\n  #nm-D p {\n    width: 100%;\n  }\n  #nm-3 > div,\n  #nm-F > div,\n  #nm-1G > div,\n  #nm-1A > div,\n  #neko-location-dialog {\n    border-radius: var(--neko-md-shape-lg) !important;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  #nm-- *,\n  #nm-3 *,\n  #nm-F *,\n  #nm-1G *,\n  #nm-1A *,\n  #nm-0 *,\n  #nm-h *,\n  #neko-search-draggable *,\n  #neko-location-dialog *,\n  .nmcf-overlay *,\n  .nmcd-container * {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n'
    ),
    GM_addStyle(
      "/* @md3-search */\n/* ============================================================\n   Neko Marble · 地点搜索窗口 / 收藏夹 / 自定义地点\n   Material Design 3(布局沿用原实现,视觉令牌统一)\n   ============================================================ */\n#neko-search-draggable {\n  position: fixed; z-index: 2147483646;\n  top: 50%; left: 50%; transform: translate(-50%, -50%);\n  width: min(480px, 94vw); max-height: min(70vh, 600px);\n  background: var(--neko-md-surface-container-high);\n  color: var(--neko-md-on-surface);\n  border-radius: var(--neko-md-shape-xl);\n  box-shadow: var(--neko-md-elev-3);\n  border: none;\n  font: 400 14px/20px var(--neko-md-font);\n  display: none;\n  flex-direction: column;\n  min-width: 300px;\n  will-change: transform;\n  overflow: hidden;\n}\n#neko-search-draggable .drag-handle {\n  margin-bottom: 0.25em;\n  background: transparent;\n  cursor: grab;\n  width: 100%;\n  height: 24px;\n  border-radius: var(--neko-md-shape-xl) var(--neko-md-shape-xl) 0 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n#neko-search-draggable.dragging .drag-handle {\n  cursor: grabbing;\n}\n#neko-search-draggable .drag-handle::before {\n  content: '';\n  width: 32px;\n  height: 4px;\n  border-radius: var(--neko-md-shape-full);\n  background: var(--neko-md-outline-variant);\n}\n#neko-search-draggable .hdr {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 0 16px 12px 20px;\n}\n#neko-search-draggable .hdr h3 {\n  margin: 0;\n  min-width: 0;\n  font: 500 20px/26px var(--neko-md-font);\n  letter-spacing: 0;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: var(--neko-md-on-surface);\n  white-space: nowrap;\n  overflow: hidden;\n}\n#neko-search-draggable .hdr h3 img,\n#neko-search-draggable .neko-icon {\n  width: 24px !important;\n  height: 24px !important;\n  border-radius: var(--neko-md-shape-sm) !important;\n  margin-right: 0 !important;\n  flex-shrink: 0;\n  vertical-align: middle;\n}\n#neko-search-draggable .hdr .actions {\n  display: flex;\n  gap: 8px;\n  flex-shrink: 0;\n}\n#neko-search-draggable .hdr button {\n  width: auto;\n  height: 36px;\n  padding: 0 16px;\n  border-radius: var(--neko-md-shape-full);\n  border: 1px solid var(--neko-md-outline);\n  background: transparent;\n  color: var(--neko-md-primary);\n  font: 500 13px/20px var(--neko-md-font);\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  white-space: nowrap;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-search-draggable .hdr button:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent);\n  color: var(--neko-md-primary);\n}\n#neko-search-draggable #neko-location-btn {\n  background: var(--neko-md-primary);\n  border-color: transparent;\n  color: var(--neko-md-on-primary);\n}\n#neko-search-draggable #neko-location-btn:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 92%, var(--neko-md-on-primary));\n  color: var(--neko-md-on-primary);\n}\n#neko-search-draggable #neko-search-close {\n  border-color: transparent;\n  color: var(--neko-md-on-surface-variant);\n}\n#neko-search-draggable #neko-search-close:hover {\n  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent);\n  color: var(--neko-md-on-surface);\n}\n#neko-search-draggable .body {\n  padding: 0 24px 24px 24px;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n}\n#neko-search-input {\n  width: 100%;\n  padding: 12px 14px;\n  border-radius: var(--neko-md-shape-xs);\n  border: 1px solid var(--neko-md-outline);\n  background: transparent;\n  color: var(--neko-md-on-surface);\n  font: 400 14px/20px var(--neko-md-font);\n  margin-bottom: 12px;\n  box-sizing: border-box;\n  transition: border-color var(--neko-md-dur-short) var(--neko-md-ease), box-shadow var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-search-input:focus {\n  outline: none;\n  border-color: var(--neko-md-primary);\n  box-shadow: inset 0 0 0 1px var(--neko-md-primary);\n}\n#neko-search-input::placeholder { color: var(--neko-md-on-surface-variant); opacity: 0.8; }\n#neko-search-results {\n  max-height: 360px; overflow-y: auto; overflow-x: hidden;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n#neko-search-results::-webkit-scrollbar { width: 8px; }\n#neko-search-results::-webkit-scrollbar-track { background: transparent; }\n#neko-search-results::-webkit-scrollbar-thumb {\n  background: var(--neko-md-outline-variant);\n  border-radius: var(--neko-md-shape-full);\n}\n#neko-search-results::-webkit-scrollbar-thumb:hover {\n  background: var(--neko-md-outline);\n}\n.neko-search-result {\n  padding: 12px;\n  cursor: pointer;\n  border: none;\n  border-radius: var(--neko-md-shape-md);\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n  position: relative;\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 8px;\n  overflow: hidden;\n}\n.neko-search-result:hover {\n  background-color: var(--neko-md-surface-container-highest);\n}\n.neko-result-content {\n  flex: 1; min-width: 0; overflow: hidden;\n}\n.neko-result-name {\n  font: 500 14px/20px var(--neko-md-font);\n  color: var(--neko-md-on-surface);\n  margin-bottom: 2px;\n}\n.neko-result-address {\n  font: 400 12px/16px var(--neko-md-font);\n  color: var(--neko-md-on-surface-variant);\n  overflow-wrap: anywhere; word-break: break-word;\n}\n.neko-result-address.secondary {\n  color: var(--neko-md-on-surface);\n  font-weight: 500;\n}\n.neko-favorite-star {\n  color: var(--neko-md-on-surface-variant);\n  font-size: 18px;\n  cursor: pointer;\n  width: 40px; height: 40px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: var(--neko-md-shape-full);\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), color var(--neko-md-dur-short) var(--neko-md-ease);\n  user-select: none;\n  flex-shrink: 0;\n}\n.neko-favorite-star:hover {\n  color: var(--neko-md-warning);\n  background: color-mix(in srgb, var(--neko-md-warning) 12%, transparent);\n}\n.neko-favorite-star.favorited {\n  color: var(--neko-md-warning);\n}\n.neko-loading, .neko-no-results {\n  padding: 20px;\n  text-align: center;\n  color: var(--neko-md-on-surface-variant);\n  font: 400 13px/20px var(--neko-md-font);\n}\n.neko-icon {\n  display: inline-block; height: 2em; margin-right: 1ch; vertical-align: middle;\n}\n\n/* 收藏夹 */\n#neko-favorites-menu {\n  border-top: 1px solid var(--neko-md-outline-variant);\n  margin-top: 12px;\n  padding-top: 12px;\n}\n#neko-favorites-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  margin-bottom: 8px;\n  padding: 0 2px;\n}\n#neko-favorites-title {\n  font: 500 12px/16px var(--neko-md-font);\n  letter-spacing: 0.5px;\n  color: var(--neko-md-on-surface-variant);\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  transition: color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-favorites-title:hover { color: var(--neko-md-on-surface); }\n#neko-favorites-toggle {\n  font-size: 10px;\n  transition: transform var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-favorites-toggle.collapsed { transform: rotate(-90deg); }\n#neko-favorites-count {\n  background: var(--neko-md-secondary-container);\n  color: var(--neko-md-on-secondary-container);\n  border-radius: var(--neko-md-shape-full);\n  padding: 2px 8px;\n  font: 500 11px/16px var(--neko-md-font);\n}\n#neko-clear-favorites {\n  background: transparent;\n  border: 1px solid var(--neko-md-outline);\n  color: var(--neko-md-primary);\n  cursor: pointer;\n  font: 500 11px/16px var(--neko-md-font);\n  padding: 4px 12px;\n  border-radius: var(--neko-md-shape-full);\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-clear-favorites:hover {\n  color: var(--neko-md-error);\n  background: color-mix(in srgb, var(--neko-md-error) 10%, transparent);\n}\n#neko-favorites-list {\n  max-height: 200px;\n  overflow-y: auto;\n}\n.neko-favorites-filter {\n  width: 100%;\n  padding: 10px 12px;\n  border-radius: var(--neko-md-shape-xs);\n  border: 1px solid var(--neko-md-outline);\n  background: transparent;\n  color: var(--neko-md-on-surface);\n  font: 400 13px/18px var(--neko-md-font);\n  margin: 8px 0 6px 0;\n  box-sizing: border-box;\n  transition: border-color var(--neko-md-dur-short) var(--neko-md-ease), box-shadow var(--neko-md-dur-short) var(--neko-md-ease);\n}\n.neko-favorites-filter:focus {\n  outline: none;\n  border-color: var(--neko-md-primary);\n  box-shadow: inset 0 0 0 1px var(--neko-md-primary);\n}\n.neko-favorite-item {\n  padding: 10px 12px;\n  cursor: pointer;\n  border-radius: var(--neko-md-shape-md);\n  margin-bottom: 2px;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.neko-favorite-item:hover {\n  background: var(--neko-md-surface-container-highest);\n}\n.neko-favorite-item .neko-result-content { flex: 1; }\n.neko-favorite-item .neko-result-name {\n  font-size: 13px;\n  margin-bottom: 2px;\n}\n.neko-favorite-item .neko-result-address { font-size: 11px; }\n.neko-favorite-remove {\n  color: var(--neko-md-on-surface-variant);\n  font-size: 14px;\n  cursor: pointer;\n  width: 36px; height: 36px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: var(--neko-md-shape-full);\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n.neko-favorite-remove:hover {\n  color: var(--neko-md-error);\n  background: color-mix(in srgb, var(--neko-md-error) 10%, transparent);\n}\n\n/* 自定义地点弹窗 */\n#neko-location-modal {\n  position: fixed;\n  top: 0; left: 0; right: 0; bottom: 0;\n  background: var(--neko-md-scrim);\n  z-index: 2147483647;\n  display: none;\n  align-items: center;\n  justify-content: center;\n}\n#neko-location-dialog {\n  background: var(--neko-md-surface-container-high);\n  color: var(--neko-md-on-surface);\n  border-radius: var(--neko-md-shape-xl);\n  border: none;\n  padding: 24px;\n  min-width: 420px;\n  max-width: 90vw;\n  box-shadow: var(--neko-md-elev-3);\n  font-family: var(--neko-md-font);\n}\n#neko-location-dialog h3 {\n  margin: 0 0 20px 0;\n  color: var(--neko-md-on-surface);\n  font: 500 22px/28px var(--neko-md-font);\n}\n#neko-location-dialog .form-group { margin-bottom: 16px; }\n#neko-location-dialog label {\n  display: block;\n  margin-bottom: 6px;\n  color: var(--neko-md-on-surface-variant);\n  font: 500 12px/16px var(--neko-md-font);\n  letter-spacing: 0.5px;\n}\n#neko-location-dialog input {\n  width: 100%;\n  padding: 10px 12px;\n  border: 1px solid var(--neko-md-outline);\n  background: transparent;\n  color: var(--neko-md-on-surface);\n  border-radius: var(--neko-md-shape-xs);\n  font: 400 14px/20px var(--neko-md-font);\n  box-sizing: border-box;\n  transition: border-color var(--neko-md-dur-short) var(--neko-md-ease), box-shadow var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-location-dialog input:focus {\n  outline: none;\n  border-color: var(--neko-md-primary);\n  box-shadow: inset 0 0 0 1px var(--neko-md-primary);\n}\n#neko-location-dialog input[readonly] {\n  background: var(--neko-md-surface-container);\n  border-color: transparent;\n  color: var(--neko-md-on-surface-variant);\n  cursor: not-allowed;\n}\n#neko-location-dialog input[readonly]:focus {\n  border-color: transparent;\n  box-shadow: none;\n}\n#neko-location-dialog .button-group {\n  display: flex;\n  gap: 8px;\n  justify-content: flex-end;\n  margin-top: 24px;\n}\n#neko-location-dialog button {\n  min-height: 40px;\n  padding: 10px 24px;\n  border: 1px solid var(--neko-md-outline);\n  border-radius: var(--neko-md-shape-full);\n  background: transparent;\n  color: var(--neko-md-primary);\n  font: 500 13px/20px var(--neko-md-font);\n  cursor: pointer;\n  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease);\n}\n#neko-location-dialog button:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 8%, transparent);\n}\n#neko-location-dialog .btn-primary {\n  background: var(--neko-md-primary);\n  border-color: transparent;\n  color: var(--neko-md-on-primary);\n}\n#neko-location-dialog .btn-primary:hover {\n  background: color-mix(in srgb, var(--neko-md-primary) 92%, var(--neko-md-on-primary));\n}\n#neko-location-dialog .btn-secondary {\n  background: var(--neko-md-secondary-container);\n  border-color: transparent;\n  color: var(--neko-md-on-secondary-container);\n}\n#neko-location-dialog .btn-secondary:hover {\n  background: color-mix(in srgb, var(--neko-md-secondary-container) 92%, var(--neko-md-on-secondary-container));\n}\n"
    ),
    GM_addStyle(`
/* @flat-ui：减少阴影，hover 用颜色区分（深色模式更浅，浅色模式更深） */
:root {
  --neko-md-elev-1: none;
  --neko-md-elev-2: none;
  --neko-md-elev-3: none;
  --neko-md-elev-4: none;
  --neko-md-elev-5: none;
  --neko-hover-overlay: rgba(255, 255, 255, 0.10);
  --neko-panel-shadow: 0 1px 4px rgba(0, 0, 0, 0.18);
}
:root[data-neko-theme="light"] {
  --neko-hover-overlay: rgba(0, 0, 0, 0.07);
  --neko-panel-shadow: 0 1px 4px rgba(0, 0, 0, 0.10);
}
/* 1. 清除插件内阴影；浮层只保留一层极浅投影 */
#nm--, #nm-- *, #nm-0, #nm-0 *, #nm-3, #nm-3 *, #nm-F, #nm-F *,
#nm-1G, #nm-1G *, #nm-1A, #nm-1A *, #nm-h, #nm-h *,
#neko-search-draggable, #neko-search-draggable *, #neko-location-modal, #neko-location-modal *,
.nmcf-overlay, .nmcf-overlay *, .nmcd-container, .nmcd-container *,
#nm-Q, #nm-g, #nm-g *, #nm-1L, #nm-1E, #nm-a, #nm-y, #nm-P, #nm-1X {
  box-shadow: none !important;
}
#nm--, #nm-0, #nm-3 > div, #nm-F > div, #nm-1G > div, #nm-1A > div,
#nm-h, #neko-search-draggable, #neko-location-dialog, .nmcf-overlay, .nmcd-container {
  box-shadow: var(--neko-panel-shadow) !important;
  border: 1px solid var(--neko-md-outline-variant) !important;
  box-sizing: border-box;
}
/* 2. hover 统一叠加颜色层，不再抬升、缩放或加阴影 */
#nm-- button:not(:disabled):hover,
#nm-0 button:not(:disabled):hover,
#nm-3 button:not(:disabled):hover,
#nm-3 .nm-27:hover,
#nm-3 .templateInfoControls button:hover,
#nm-3 .nm-27 button[style*="width: 40px"]:hover,
#nm-3 .nm-27 button[style*="width: 32px"]:hover,
#nm-5 .nm-12:hover,
#nm-F button:hover,
#nm-1G button:hover,
#nm-1A button:hover,
#nm-h button:hover,
#nm-g button:hover,
#nm-23 button:hover,
#nm-25 .nm-27:hover,
#nm-Q:hover,
#nm-1L:hover,
#nm-1E:hover,
#nm-a:hover,
#nm-- .nm-toggle:hover,
#nm-- .nm-12:hover,
.nmcf-overlay button:hover,
.nmcf-overlay .nmcf-card:hover,
.nmcf-overlay .nmcf-compact-item:hover,
.nmcf-overlay .nmcf-list-item:hover,
.nmcd-container button:hover,
#neko-search-draggable button:hover,
#neko-search-draggable .neko-search-result:hover,
#neko-search-draggable .neko-favorite-item:hover,
#neko-search-draggable #neko-favorites-title:hover,
#neko-location-dialog button:hover {
  box-shadow: inset 0 0 0 999px var(--neko-hover-overlay) !important;
  transform: none !important;
}
/* 3. 色块上的图标不再使用投影 */
.nmcf-overlay .nmcf-card svg {
  filter: none !important;
}
`),
    GM_addStyle(`
/* @settings-v2 ------------------------------------------------------------
   横版 MD3 设置面板：四个功能分区并排、开关统一放在行尾、底部固定操作栏。
   ------------------------------------------------------------------------- */
#nm-0.nm-settings-v2 {
  width: min(1240px, calc(100vw - 48px)) !important;
  max-width: none !important;
  max-height: calc(100vh - 40px) !important;
  padding: 0 !important;
  display: flex !important;
  flex-direction: column !important;
  overflow: hidden !important;
  background: var(--neko-md-surface-container-high) !important;
  color: var(--neko-md-on-surface) !important;
  border: 1px solid var(--neko-md-outline-variant) !important;
  border-radius: var(--neko-md-shape-xl) !important;
  box-shadow: var(--neko-md-elev-3) !important;
  font-family: var(--neko-md-font) !important;
}
#nm-0.nm-settings-v2 *,
#nm-0.nm-settings-v2 *::before,
#nm-0.nm-settings-v2 *::after { box-sizing: border-box; }

/* 标题栏 */
#nm-0.nm-settings-v2 .nm-set-header {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 0 0 auto;
  padding: 12px 20px 11px;
  background: var(--neko-md-surface-container-high) !important;
  border-bottom: 1px solid var(--neko-md-outline-variant) !important;
  border-radius: var(--neko-md-shape-xl) var(--neko-md-shape-xl) 0 0 !important;
  cursor: move;
  user-select: none;
}
#nm-0.nm-settings-v2 .nm-set-header-mark {
  width: 38px;
  height: 38px;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--neko-md-shape-md);
  background: var(--neko-md-primary-container);
  color: var(--neko-md-on-primary-container);
}
#nm-0.nm-settings-v2 .nm-set-header-mark svg { width: 22px; height: 22px; }
#nm-0.nm-settings-v2 .nm-set-title {
  flex: 1 1 auto;
  min-width: 0;
  margin: 0 !important;
  font: 500 20px/26px var(--neko-md-font) !important;
  letter-spacing: 0 !important;
  color: var(--neko-md-on-surface) !important;
  background: none !important;
  -webkit-text-fill-color: var(--neko-md-on-surface) !important;
}
#nm-0.nm-settings-v2 .nm-set-subtitle {
  flex: 0 1 auto;
  white-space: nowrap;
  color: var(--neko-md-on-surface-variant);
  font: 400 11px/16px var(--neko-md-font);
}
#nm-0.nm-settings-v2 .nm-set-close {
  flex: 0 0 auto;
  width: 38px !important;
  height: 38px !important;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  padding: 0 !important;
  border: none !important;
  border-radius: var(--neko-md-shape-full) !important;
  background: transparent !important;
  color: var(--neko-md-on-surface-variant) !important;
  font: 400 18px/1 var(--neko-md-font) !important;
  cursor: pointer;
}
#nm-0.nm-settings-v2 .nm-set-close:hover {
  background: color-mix(in srgb, var(--neko-md-on-surface) 8%, transparent) !important;
  color: var(--neko-md-on-surface) !important;
}

/* 四栏功能区 */
#nm-0.nm-settings-v2 .nm-set-body {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  padding: 14px 18px 16px;
  overflow-y: auto;
  align-items: start;
  scrollbar-width: thin;
}
#nm-0.nm-settings-v2 .nm-set-body::-webkit-scrollbar { width: 8px; }
#nm-0.nm-settings-v2 .nm-set-body::-webkit-scrollbar-thumb {
  background: var(--neko-md-outline-variant);
  border-radius: var(--neko-md-shape-full);
}
#nm-0.nm-settings-v2 .nm-set-col {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
#nm-0.nm-settings-v2 .nm-set-col-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 4px 2px;
  color: var(--neko-md-primary);
}
#nm-0.nm-settings-v2 .nm-set-col-head svg { width: 18px; height: 18px; flex: 0 0 auto; }
#nm-0.nm-settings-v2 .nm-set-col-title {
  min-width: 0;
  font: 500 14px/20px var(--neko-md-font);
  letter-spacing: 0.1px;
  color: var(--neko-md-on-surface);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 卡片 */
#nm-0.nm-settings-v2 .nm-set-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  background: var(--neko-md-surface-container-highest) !important;
  border: 1px solid var(--neko-md-outline-variant) !important;
  border-radius: var(--neko-md-shape-lg) !important;
}
#nm-0.nm-settings-v2 .nm-set-card--compact { gap: 8px; }
#nm-0.nm-settings-v2 .nm-set-card-title {
  font: 500 13px/18px var(--neko-md-font);
  color: var(--neko-md-on-surface);
}
#nm-0.nm-settings-v2 .nm-set-card-desc {
  margin-top: -4px;
  font: 400 11px/16px var(--neko-md-font);
  color: var(--neko-md-on-surface-variant);
}

/* 行 */
#nm-0.nm-settings-v2 .nm-set-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  min-height: 34px;
}
#nm-0.nm-settings-v2 .nm-set-row--toggle {
  cursor: pointer;
  user-select: none;
  padding: 2px 0;
}
#nm-0.nm-settings-v2 .nm-set-row--stack {
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  gap: 7px;
}
#nm-0.nm-settings-v2 .nm-set-row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
#nm-0.nm-settings-v2 .nm-set-row-label {
  min-width: 0;
  font: 500 13px/18px var(--neko-md-font);
  color: var(--neko-md-on-surface);
  overflow: hidden;
  text-overflow: ellipsis;
}
#nm-0.nm-settings-v2 .nm-set-row-desc {
  min-width: 0;
  font: 400 11px/15px var(--neko-md-font);
  color: var(--neko-md-on-surface-variant);
}
#nm-0.nm-settings-v2 .nm-set-divider {
  height: 1px;
  background: var(--neko-md-outline-variant);
  margin: 2px 0;
}

/* 行尾小开关（MD3 Switch） */
#nm-0.nm-settings-v2 .nm-set-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  cursor: pointer;
}
#nm-0.nm-settings-v2 .nm-set-switch input[type="checkbox"] {
  position: absolute !important;
  width: 1px !important;
  height: 1px !important;
  margin: 0 !important;
  padding: 0 !important;
  opacity: 0 !important;
  pointer-events: none !important;
  accent-color: transparent !important;
}
#nm-0.nm-settings-v2 .nm-set-switch-track {
  width: 40px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border: 1px solid var(--neko-md-outline);
  border-radius: var(--neko-md-shape-full);
  background: var(--neko-md-surface-container);
  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease),
              border-color var(--neko-md-dur-short) var(--neko-md-ease);
}
#nm-0.nm-settings-v2 .nm-set-switch-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--neko-md-outline);
  transition: transform var(--neko-md-dur-short) var(--neko-md-ease),
              background-color var(--neko-md-dur-short) var(--neko-md-ease);
}
#nm-0.nm-settings-v2 .nm-set-switch input:checked + .nm-set-switch-track {
  background: var(--neko-md-primary);
  border-color: var(--neko-md-primary);
}
#nm-0.nm-settings-v2 .nm-set-switch input:checked + .nm-set-switch-track .nm-set-switch-thumb {
  transform: translateX(18px);
  background: var(--neko-md-on-primary);
}
#nm-0.nm-settings-v2 .nm-set-switch input:focus-visible + .nm-set-switch-track {
  outline: 2px solid var(--neko-md-primary);
  outline-offset: 2px;
}
#nm-0.nm-settings-v2 .nm-set-row--toggle:hover .nm-set-switch-track {
  border-color: var(--neko-md-primary);
}

/* 分段选择 */
#nm-0.nm-settings-v2 .nm-set-seg {
  display: flex;
  gap: 4px;
  padding: 3px;
  background: var(--neko-md-surface-container) !important;
  border: 1px solid var(--neko-md-outline-variant) !important;
  border-radius: var(--neko-md-shape-full) !important;
}
#nm-0.nm-settings-v2 .nm-set-seg button {
  flex: 1 1 0;
  min-width: 0;
  min-height: 32px;
  padding: 6px 6px;
  border: none !important;
  border-radius: var(--neko-md-shape-full) !important;
  background: transparent !important;
  color: var(--neko-md-on-surface-variant) !important;
  font: 500 11px/15px var(--neko-md-font) !important;
  white-space: normal;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease),
              color var(--neko-md-dur-short) var(--neko-md-ease);
}
#nm-0.nm-settings-v2 .nm-set-seg button[aria-pressed="true"] {
  background: var(--neko-md-secondary-container) !important;
  color: var(--neko-md-on-secondary-container) !important;
}

/* 准星预览与颜色 */
#nm-0.nm-settings-v2 .nm-set-preview {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  background: var(--neko-md-surface-container);
  border-radius: var(--neko-md-shape-md);
}
#nm-0.nm-settings-v2 #nm-c {
  width: 56px !important;
  height: 56px !important;
  flex: 0 0 auto;
  margin: 0 !important;
  border-radius: var(--neko-md-shape-md) !important;
  border: 1px solid var(--neko-md-outline) !important;
  background: var(--neko-md-surface-container-highest) !important;
  box-shadow: none !important;
  overflow: hidden;
  position: relative;
}
#nm-0.nm-settings-v2 .nm-set-preview-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
#nm-0.nm-settings-v2 #nm-o {
  font: 500 14px/20px var(--neko-md-font);
  color: var(--neko-md-on-surface);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#nm-0.nm-settings-v2 .nm-set-preview-meta {
  font: 400 11px/16px var(--neko-md-font-mono);
  color: var(--neko-md-on-surface-variant);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#nm-0.nm-settings-v2 .nm-set-palette {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
}
#nm-0.nm-settings-v2 .nm-set-swatch {
  position: relative;
  min-width: 0;
  min-height: 54px;
  padding: 5px 3px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  border: none !important;
  border-radius: var(--neko-md-shape-md) !important;
  color: #fff !important;
  cursor: pointer;
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
  transition: box-shadow var(--neko-md-dur-short) var(--neko-md-ease);
}
#nm-0.nm-settings-v2 .nm-set-swatch:hover {
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.55) !important;
}
#nm-0.nm-settings-v2 .nm-set-swatch[aria-pressed="true"] {
  box-shadow: inset 0 0 0 2px #fff, inset 0 0 0 4px #000 !important;
}
#nm-0.nm-settings-v2 .nm-set-swatch-name {
  max-width: 100%;
  font: 600 11px/14px var(--neko-md-font);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
#nm-0.nm-settings-v2 .nm-set-swatch-rgb {
  font: 400 9px/12px var(--neko-md-font-mono);
  opacity: 0.9;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
  white-space: nowrap;
}
#nm-0.nm-settings-v2 .nm-set-swatch--light { color: #15171a !important; }
#nm-0.nm-settings-v2 .nm-set-swatch--light .nm-set-swatch-name,
#nm-0.nm-settings-v2 .nm-set-swatch--light .nm-set-swatch-rgb { text-shadow: none; }
#nm-0.nm-settings-v2 .nm-set-swatch--light[aria-pressed="true"] {
  box-shadow: inset 0 0 0 2px #fff, inset 0 0 0 4px #000 !important;
}
#nm-0.nm-settings-v2 .nm-set-rgb-row {
  display: grid;
  grid-template-columns: auto repeat(3, minmax(0, 1fr));
  align-items: end;
  gap: 6px;
}
#nm-0.nm-settings-v2 .nm-set-rgb-caption {
  padding-bottom: 8px;
  font: 500 11px/14px var(--neko-md-font);
  color: var(--neko-md-on-surface-variant);
}
#nm-0.nm-settings-v2 .nm-set-rgb-field {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  font: 500 10px/12px var(--neko-md-font);
  color: var(--neko-md-on-surface-variant);
  text-align: center;
}
#nm-0.nm-settings-v2 .nm-set-rgb-field input {
  width: 100% !important;
  min-width: 0;
  height: 32px !important;
  padding: 4px 2px !important;
  text-align: center;
  font: 500 12px/16px var(--neko-md-font) !important;
  border-radius: var(--neko-md-shape-xs) !important;
  border: 1px solid var(--neko-md-outline) !important;
  background: var(--neko-md-surface-container) !important;
  color: var(--neko-md-on-surface) !important;
  -moz-appearance: textfield;
  appearance: textfield;
}
#nm-0.nm-settings-v2 .nm-set-rgb-field input::-webkit-outer-spin-button,
#nm-0.nm-settings-v2 .nm-set-rgb-field input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* 滑块 */
#nm-0.nm-settings-v2 .nm-set-slider {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
}
#nm-0.nm-settings-v2 .nm-set-slider input[type="range"] {
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
}
#nm-0.nm-settings-v2 .nm-set-value {
  flex: 0 0 auto;
  min-width: 44px;
  text-align: right;
  font: 500 12px/16px var(--neko-md-font);
  color: var(--neko-md-primary);
  font-variant-numeric: tabular-nums;
}
#nm-0.nm-settings-v2 .nm-set-control--disabled {
  opacity: 0.45;
  pointer-events: none;
}

/* 下拉选择 */
#nm-0.nm-settings-v2 .nm-set-select {
  width: 100%;
  min-height: 38px !important;
  padding: 8px 32px 8px 12px !important;
  border: 1px solid var(--neko-md-outline) !important;
  border-radius: var(--neko-md-shape-xs) !important;
  background-color: var(--neko-md-surface-container) !important;
  color: var(--neko-md-on-surface) !important;
  font: 500 13px/18px var(--neko-md-font) !important;
  cursor: pointer;
  outline: none;
}
#nm-0.nm-settings-v2 .nm-set-select:focus {
  border-color: var(--neko-md-primary) !important;
  box-shadow: inset 0 0 0 1px var(--neko-md-primary) !important;
}
#nm-0.nm-settings-v2 .nm-set-select option {
  background: var(--neko-md-surface-container-high);
  color: var(--neko-md-on-surface);
}

/* 状态框 */
#nm-0.nm-settings-v2 .nm-set-status {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 10px;
  background: var(--neko-md-surface-container);
  border: 1px solid var(--neko-md-outline-variant);
  border-radius: var(--neko-md-shape-md);
  color: var(--neko-md-on-surface-variant);
  font: 400 11px/16px var(--neko-md-font-mono);
  overflow-wrap: anywhere;
}
#nm-0.nm-settings-v2 .nm-set-status span { font-weight: 500; }

/* 危险操作 */
#nm-0.nm-settings-v2 .nm-set-danger {
  width: 100%;
  min-height: 40px;
  padding: 10px 14px !important;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid color-mix(in srgb, var(--neko-md-error) 45%, transparent) !important;
  border-radius: var(--neko-md-shape-full) !important;
  background: transparent !important;
  color: var(--neko-md-error) !important;
  font: 500 13px/20px var(--neko-md-font) !important;
  cursor: pointer;
}
#nm-0.nm-settings-v2 .nm-set-danger:hover {
  background: var(--neko-md-error-container) !important;
  color: var(--neko-md-on-error-container) !important;
}
#nm-0.nm-settings-v2 .nm-set-danger svg { width: 16px; height: 16px; flex: 0 0 auto; }

/* 底部操作栏 */
#nm-0.nm-settings-v2 .nm-set-footer {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 20px;
  background: var(--neko-md-surface-container) !important;
  border-top: 1px solid var(--neko-md-outline-variant) !important;
  border-radius: 0 0 var(--neko-md-shape-xl) var(--neko-md-shape-xl);
}
#nm-0.nm-settings-v2 .nm-set-credit {
  margin-right: auto;
  font: 500 11px/16px var(--neko-md-font);
  color: var(--neko-md-on-surface-variant);
  opacity: 0.7;
  white-space: nowrap;
}
#nm-0.nm-settings-v2 .nm-set-credit:hover,
#nm-0.nm-settings-v2 .nm-set-credit:focus-visible,
#nm-0.nm-settings-v2 .nm-set-link:hover,
#nm-0.nm-settings-v2 .nm-set-link:focus-visible {
  color: var(--neko-md-primary);
  opacity: 1;
  text-decoration: underline;
}
#nm-0.nm-settings-v2 .nm-set-footer-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
#nm-0.nm-settings-v2 .nm-set-btn {
  flex: 0 0 auto !important;
  min-height: 40px;
  padding: 10px 24px !important;
  border: 1px solid var(--neko-md-outline) !important;
  border-radius: var(--neko-md-shape-full) !important;
  background: transparent !important;
  color: var(--neko-md-primary) !important;
  font: 500 13px/20px var(--neko-md-font) !important;
  cursor: pointer;
  transition: background-color var(--neko-md-dur-short) var(--neko-md-ease),
              color var(--neko-md-dur-short) var(--neko-md-ease);
}
#nm-0.nm-settings-v2 .nm-set-btn--primary {
  background: var(--neko-md-primary) !important;
  border-color: transparent !important;
  color: var(--neko-md-on-primary) !important;
}
#nm-0.nm-settings-v2 .nm-set-btn--primary:hover {
  background: color-mix(in srgb, var(--neko-md-primary) 92%, var(--neko-md-on-primary)) !important;
}
#nm-0.nm-settings-v2 .nm-set-btn:disabled {
  opacity: 0.6;
  cursor: default;
}
#nm-0.nm-settings-v2 .nm-set-btn.is-success {
  background: var(--neko-md-success-container) !important;
  border-color: transparent !important;
  color: var(--neko-md-on-success-container) !important;
  opacity: 1;
}
#nm-0.nm-settings-v2 .nm-set-btn.is-error {
  background: var(--neko-md-error-container) !important;
  border-color: transparent !important;
  color: var(--neko-md-on-error-container) !important;
  opacity: 1;
}

/* 响应式：4 栏 → 2 栏 → 1 栏 */
@media (max-width: 1180px) {
  #nm-0.nm-settings-v2 .nm-set-body {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 760px) {
  #nm-0.nm-settings-v2 {
    width: calc(100vw - 20px) !important;
    max-height: calc(100vh - 20px) !important;
  }
  #nm-0.nm-settings-v2 .nm-set-header { padding: 12px 14px; }
  #nm-0.nm-settings-v2 .nm-set-body {
    grid-template-columns: minmax(0, 1fr);
    padding: 12px 14px 14px;
    gap: 12px;
  }
  #nm-0.nm-settings-v2 .nm-set-footer {
    flex-wrap: wrap;
    padding: 10px 14px;
  }
  #nm-0.nm-settings-v2 .nm-set-credit { display: none; }
  #nm-0.nm-settings-v2 .nm-set-footer-actions { width: 100%; }
  #nm-0.nm-settings-v2 .nm-set-btn { flex: 1 1 0 !important; }
}
@media (prefers-reduced-motion: reduce) {
  #nm-0.nm-settings-v2 * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`),
    (function () {
      try {
        var e = "nmThemeMode",
          n = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null,
          t = null;
        try {
          t = localStorage.getItem(e);
        } catch (i) {}
        function r(e) {
          return "light" === e || "dark" === e ? e : n && n.matches ? "light" : "dark";
        }
        function o() {
          var e = r(t);
          try {
            document.documentElement.setAttribute("data-neko-theme", e);
          } catch (e) {}
          try {
            document.dispatchEvent(new CustomEvent("nm-theme-change", { detail: e }));
          } catch (e) {}
          return e;
        }
        if (
          ((window.__nekoTheme = {
            get: function () {
              return t || "system";
            },
            resolved: function () {
              return r(t);
            },
            set: function (n) {
              t = n;
              try {
                "system" === n
                  ? (localStorage.removeItem(e), "undefined" != typeof GM_deleteValue && GM_deleteValue(e))
                  : (localStorage.setItem(e, n), "undefined" != typeof GM_setValue && GM_setValue(e));
              } catch (e) {}
              o();
            },
          }),
          o(),
          n)
        ) {
          var a = function () {
            (t && "system" !== t) || o();
          };
          n.addEventListener ? n.addEventListener("change", a) : n.addListener && n.addListener(a);
        }
      } catch (s) {}
    })(),
    (window.__nekoApplyMobile = function () {
      var e = !1;
      try {
        e = JSON.parse(localStorage.getItem("nmMobileMode") || "false");
      } catch (e) {}
      var n = document.getElementById("nm--");
      n && n.classList && n.classList.toggle("nm-mobile", !!e);
      var t = document.documentElement;
      return (t && t.classList && t.classList.toggle("nm-mobile", !!e), !!e);
    }),
    (function e() {
      try {
        if (document.getElementById("nm--")) return void window.__nekoApplyMobile();
      } catch (e) {}
      setTimeout(e, 400);
    })(),
    (window.__nekoThemeRow = function (root) {
      try {
        var slot = root && root.querySelector ? root.querySelector('[data-nm-settings-slot="interface"]') : null;
        if (!slot) slot = document.querySelector('#nm-0 [data-nm-settings-slot="interface"]');
        if (!slot || slot.hasAttribute("data-nm-theme-row") || slot.querySelector("[data-nm-theme-row]")) return;
        slot.setAttribute("data-nm-theme-row", "1");

        function nmGetLanguage() {
          return __nekoGetLanguageSetting();
        }
        function nmApplyLanguage(v) {
          var resolved = __nekoResolveLocale(v);
          try {
            document.documentElement.lang = resolved;
            document.documentElement.setAttribute("data-neko-language", v);
          } catch (e) {}
          try {
            window.nekoLanguage = v;
            window.__nekoResolvedLanguage = resolved;
          } catch (e) {}
          try {
            document.dispatchEvent(new CustomEvent("nm-language-change", { detail: { setting: v, resolved: resolved } }));
          } catch (e) {}
        }
        function nmSaveLanguage(v) {
          try {
            if (typeof GM_setValue === "function") GM_setValue("nmLanguage", v);
          } catch (e) {}
          try {
            localStorage.setItem("nmLanguage", v);
          } catch (e) {}
          nmApplyLanguage(v);
        }
        nmApplyLanguage(nmGetLanguage());

        var themeRow = document.createElement("div");
        themeRow.className = "nm-set-row nm-set-row--stack";
        var themeLabel = document.createElement("div");
        themeLabel.className = "nm-set-row-label";
        themeLabel.textContent = __nekoT("主题");
        var seg = document.createElement("div");
        seg.className = "nm-set-seg";
        seg.setAttribute("role", "group");
        seg.setAttribute("aria-label", __nekoT("主题"));
        var themeButtons = [];
        function nmThemeCurrent() {
          try {
            return window.__nekoTheme.get();
          } catch (e) {
            return "system";
          }
        }
        function nmSyncTheme() {
          var current = nmThemeCurrent();
          themeButtons.forEach(function (btn) {
            btn.setAttribute("aria-pressed", String(btn.getAttribute("data-value") === current));
          });
        }
        [
          ["light", __nekoT("浅色模式")],
          ["dark", __nekoT("深色模式")],
          ["system", __nekoT("跟随系统")],
        ].forEach(function (pair) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = pair[1];
          btn.setAttribute("data-value", pair[0]);
          btn.addEventListener("click", function () {
            try {
              window.__nekoTheme.set(pair[0]);
            } catch (e) {}
            nmSyncTheme();
          });
          themeButtons.push(btn);
          seg.appendChild(btn);
        });
        nmSyncTheme();
        themeRow.appendChild(themeLabel);
        themeRow.appendChild(seg);
        slot.appendChild(themeRow);

        var divider = document.createElement("div");
        divider.className = "nm-set-divider";
        slot.appendChild(divider);

        var langRow = document.createElement("div");
        langRow.className = "nm-set-row nm-set-row--stack";
        var langLabel = document.createElement("label");
        langLabel.className = "nm-set-row-label";
        langLabel.htmlFor = "nm-language-select";
        langLabel.textContent = __nekoT("语言");
        var select = document.createElement("select");
        select.id = "nm-language-select";
        select.className = "nm-set-select";
        [
          ["auto", __nekoT("跟随浏览器")],
          ["zh-Hans", __nekoT("简体中文")],
          ["zh-Hant", __nekoT("繁體中文")],
          ["en", "English"],
          ["es", "Español"],
          ["ja", __nekoT("日本語")],
          ["ru", "Русский"],
        ].forEach(function (opt) {
          var option = document.createElement("option");
          option.value = opt[0];
          option.textContent = opt[1];
          select.appendChild(option);
        });
        select.value = nmGetLanguage();
        select.onchange = function () {
          nmSaveLanguage(select.value);
          try {
            ye.ze(__nekoT("语言设置已保存：{0}", [select.options[select.selectedIndex].text]));
          } catch (e) {}
          try {
            if (confirm(__nekoT("语言设置已保存，需要刷新页面后生效。\n\n现在刷新吗？"))) location.reload();
          } catch (e) {}
        };
        langRow.appendChild(langLabel);
        langRow.appendChild(select);
        slot.appendChild(langRow);
      } catch (s) {}
    }));
  (function () {
    try {
      var v = null;
      if (typeof GM_getValue === "function") {
        var raw = GM_getValue("nmLanguage", null);
        if (raw !== null) v = typeof raw === "string" ? raw : String(raw);
      }
      if (v === null) v = localStorage.getItem("nmLanguage");
      v = v || "auto";
      var resolved = __nekoResolveLocale(v);
      document.documentElement.lang = resolved;
      document.documentElement.setAttribute("data-neko-language", v);
      window.nekoLanguage = v;
      window.__nekoResolvedLanguage = resolved;
    } catch (e) {}
  })();
  var xe = document.createElement("link");
  ((xe.href = "https://fonts.googleapis.com/css2?family=Roboto+Mono:ital,wght@0,100..700;1,100..700&display=swap"),
    (xe.rel = "preload"),
    (xe.as = "style"),
    (xe.onload = function () {
      ((this.onload = null), (this.rel = "stylesheet"));
    }),
    document.head?.appendChild(xe));
  var ve = document.createElement("link");
  ((ve.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"),
    (ve.rel = "preload"),
    (ve.as = "style"),
    (ve.onload = function () {
      ((this.onload = null), (this.rel = "stylesheet"));
    }),
    document.head?.appendChild(ve),
    new (class {
      constructor() {
        ((this.tn = null), (this.an = null), (this.rn = "#nm-y"));
      }
      sn(e) {
        return (
          (this.an = e),
          (this.tn = new MutationObserver((e) => {
            for (const n of e) for (const e of n.addedNodes) e instanceof HTMLElement && e.matches?.(this.rn);
          })),
          this
        );
      }
      ln() {
        return this.tn;
      }
      observe(e, n = !1, t = !1) {
        e.observe(this.an, { childList: n, subtree: t });
      }
    })());
  var ye = new de(he, ge),
    we =
      (new (class {
        constructor(e, n, t) {
          (i(this, ce),
            (this.name = e),
            (this.version = n),
            (this.Y = t),
            (this.cn = "1.0.1"),
            (this.dn = null),
            (this.pn = "!#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~"),
            (this.Ie = 1e3),
            (this.un = 3),
            (this.mn = new Map()),
            (this.gn = new Set()),
            (this.bn = 0),
            (this.fn = !0),
            (this.hn = !1),
            (this.xn = !0),
            (this.vn = !0),
            (this.yn = !1),
            (this.wn = !1),
            (this.kn = !1),
            this.$n(),
            (this.F = []),
            (this.nn = null),
            (this.Mn = !0));
        }
        async Sn() {
          return {
            whoami: "NekoMarble",
            scriptVersion: this.version,
            schemaVersion: this.cn,
            createdAt: new Date().toISOString(),
            lastModified: new Date().toISOString(),
            templateCount: 0,
            totalPixels: 0,
            templates: {},
          };
        }
        Cn(e, n) {
          if (!this.nn?.templates) return null;
          if (!e || !n || n <= 0) return null;
          for (const [t, r] of Object.entries(this.nn.templates))
            if (r.name === e && r.pixelCount === n)
              return (p(` Found duplicate template: ${t} (${e}, ${n} pixels)`), t);
          return null;
        }
        async Tn(e, n, t) {
          (this.nn || (this.nn = await this.Sn()), this.Y.ze(__nekoT("正在 {0} 创建模板...", [t.join(", ")])));
          const r = Object.keys(this.nn.templates).map((e) => parseInt(e.split(" ")[0])),
            o = r.length > 0 ? Math.max(...r) + 1 : 0,
            a = new ue({ displayName: n, C: o, Ne: u(this.dn || 0, this.pn), file: e, coords: t }),
            { Le: i, Pe: l } = await a.Fe(this.Ie, (e) => {
              try {
                this.Y.ze(__nekoT("正在处理图片并生成瓦片… {0}%", [e]));
              } catch (e) {}
            });
          ((a.Oe = i),
            p(
              ` Creating template: "${n}" with ${a.pixelCount} pixels, chunks=${Object.keys(i).length}: ${Object.keys(i).slice(0, 3).join(" / ")}`
            ));
          const d = this.Cn(n, a.pixelCount);
          let c = o;
          if (d) {
            ((c = parseInt(d.split(" ")[0])),
              this.Y.ze(__nekoT("检测到重复!正在替换现有模板 \"{0}\"...", [n])),
              p(`Replacing duplicate template: ${d}`),
              (a.C = c));
            const e = this.F.findIndex((e) => `${e.C} ${e.Ne}` === d);
            (-1 !== e && this.F.splice(e, 1),
              this.nn.templates[d] &&
                (delete this.nn.templates[d], p(` Removed old duplicate template from JSON: ${d}`)));
          }
          let m = null;
          try {
            const n = new FileReader();
            m = await new Promise((t, r) => {
              ((n.onload = () => t(n.result)), (n.onerror = r), n.readAsDataURL(e));
            });
          } catch (e) {
            p("Failed to create thumbnail from original image:", e);
          }
          ((this.nn.templates[`${a.C} ${a.Ne}`] = {
            name: a.displayName,
            coords: t.join(", "),
            createdAt: new Date().toISOString(),
            pixelCount: a.pixelCount,
            validPixelCount: a.validPixelCount,
            transparentPixelCount: a.transparentPixelCount,
            enabled: !0,
            disabledColors: a.Re(),
            enhancedColors: a.qe(),
            tiles: l,
            thumbnail: m,
          }),
            (this.nn.lastModified = new Date().toISOString()),
            (this.nn.templateCount = Object.keys(this.nn.templates).length),
            (this.nn.totalPixels = this.F.reduce((e, n) => e + (n.pixelCount || 0), 0) + a.pixelCount),
            this.F || (this.F = []),
            this.F.push(a),
            this.Nn());
          const h = fmtNum(a.pixelCount),
            g = Object.keys(this.nn.templates).length,
            b = d ? __nekoT("已替换") : __nekoT("已创建");
          (this.Y.ze(__nekoT("模板 #{0} {1} 于 {2}!总像素: {3} | 模板总数: {4}", [a.C, b, t.join(", "), h, g])),
            s(this, ce, me)
              .call(this)
              .catch((e) => {
                (console.error("❌ Template storage failed:", e), this.Y.ze(__nekoT("模板已创建,但存储失败: {0}", [e.message])));
              }));
        }
        async zn(e) {
          if (!e || !this.nn?.templates) return (console.warn("⚠️ Invalid template key or no templates available"), !1);
          try {
            p(` Starting complete deletion of template: ${e}`);
            /* 删除的正是当前过滤模板时，清掉保存的选择并关闭面板，避免继续编辑已删除对象。 */
            if (nmReadFilterTemplateKey() === e) {
              nmSetFilterTemplate(null);
              const nmOpenPanel = document.getElementById("nm-h");
              nmOpenPanel && nmOpenPanel.remove();
              const nmOpenCompact = document.getElementById("nmcf-compact-list");
              nmOpenCompact && nmOpenCompact.remove();
            }
            const n = this.F.find((n) => `${n.C} ${n.Ne}` === e);
            if (n && (n.Ee && n.Ee.clear(), n.Oe))
              for (const [t, r] of Object.entries(n.Oe))
                if (r && "function" == typeof r.close)
                  try {
                    r.close();
                  } catch (e) {}
            this.Nn();
            try {
              ne();
            } catch (e) {}
            this.nn.templates[e] && (delete this.nn.templates[e], p(` Removed template ${e} from JSON storage`));
            const t = this.F.findIndex((n) => `${n.C} ${n.Ne}` === e);
            if (
              (-1 !== t && (this.F.splice(t, 1), p(` Removed template ${e} from memory array`)),
              (this.nn.lastModified = new Date().toISOString()),
              (this.nn.templateCount = Object.keys(this.nn.templates).length),
              (this.nn.totalPixels = this.F.reduce((e, n) => e + (n.pixelCount || 0), 0)),
              await s(this, ce, me).call(this),
              "function" == typeof nekoRefreshTemplateDisplay)
            )
              try {
                await nekoRefreshTemplateDisplay();
              } catch (e) {
                console.warn("Warning: Failed to refresh template display:", e);
              }
            if (("function" == typeof updateMiniTracker && updateMiniTracker(), "function" == typeof window.gc))
              try {
                window.gc();
              } catch (e) {}
            return (p(`Template ${e} completely deleted and all related data cleaned`), !0);
          } catch (e) {
            return (console.error("❌ Failed to delete template:", e), !1);
          }
        }
        async D(e, n, native) {
          if (!this.Mn) return e;
          const t = this.Ie * this.un,
            // 准星/边框设置在一次瓦片合成中反复读取；这里一次性读出，
            // 取代每个像素都走一遍 GM/localStorage + JSON.parse 的旧实现。
            nmSettings = this.nmCrosshairSettings();
          p(
            `Searching for templates in tile: "${(n = n[0].toString().padStart(4, "0") + "," + n[1].toString().padStart(4, "0"))}"`
          );
          const r = this.F;
          // 只在确有必要时排序，避免每个瓦片都对模板数组原地 sort。
          let nmSorted = !0;
          for (let i = 1; i < r.length; i++)
            if (r[i - 1].C > r[i].C) {
              nmSorted = !1;
              break;
            }
          (p(r), nmSorted || r.sort((e, n) => e.C - n.C), p(r));
          // 单次遍历同时得到：瓦片内模板区域、智能检测集合、参与统计的模板，
          // 取代旧实现里对同一 Oe 键集做的三次 filter。
          const o = [];
          let nmActiveTemplates = 0;
          this.gn.clear();
          for (const tpl of r) {
            const key = `${tpl.C} ${tpl.Ne}`;
            if (!this.On(key)) {
              p(`⏸️ Skipping disabled template: ${key}`);
              continue;
            }
            const keys = Object.keys(tpl.Oe || {}).filter((k) => k.startsWith(n));
            if (0 === keys.length) continue;
            const parts = keys[0].split(",");
            (o.push({ In: tpl.Oe[keys[0]], En: [parts[0], parts[1]], Dn: [parts[2], parts[3]], tpl }),
              this.gn.add(key),
              (nmActiveTemplates += tpl.pixelCount || 0),
              p(`Smart Detection - Template actively displayed: ${tpl.displayName}`));
          }
          p(o);
          const a = o.length;
          if ((p(`templateCount = ${a}`), a > 0)) {
            ((this.bn = this.gn.size), p(`[Smart Detection] Currently displaying ${this.bn} templates`));
            const t = fmtNum(nmActiveTemplates);
            this.Y.ze(__nekoT("正在显示 {0} 个模板。\n总像素: {1}", [a, t]));
          } else
            (this.Y.ze(__nekoT("正在显示 {0} 个模板。", [a])),
              this.gn.clear(),
              (this.bn = 0),
              p("[Smart Detection] No templates displayed"));
          // 无模板覆盖的瓦片：默认仍走完整合成（与历史行为一致）；
          // 开启“透传”实验开关后直接返回原始 Blob，省掉解码/合成/编码。
          if (0 === a && nmTilePassthroughOn()) {
            p(`[Passthrough] No templates in tile ${n}`);
            return e;
          }
          // 同一个瓦片只解码一次：合成、统计与错误地图共用这个 ImageBitmap。
          const tileBitmap = await createImageBitmap(e),
            s = document.createElement("canvas");
          ((s.width = t), (s.height = t));
          const l = s.getContext("2d");
          ((l.imageSmoothingEnabled = !1),
            l.beginPath(),
            l.rect(0, 0, t, t),
            l.clip(),
            l.clearRect(0, 0, t, t),
            l.drawImage(tileBitmap, 0, 0, t, t));
          for (let t = 0; t < o.length; t++) {
            const r = o[t];
            (p("Template:"), p(r));
            const a = r.tpl,
              i = a && a.Re().length > 0,
              d = a && (a.enhancedColors.size > 0 || this.kn);
            if (this.kn && this.mn.has(n)) {
              const e = this.mn.get(n);
              p(`Tile has color breakdown: ${!!e.Fn}`);
            }
            if (
              (p(`Template: ${a?.displayName}`),
              p(`Has enhanced colors: ${d} (${a?.enhancedColors.size || 0} colors)`),
              p(`Has disabled colors: ${i}`),
              d && p("Enhanced colors:", Array.from(a.enhancedColors)),
              d || i)
            ) {
              (p("Using enhanced/filtered path"), p(`Template bitmap size: ${r.In.width}x${r.In.height}`));
              const n = document.createElement("canvas");
              ((n.width = r.In.width), (n.height = r.In.height));
              const t = n.getContext("2d");
              ((t.imageSmoothingEnabled = !1), t.drawImage(r.In, 0, 0));
              const o = t.getImageData(0, 0, n.width, n.height),
                c = o.data,
                m = n.width,
                u = n.height,
                h = d ? new Uint8ClampedArray(c) : null,
                g = d ? new Set() : null;
              let b = null;
              // 3000x3000 全画布读回只在区域读回失败时才会用到，改为惰性读取。
              const nmFullTileData = () => (b || (b = l.getImageData(0, 0, s.width, s.height).data));
              if (i)
                for (let e = 1; e < u; e += this.un)
                  for (let n = 1; n < m; n += this.un) {
                    const t = 4 * (e * m + n),
                      r = c[t],
                      o = c[t + 1],
                      i = c[t + 2];
                    0 !== c[t + 3] && (a.Je(r, o, i) ? (c[t + 3] = 0) : d && a.Ye(r, o, i) && g.add(`${n},${e}`));
                  }
              else if (d) {
                p("Scanning for enhanced template pixels...");
                let e = 0;
                for (let n = 1; n < u; n += this.un)
                  for (let t = 1; t < m; t += this.un) {
                    const r = 4 * (n * m + t);
                    if (h[r + 3] > 0) {
                      const o = h[r],
                        i = h[r + 1],
                        s = h[r + 2];
                      a.Ye(o, i, s) && (g.add(`${t},${n}`), e++);
                    }
                  }
                p(`Found ${e} enhanced pixels`);
              }
              if (d && g && g.size > 0)
                if (g.size > 7e5) p(`Skipping enhanced mode: ${g.size} pixels (performance limit)`);
                else {
                  let n = 0;
                  const t = Number(r.Dn[0]) * this.un,
                    o = Number(r.Dn[1]) * this.un;
                  let a = null;
                  try {
                    t >= 0 && o >= 0 && t + m <= s.width && o + u <= s.height && (a = l.getImageData(t, o, m, u).data);
                  } catch (e) {
                    p("Could not get canvas region, using fallback mode");
                  }
                  const i = Array.from(g),
                    d = i.length > 25e3,
                    f = d ? 8e3 : i.length,
                    x = new Set();
                  let v = 0;
                  if (this.kn) {
                    i.length > 15e3 && p(`Scanning ${i.length} pixels for wrong colors`);
                    for (const e of i) {
                      const [n, r] = e.split(",").map(Number),
                        i = 4 * (r * m + n),
                        l = h[i],
                        d = h[i + 1],
                        c = h[i + 2];
                      let p = 0,
                        u = 0,
                        g = 0,
                        f = 0;
                      if (a) ((p = a[i]), (u = a[i + 1]), (g = a[i + 2]), (f = a[i + 3]));
                      else {
                        const e = n + t,
                          a = r + o;
                        if (e >= 0 && e < s.width && a >= 0 && a < s.height) {
                          const n = 4 * (a * s.width + e),
                            nmFull = nmFullTileData();
                          ((p = nmFull[n]), (u = nmFull[n + 1]), (g = nmFull[n + 2]), (f = nmFull[n + 3]));
                        }
                      }
                      f > 0 && (p !== l || u !== d || g !== c) && (x.add(e), v++);
                    }
                    for (const e of x) g.add(e);
                    const e = Array.from(g);
                    v > 50 && p(`Found ${v} wrong colors, total enhanced: ${e.length}`);
                  }
                  const y = nmSettings.border;
                  let w = 0;
                  const k =
                    this.kn && v > 0 && "undefined" != typeof updatedEnhancedPixelsArray
                      ? updatedEnhancedPixelsArray
                      : i;
                  // 十字/边框偏移表提到像素循环之外，避免每个像素重新建数组。
                  const nmNeighbors = [
                      [0, -1],
                      [0, 1],
                      [-1, 0],
                      [1, 0],
                    ],
                    nmNeighborBase = nmNeighbors.map(([e, n]) => [e, n, "center"]),
                    nmEnhancedSize = nmSettings.enhancedSize;
                  for (let e = 0; e < k.length; e += f) {
                    const r = Math.min(e + f, k.length),
                      i = k.slice(e, r);
                    d &&
                      e > 0 &&
                      Math.floor(e / f) % 3 == 0 &&
                      p(
                        `Processing ${Math.floor(e / f) + 1}/${Math.ceil(k.length / f)} (${Math.round((e / k.length) * 100)}%)`
                      );
                    for (const e of i) {
                      const nmComma = e.indexOf(","),
                        r = +e.slice(0, nmComma),
                        i = +e.slice(nmComma + 1),
                        l = x.has(e),
                        d = nmEnhancedSize,
                        p = nmNeighbors;
                      let g = nmNeighborBase.slice();
                      if (d) {
                        let e = !1;
                        for (const [n, d] of p) {
                          const c = r + n,
                            p = i + d;
                          if (c < 0 || c >= m || p < 0 || p >= u) continue;
                          const g = 4 * (p * m + c);
                          if (0 !== h[g + 3]) continue;
                          let f = !1;
                          if (a) f = a[g + 3] > 0;
                          else {
                            const e = c + t,
                              n = p + o;
                            e >= 0 && e < s.width && n >= 0 && n < s.height && (f = nmFullTileData()[4 * (n * s.width + e) + 3] > 0);
                          }
                          if (!f || l) {
                            e = !0;
                            break;
                          }
                        }
                        if (e) {
                          const e = nmSettings.radius;
                          for (let n = 2; n <= e; n++)
                            (g.push([0, -n, "center"]),
                              g.push([0, n, "center"]),
                              g.push([-n, 0, "center"]),
                              g.push([n, 0, "center"]));
                        }
                      }
                      for (const [e, d, p] of g) {
                        const p = r + e,
                          g = i + d;
                        if (p < 0 || p >= m || g < 0 || g >= u) continue;
                        const f = 4 * (g * m + p);
                        if (0 !== h[f + 3]) continue;
                        let x = !1;
                        if (a) x = a[f + 3] > 0;
                        else {
                          const e = p + t,
                            n = g + o;
                          e >= 0 && e < s.width && n >= 0 && n < s.height && (x = nmFullTileData()[4 * (n * s.width + e) + 3] > 0);
                        }
                        if (x && !l) continue;
                        const v = nmSettings.color;
                        ((c[f] = v.rgb[0]), (c[f + 1] = v.rgb[1]), (c[f + 2] = v.rgb[2]), (c[f + 3] = v.alpha), n++);
                      }
                      if (y) {
                        const e = [
                          [1, 1],
                          [-1, 1],
                          [1, -1],
                          [-1, -1],
                        ];
                        for (const [n, l] of e) {
                          const e = r + n,
                            d = i + l;
                          if (e < 0 || e >= m || d < 0 || d >= u) continue;
                          const p = 4 * (d * m + e);
                          if (0 !== h[p + 3]) continue;
                          let g = !1;
                          if (a) g = a[p + 3] > 0;
                          else {
                            const n = e + t,
                              r = d + o;
                            n >= 0 && n < s.width && r >= 0 && r < s.height && (g = nmFullTileData()[4 * (r * s.width + n) + 3] > 0);
                          }
                          g || ((c[p] = 0), (c[p + 1] = 100), (c[p + 2] = 255), (c[p + 3] = 200), w++);
                        }
                      }
                    }
                  }
                  (p(`Applied ${n} crosshairs and ${w} borders`),
                    this.kn && v > 0 && p(`Enhanced ${v} wrong color pixels`));
                }
              (t.putImageData(o, 0, 0), l.drawImage(n, Number(r.Dn[0]) * this.un, Number(r.Dn[1]) * this.un));
            } else
              (p("Using fast path (no enhancements)"),
                l.drawImage(r.In, Number(r.Dn[0]) * this.un, Number(r.Dn[1]) * this.un));
          }
          if (o.length > 0) {
            let r = 0,
              a = 0,
              i = 0;
            try {
              const s = n.split(","),
                l = parseInt(s[0]),
                d = parseInt(s[1]),
                c = `${l},${d}`;
              let m;
              {
                const n = tileBitmap,
                  t = n.width || this.Ie,
                  r = n.height || this.Ie,
                  o = document.createElement("canvas");
                ((o.width = t), (o.height = r));
                const a = o.getContext("2d", { willReadFrequently: !0 });
                if (!a) throw new Error("[stats] canvas 2d context unavailable");
                ((a.imageSmoothingEnabled = !1),
                  a.clearRect(0, 0, t, r),
                  a.drawImage(n, 0, 0, t, r),
                  (m = a.getImageData(0, 0, t, r)),
                  (o.width = o.height = 0),
                  p(`[Fresh Analysis] Using fresh tile data for ${c}`));
              }
              const u = m.data,
                h = m.width,
                g = m.height;
              p(` [Real Tile Analysis] Using actual tile data from server: ${t}x${t}`);
              const b = {},
                nmTplStats = {};
              for (const e of o) {
                /* 逐模板累计同一瓦片内的颜色统计：面板按模板显示时不再混入其他模板的像素。 */
                const nmTplKey = `${e.tpl.C} ${e.tpl.Ne}`;
                nmTplStats[nmTplKey] || (nmTplStats[nmTplKey] = {});
                const nmTplColors = nmTplStats[nmTplKey];
                const n = e.In.width,
                  o = e.In.height,
                  s = document.createElement("canvas");
                ((s.width = n), (s.height = o));
                const l = s.getContext("2d", { willReadFrequently: !0 });
                ((l.imageSmoothingEnabled = !1), l.drawImage(e.In, 0, 0));
                const d = l.getImageData(0, 0, n, o).data,
                  c = Number(e.Dn[0]) * this.un,
                  m = Number(e.Dn[1]) * this.un;
                for (let e = 1; e < o; e += this.un)
                  for (let o = 1; o < n; o += this.un) {
                    const s = o + c,
                      l = e + m;
                    if (s < 0 || l < 0 || s >= t || l >= t) continue;
                    const p = 4 * (e * n + o),
                      f = d[p],
                      x = d[p + 1],
                      v = d[p + 2];
                    if (d[p + 3] < 64) continue;
                    if (222 === f && 250 === x && 206 === v) continue;
                    const y = De(f, x, v);
                    (b[y] || (b[y] = { Ln: 0, required: 0, _n: 0, Pn: 0, jn: null, Bn: null }), b[y].required++, i++);
                    (nmTplColors[y] || (nmTplColors[y] = { Ln: 0, required: 0, _n: 0 }), nmTplColors[y].required++);
                    const w = Math.floor((s * h) / t),
                      k = 4 * (Math.floor((l * g) / t) * h + w),
                      C = u[k],
                      S = u[k + 1],
                      $ = u[k + 2];
                    if (u[k + 3] < 64) {
                      if ((b[y].Pn++, !b[y].Bn)) {
                        const e = Math.floor(s / this.un),
                          n = Math.floor(l / this.un);
                        b[y].Bn = [e, n];
                      }
                    } else if ((C === f && S === x && $ === v) || je(C, S, $) === je(f, x, v)) (r++, b[y].Ln++, nmTplColors[y].Ln++);
                    else if ((a++, b[y]._n++, nmTplColors[y]._n++, !b[y].jn)) {
                      const e = Math.floor(s / this.un),
                        n = Math.floor(l / this.un);
                      b[y].jn = [e, n];
                    }
                  }
              }
              const f = i - r - a;
              this.mn.set(n, { Ln: r, required: i, _n: a, Pn: f, Fn: b, Tpl: nmTplStats });
              // 进度缓存按瓦片无限增长；超出上限时按 Map 插入顺序淘汰最旧条目（命中后重新计算即可）。
              while (this.mn.size > 500) this.mn.delete(this.mn.keys().next().value);
              const x = `lastProgress_${l}_${d}`,
                v = this[x] || { Ln: 0, required: 0, _n: 0 },
                y = r - v.Ln,
                w = a - v._n;
              ((0 === y && 0 === w) ||
                (p("[Accuracy Debug] Change detected:"),
                p(`   Painted: ${y > 0 ? "+" : ""}${y} (${v.Ln} → ${r})`),
                p(`   ❌ Wrong: ${w > 0 ? "+" : ""}${w} (${v._n} → ${a})`),
                p(`   Net Progress: ${y - w} pixels`)),
                (this[x] = { Ln: r, required: i, _n: a }),
                p(`[Tile Progress] ${n}: ${r}/${i} painted, ${a} wrong`));
              const k = i - r;
              p(`[Crosshair Debug] Missing: ${k}, Wrong: ${a}, Total problems: ${k + a}`);
            } catch (e) {
              console.warn("Failed to compute tile progress stats:", e);
            }
          }
          if (this.hn && o.length > 0)
            try {
              let n = null;
              try {
                const r = tileBitmap,
                  o = document.createElement("canvas");
                ((o.width = t), (o.height = t));
                const a = o.getContext("2d", { willReadFrequently: !0 });
                ((a.imageSmoothingEnabled = !1),
                  a.clearRect(0, 0, t, t),
                  a.drawImage(r, 0, 0, t, t),
                  (n = a.getImageData(0, 0, t, t).data));
              } catch (e) {}
              if (n) {
                const r = [],
                  a = [];
                for (const i of o) {
                  /* 错误地图必须跟随当前瓦片区域对应的模板，不能再固定第一个模板。 */
                  const nmErrTpl = i.tpl;
                  const o = i.In.width,
                    s = i.In.height,
                    nmTplCtx = new OffscreenCanvas(o, s).getContext("2d", { willReadFrequently: !0 });
                  ((nmTplCtx.imageSmoothingEnabled = !1),
                    nmTplCtx.clearRect(0, 0, o, s),
                    nmTplCtx.drawImage(i.In, 0, 0));
                  const d = nmTplCtx.getImageData(0, 0, o, s).data,
                    c = Number(i.Dn[0]) * this.un,
                    m = Number(i.Dn[1]) * this.un;
                  for (let i = 1; i < s; i += this.un)
                    for (let s = 1; s < o; s += this.un) {
                      const l = s + c,
                        p = i + m;
                      if (l < 0 || p < 0 || l >= t || p >= t) continue;
                      const u = 4 * (i * o + s),
                        h = d[u],
                        g = d[u + 1],
                        b = d[u + 2],
                        f = d[u + 3];
                      if (f < 64) {
                        try {
                          const e = nmErrTpl,
                            o = 4 * (p * t + l),
                            a = n[o],
                            i = n[o + 1],
                            s = n[o + 2],
                            d = n[o + 3],
                            c = `${a},${i},${s}`,
                            m = !!e?.Jn && e.Jn.has(c);
                          d >= 64 && m && r.push({ x: l, y: p, color: `${h},${g},${b}` });
                        } catch (e) {}
                        continue;
                      }
                      try {
                        const e = nmErrTpl;
                        if (e?.Jn && !e.Jn.has(`${h},${g},${b}`)) continue;
                      } catch (e) {}
                      const x = 4 * (p * t + l),
                        v = n[x],
                        y = n[x + 1],
                        w = n[x + 2];
                      n[x + 3] < 64
                        ? this.yn && 0 !== f && r.push({ x: l, y: p, color: `${h},${g},${b}`, Rn: !0 })
                        : v === h && y === g && w === b
                          ? a.push({ x: l, y: p, color: `${h},${g},${b}` })
                          : r.push({ x: l, y: p, color: `${h},${g},${b}`, Rn: !1 });
                    }
                }
                // 标记必须画在最终输出的合成画布上；旧实现画在每模板临时 OffscreenCanvas 上，结果被丢弃。
                l.globalCompositeOperation = "source-over";
                const nmErrVnTpl = o[0]?.tpl || null,
                  nmErrVn = nmErrVnTpl?.Vn || {},
                  d = (e) => !((!nmErrVnTpl?.Jn || nmErrVnTpl.Jn.has(e)) && !1 !== nmErrVn?.[e]?.enabled);
                if (this.vn) {
                  l.fillStyle = "rgba(255, 0, 0, 0.8)";
                  for (const { x: e, y: n, color: t, Rn: o } of r)
                    if (!d(t))
                      if (o) l.fillRect(e, n, 1, 1);
                      else {
                        const t = Math.floor(this.un / 2);
                        l.fillRect(e - t, n - t, this.un, this.un);
                      }
                }
                if (this.xn) {
                  l.fillStyle = "rgba(0, 128, 0, 0.6)";
                  for (const { x: e, y: n, color: t } of a) {
                    if (d(t)) continue;
                    const r = Math.floor(this.un / 2);
                    l.fillRect(e - r, n - r, this.un, this.un);
                  }
                }
              }
            } catch (e) {
              console.warn("Failed to render error map overlay:", e);
            }
          // 画布合成图按 3 倍分辨率生成（模板辅助像素呈现为 1/3 地图像素的小点）。
          // 站点自身的瓦片读取器（吸管取色、区域预览、自动绘画比对等）按“瓦片原生尺寸”
          // 计算像素下标，因此这些读取请求必须拿到 1:1 的原生尺寸合成图；只有地图渲染
          // （fetch(Request)）才需要 3 倍图。二者用不同缓存键隔离，避免相互污染。
          let outCanvas = s;
          const nativeWidth = tileBitmap.width || this.Ie,
            nativeHeight = tileBitmap.height || this.Ie;
          if (
            native &&
            nativeWidth &&
            nativeHeight &&
            (nativeWidth !== s.width || nativeHeight !== s.height)
          ) {
            const down = document.createElement("canvas");
            ((down.width = nativeWidth), (down.height = nativeHeight));
            const downCtx = down.getContext("2d");
            ((downCtx.imageSmoothingEnabled = !1),
              downCtx.drawImage(s, 0, 0, down.width, down.height),
              (outCanvas = down));
          }
          return await new Promise((e, n) => {
            outCanvas.convertToBlob
              ? outCanvas.convertToBlob({ type: "image/png" }).then(e).catch(n)
              : outCanvas.toBlob(e, "image/png");
          });
        }
        Hn(e) {
          p("Importing JSON...");
          const n = ["SkirkMarble", "BlueMarble", this.name?.replace(" ", "")].filter(Boolean);
          n.includes(e?.whoami)
            ? (p("Calling #parseNekoMarble..."), s(this, ce, pe).call(this, e))
            : console.warn("❌ Not a valid Neko Marble JSON:", { whoami: e?.whoami, Un: n, Wn: !!e?.templates });
        }
        Yn(e) {
          this.Mn = e;
        }
        qn(e, n) {
          return this.nn?.templates?.[e]
            ? ((this.nn.templates[e].enabled = n),
              (this.nn.lastModified = new Date().toISOString()),
              s(this, ce, me).call(this),
              this.Nn(),
              p(`${n ? __nekoT("已启用") : __nekoT("已禁用")} template: ${e} - cleared tile progress cache`),
              !0)
            : (console.warn(`Template not found: ${e}`), !1);
        }
        async Xn(e, n) {
          try {
            if (!this.nn?.templates?.[e]) return !1;
            const t = String(n || "").trim();
            if (!t) return !1;
            ((this.nn.templates[e].name = t), (this.nn.lastModified = new Date().toISOString()));
            const [r, o] = e.split(" "),
              a = parseInt(r, 10),
              i = this.F?.findIndex((e) => e.C === a && e.Ne === o) ?? -1;
            return (-1 !== i && (this.F[i].displayName = t), await s(this, ce, me).call(this), !0);
          } catch (e) {
            return (console.error(__nekoT("重命名模板失败"), e), !1);
          }
        }
        Nn() {
          const e = this.mn.size;
          (this.mn.clear(), p(`🧹 [Cache Clear] Cleared ${e} tile progress entries to prevent template data leakage`));
        }
        visibleTileStats() {
          const e = [],
            n = new Set();
          for (const e of this.F || []) {
            const t = `${e.C} ${e.Ne}`;
            this.On(t) && n.add(t);
          }
          if (!this.mn || 0 === this.mn.size) return e;
          if (0 === n.size) return Array.from(this.mn.entries());
          const t = new Set();
          for (const e of this.F || [])
            if (n.has(`${e.C} ${e.Ne}`) && e.Oe)
              for (const n of Object.keys(e.Oe)) {
                const e = n.split(",");
                t.add(`${parseInt(e[0])},${parseInt(e[1])}`);
              }
          for (const [n, r] of this.mn.entries()) {
            const o = n.split(",");
            t.has(`${parseInt(o[0])},${parseInt(o[1])}`) && e.push([n, r]);
          }
          return e;
        }
        aggregateByColor(e) {
          const n = new Map();
          for (const [t, r] of this.visibleTileStats()) {
            if (!r || !r.Fn) continue;
            const o = t.split(","),
              a = parseInt(o[0]),
              i = parseInt(o[1]);
            for (const [t, o] of Object.entries(r.Fn)) {
              const r = "missing" === e ? o.Pn : o._n,
                s = "missing" === e ? o.Bn : o.jn;
              if (!(r > 0 && s)) continue;
              let l = n.get(t);
              (l || ((l = { color: t, total: 0, tiles: 0, no: a, oo: i, io: s[0], so: s[1], best: 0 }), n.set(t, l)),
                (l.total += r),
                (l.tiles += 1),
                r > l.best && ((l.best = r), (l.no = a), (l.oo = i), (l.io = s[0]), (l.so = s[1])));
            }
          }
          return Array.from(n.values()).sort((e, n) => n.total - e.total);
        }
        Kn(e) {
          ((this.fn = e), p(`[Smart Detection] ${e ? __nekoT("已启用") : __nekoT("已禁用")} smart template detection`));
        }
        Zn() {
          return this.fn;
        }
        Qn() {
          return { count: this.bn, templates: Array.from(this.gn), et: this.fn && 1 === this.bn };
        }
        On(e) {
          return this.nn?.templates?.[e]?.enabled ?? !0;
        }
        async nt(e) {
          const targets =
            void 0 === e
              ? this.F || []
              : e && "object" === typeof e
                ? [e]
                : this.F && this.F[e]
                  ? [this.F[e]]
                  : [];
          if (0 === targets.length) return void console.warn("No template available for color filter update");
          try {
            for (const n of targets) {
              p("Updating template color filter settings, disabled colors:", n.Re());
              const key = `${n.C} ${n.Ne}`;
              if (this.nn && this.nn.templates && this.nn.templates[key]) {
                this.nn.templates[key].disabledColors = n.Re();
                this.nn.templates[key].enhancedColors = n.qe();
                p("JSON updated with new filter settings (settings only, tiles unchanged)");
              }
            }
            (await s(this, ce, me).call(this),
              p(`Template color filter settings updated (${targets.length} template(s))`));
          } catch (e) {
            throw (
              console.error("Error updating template color filter settings:", e),
              this.Y.Te(__nekoT("更新模板颜色过滤设置失败")),
              e
            );
          }
        }
        async tt(e, n = 0) {
          this.F && this.F[n]
            ? (this.F[n].Ve(e), await this.nt(n))
            : console.warn("No template available for color filter update");
        }
        ot(e = 0) {
          return this.F && this.F[e] ? this.F[e].Re() : [];
        }
        rt(e = 0, n = !0, nmTplKeyArg = null) {
          p("[Enhanced Pixel Analysis] Starting calculation for template index:", e, "per-template:", nmTplKeyArg);
          let t = !1,
            r = new Set();
          if (nmTplKeyArg) {
            /* 颜色过滤面板/紧凑列表要的是“当前模板”的统计：只累计该模板自己的像素。 */
            ((t = !0), (r = new Set([nmTplKeyArg])), p("[Enhanced Pixel Analysis] Per-template stats:", nmTplKeyArg));
          } else if (this.fn && 1 === this.bn && 1 === this.gn.size) {
            ((t = !0),
              (r = new Set(this.gn)),
              p("[Smart Detection] Using smart detection - showing progress for actively displayed template only"));
            for (const e of r) {
              const n = this.F.find((n) => `${n.C} ${n.Ne}` === e);
              n && p(`[Smart Detection] Target template: ${n.displayName}`);
            }
          }
          const o = t ? r : new Set();
          if (!t && n && this.F) {
            for (const e of this.F) {
              const n = `${e.C} ${e.Ne}`;
              this.On(n)
                ? (o.add(n), p(`[Progress Filter] Including enabled template: ${n} (${e.displayName})`))
                : p(`❌ [Progress Filter] Excluding disabled template: ${n} (${e.displayName})`);
            }
            if (0 === o.size) return (console.warn("🚨 [Enhanced Pixel Analysis] No enabled templates found"), {});
            p(`[Progress Filter] Will calculate progress for ${o.size} enabled templates only`);
          }
          let a = null;
          if (n && o.size > 0) {
            for (const e of this.F) {
              const n = `${e.C} ${e.Ne}`;
              if (o.has(n)) {
                ((a = e), p(`[Enhanced Pixel Analysis] Using enabled template as reference: ${a.displayName}`));
                break;
              }
            }
            if (!a) return (console.warn("🚨 [Enhanced Pixel Analysis] No enabled template found for reference"), {});
          } else {
            if (!this.F || !this.F[e]) return (console.warn("🚨 [Enhanced Pixel Analysis] No template available"), {});
            ((a = this.F[e]), p("[Enhanced Pixel Analysis] Template found (fallback):", a.displayName));
          }
          p("[Enhanced Pixel Analysis] Using fresh tile analysis for accuracy (enabled templates filtering:", n, ")");
          try {
            if ((p("[Enhanced Pixel Analysis] Checking tile progress data:", this.mn), this.mn && this.mn.size > 0)) {
              const n = [];
              for (const e of this.F || []) {
                const t = `${e.C} ${e.Ne}`;
                (o.size > 0 && !o.has(t)) || n.push(e);
              }
              0 === n.length && a && n.push(a);
              const t = {};
              for (const r of n) {
                if (!r.Vn || 0 === Object.keys(r.Vn).length)
                  try {
                    r.Vn = this.it(r);
                  } catch (e) {
                    p("[Enhanced Pixel Analysis] Failed to build palette for", r.displayName, e);
                  }
                for (const [e, n] of Object.entries(r.Vn || {})) t[e] = (t[e] || 0) + (n.count || 0);
              }
              const r = {};
              let i = 0,
                s = 0,
                l = 0,
                d = 0;
              // 启用模板覆盖的瓦片坐标只与模板集合有关：预展开成 Set，
              // 把每个瓦片的 O(模板×键) 扫描降为 O(1) 查找。
              const nmTileKeys = new Set();
              if (o.size > 0)
                for (const e of this.F || [])
                  if (o.has(`${e.C} ${e.Ne}`) && e.Oe)
                    for (const k of Object.keys(e.Oe)) {
                      const p = k.split(",");
                      nmTileKeys.add(`${parseInt(p[0])},${parseInt(p[1])}`);
                    }
              for (const [e, n] of this.mn.entries()) {
                if (o.size > 0) {
                  const t = e.split(",");
                  if (!nmTileKeys.has(`${parseInt(t[0])},${parseInt(t[1])}`)) continue;
                }
                /* 按模板取数：面板统计只累计选中模板在这块瓦片里的像素。 */
                const nmTplEntry = nmTplKeyArg ? (n.Tpl && n.Tpl[nmTplKeyArg]) || null : null;
                if (nmTplKeyArg && !nmTplEntry) continue;
                d++;
                if (nmTplKeyArg)
                  for (const v of Object.values(nmTplEntry))
                    ((i += v.Ln || 0), (s += v.required || 0), (l += v._n || 0));
                else (i += n.Ln || 0), (s += n.required || 0), (l += n._n || 0);
                for (const [c2, t2] of Object.entries(nmTplKeyArg ? nmTplEntry : n.Fn || {}))
                  (r[c2] || (r[c2] = { Ln: 0, required: 0, _n: 0 }),
                    (r[c2].Ln += t2.Ln || 0),
                    (r[c2].required += t2.required || 0),
                    (r[c2]._n += t2._n || 0));
              }
              const c = {},
                m = new Set([...Object.keys(t), ...Object.keys(r)]);
              for (const e of m) {
                const n = t[e] || (r[e] ? r[e].required : 0);
                if (!(n > 0)) continue;
                const o = r[e] ? r[e].Ln : 0,
                  a = r[e] ? r[e]._n : 0,
                  i = this.wn ? o + a : o,
                  s = Math.max(0, n - o - a),
                  l = Math.min(100, n > 0 ? Math.round((i / n) * 100) : 0);
                c[e] = { st: n, Ln: i, lt: s, ct: l, dt: s, _n: a };
              }
              return (
                p(
                  `[Enhanced Pixel Analysis] Unified stats: ${d}/${this.mn.size} tiles, ${Object.keys(c).length} colors, scanned painted ${i}/${s}, wrong ${l}`
                ),
                c
              );
            }
            return (p("[Enhanced Pixel Analysis] No tile progress data yet - returning empty stats"), {});
          } catch (e) {
            return (console.error("❌ [Enhanced Pixel Analysis] Analysis failed:", e), {});
          }
        }
        gt(e, n, t, r, o) {
          const a = e.split(",").map(Number),
            [i, s, l, d] = a,
            c = l - t.coords[2],
            m = d - t.coords[3];
          (p(` [Tile Analysis] Tile key: ${e}`),
            p(` [Tile Analysis] Parsed coords: tileX=${i}, tileY=${s}, pixelX=${l}, pixelY=${d}`),
            p(` [Tile Analysis] Template base coords: (${t.coords[2]}, ${t.coords[3]})`),
            p(` [Tile Analysis] Calculated canvas position: (${c},${m}), tile size: ${n.width}x${n.height}`),
            p(` [Tile Analysis] Canvas total size: ${r.width}x${r.height}`));
          const u = document.createElement("canvas");
          ((u.width = n.width), (u.height = n.height));
          const h = u.getContext("2d");
          ((h.imageSmoothingEnabled = !1), h.drawImage(n, 0, 0));
          const g = h.getImageData(0, 0, n.width, n.height).data,
            b = r.getContext("2d", { willReadFrequently: !0 }),
            f = Math.min(n.width, r.width - c),
            x = Math.min(n.height, r.height - m);
          if (f <= 0 || x <= 0)
            return (
              console.warn(`🚨 [Tile Analysis] Invalid tile dimensions: ${f}x${x}`),
              { bt: {}, ft: 0, ht: 0, xt: 0 }
            );
          const v = b.getImageData(c, m, f, x).data,
            y = new Set();
          let w = 0,
            k = {},
            C = {};
          (p(" [Enhanced Detection] Starting enhanced pixel detection..."),
            p(` [Enhanced Detection] Has enhanced colors defined: ${o}`),
            o && p(" [Enhanced Detection] Enhanced colors list:", Array.from(t.enhancedColors)));
          for (let e = 0; e < n.height; e++)
            for (let r = 0; r < n.width; r++) {
              const a = 4 * (e * n.width + r);
              if (g[a + 3] > 0) {
                w++;
                const n = `${g[a]},${g[a + 1]},${g[a + 2]}`;
                (k[n] || ((k[n] = 0), (C[n] = `(${r},${e})`)),
                  !o || t.enhancedColors.has(n) || (this.kn && this.vt(n, tileCoords))
                    ? (y.add(`${r},${e}`),
                      k[n]++,
                      k[n] <= 3 &&
                        p(
                          `[Enhanced Detection] Pixel (${r},${e}) color ${n} IS ENHANCED (reason: ${o ? "in enhanced colors list" : "no enhanced colors defined, all included"})`
                        ))
                    : k[n] <= 3 &&
                      p(
                        `❌ [Enhanced Detection] Pixel (${r},${e}) color ${n} NOT ENHANCED (reason: color not in enhanced colors list)`
                      ));
              }
            }
          p(" [Enhanced Detection] Enhanced pixels by color:");
          for (const [e, n] of Object.entries(k)) n > 0 && p(`   ${e}: ${n} pixels (first at ${C[e]})`);
          p(` [Tile Analysis] Template pixels: ${w} total, ${y.size} enhanced`);
          const S = {};
          let $ = 0,
            E = 0,
            T = 0;
          for (let e = 0; e < n.height; e += this.un)
            for (let t = 0; t < n.width; t += this.un) {
              const r = t + 1,
                o = e + 1;
              if (!y.has(`${r},${o}`)) continue;
              const a = 4 * (o * n.width + r),
                i = g[a],
                s = g[a + 1],
                l = g[a + 2];
              if (222 === i && 250 === s && 206 === l) continue;
              const d = `${i},${s},${l}`;
              (S[d] || (S[d] = { st: 0, Ln: 0, lt: 0 }), S[d].st++, $++);
              let c = !1,
                m = "no canvas data";
              if (r < f && o < x) {
                const e = 4 * (o * f + r),
                  n = v[e + 3];
                if (n > 0) {
                  const t = v[e],
                    a = v[e + 1],
                    u = v[e + 2];
                  ((m = `RGBA(${t},${a},${u},${n})`),
                    t === i && a === s && u === l
                      ? ((c = !0),
                        S[d].Ln++,
                        E++,
                        $ <= 10 &&
                          p(
                            `[Enhanced Logic] Pixel (${r},${o}) CORRECTLY PAINTED: template=${d}, canvas=${m} → NO CROSSHAIR`
                          ))
                      : $ <= 10 &&
                        p(
                          `❌ [Enhanced Logic] Pixel (${r},${o}) WRONG COLOR: template=${d}, canvas=${m} → NEEDS CROSSHAIR`
                        ));
                } else
                  ((m = "transparent/unpainted"),
                    $ <= 10 &&
                      p(
                        `⚪ [Enhanced Logic] Pixel (${r},${o}) UNPAINTED: template=${d}, canvas=${m} → NEEDS CROSSHAIR`
                      ));
              } else
                ((m = "outside canvas bounds"),
                  $ <= 10 &&
                    p(`🚫 [Enhanced Logic] Pixel (${r},${o}) OUTSIDE BOUNDS: template=${d} → NEEDS CROSSHAIR`));
              c
                ? $ <= 10 &&
                  p(
                    `🔒 [Enhanced Logic] CROSSHAIR DECISION: Pixel (${r},${o}) will NOT get crosshair because it's correctly painted`
                  )
                : (S[d].lt++,
                  T++,
                  $ <= 10 &&
                    p(
                      `[Enhanced Logic] CROSSHAIR DECISION: Pixel (${r},${o}) will get crosshair because it's not correctly painted`
                    ));
            }
          (p(` [Tile Analysis] Results: ${$} analyzed, ${E} painted, ${T} need crosshair`),
            p(`[Enhanced Logic Summary] TILE ${e}:`),
            p(`   Enhanced pixels found: ${y.size}`),
            p(`   Center pixels analyzed: ${$}`),
            p(`   Correctly painted (NO crosshair): ${E}`),
            p(`   Need crosshair (unpainted/wrong): ${T}`),
            p(`   Success rate: ${$ > 0 ? Math.round((E / $) * 100) : 0}%`),
            p("[Enhanced Logic Summary] By color:"));
          for (const [e, n] of Object.entries(S)) {
            const t = n.st > 0 ? Math.round((n.Ln / n.st) * 100) : 0;
            p(`   ${e}: ${n.Ln}/${n.st} painted (${t}%), ${n.lt} need crosshair`);
          }
          return { bt: S, ft: $, ht: E, xt: T };
        }
        it(e) {
          const n = {},
            t = new Map();
          try {
            for (const n of Object.values(e.Oe || {}))
              try {
                const e = document.createElement("canvas");
                ((e.width = n.width), (e.height = n.height));
                const r = e.getContext("2d", { willReadFrequently: !0 });
                ((r.imageSmoothingEnabled = !1), r.drawImage(n, 0, 0));
                const o = r.getImageData(0, 0, n.width, n.height).data;
                for (let e = 1; e < n.height; e += 3)
                  for (let r = 1; r < n.width; r += 3) {
                    const a = 4 * (e * n.width + r),
                      i = o[a],
                      s = o[a + 1],
                      l = o[a + 2];
                    if (o[a + 3] < 64) continue;
                    if (222 === i && 250 === s && 206 === l) continue;
                    const d = (i << 16) | (s << 8) | l;
                    t.set(d, (t.get(d) || 0) + 1);
                  }
              } catch (e) {
                console.warn("🚨 [Build Palette] Skipped one unreadable template tile:", e);
              }
            for (const [e, r] of t) {
              const t = De((e >> 16) & 255, (e >> 8) & 255, 255 & e),
                o = ((n[t] && n[t].count) || 0) + r;
              ((n[t] = { count: o, enabled: !0 }), p(`   ${t}: ${o} pixels`));
            }
          } catch (e) {
            console.warn("🚨 [Build Palette] Failed to build color palette:", e);
          }
          return n;
        }
        en() {
          try {
            let e = null;
            if ("undefined" != typeof GM_getValue) {
              const n = GM_getValue("nmCrosshairColor", null);
              n && (e = JSON.parse(n));
            }
            if (!e) {
              const n = localStorage.getItem("nmCrosshairColor");
              n && (e = JSON.parse(n));
            }
            if (e) return e;
          } catch (e) {
            console.warn("Failed to load crosshair color:", e);
          }
          return { name: "Red", rgb: [255, 0, 0], alpha: 255 };
        }
        An() {
          try {
            let e = null;
            if ("undefined" != typeof GM_getValue) {
              const n = GM_getValue("nmCrosshairRadius", null);
              null !== n && (e = JSON.parse(n));
            }
            if (null === e) {
              const n = localStorage.getItem("nmCrosshairRadius");
              null !== n && (e = JSON.parse(n));
            }
            if (null !== e) return Math.max(12, Math.min(32, e));
          } catch (e) {
            console.warn("Failed to load crosshair radius:", e);
          }
          return 16;
        }
        Qe() {
          try {
            let e = null;
            if ("undefined" != typeof GM_getValue) {
              const n = GM_getValue("nmCrosshairBorder", null);
              null !== n && (e = JSON.parse(n));
            }
            if (null === e) {
              const n = localStorage.getItem("nmCrosshairBorder");
              null !== n && (e = JSON.parse(n));
            }
            if (null !== e) return (p("Border setting loaded:", e), e);
          } catch (e) {
            console.warn("Failed to load border setting:", e);
          }
          return (p("Using default border setting: false"), !1);
        }
        Gn() {
          try {
            let e = null;
            if ("undefined" != typeof GM_getValue) {
              const n = GM_getValue("nmCrosshairEnhancedSize", null);
              null !== n && (e = JSON.parse(n));
            }
            if (null === e) {
              const n = localStorage.getItem("nmCrosshairEnhancedSize");
              null !== n && (e = JSON.parse(n));
            }
            if (null !== e) return e;
          } catch (e) {
            console.warn("Failed to load enhanced size setting:", e);
          }
          return !1;
        }
        /**
         * 准星/边框/增强尺寸设置的内存快照。
         * 合成每个瓦片只解析一次存储，设置保存时通过 nmInvalidateCrosshairCache() 失效。
         */
        nmCrosshairSettings() {
          if (!this.nmCrosshairCache)
            this.nmCrosshairCache = {
              color: this.en(),
              radius: this.An(),
              border: this.Qe(),
              enhancedSize: this.Gn(),
            };
          return this.nmCrosshairCache;
        }
        async yt(e) {
          ((this.wn = e), p(`Include wrong colors in progress: ${e}`), this.wt());
        }
        kt() {
          return this.wn;
        }
        async $t(e) {
          ((this.kn !== !!e && nmCompositeVersion++, (this.kn = e)),
            p(`Enhance wrong colors: ${e}`),
            this.wt(),
            (this.Mt = new Set()),
            (this.St = new Set()),
            (this.Ct = null),
            (this.Tt = !1),
            this.F &&
              this.F.length > 0 &&
              (p("Forcing template redraw to apply enhanced mode changes"),
              this.Yn(!1),
              setTimeout(() => {
                this.Yn(!0);
              }, 50)));
        }
        zt() {
          return this.kn;
        }
        Nt(e) {
          (this.hn !== !!e && nmCompositeVersion++, (this.hn = !!e));
        }
        Ot() {
          return this.hn;
        }
        $n() {
          try {
            if ("undefined" != typeof GM_getValue) {
              const e = GM_getValue("nmIncludeWrongColors", null),
                n = GM_getValue("nmEnhanceWrongColors", null),
                t = null !== e && "null" !== e,
                r = null !== n && "null" !== n;
              if ((t && (this.wn = JSON.parse(e)), r && (this.kn = JSON.parse(n)), t && r)) return;
            }
            const e = localStorage.getItem("nmIncludeWrongColors"),
              n = localStorage.getItem("nmEnhanceWrongColors");
            (null !== e && (this.wn = JSON.parse(e)), null !== n && (this.kn = JSON.parse(n)));
          } catch (e) {
            (console.error("❌ [Wrong Colors] Error loading settings:", e), (this.wn = !1), (this.kn = !1));
          }
        }
        wt() {
          try {
            if ("undefined" != typeof GM_setValue)
              return (
                GM_setValue("nmIncludeWrongColors", JSON.stringify(this.wn)),
                void GM_setValue("nmEnhanceWrongColors", JSON.stringify(this.kn))
              );
            (localStorage.setItem("nmIncludeWrongColors", JSON.stringify(this.wn)),
              localStorage.setItem("nmEnhanceWrongColors", JSON.stringify(this.kn)));
          } catch (e) {
            console.error("❌ [Wrong Colors] Failed to save settings:", e);
          }
        }
        vt(e, n) {
          const t = this.mn.get(n);
          if (!t || !t.Fn) return !1;
          const r = t.Fn[e],
            o = r && r._n > 0;
          if (this.kn && o && !this.Mt) {
            this.Mt = this.Mt || new Set();
            const t = `${e}-${n}`;
            this.Mt.has(t) ||
              (p(`Wrong Color Detection - Color ${e} has ${r._n} wrong pixels in tile ${n}`), this.Mt.add(t));
          }
          return o;
        }
        It(e, n) {
          const t = new Set();
          try {
            const r = this.mn.get(e);
            if (!r || !r.Fn) return t;
            const o = Array.from(n.enhancedColors);
            if (0 === o.length) return t;
            p(`Wrong Color Enhancement - Checking wrong pixels for selected colors: ${o.join(", ")}`);
            for (const a of o) {
              const o = r.Fn[a];
              o &&
                o._n > 0 &&
                (p(`Wrong Color Enhancement - Color ${a} has ${o._n} wrong pixels`),
                this.Et(e, a, n).forEach((e) => t.add(e)));
            }
            p(`Wrong Color Enhancement - Total wrong pixels to enhance: ${t.size}`);
          } catch (e) {
            console.warn("Failed to get wrong pixels for selected colors:", e);
          }
          return t;
        }
        Et(e, n, t) {
          const r = new Set();
          try {
            const [o, a, i] = n.split(",").map(Number),
              s = Object.keys(t.Oe).filter((n) => n.startsWith(e));
            for (const e of s) {
              const n = t.Oe[e],
                s = e.split(","),
                l = [s[2], s[3]],
                d = document.createElement("canvas");
              ((d.width = n.width), (d.height = n.height));
              const c = d.getContext("2d");
              ((c.imageSmoothingEnabled = !1), c.drawImage(n, 0, 0));
              const m = c.getImageData(0, 0, n.width, n.height).data;
              for (let e = 0; e < n.height; e++)
                for (let t = 0; t < n.width; t++) {
                  if (t % this.un !== 1 || e % this.un !== 1) continue;
                  const s = 4 * (e * n.width + t),
                    d = m[s],
                    c = m[s + 1],
                    p = m[s + 2];
                  if (!(m[s + 3] < 64) && d === o && c === a && p === i) {
                    const n = Number(l[0]) * this.un + t,
                      o = Number(l[1]) * this.un + e;
                    r.add(`${n},${o}`);
                  }
                }
            }
          } catch (e) {
            console.warn("Failed to find wrong pixel coordinates:", e);
          }
          return r;
        }
        Dt(e, n, t, r, o, a, i, s) {
          let l = 0;
          const d = this.en();
          p(`Wrong Color Enhancement - Applying crosshair to ${t.size} wrong pixels`);
          for (const c of t) {
            const [t, m] = c.split(",").map(Number),
              p = Number(a.Dn[0]) * this.un,
              u = Number(a.Dn[1]) * this.un,
              h = t - p,
              g = m - u;
            if (h < 0 || h >= r || g < 0 || g >= o) continue;
            const b = [
              [0, -1],
              [0, 1],
              [-1, 0],
              [1, 0],
            ];
            for (const [t, a] of b) {
              const c = h + t,
                m = g + a;
              if (c < 0 || c >= r || m < 0 || m >= o) continue;
              const b = 4 * (m * r + c);
              if (0 !== n[b + 3]) continue;
              const f = c + p,
                x = m + u;
              (f >= 0 &&
                f < i.canvas.width &&
                x >= 0 &&
                x < i.canvas.height &&
                s[4 * (x * i.canvas.width + f) + 3] > 0) ||
                ((e[b] = d.rgb[0]), (e[b + 1] = d.rgb[1]), (e[b + 2] = d.rgb[2]), (e[b + 3] = d.alpha), l++);
            }
          }
          p(`Wrong Color Enhancement - Applied ${l} crosshair pixels`);
        }
        Ft(e, n, t, r, o) {
          const a = new Set();
          try {
            const [i, s, l] = e.split(",").map(Number),
              d = document.createElement("canvas");
            ((d.width = r.width), (d.height = r.height));
            const c = d.getContext("2d");
            ((c.imageSmoothingEnabled = !1), c.drawImage(r, 0, 0));
            const m = c.getImageData(0, 0, r.width, r.height).data,
              u = t.getContext("2d", { willReadFrequently: !0 }).getImageData(o[0], o[1], r.width, r.height).data;
            let h = 0;
            for (let e = 0; e < r.height; e++)
              for (let n = 0; n < r.width; n++) {
                if (n % this.un !== 1 || e % this.un !== 1) continue;
                const t = 4 * (e * r.width + n),
                  o = m[t],
                  d = m[t + 1],
                  c = m[t + 2];
                if (!(m[t + 3] < 64) && o === i && d === s && c === l) {
                  const r = u[t],
                    o = u[t + 1],
                    d = u[t + 2],
                    c = u[t + 3];
                  (c < 64 || r !== i || o !== s || d !== l) &&
                    (a.add(`${n},${e}`),
                    h++,
                    h <= 5 &&
                      p(
                        `Wrong Pixel Detection - Pixel (${n},${e}) - Template: ${i},${s},${l} vs Canvas: ${r},${o},${d} (alpha: ${c})`
                      ));
                }
              }
            h > 0 && p(`Wrong Pixel Detection - Found ${h} wrong pixels for color ${e} in tile ${n}`);
          } catch (e) {
            console.warn("Failed to detect wrong pixels:", e);
          }
          return a;
        }
        async _t(e, n, t) {
          try {
            let r = null;
            if (this.fn && 1 === this.gn.size) {
              const e = Array.from(this.gn)[0];
              ((r = this.F.find((n) => `${n.C} ${n.Ne}` === e)),
                r && p(`📸 [Smart Screenshot] Using actively displayed template: ${r.displayName}`));
            }
            if (!r && this.F)
              for (const e of this.F) {
                const n = `${e.C} ${e.Ne}`;
                if (this.On(n)) {
                  ((r = e), p(`📸 [Smart Screenshot] Using first enabled template: ${r.displayName}`));
                  break;
                }
              }
            if (
              (r || ((r = this.F?.[0]), r && p(`📸 [Smart Screenshot] Using fallback template: ${r.displayName}`)),
              !r || !Array.isArray(n) || n.length < 4)
            )
              throw new Error("Missing template or coordinates");
            const o = Number(n[0]),
              a = Number(n[1]),
              i = Number(n[2]),
              s = Number(n[3]),
              l = Number(t?.[0] ?? r.imageWidth ?? 0),
              d = Number(t?.[1] ?? r.imageHeight ?? 0);
            if (!Number.isFinite(o) || !Number.isFinite(a) || l <= 0 || d <= 0)
              throw new Error("Invalid screenshot dimensions or coords");
            const c = this.Ie || 1e3,
              m = o * c + i,
              u = a * c + s,
              h = m + l,
              g = u + d,
              b = Math.floor(m / c),
              f = Math.floor(u / c),
              x = Math.floor((h - 1) / c),
              v = Math.floor((g - 1) / c),
              y = h - m,
              w = g - u,
              k = new OffscreenCanvas(y, w),
              C = k.getContext("2d", { willReadFrequently: !0 });
            ((C.imageSmoothingEnabled = !1), C.clearRect(0, 0, y, w));
            const S = (n, t) =>
              new Promise((r, o) => {
                try {
                  const a = `${e}/${n}/${t}.png`;
                  if ("function" == typeof GM_xmlhttpRequest)
                    GM_xmlhttpRequest({
                      method: "GET",
                      url: a,
                      responseType: "blob",
                      onload: (e) => {
                        if (e.status >= 200 && e.status < 300 && e.response) r(e.response);
                        else {
                          const e = new Image();
                          ((e.crossOrigin = "anonymous"),
                            (e.onload = async () => {
                              try {
                                const n = new OffscreenCanvas(e.width, e.height),
                                  t = n.getContext("2d");
                                ((t.imageSmoothingEnabled = !1), t.drawImage(e, 0, 0));
                                const o = await n.convertToBlob({ type: "image/png" });
                                r(o);
                              } catch (e) {
                                o(e);
                              }
                            }),
                            (e.onerror = () => o(new Error("Tile fetch failed (img)"))),
                            (e.src = a));
                        }
                      },
                      onerror: () => {
                        const e = new Image();
                        ((e.crossOrigin = "anonymous"),
                          (e.onload = async () => {
                            try {
                              const n = new OffscreenCanvas(e.width, e.height),
                                t = n.getContext("2d");
                              ((t.imageSmoothingEnabled = !1), t.drawImage(e, 0, 0));
                              const o = await n.convertToBlob({ type: "image/png" });
                              r(o);
                            } catch (e) {
                              o(e);
                            }
                          }),
                          (e.onerror = () => o(new Error("Tile fetch failed (img)"))),
                          (e.src = a));
                      },
                    });
                  else {
                    const e = new Image();
                    ((e.crossOrigin = "anonymous"),
                      (e.onload = async () => {
                        try {
                          const n = new OffscreenCanvas(e.width, e.height),
                            t = n.getContext("2d");
                          ((t.imageSmoothingEnabled = !1), t.drawImage(e, 0, 0));
                          const o = await n.convertToBlob({ type: "image/png" });
                          r(o);
                        } catch (e) {
                          o(e);
                        }
                      }),
                      (e.onerror = () => o(new Error("Tile fetch failed (img)"))),
                      (e.src = a));
                  }
                } catch (e) {
                  o(e);
                }
              });
            for (let e = f; e <= v; e++)
              for (let n = b; n <= x; n++) {
                const t = await S(n, e),
                  r = await createImageBitmap(t),
                  o = n * c,
                  a = e * c,
                  i = Math.max(0, m - o),
                  s = Math.max(0, u - a),
                  l = Math.max(0, o - m),
                  d = Math.max(0, a - u),
                  p = Math.min(c - i, y - l),
                  h = Math.min(c - s, w - d);
                p > 0 && h > 0 && C.drawImage(r, i, s, p, h, l, d, p, h);
              }
            return await k.convertToBlob({ type: "image/png" });
          } catch (e) {
            throw (console.warn("Failed to build template area screenshot", e), e);
          }
        }
        async Gt(e, { At: n = !0 } = {}) {
          if (!e?.templates || "object" != typeof e.templates) return;
          (p("Import - Current templatesArray length:", this.F?.length || 0), this.nn || (this.nn = await this.Sn()));
          const t = Object.keys(this.nn.templates || {}),
            r = new Set(t.map((e) => parseInt(e.split(" ")[0], 10)).filter((e) => Number.isFinite(e))),
            o = () => {
              let e = r.size ? Math.max(...Array.from(r)) + 1 : 0;
              for (; r.has(e);) e++;
              return (r.add(e), e);
            },
            a = e.templates;
          for (const [t, i] of Object.entries(a)) {
            let a = parseInt(t.split(" ")[0] || "0", 10);
            !Number.isFinite(a) || r.has(a) ? (a = o()) : r.add(a);
            const s = t.split(" ")[1] || "",
              l = `${a} ${s || ""}`.trim();
            this.nn.templates[l] = {
              name: i.name || __nekoT("模板 {0}", [a]),
              coords: i.coords,
              createdAt: i.createdAt || new Date().toISOString(),
              pixelCount: i.pixelCount || 0,
              enabled: !1 !== i.enabled,
              disabledColors: i.disabledColors || [],
              enhancedColors: i.enhancedColors || [],
              wn: i.wn ?? this.wn ?? !1,
              kn: i.kn ?? this.kn ?? !1,
              tiles: i.tiles || {},
            };
            try {
              const e = this.nn.templates[l].name,
                t = this.nn.templates[l].coords?.split(", ").map(Number) || null,
                r = this.nn.templates[l].tiles,
                o = {};
              let i = 0;
              for (const [e, t] of Object.entries(r)) {
                const r = g(t),
                  a = new Blob([r], { type: "image/png" }),
                  s = await createImageBitmap(a);
                o[e] = s;
                try {
                  const e = document.createElement("canvas");
                  ((e.width = s.width), (e.height = s.height));
                  const n = e.getContext("2d");
                  ((n.imageSmoothingEnabled = !1), n.drawImage(s, 0, 0));
                  const t = n.getImageData(0, 0, e.width, e.height).data;
                  for (let n = 0; n < e.height; n++)
                    for (let r = 0; r < e.width; r++)
                      r % this.un === 1 && n % this.un === 1 && t[4 * (n * e.width + r) + 3] > 0 && i++;
                } catch (n) {
                  console.warn("Failed to count pixels for tile during import:", e, n);
                }
              }
              const d = new ue({ displayName: e, C: a, Ne: s, coords: t });
              ((d.Oe = o),
                (d.pixelCount = i),
                this.nn.templates[l].pixelCount || (this.nn.templates[l].pixelCount = i),
                Array.isArray(this.nn.templates[l].disabledColors) && d.Ve(this.nn.templates[l].disabledColors),
                Array.isArray(this.nn.templates[l].enhancedColors) && d.Xe(this.nn.templates[l].enhancedColors));
              const c = this.F.findIndex((e) => `${e.C} ${e.Ne}` === l);
              (p(`Import - Template "${e}" - sortID: ${d.C}, authorID: "${d.Ne}", newKey: "${l}"`),
                p(`Import - Existing template check - found at index: ${c}`),
                -1 !== c
                  ? ((this.F[c] = d), this.Nn(), p(`Import - Replaced existing template at index ${c}: ${l}`))
                  : (this.F.push(d), this.Nn(), p(`Import - Added new template: ${l}`)));
            } catch (e) {
              console.warn("Failed to create Template instance during import merge:", e);
            }
          }
          ((this.nn.lastModified = new Date().toISOString()),
            (this.nn.templateCount = Object.keys(this.nn.templates).length),
            (this.nn.totalPixels = this.F.reduce((e, n) => e + (n.pixelCount || 0), 0)),
            p("Import - After import - templatesArray length:", this.F.length),
            p("Import - After import - templatesJSON templates:", Object.keys(this.nn.templates)),
            await s(this, ce, me).call(this));
          try {
            const n = Object.entries(e.templates || {}),
              t = n.length;
            let r = __nekoT("已导入 {0} 个模板", [t]);
            if (t > 0) {
              const e = n[0][1];
              ((r += __nekoT("\n• 首个: {0}\n• 坐标: {1}\n• 像素: {2}", [e?.name || __nekoT("未命名"), e?.coords || "N/A", e?.pixelCount ?? "N/A"])),
                t > 1 && (r += __nekoT("\n• 其他: {0} 个", [t - 1])));
            }
            this.Y?.ze?.(r);
          } catch (e) {
            this.Y?.ze?.(__nekoT("模板已导入!"));
          }
        }
        Lt(e) {
          return this.nn?.templates?.[e]
            ? {
                whoami: "NekoMarble",
                scriptVersion: this.version,
                schemaVersion: this.cn,
                createdAt: new Date().toISOString(),
                lastModified: new Date().toISOString(),
                templateCount: 1,
                totalPixels: this.nn.templates[e]?.pixelCount || 0,
                templates: { [e]: this.nn.templates[e] },
              }
            : null;
        }
        Pt(e) {
          const n = this.Lt(e);
          if (!n) return;
          const t = (n.templates[e]?.name || "template").replace(/[\\/:*?"<>|]/g, "_"),
            r = new Blob([JSON.stringify(n, null, 2)], { type: "application/json" }),
            o = URL.createObjectURL(r),
            a = document.createElement("a");
          ((a.href = o),
            (a.download = `${t}.json`),
            document.body.appendChild(a),
            a.click(),
            document.body.removeChild(a),
            URL.revokeObjectURL(o));
        }
        jt() {
          return this.nn?.templates
            ? {
                whoami: "NekoMarble",
                scriptVersion: this.version,
                schemaVersion: this.cn,
                createdAt: this.nn.createdAt || new Date().toISOString(),
                lastModified: new Date().toISOString(),
                templateCount: Object.keys(this.nn.templates).length,
                totalPixels: this.F.reduce((e, n) => e + (n.pixelCount || 0), 0),
                templates: this.nn.templates,
              }
            : null;
        }
        Bt() {
          const e = this.jt();
          if (!e) return;
          const n = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }),
            t = URL.createObjectURL(n),
            r = document.createElement("a");
          ((r.href = t),
            (r.download = "NekoMarble-templates.json"),
            document.body.appendChild(r),
            r.click(),
            document.body.removeChild(r),
            URL.revokeObjectURL(t));
        }
      })(he, ge, ye));
  we.Nt(Ne());
  var ke = !1;
  function Ce(e) {
    try {
      GM_xmlhttpRequest({
        method: "GET",
        url: "https://backend.wplace.live/me",
        timeout: 15e3,
        onload: function (n) {
          try {
            if (2 !== Math.floor(n.status / 100))
              return void (ke || ((ke = !0), e.Te(__nekoT("您尚未登录!\n无法获取用户数据。"))));
            const t = JSON.parse(n.responseText);
            if (t && "2" !== String(t.status ?? "2")[0])
              return void (ke || ((ke = !0), e.Te(__nekoT("您尚未登录!\n无法获取用户数据。"))));
            ((ke = !0), Se.applyMe(e, t && t.data && t.data.charges ? t.data : t));
          } catch (e) {}
        },
        onerror: function () {},
      });
    } catch (e) {}
  }
  /** 只在显示状态真正变化时写 DOM；充能倒计时每秒调用一次，避免无谓样式失效。 */
  function nmApplyShowFullCharge() {
    try {
      const e = JSON.parse(localStorage.getItem("nmShowFullCharge") ?? "true"),
        n = document.getElementById("nm-w"),
        d = e ? "" : "none";
      n && n.style.display !== d && (n.style.display = d);
    } catch (e) {}
  }
  var Se = new (class {
    constructor(e) {
      ((this.Jt = e), (this.Rt = !1), (this.Vt = []), (this.Ht = []), (this.Ut = null));
    }
    Wt(e) {
      window.addEventListener("message", async (n) => {
        // 只接受同源消息，避免任意同页 frame 伪造 me/tiles 数据或触发昂贵解码。
        if (n.origin !== location.origin) return;
        const t = n.data,
          r = t.jsonData;
        if ("neko-marble-canvas-change" === t.source)
          return (p("[Canvas Change] Detected pixel placement request:", t.method, t.endpoint), void D());
        if (!t || "neko-marble" !== t.source) return;
        if (!t.endpoint) return;
        const o = t.endpoint
          ?.split("?")[0]
          .split("/")
          .filter((e) => e && isNaN(Number(e)))
          .filter((e) => e && !e.includes("."))
          .pop();
        switch ((p(`Neko Marble: Received message about "${o}"`), o)) {
          case "me":
            if (r.status && "2" != r.status?.toString()[0]) return void e.Te(__nekoT("您尚未登录!\n无法获取用户数据。"));
            this.applyMe(e, r);
            break;
          case "pixel":
            const o = t.endpoint
                .split("?")[0]
                .split("/")
                .filter((e) => e && !isNaN(Number(e))),
              a = new URLSearchParams(t.endpoint.split("?")[1]),
              i = [a.get("x"), a.get("y")];
            // 旧校验 !i.length 恒为假，null 坐标会算出 NaN 并白跑全页扫描。
            if (
              !o.length ||
              null == i[0] ||
              null == i[1] ||
              "" === i[0] ||
              "" === i[1] ||
              isNaN(Number(i[0])) ||
              isNaN(Number(i[1]))
            )
              return void e.Te(__nekoT("坐标格式错误!\n您是否先点击了画布?"));
            this.Vt = [...o, ...i];
            const s = c(o, i),
              nmCoordText = `${s[0]}, ${s[1]}`;
            for (const nmSpan of document.querySelectorAll("span")) {
              const nmTxt = nmSpan.textContent;
              if (!nmTxt || !nmTxt.includes(nmCoordText)) continue;
              // 命中后立即停止全页扫描；坐标角标是固定节点，直接复用。
              const nmLabel = __nekoT("(瓦片 X: {0}, 瓦片 Y: {1}, 像素 X: {2}, 像素 Y: {3})", [
                o[0],
                o[1],
                i[0],
                i[1],
              ]);
              let nmBadge = document.getElementById("nm-y");
              nmBadge
                ? nmBadge.textContent !== nmLabel && (nmBadge.textContent = nmLabel)
                : ((nmBadge = document.createElement("span")),
                  (nmBadge.id = "nm-y"),
                  nmBadge.setAttribute("data-neko-marble", "1"),
                  (nmBadge.textContent = nmLabel),
                  (nmBadge.style =
                    "position: fixed; right: 12px; bottom: 12px; z-index: 2147483646; font-size: small; color: var(--neko-text-muted); background: var(--neko-bg); border: 1px solid var(--neko-border); backdrop-filter: blur(8px); padding: 4px 10px; border-radius: 9px; pointer-events: none;"),
                  document.body.appendChild(nmBadge));
              break;
            }
            break;
          case "tiles":
            let m = t.endpoint.split("/");
            m = [parseInt(m[m.length - 2]), parseInt(m[m.length - 1].replace(".png", ""))];
            try {
              const e = (t.endpoint || "").split("?")[0].split("/"),
                n = e.lastIndexOf("tiles");
              if (n > 0) {
                const t = e.slice(0, n + 1).join("/");
                this.Ut = t;
              }
            } catch (e) {}
            const h = t.blobID,
              g = t.blobData;
            let b;
            try {
              b = await this.Jt.D(g, m, !0 === t.nmNative);
            } catch (e) {
              (console.error("[Tiles] Template draw failed, returning original tile:", e), (b = g));
            }
            window.postMessage({ source: "neko-marble", blobID: h, blobData: b, blink: t.blink }, location.origin);
            break;
          case "robots":
            this.Rt = "false" == r.userscript?.toString().toLowerCase();
        }
      });
    }
    /**
     * 统一应用 /me 用户数据（HTTP 轮询与 message 通道共用）。
     * 旧实现两份逻辑漂移，message 分支在缺少 name 时会显示字面 "undefined"。
     */
    applyMe(e, n) {
      const t = Math.ceil(Math.pow(Math.floor(n.level) * Math.pow(30, 0.65), 1 / 0.65) - n.pixelsPainted);
      ((n.id || 0 === n.id) &&
        p(
          u(
            n.id,
            "!#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~"
          )
        ),
        (this.Jt.dn = n.id),
        (this.Yt = {
          charges: n.charges || 0,
          maxCharges: n.maxCharges || 1,
          nextChargeTime: n.nextChargeTime || null,
          cooldownMs: n.cooldownMs || null,
          canPaint: n.canPaint || !1,
          qt: null,
        }),
        p("Neko Marble: Paint Data:", this.Yt),
        this.Yt.nextChargeTime &&
          (this.Yt.qt = Math.max(0, new Date(this.Yt.nextChargeTime).getTime() - Date.now())),
        e.pe("nm-p", __nekoT("<b>用户名:</b> {0}", [d(n.name ?? "")])),
        this.applyMeVisibility("nmShowUsername", "nm-S"),
        e.pe("nm-9", __nekoT("<b>水滴:</b> {0}", [fmtNum(n.droplets ?? 0)])),
        this.applyMeVisibility("nmShowDroplets", "nm-K"),
        e.pe("nm-4", __nekoT("升级还需 <b>{0}</b> 像素", [fmtNum(t || 0)])),
        this.applyMeVisibility("nmShowNextLevel", "nm-C"),
        this.Xt(e, n));
    }
    applyMeVisibility(e, n) {
      try {
        const t = readJSONBool(e, !0),
          r = document.getElementById(n),
          o = t ? "" : "none";
        r && r.style.display !== o && (r.style.display = o);
      } catch (e) {}
    }
    Xt(e, n) {
      if (n.charges) {
        const t = n.charges,
          r = t.count || 0,
          o = t.max || 1,
          a = t.cooldownMs || 3e4,
          i = (o - r) * a;
        ((window.nekoChargeData = { Kt: r, max: o, cooldownMs: a, Zt: i, startTime: Date.now() }),
          this.Qt(e),
          window.nekoChargeInterval && clearInterval(window.nekoChargeInterval),
          (window.nekoChargeInterval = setInterval(() => {
            this.Qt(e);
          }, 1e3)));
      } else {
        e.pe("nm-2", __nekoT("充能状态: <b style=\"color: var(--neko-md-on-surface-variant);\">N/A</b>"));
        nmApplyShowFullCharge();
      }
    }
    Qt(e) {
      if (!window.nekoChargeData) return;
      const n = window.nekoChargeData,
        t = Date.now() - n.startTime,
        r = Math.max(0, n.Zt - t);
      if (n.Kt >= n.max || r <= 0) {
        e.pe("nm-2", __nekoT("充能状态: <b style=\"color: #10b981;\">已满</b>"));
        nmApplyShowFullCharge();
        return void (
          window.nekoChargeInterval && (clearInterval(window.nekoChargeInterval), (window.nekoChargeInterval = null))
        );
      }
      const o = Math.ceil(r / 1e3),
        a = Math.floor(o / 3600),
        i = Math.floor((o % 3600) / 60),
        s = o % 60;
      let l = "";
      l = a > 0 ? `${a}h ${i}m ${s}s` : i > 0 ? `${i}m ${s}s` : `${s}s`;
      const d = Math.floor(t / n.cooldownMs),
        c = Math.min(n.Kt + d, n.max),
        m = `${Math.floor(c)}/${n.max}`;
      e.pe(
        "nm-2",
        __nekoT("充能状态: <b style=\"color: #f59e0b;\">{0}</b> <span style=\"color: var(--neko-md-on-surface-variant); font-size: 0.9em;\">({1})</span>", [l, m])
      );
      nmApplyShowFullCharge();
    }
  })(we);
  async function Ee(e, n, t) {
    const r = 9e5,
      o = Math.ceil(n.length / r);
    if ("tm" === e) {
      if ("undefined" != typeof GM && GM.setValue) {
        let nmPrevCount = 0;
        try {
          ((nmPrevCount = (await GM.getValue("nmTemplates_chunkCount", 0)) || 0), await GM.deleteValue("nmTemplates"));
        } catch (e) {}
        for (let i = 0; i < Math.max(nmPrevCount, o); i++)
          try {
            await GM.deleteValue(`nmTemplates_part_${i}`);
          } catch (e) {}
        for (let e = 0; e < o; e++) await GM.setValue(`nmTemplates_part_${e}`, n.slice(e * r, (e + 1) * r));
        await GM.setValue("nmTemplates_chunkCount", o);
        await GM.setValue("nmTemplates_timestamp", t);
      }
    } else if ("ls" === e) {
      let nmPrevCount = 0;
      try {
        ((nmPrevCount = parseInt(localStorage.getItem("nmTemplates_chunkCount") || "0", 10) || 0),
          localStorage.removeItem("nmTemplates"));
      } catch (e) {}
      for (let i = 0; i < Math.max(nmPrevCount, o); i++)
        try {
          localStorage.removeItem(`nmTemplates_part_${i}`);
        } catch (e) {}
      for (let e = 0; e < o; e++) localStorage.setItem(`nmTemplates_part_${e}`, n.slice(e * r, (e + 1) * r));
      localStorage.setItem("nmTemplates_chunkCount", String(o));
      localStorage.setItem("nmTemplates_timestamp", t.toString());
    }
  }
  function Te(e = !0) {
    e ? ye.Ce("#nm--", "#nm--") : ye.Ce("#nm--", "#nm-V");
  }
  if (
    (ye.K(Se),
    we.$n(),
    we.Kn(
      (function () {
        try {
          let e = null;
          if ("undefined" != typeof GM_getValue) {
            const n = GM_getValue("nmSmartDetectionEnabled", null);
            null !== n && (e = JSON.parse(n));
          }
          if (null === e) {
            const n = localStorage.getItem("nmSmartDetectionEnabled");
            null !== n && (e = JSON.parse(n));
          }
          if (null !== e) return (p("Smart detection setting loaded:", e), e);
        } catch (e) {
          console.warn("Failed to load smart detection setting:", e);
        }
        return (p("Using default smart detection setting: true"), !0);
      })()
    ),
    (async function () {
      try {
        p("Starting storage migration and validation...");
        let e = null,
          n = null,
          t = 0,
          r = 0,
          o = !1,
          a = !1;
        try {
          if ("undefined" != typeof GM && GM.getValue) {
            const n = await GM.getValue("nmTemplates_chunkCount", 0);
            if (n > 0) {
              p(`Loading ${n} TM chunks...`);
              // 分块并行读取 + join，避免串行 await 与 O(n²) 字符串拼接。
              const nmChunks = await Promise.all(
                  Array.from({ length: n }, (e, i) => GM.getValue(`nmTemplates_part_${i}`, ""))
                ),
                nmJoined = nmChunks.join("");
              let r = 0;
              for (let e = 0; e < n; e++) nmChunks[e] || (r++, console.warn(`⚠️ Missing TM chunk ${e}/${n}`));
              r > 0
                ? (console.error(`❌ TM data corruption: ${r}/${n} chunks missing`), (e = null))
                : ((e = nmJoined), (o = !0), p(`TM chunked data loaded: ${nmJoined.length} chars`));
            } else
              ((e = await GM.getValue("nmTemplates", null)), p(`TM single data loaded: ${e ? e.length : 0} chars`));
            t = await GM.getValue("nmTemplates_timestamp", 0);
          } else if ("undefined" != typeof GM_getValue) {
            const n = GM_getValue("nmTemplates_chunkCount", 0);
            if (n > 0) {
              p(`Loading ${n} TM legacy chunks...`);
              const nmChunks = Array.from({ length: n }, (e, i) => GM_getValue(`nmTemplates_part_${i}`, "")),
                nmJoined = nmChunks.join("");
              let r = 0;
              for (let e = 0; e < n; e++) nmChunks[e] || (r++, console.warn(`⚠️ Missing TM legacy chunk ${e}/${n}`));
              r > 0
                ? (console.error(`❌ TM legacy data corruption: ${r}/${n} chunks missing`), (e = null))
                : ((e = nmJoined), (o = !0), p(`TM legacy chunked data loaded: ${nmJoined.length} chars`));
            } else
              ((e = GM_getValue("nmTemplates", null)), p(`TM legacy single data loaded: ${e ? e.length : 0} chars`));
            t = GM_getValue("nmTemplates_timestamp", 0);
          }
        } catch (n) {
          (console.error("❌ TM check failed:", n), (e = null));
        }
        try {
          const e = parseInt(localStorage.getItem("nmTemplates_chunkCount") || "0");
          if (e > 0) {
            p(`Loading ${e} LS chunks...`);
            const nmChunks = Array.from({ length: e }, (e, i) => localStorage.getItem(`nmTemplates_part_${i}`) || ""),
              nmJoined = nmChunks.join("");
            let r = 0;
            for (let n = 0; n < e; n++) nmChunks[n] || (r++, console.warn(`⚠️ Missing LS chunk ${n}/${e}`));
            r > 0
              ? (console.error(`❌ LS data corruption: ${r}/${e} chunks missing`), (n = null))
              : ((n = nmJoined), (a = !0), p(`LS chunked data loaded: ${nmJoined.length} chars`));
          } else ((n = localStorage.getItem("nmTemplates")), p(`LS single data loaded: ${n ? n.length : 0} chars`));
          r = parseInt(localStorage.getItem("nmTemplates_timestamp") || "0");
        } catch (e) {
          (console.error("❌ LS check failed:", e), (n = null));
        }
        let i = !1,
          s = !1;
        if (e)
          try {
            const n = JSON.parse(e);
            n && "object" == typeof n && n.templates
              ? ((i = !0), p(`TM data is valid JSON with ${Object.keys(n.templates).length} templates`))
              : console.warn("⚠️ TM data is not a valid template structure");
          } catch (n) {
            (console.error("❌ TM data is not valid JSON:", n), (e = null));
          }
        if (n)
          try {
            const e = JSON.parse(n);
            e && "object" == typeof e && e.templates
              ? ((s = !0), p(`LS data is valid JSON with ${Object.keys(e.templates).length} templates`))
              : console.warn("⚠️ LS data is not a valid template structure");
          } catch (e) {
            (console.error("❌ LS data is not valid JSON:", e), (n = null));
          }
        if (
          (!i &&
            e &&
            (console.warn("⚠️ TM 模板数据结构异常：已保留原始数据，本轮以空模板启动（未自动删除）"), (e = null), (t = 0)),
          !s &&
            n &&
            (console.warn("⚠️ LS 模板数据结构异常：已保留原始数据，本轮以空模板启动（未自动删除）"), (n = null), (r = 0)),
          i && s && t !== r)
        )
          if ((p(`Data sync: TM(${new Date(t).toLocaleString()}) vs LS(${new Date(r).toLocaleString()})`), t > r)) {
            p("Syncing TM → LS...");
            try {
              if (e.length > 9e5) await Ee("ls", e, t);
              else {
                (localStorage.setItem("nmTemplates", e), localStorage.setItem("nmTemplates_timestamp", t.toString()));
                const n = parseInt(localStorage.getItem("nmTemplates_chunkCount") || "0");
                for (let e = 0; e < n; e++) localStorage.removeItem(`nmTemplates_part_${e}`);
                localStorage.removeItem("nmTemplates_chunkCount");
              }
              p("LS updated from TM");
            } catch (e) {
              console.error("❌ Failed to sync TM → LS:", e);
            }
          } else if (r > t) {
            p("Syncing LS → TM...");
            try {
              if ("undefined" != typeof GM && GM.setValue)
                if (n.length > 9e5) await Ee("tm", n, r);
                else {
                  (await GM.setValue("nmTemplates", n), await GM.setValue("nmTemplates_timestamp", r));
                  const e = await GM.getValue("nmTemplates_chunkCount", 0);
                  for (let n = 0; n < e; n++)
                    try {
                      await GM.deleteValue(`nmTemplates_part_${n}`);
                    } catch (e) {}
                  try {
                    await GM.deleteValue("nmTemplates_chunkCount");
                  } catch (e) {}
                }
              else
                "undefined" != typeof GM_setValue &&
                  (GM_setValue("nmTemplates", n), GM_setValue("nmTemplates_timestamp", r));
              p("TM updated from LS");
            } catch (e) {
              console.error("❌ Failed to sync LS → TM:", e);
            }
          }
        p("Storage migration completed");
      } catch (e) {
        console.error("❌ Storage migration failed:", e);
      }
    })()
      .then(() =>
        (async function () {
          let e = {},
            n = "none";
          p("Loading templates from storage...");
          try {
            if ("undefined" != typeof GM && GM.getValue) {
              const t = await GM.getValue("nmTemplates_chunkCount", 0);
              let r;
              if (t > 0) {
                p(`Loading ${t} TM chunks...`);
                const nmChunks = await Promise.all(
                    Array.from({ length: t }, (e, i) => GM.getValue(`nmTemplates_part_${i}`, ""))
                  ),
                  nmJoined = nmChunks.join("");
                let n = 0;
                for (let r = 0; r < t; r++) nmChunks[r] || (n++, console.error(`❌ Missing TM chunk ${r}/${t}`));
                if (n > 0) throw new Error(`TM data corrupted: ${n}/${t} chunks missing`);
                ((r = nmJoined), p(`TM chunked data loaded: ${r.length} chars`));
              } else ((r = await GM.getValue("nmTemplates", "{}")), p(`TM single data loaded: ${r.length} chars`));
              if (r && "{}" !== r && "" !== r)
                try {
                  if (((e = JSON.parse(r)), !e || "object" != typeof e)) throw new Error("Invalid template structure");
                  (e.templates || (e.templates = {}),
                    (n = "TamperMonkey (async)"),
                    p(`TM templates loaded: ${Object.keys(e.templates || {}).length} templates`));
                } catch (e) {
                  throw (console.error("❌ TM JSON parse failed:", e), e);
                }
              else ((e = {}), (n = "TamperMonkey (empty)"));
            } else if ("undefined" != typeof GM_getValue) {
              const t = GM_getValue("nmTemplates_chunkCount", 0);
              let r;
              if (t > 0) {
                p(`Loading ${t} TM legacy chunks...`);
                const nmChunks = Array.from({ length: t }, (e, i) => GM_getValue(`nmTemplates_part_${i}`, "")),
                  nmJoined = nmChunks.join("");
                let n = 0;
                for (let r = 0; r < t; r++) nmChunks[r] || (n++, console.error(`❌ Missing TM legacy chunk ${r}/${t}`));
                if (n > 0) throw new Error(`TM legacy data corrupted: ${n}/${t} chunks missing`);
                ((r = nmJoined), p(`TM legacy chunked data loaded: ${r.length} chars`));
              } else ((r = GM_getValue("nmTemplates", "{}")), p(`TM legacy single data loaded: ${r.length} chars`));
              if (r && "{}" !== r && "" !== r)
                try {
                  if (((e = JSON.parse(r)), !e || "object" != typeof e)) throw new Error("Invalid template structure");
                  (e.templates || (e.templates = {}),
                    (n = "TamperMonkey (legacy)"),
                    p(`TM legacy templates loaded: ${Object.keys(e.templates || {}).length} templates`));
                } catch (e) {
                  throw (console.error("❌ TM legacy JSON parse failed:", e), e);
                }
              else ((e = {}), (n = "TamperMonkey (legacy, empty)"));
            }
          } catch (t) {
            console.error("❌ TamperMonkey storage load failed:", t);
            try {
              p("Falling back to localStorage...");
              const t = parseInt(localStorage.getItem("nmTemplates_chunkCount") || "0");
              let r;
              if (t > 0) {
                p(`Loading ${t} LS chunks...`);
                const nmChunks = Array.from(
                    { length: t },
                    (e, i) => localStorage.getItem(`nmTemplates_part_${i}`) || ""
                  ),
                  nmJoined = nmChunks.join("");
                let n = 0;
                for (let r = 0; r < t; r++) nmChunks[r] || (n++, console.error(`❌ Missing LS chunk ${r}/${t}`));
                if (n > 0) throw new Error(`LS data corrupted: ${n}/${t} chunks missing`);
                ((r = nmJoined), p(`LS chunked data loaded: ${r.length} chars`));
              } else ((r = localStorage.getItem("nmTemplates") || "{}"), p(`LS single data loaded: ${r.length} chars`));
              if (r && "{}" !== r && "" !== r)
                try {
                  if (((e = JSON.parse(r)), !e || "object" != typeof e)) throw new Error("Invalid template structure");
                  (e.templates || (e.templates = {}),
                    (n = "localStorage (fallback)"),
                    p(`LS templates loaded: ${Object.keys(e.templates || {}).length} templates`));
                } catch (e) {
                  throw (console.error("❌ LS JSON parse failed:", e), e);
                }
              else ((e = {}), (n = "localStorage (empty)"));
            } catch (t) {
              (console.error("❌ All storage methods failed:", t), p("Attempting emergency data recovery..."));
              // 不再自动删除损坏的分块数据：保留现场，便于导出备份/手动恢复。
              (console.error(
                "❌ 模板存储损坏：已保留原始数据（未自动删除）。可在设置中清除存储，或导入备份。"
              ),
                (e = {}),
                (n = "corrupt storage (data kept)"));
              setTimeout(() => {
                try {
                  ye.Te(
                    __nekoT("模板数据损坏，已保留原始数据。可在设置中清除存储，或导入备份后重试。")
                  );
                } catch (e) {}
              }, 3e3);
            }
          }
          const t = Object.keys(e?.templates || {}).length;
          if (0 === t && "empty (all failed)" !== n) {
            console.warn("⚠️ No templates found but storage source was available");
            try {
              let t = {};
              if (n.includes("TamperMonkey")) {
                const e = localStorage.getItem("nmTemplates");
                e && (t = JSON.parse(e));
              } else {
                let e = null;
                ("undefined" != typeof GM_getValue && (e = GM_getValue("nmTemplates", null)), e && (t = JSON.parse(e)));
              }
              Object.keys(t?.templates || {}).length > 0 &&
                ((e = t), we.nt().catch((e) => console.warn("Template color filter update failed:", e)));
            } catch (e) {
              console.error("Recovery failed:", e);
            }
          }
          try {
            (we.Hn(e),
              p(`Templates imported successfully from ${n}`),
              p(
                0 === t
                  ? "ℹ️ No templates loaded - start by creating a new template"
                  : `Loaded ${t} templates from ${n}`
              ),
              setTimeout(() => {
                (un(), gn(!0, !0), p("Color Menu initialized after template load"));
              }, 500));
          } catch (e) {
            console.error("Template import failed:", e);
            try {
              p("Attempting template recovery...");
              const e = {
                whoami: "NekoMarble",
                scriptVersion: "0.89.6",
                schemaVersion: "2.1.0",
                templates: {},
                lastModified: new Date().toISOString(),
                templateCount: 0,
                totalPixels: 0,
              };
              (we.Hn(e), p("Template recovery successful - fresh start"));
            } catch (e) {
              throw (console.error("❌ Template recovery failed:", e), e);
            }
          }
        })()
      )
      .catch((e) => console.error("Template loading failed:", e)),
    (function () {
      let e = !1;
      ye.ne({ id: "nm--", style: "top: 10px; right: 75px;" })
        .ne({ id: "nm-z" })
        .ne({ id: "nm-V" })
        .Z()
        .ne({ id: "nm-v" })
        .ae(
          {
            alt: __nekoT("Neko Marble 图标 - 点击最小化/最大化"),
            draggable: false,
            src: "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMTAwMCAxMDAwIj4KICA8ZGVmcz4KICAgIDxzdHlsZT4KICAgICAgLmNscy0xe2ZpbGw6IzAwMDAwMH0KICAgICAgLmNscy0ye2ZpbGw6I2ZmZmZmZn0KICAgICAgLmNscy0ze2ZpbGw6bm9uZTtzdHJva2U6I2ZmZmZmZjtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLW1pdGVybGltaXQ6MTB9CiAgICA8L3N0eWxlPgogIDwvZGVmcz4KICA8dGl0bGU+QXJ0Ym9hcmQgMTwvdGl0bGU+CiAgPGcgaWQ9IkxheWVyXzEiIGRhdGEtbmFtZT0iTGF5ZXIgMSI+CiAgICA8ZyBpZD0i5aSn6YOoIj4KICAgICAgPGcgaWQ9Iui6q+S9kyI+CiAgICAgICAgPGNpcmNsZSBjeD0iNDMxLjI5MiIgY3k9Ijc1MS40ODkiIHI9IjUyMC43NzYiIGNsYXNzPSJjbHMtMSIvPgogICAgICAgIDxwYXRoIGQ9Ik00MTYuODg2IDIzMC45MDggQzQxNi44ODYgMjMwLjkwOCAzMTguNTM2IDIzMi41MDcgMjkzLjcwNSAyMDguNDcyIEMyNjguODc0IDE4NC40MzggMTMyLjkgNS43NDUgMTMyLjkgNS43NDUgQzEzMi45IDUuNzQ1IDgyLjcyOSAtNzMuNTA0IDQ0LjYzMyAzNTYuNjk0IEM0NC4xMTUgMzYzLjU1IDM5Ljc3MSA0MDkuODE5IDI3Ljk3NiA0MjIuMDAzIEMzOS45MSA0MTAuMTExIDE2Ny40NDMgMjQ3LjQyMyA0MTYuODg2IDIzMC45MDggWiIgY2xhc3M9ImNscy0xIi8+CiAgICAgICAgPHBhdGggZD0iTTYwNS4xNDYgMjYwLjQzOSBDNzA5Ljg5MiAzMDkuMTA0IDcxNS4xMjYgMjcyLjk3OCA5NjguMzUyIDE2Ni42ODQgQzk2OC4zNTIgMTY2LjY4NCAxMDY0LjA3MyAxMDQuNjY2IDkyMi41NzQgNTQ5LjQ5NCBDOTIxLjI3MyA1NTQuNDQxIDkyMi43MzIgNTc4Ljc0MSA5MjIuNzMyIDU3OC43NDEgWiIgY2xhc3M9ImNscy0xIi8+CiAgICAgIDwvZz4KICAgICAgPGcgaWQ9IuiAs+W7kyI+CiAgICAgICAgPHBhdGggZD0iTTEyOC4yNTUgOTIuMTk0IEMxNjIuNjA1IDgxLjkzMiAyODMuMDE3IDIyNi43MDQgMjM1LjIzMSAyNTQuNzA0IEMxODcuNDE3IDI4Mi43MiA5My43MTMgMzI0LjQ4NiA5NC4xMjggMjk2Ljk0NCBDOTQuNTQ0IDI2OS40MDEgMTAxLjE5MyAxMDIuMDEgMTI4LjI1NSA5Mi4xOTQgWiIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBhdGggZD0iTTk1MC4wOTQgMjI3LjU3NiBDOTc4LjU5MiAyNDkuMzI3IDkzMi4yODggNDMxLjg0OCA4ODEuNTQzIDQwOS42NTggQzgzMC43NjggMzg3LjQ1NSA3NDEuODg4IDMzNi4yMTcgNzY0LjQxMSAzMjAuMzU5IEM3ODYuOTM0IDMwNC41MDEgOTI2LjI0MyAyMTEuNDU3IDk1MC4wOTQgMjI3LjU3NiBaIiBjbGFzcz0iY2xzLTIiLz4KICAgICAgPC9nPgogICAgPC9nPgogICAgPGcgaWQ9IuS6lOWumCI+CiAgICAgIDxnIGlkPSLnnLwiPgogICAgICAgIDxwYXRoIGQ9Ik0yOTIuMTQ5IDM4Ny4zMiBDMjk2LjczMiAzNzAuMjE1IDMxNC4zMTQgMzYwLjA2NCAzMzEuNDIgMzY0LjY0NyBDMzQ4LjUyNSAzNjkuMjMxIDM1OC42NzYgMzg2LjgxMyAzNTQuMDkzIDQwMy45MTggQzM0OS41MDkgNDIxLjAyNCAzMzEuOTI3IDQzMS4xNzUgMzE0LjgyMiA0MjYuNTkyIEMyOTcuNzE2IDQyMi4wMDggMjg3LjU2NSA0MDQuNDI2IDI5Mi4xNDkgMzg3LjMyIFoiIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwb2x5Z29uIHBvaW50cz0iMjkyLjE0OSwzODcuMzIgMzU0LjA5Myw0MDMuOTE4IDMxNy4zOSw1NDAuODk2IDI1NS40NDUsNTI0LjI5OCIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBhdGggZD0iTTI1NS40NDUgNTI0LjI5OCBDMjYwLjAyOSA1MDcuMTkzIDI3Ny42MTEgNDk3LjA0MiAyOTQuNzE3IDUwMS42MjUgQzMxMS44MjIgNTA2LjIwOCAzMjEuOTczIDUyMy43OTEgMzE3LjM5IDU0MC44OTYgQzMxMi44MDYgNTU4LjAwMiAyOTUuMjI0IDU2OC4xNTMgMjc4LjExOSA1NjMuNTY5IEMyNjEuMDEzIDU1OC45ODYgMjUwLjg2MiA1NDEuNDA0IDI1NS40NDUgNTI0LjI5OCBaIiBjbGFzcz0iY2xzLTIiLz4KICAgICAgICA8cGF0aCBkPSJNNjI5LjU1MSA0NTUuODA5IEM2NDAuMzY0IDQxNS40NTMgNzAxLjU3MyA0MzEuMTkxIDY5MS42ODcgNDcxLjY1OCBDNjgxLjUzNCA1MTMuMjE1IDYxOC41MTIgNDk3LjAwOCA2MjkuNTUxIDQ1NS44MDkgWiIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBvbHlnb24gcG9pbnRzPSI2MjkuNTUxLDQ1NS44MDkgNjkxLjQ5NSw0NzIuNDA3IDY1NC43OTIsNjA5LjM4NSA1OTIuODQ4LDU5Mi43ODciIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwYXRoIGQ9Ik01OTIuODQ4IDU5Mi43ODcgQzYwMy42NjEgNTUyLjQzMSA2NjQuODcgNTY4LjE2OCA2NTQuOTg0IDYwOC42MzYgQzY0NC44MzEgNjUwLjE5MyA1ODEuODA5IDYzMy45ODUgNTkyLjg0OCA1OTIuNzg3IFoiIGNsYXNzPSJjbHMtMiIvPgogICAgICA8L2c+CiAgICAgIDxnPgogICAgICAgIDxjaXJjbGUgY3g9IjQ3NC4xMDEiIGN5PSI3NDIuNTk5IiByPSIzLjk0NSIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPGNpcmNsZSBjeD0iMzc4LjkiIGN5PSI3MTcuNyIgcj0iMy45NDUiIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwb2x5bGluZSBpZD0i5Zi0IiBwb2ludHM9IjM3OC45LDcxNy43MDIgNDQwLjY5OCw2ODUuODkyIDQ3NC4xMDEsNzQyLjU5OSIgY2xhc3M9ImNscy0zIi8+CiAgICAgIDwvZz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo=",
            style: "cursor: pointer; width: 42px; height: 42px; user-select: none; -webkit-user-drag: none;",
          },
          (n, t) => {
            t.addEventListener("click", () => {
              e = !e;
              const r = document.querySelector("#nm--"),
                o = document.querySelector("#nm-z"),
                a = document.querySelector("#nm-V"),
                i = document.querySelector("#nm-A"),
                s = document.querySelector("#nm-H"),
                l = document.querySelector("#nm-I"),
                d = document.querySelector("#nm-J"),
                c = document.querySelector("#nm-l"),
                m = document.querySelectorAll("#nm-A input"),
                p = document.getElementById("nm-i");
              if (
                (e ||
                  ((r.style.width = ""),
                  (r.style.height = ""),
                  (r.style.maxWidth = ""),
                  (r.style.minWidth = ""),
                  (r.style.padding = "10px")),
                [
                  "#nm-- h1",
                  "#nm-s",
                  "#nm-- #nm-T",
                  "#nm-m > *:not(#nm-A)",
                  "div:has(> #nm-j)",
                  "#nm-5",
                  `#${n.W}`,
                ].forEach((n) => {
                  document.querySelectorAll(n).forEach((n) => {
                    n.style.display = e ? "none" : "";
                  });
                }),
                e)
              ) {
                if (
                  (i && (i.style.display = "none"),
                  s && (s.style.display = "none"),
                  l && (l.style.display = "none"),
                  d && (d.style.display = "none"),
                  c && (c.style.display = "none"),
                  p)
                ) {
                  (p.nmHome || ((p.nmHome = p.parentElement), (p.nmNext = p.nextSibling)),
                    (document.querySelector("#nm-- .nm-hdr") || document.querySelector("#nm--")).appendChild(p),
                    p.dataset.eo || (p.dataset.eo = p.innerHTML));
                  const e = p.querySelector("svg");
                  (e && (p.innerHTML = e.outerHTML),
                    (p.style.width = "56px"),
                    (p.style.height = "38px"),
                    (p.style.padding = "0"),
                    (p.style.gap = "0"),
                    (p.style.fontSize = "0"),
                    (p.style.overflow = "hidden"),
                    (p.style.borderRadius = "8px"),
                    (p.style.animation = "none"),
                    (p.style.gridColumn = "auto"),
                    (p.style.margin = "2px auto 0"),
                    (p.style.display = "flex"),
                    (p.style.alignItems = "center"),
                    (p.style.justifyContent = "center"),
                    (p.style.alignSelf = "center"),
                    (p.style.position = "absolute"),
                    (p.style.left = "50%"),
                    (p.style.transform = "translateX(-50%)"),
                    (p.style.zIndex = "1000"));
                  const n = p.querySelector("svg");
                  n &&
                    ((n.style.width = "18px"),
                    (n.style.height = "18px"),
                    (n.style.display = "block"),
                    (n.style.margin = "0 auto"));
                }
                (m.forEach((e) => {
                  e.style.display = "none";
                }),
                  (r.style.width = "72px"),
                  (r.style.height = "76px"),
                  (r.style.maxWidth = "72px"),
                  (r.style.minWidth = "72px"),
                  (r.style.padding = "6px"),
                  (t.style.margin = "0.3rem 0 0 0"),
                  (o.style.textAlign = "center"),
                  (o.style.margin = "0"),
                  (o.style.marginBottom = "0"),
                  a && ((a.style.display = ""), (a.style.marginBottom = "0.1em")));
              } else {
                if (
                  (i &&
                    ((i.style.display = ""),
                    (i.style.flexDirection = ""),
                    (i.style.justifyContent = ""),
                    (i.style.alignItems = ""),
                    (i.style.gap = ""),
                    (i.style.textAlign = ""),
                    (i.style.margin = "")),
                  s && (s.style.display = ""),
                  l && ((l.style.display = ""), (l.style.marginTop = "")),
                  d && ((d.style.display = ""), (d.style.marginTop = "")),
                  c && ((c.style.display = ""), (c.style.marginTop = "")),
                  p)
                ) {
                  (p.dataset.eo && (p.innerHTML = p.dataset.eo),
                    (p.style.width = ""),
                    (p.style.height = ""),
                    (p.style.padding = ""),
                    (p.style.gap = ""),
                    (p.style.fontSize = ""),
                    (p.style.overflow = ""),
                    (p.style.borderRadius = ""),
                    (p.style.animation = ""),
                    (p.style.transform = ""),
                    (p.style.gridColumn = ""),
                    (p.style.margin = ""),
                    (p.style.display = ""),
                    (p.style.alignItems = ""),
                    (p.style.justifyContent = ""),
                    (p.style.position = ""),
                    (p.style.left = ""),
                    (p.style.top = ""),
                    (p.style.zIndex = ""),
                    p.nmHome && (p.nmHome.insertBefore(p, p.nmNext || null), (p.nmHome = null), (p.nmNext = null)));
                  const e = p.parentElement;
                  e &&
                    ((e.style.display = ""),
                    (e.style.justifyContent = ""),
                    (e.style.alignItems = ""),
                    (e.style.gap = ""),
                    (e.style.position = ""),
                    (e.style.height = ""),
                    (e.style.gridTemplateColumns = ""));
                }
                (m.forEach((e) => {
                  e.style.display = "";
                }),
                  (t.style.margin = ""),
                  (r.style.padding = "10px"),
                  (o.style.textAlign = ""),
                  (o.style.margin = ""),
                  (o.style.marginBottom = ""),
                  a && (a.style.marginBottom = ""),
                  (r.style.maxWidth = ""),
                  (r.style.minWidth = ""),
                  applyOverlayVisibility());
              }
              (Xe(),
                (t.alt = e
                  ? "Neko Marble Icon - Minimized (Click to maximize)"
                  : "Neko Marble Icon - Maximized (Click to minimize)"));
            });
          }
        )
        .Z()
        .re(1, { textContent: "Neko Marble" })
        .Z()
        .Z()
        .ne({
          id: "nm-T",
          style: (() => {
            try {
              return JSON.parse(localStorage.getItem("nmShowInformationHeader") ?? "true") ? "" : "display: none;";
            } catch (e) {
              return "";
            }
          })(),
        })
        .ie()
        .Z()
        .ne({ id: "nm-B" })
        .ne({
          innerHTML:
            '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 12.2V9M9 5.8H9.008M17 9C17 13.4183 13.4183 17 9 17C4.58172 17 1 13.4183 1 9C1 4.58172 4.58172 1 9 1C13.4183 1 17 4.58172 17 9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        })
        .Z()
        .te({ textContent: __nekoT("信息") })
        .Z()
        .Z()
        .ie()
        .Z()
        .Z()
        .ne({ id: "nm-s" })
        .ne({ id: "nm-S" })
        .ne({
          id: "nm-U",
          innerHTML:
            '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
        })
        .Z()
        .te({ id: "nm-p", innerHTML: __nekoT("<b>用户名:</b> 加载中...") })
        .Z()
        .Z()
        .ne({ id: "nm-K" })
        .ne({
          id: "nm-n",
          innerHTML:
            '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-droplet"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>',
        })
        .Z()
        .te({ id: "nm-9", innerHTML: __nekoT("<b>水滴:</b> 加载中...") })
        .Z()
        .Z()
        .ne({ id: "nm-C" })
        .ne({
          id: "nm-k",
          innerHTML:
            '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-award"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>',
        })
        .Z()
        .te({ id: "nm-4", textContent: __nekoT("升级还需...") })
        .Z()
        .Z()
        .ne({ id: "nm-w" })
        .ne({
          id: "nm-d",
          innerHTML:
            '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
        })
        .Z()
        .te({ id: "nm-2", textContent: __nekoT("充能状态:...") })
        .Z()
        .Z()
        .Z()
        .ne({
          id: "nm-T",
          style: (() => {
            try {
              return JSON.parse(localStorage.getItem("nmShowTemplateHeader") ?? "true") ? "" : "display: none;";
            } catch (e) {
              return "";
            }
          })(),
        })
        .ie()
        .Z()
        .ne({ id: "nm-B" })
        .ne({
          innerHTML:
            '<svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.07225 1.125H3.40559C2.93409 1.125 2.4819 1.3123 2.14851 1.6457C1.81511 1.9791 1.62781 2.43128 1.62781 2.90278V5.56944M17.6278 5.56944V2.90278C17.6278 2.43128 17.4405 1.9791 17.1071 1.6457C16.7737 1.3123 16.3215 1.125 15.85 1.125H13.1834M13.1834 17.125H15.85C16.3215 17.125 16.7737 16.9377 17.1071 16.6043C17.4405 16.2709 17.6278 15.8187 17.6278 15.3472V12.6806M1.62781 12.6806V15.3472C1.62781 15.8187 1.81511 16.2709 2.14851 16.6043C2.4819 16.9377 2.93409 17.125 3.40559 17.125H6.07225" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        })
        .Z()
        .te({ textContent: __nekoT("模板") })
        .Z()
        .Z()
        .ie()
        .Z()
        .Z()
        .ne({ id: "nm-m" })
        .ne({ id: "nm-A" })
        .ne({ id: "nm-M" })
        .ne({ innerHTML: ae })
        .Z()
        .te({ innerHTML: __nekoT("坐标:") })
        .Z()
        .ce(
          {
            id: "nm-H",
            innerHTML:
              __nekoT("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-mouse-pointer\"><path d=\"M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z\"></path><path d=\"M13 13l6 6\"></path></svg>检测"),
            title: __nekoT("将位置设为所选像素"),
          },
          (e, n) => {
            n.onclick = () => {
              const n = e.U?.Vt;
              n?.[0]
                ? (e.pe("nm-W", n?.[0] || ""),
                  e.pe("nm-X", n?.[1] || ""),
                  e.pe("nm-Y", n?.[2] || ""),
                  e.pe("nm-Z", n?.[3] || ""))
                : e.Te(__nekoT("坐标格式错误！您是否先点击了画布？"));
            };
          }
        )
        .Z()
        .Z()
        .ne({ id: "nm-D" })
        .te({ textContent: __nekoT("瓦片: ") })
        .Z()
        .ue({ type: "number", id: "nm-W", placeholder: __nekoT("瓦片 X"), min: 0, max: 2047, step: 1, required: !0 })
        .Z()
        .ue({ type: "number", id: "nm-X", placeholder: __nekoT("瓦片 Y"), min: 0, max: 2047, step: 1, required: !0 })
        .Z()
        .ue({ type: "number", id: "nm-Y", placeholder: __nekoT("像素 X"), min: 0, max: 2047, step: 1, required: !0 })
        .Z()
        .ue({ type: "number", id: "nm-Z", placeholder: __nekoT("像素 Y"), min: 0, max: 2047, step: 1, required: !0 })
        .Z()
        .Z()
        .Z()
        .ne({
          id: "nm-23",
          style: `\n          background: rgba(255, 255, 255, 0.05);\n          border-radius: 8px;\n          padding: 12px;\n          border: 1px solid rgba(255, 255, 255, 0.1);\n          margin-top: 8px;\n          display: ${JSON.parse(localStorage.getItem("nmShowColorMenu") ?? "false") ? "block" : "none"};\n        `,
        })
        .ne({ style: "display: flex; gap: 6px; align-items: center; margin-bottom: 6px;" })
        .ne({
          innerHTML:
            __nekoT("<input type=\"text\" id=\"nm-O\" placeholder=\"搜索颜色...\" style=\"flex: 1; padding: 6px 8px; font-size: 11px; border: 1px solid var(--neko-border); border-radius: 8px; background: rgba(2, 6, 23, 0.55); color: var(--neko-text); outline: none; min-width: 0; max-width: 120px; transition: border-color 0.15s ease, box-shadow 0.15s ease;\" autocomplete=\"off\">"),
        })
        .Z()
        .ne({
          innerHTML:
            __nekoT("<select id=\"nm-24\" style=\"padding: 5px 6px; font-size: 11px; border: 1px solid var(--neko-border); border-radius: 8px; background: rgba(2, 6, 23, 0.55); color: var(--neko-text); outline: none; flex: 1; min-width: 80px; transition: border-color 0.15s ease, box-shadow 0.15s ease;\"><option value=\"default\" style=\"background: #0f172a; color: var(--neko-text);\">默认</option><option value=\"premium\" style=\"background: #0f172a; color: var(--neko-text);\">高级</option><option value=\"most-wrong\" style=\"background: #0f172a; color: var(--neko-text);\">错误最多</option><option value=\"most-missing\" style=\"background: #0f172a; color: var(--neko-text);\">缺失最多</option><option value=\"less-missing\" style=\"background: #0f172a; color: var(--neko-text);\">缺失最少</option><option value=\"most-painted\" style=\"background: #0f172a; color: var(--neko-text);\">已绘最多</option><option value=\"less-painted\" style=\"background: #0f172a; color: var(--neko-text);\">已绘最少</option><option value=\"enhanced\" style=\"background: #0f172a; color: var(--neko-text);\">仅增强</option><option value=\"name-asc\" style=\"background: #0f172a; color: var(--neko-text);\">名称 A-Z</option><option value=\"name-desc\" style=\"background: #0f172a; color: var(--neko-text);\">名称 Z-A</option></select>"),
        })
        .Z()
        .ne({
          innerHTML:
            __nekoT("<button id=\"nm-1P\" title=\"启用/禁用所有颜色\" style=\"padding: 5px 9px; font-size: 11px; border: 1px solid var(--neko-border); border-radius: 8px; background: var(--neko-card); color: var(--neko-text); cursor: pointer; white-space: nowrap; transition: all 0.15s ease;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"currentColor\" stroke=\"none\"><path d=\"M13 2 4 14h6l-1 8 9-12h-6l1-8z\"/></svg></button>"),
        })
        .Z()
        .Z()
        .ne(
          {
            id: "nm-25",
            style:
              "\n            display: flex;\n            flex-direction: column;\n            gap: 3px;\n            max-height: 140px;\n            overflow-y: auto;\n            scrollbar-width: thin;\n            scrollbar-color: var(--neko-border) transparent;\n          ",
          },
          (e) => {
            setTimeout(() => {
              gn(!0, !0);
            }, 2e3);
          }
        )
        .Z()
        .ne(
          {
            id: "nm-23-resize-handle",
            style:
              "\n            height: 8px;\n            background: rgba(255, 255, 255, 0.05);\n            cursor: ns-resize;\n            border-radius: 0 0 6px 6px;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            transition: background 0.2s;\n          ",
            innerHTML:
              '<div style="width: 30px; height: 3px; background: var(--neko-border); border-radius: 2px;"></div>',
          },
          (e) => {
            setTimeout(
              () =>
                (function () {
                  const e = document.getElementById("nm-23-resize-handle"),
                    n = document.getElementById("nm-25");
                  if (!e || !n) return;
                  let t = !1,
                    r = 0,
                    o = 0;
                  // 拖动时用 rAF 合并样式写入，避免每个 mousemove 都触发同步布局。
                  let nmRaf = 0,
                    nmPending = 0;
                  const nmApplyHeight = () => {
                    nmRaf = 0;
                    n.style.maxHeight = (hn(n, ".nm-27", 140, "nmColorMenuHeight", nmPending) || nmPending) + "px";
                  };
                  const a = localStorage.getItem("nmColorMenuHeight");
                  (a && (n.style.maxHeight = a + "px"),
                    e.addEventListener("mouseenter", () => {
                      t || (e.style.background = "rgba(255, 255, 255, 0.1)");
                    }),
                    e.addEventListener("mouseleave", () => {
                      t || (e.style.background = "rgba(255, 255, 255, 0.05)");
                    }),
                    e.addEventListener("mousedown", (a) => {
                      ((t = !0),
                        (r = a.clientY),
                        (o = n.offsetHeight),
                        (e.style.background = "rgba(59, 130, 246, 0.3)"),
                        (document.body.style.cursor = "ns-resize"),
                        (document.body.style.userSelect = "none"),
                        a.preventDefault(),
                        a.stopPropagation());
                    }),
                    (() => {
                      const nmPersistHeight = () => {
                        const r = n.offsetHeight;
                        localStorage.setItem("nmColorMenuHeight", r);
                      },
                      nmEndDrag = () => {
                        if (!t) return;
                        ((t = !1), (e.style.background = "rgba(255, 255, 255, 0.05)"));
                        (document.body.style.cursor = "");
                        (document.body.style.userSelect = "");
                        nmPersistHeight();
                      },
                      nmMouseMove = (ev) => {
                        if (!t) return;
                        const a = ev.clientY - r;
                        nmPending = Math.max(60, Math.min(400, o + a));
                        nmRaf || (nmRaf = requestAnimationFrame(nmApplyHeight));
                        (ev.preventDefault(), ev.stopPropagation());
                      },
                      nmTouchMove = (ev) => {
                        if (!t) return;
                        const a = ev.touches[0].clientY - r;
                        nmPending = Math.max(60, Math.min(400, o + a));
                        nmRaf || (nmRaf = requestAnimationFrame(nmApplyHeight));
                        (ev.preventDefault(), ev.stopPropagation());
                      };
                    // 每次打开都会重新给 document 绑监听；先解绑上一轮，避免累积泄漏。
                    window.__nmColorResizeCleanup && window.__nmColorResizeCleanup();
                    (e.addEventListener(
                      "touchstart",
                      (a) => {
                        ((t = !0),
                          (r = a.touches[0].clientY),
                          (o = n.offsetHeight),
                          (e.style.background = "rgba(59, 130, 246, 0.3)"),
                          a.preventDefault(),
                          a.stopPropagation());
                      },
                      { passive: !1 }
                    ),
                      document.addEventListener("mousemove", nmMouseMove),
                      document.addEventListener("mouseup", nmEndDrag),
                      document.addEventListener("touchmove", nmTouchMove, { passive: !1 }),
                      document.addEventListener("touchend", nmEndDrag),
                      (window.__nmColorResizeCleanup = () => {
                        (document.removeEventListener("mousemove", nmMouseMove),
                          document.removeEventListener("mouseup", nmEndDrag),
                          document.removeEventListener("touchmove", nmTouchMove),
                          document.removeEventListener("touchend", nmEndDrag),
                          (window.__nmColorResizeCleanup = null));
                      }));
                    })(),
                    p("[Color Menu] Resize functionality initialized (mouse + touch)"));
                })(),
              100
            );
          }
        )
        .Z()
        .Z()
        .ne({ id: "nm-1" })
        .me({ id: "nm-j", textContent: __nekoT("上传模板"), accept: "image/png, image/jpeg, image/webp, image/bmp, image/gif" })
        .ce(
          {
            id: "nm-I",
            innerHTML:
              __nekoT("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-plus-square\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" ry=\"2\"></rect><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"16\"></line><line x1=\"8\" y1=\"12\" x2=\"16\" y2=\"12\"></line></svg>创建"),
          },
          (e, n) => {
            const t = n;
            n.onclick = async () => {
              const n = document.querySelector("#nm-j"),
                r = document.querySelector("#nm-W");
              if (!r.checkValidity()) return (r.reportValidity(), void e.Te(__nekoT("坐标格式错误!您是否先点击了画布?")));
              const o = document.querySelector("#nm-X");
              if (!o.checkValidity()) return (o.reportValidity(), void e.Te(__nekoT("坐标格式错误!您是否先点击了画布?")));
              const a = document.querySelector("#nm-Y");
              if (!a.checkValidity()) return (a.reportValidity(), void e.Te(__nekoT("坐标格式错误!您是否先点击了画布?")));
              const i = document.querySelector("#nm-Z");
              if (!i.checkValidity()) return (i.reportValidity(), void e.Te(__nekoT("坐标格式错误!您是否先点击了画布?")));
              const s = n?.files?.[0];
              if (!s) return void e.Te(__nekoT("未选择文件！"));
              if (we.__creatingTemplate) return void e.Te(__nekoT("正在创建模板，请稍候…"));
              we.__creatingTemplate = !0;
              const l = t.style.opacity;
              try {
                ((t.style.opacity = "0.6"),
                  (t.style.pointerEvents = "none"),
                  await we.Tn(s, s.name.replace(/\.[^/.]+$/, ""), [
                    Number(r.value),
                    Number(o.value),
                    Number(a.value),
                    Number(i.value),
                  ]),
                  Fe(),
                  setTimeout(() => {
                    (Xe(), gn(!1, !0));
                  }, 300));
              } catch (n) {
                (console.error(__nekoT("创建模板失败:"), n), e.Te(__nekoT("创建模板失败：{0}", [n?.message || n])));
              } finally {
                ((we.__creatingTemplate = !1), (t.style.opacity = l || ""), (t.style.pointerEvents = ""));
              }
            };
          }
        )
        .Z()
        .ce(
          {
            id: "nm-J",
            innerHTML:
              __nekoT("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-briefcase\"><rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\" ry=\"2\"></rect><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"></path></svg>管理"),
          },
          (e, n) => {
            n.onclick = () => {
              !(function (e) {
                const n = we?.nn?.templates || {},
                  t = Object.keys(n),
                  r = document.createElement("div");
                ((r.id = "nm-3"),
                r.setAttribute("data-neko-marble", "1"),
                  (r.style.cssText =
                    "\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    backdrop-filter: blur(8px);\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    z-index: 10000;\n    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n  "));
                const o = document.createElement("div");
                if (
                  ((o.style.cssText =
                    "\n    background: #1e293b;\n    color: #f1f5f9;\n    border-radius: 20px;\n    border: 1px solid #334155;\n    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);\n    backdrop-filter: blur(16px);\n    max-width: 500px;\n    width: 90%;\n    max-height: 85vh;\n    overflow: hidden;\n    display: flex;\n    flex-direction: column;\n    position: relative;\n  "),
                  !document.getElementById("nm-e"))
                ) {
                  const e = document.createElement("style");
                  ((e.id = "nm-e"),
                    (e.textContent =
                      '\n      /* Template manager styles with hardware acceleration */\n      #nm-3 .nm-2n {\n        transition: background 0.15s ease, color 0.15s ease;\n      }\n      #nm-3 .nm-2n:hover {\n        background: rgba(239, 68, 68, 0.1) !important;\n        color: #ef4444 !important;\n      }\n      #nm-3 .nm-27 {\n        will-change: transform, background;\n        transition: transform 0.15s ease, background 0.15s ease;\n      }\n      #nm-3 .nm-27:hover {\n        background: var(--neko-card-hover) !important;\n        transform: translateY(-1px) translateZ(0);\n      }\n      #nm-3 button {\n        will-change: transform, background;\n        transition: transform 0.15s ease, background 0.15s ease;\n      }\n      #nm-3 button:hover {\n        transform: translateY(-1px) translateZ(0);\n      }\n      \n      /* Template manager mobile styles */\n      @media screen and (max-width: 500px) {\n        /* Make ONLY template items stack vertically - not header */\n        #nm-3 div[style*="justify-content: space-between"][style*="padding: 16px"] {\n          flex-direction: column !important;\n          align-items: stretch !important;\n          gap: 12px !important;\n        }\n        \n        /* Template info section takes full width at top */\n        #nm-3 div[style*="flex: 1"][style*="min-width: 0"][style*="margin-right: 16px"] {\n          margin-bottom: 0 !important;\n          margin-right: 0 !important;\n          width: 100% !important;\n        }\n        \n        /* Button container - 4x1 grid layout (linha horizontal) */\n        #nm-3 .templateInfoControls {\n          max-width: 100% !important;\n          display: grid !important;\n          grid-template-columns: repeat(4, 1fr) !important;\n          gap: 6px !important;\n          justify-items: stretch !important;\n          margin-top: 8px !important;\n        }\n        \n        /* Buttons - touch-friendly em linha horizontal */\n        #nm-3 .templateInfoControls button {\n          width: 100% !important;\n          min-width: unset !important;\n          height: 40px !important;\n          padding: 6px 4px !important;\n          font-size: 12px !important;\n          display: flex !important;\n          align-items: center !important;\n          justify-content: center !important;\n        }\n        \n        /* Toggle button com fonte menor para caber */\n        #nm-3 .templateInfoControls button[style*="min-width: 80px"] {\n          font-size: 11px !important;\n          padding: 6px 2px !important;\n        }\n      }\n      \n      /* Small screens (380px) - começar compactação gradual */\n      @media screen and (max-width: 380px) {\n        /* Template item com padding reduzido gradualmente */\n        #nm-3 div[style*="justify-content: space-between"][style*="padding: 16px"] {\n          padding: 14px !important;\n          gap: 10px !important;\n        }\n        \n        /* Template info mais compacta */\n        #nm-3 div[style*="flex: 1"][style*="min-width: 0"][style*="margin-right: 16px"] {\n          line-height: 1.3 !important;\n        }\n        \n        /* Nome do template */\n        #nm-3 div[style*="display:flex"][style*="align-items:center"][style*="gap:8px"] {\n          margin-bottom: 5px !important;\n        }\n        \n        /* Informações de pixels */\n        #nm-3 div[style*="font-size: 0.85em"][style*="color: #94a3b8"] {\n          font-size: 0.82em !important;\n          margin-bottom: 3px !important;\n        }\n        \n        /* Coordenadas */\n        #nm-3 div[style*="font-size: 0.75em"][style*="color: #60a5fa"] {\n          font-size: 0.72em !important;\n          margin-top: 2px !important;\n        }\n        \n        /* Botões */\n        #nm-3 .templateInfoControls {\n          margin-top: 7px !important;\n          gap: 4px !important;\n        }\n        \n        #nm-3 .templateInfoControls button {\n          height: 42px !important;\n          font-size: 11px !important;\n          padding: 4px 2px !important;\n        }\n        \n        #nm-3 .templateInfoControls button[style*="min-width: 80px"] {\n          font-size: 10px !important;\n          padding: 4px 1px !important;\n        }\n      }\n      \n      /* Very small screens (360px) - mais compacto */\n      @media screen and (max-width: 360px) {\n        #nm-3 div[style*="justify-content: space-between"][style*="padding: 16px"] {\n          padding: 13px !important;\n          gap: 9px !important;\n        }\n        \n        #nm-3 div[style*="flex: 1"][style*="min-width: 0"][style*="margin-right: 16px"] {\n          line-height: 1.25 !important;\n        }\n        \n        #nm-3 div[style*="display:flex"][style*="align-items:center"][style*="gap:8px"] {\n          margin-bottom: 4px !important;\n        }\n        \n        #nm-3 div[style*="font-size: 0.85em"][style*="color: #94a3b8"] {\n          font-size: 0.81em !important;\n          margin-bottom: 2px !important;\n        }\n        \n        #nm-3 div[style*="font-size: 0.75em"][style*="color: #60a5fa"] {\n          font-size: 0.71em !important;\n        }\n        \n        #nm-3 .templateInfoControls button {\n          height: 40px !important;\n          font-size: 10px !important;\n        }\n        \n        #nm-3 .templateInfoControls button[style*="min-width: 80px"] {\n          font-size: 9px !important;\n        }\n      }\n      \n      /* Ultra small screens (320px) - máximo compacto */\n      @media screen and (max-width: 320px) {\n        #nm-3 div[style*="justify-content: space-between"][style*="padding: 16px"] {\n          padding: 12px !important;\n          gap: 8px !important;\n        }\n        \n        #nm-3 div[style*="flex: 1"][style*="min-width: 0"][style*="margin-right: 16px"] {\n          line-height: 1.2 !important;\n        }\n        \n        #nm-3 div[style*="display:flex"][style*="align-items:center"][style*="gap:8px"] {\n          margin-bottom: 3px !important;\n        }\n        \n        #nm-3 div[style*="font-size: 0.85em"][style*="color: #94a3b8"] {\n          font-size: 0.8em !important;\n          margin-bottom: 2px !important;\n        }\n        \n        #nm-3 div[style*="font-size: 0.75em"][style*="color: #60a5fa"] {\n          font-size: 0.7em !important;\n          margin-top: 1px !important;\n        }\n        \n        #nm-3 .templateInfoControls {\n          margin-top: 6px !important;\n          gap: 3px !important;\n        }\n        \n        #nm-3 .templateInfoControls button {\n          height: 38px !important;\n          font-size: 10px !important;\n          padding: 3px 1px !important;\n        }\n        \n        #nm-3 .templateInfoControls button[style*="min-width: 80px"] {\n          font-size: 9px !important;\n        }\n      }\n      \n      /* Extra small screens (330px) - reduzir título para não quebrar */\n      @media screen and (max-width: 330px) {\n        #nm-3 h3 {\n          font-size: 1.3em !important;\n          line-height: 1.2 !important;\n        }\n      }\n    '),
                    document.head.appendChild(e));
                }
                const a = document.createElement("div");
                a.style.cssText =
                  "\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 20px 24px 16px 24px;\n    border-bottom: 1px solid #334155;\n    background: linear-gradient(135deg, #1e293b, #293548);\n  ";
                const i = document.createElement("h3");
                ((i.textContent = __nekoT("管理模板")),
                  (i.style.cssText =
                    "\n    margin: 0;\n    font-size: 1.5em;\n    font-weight: 700;\n    background: linear-gradient(135deg, #f1f5f9, #cbd5e1);\n    -webkit-background-clip: text;\n    -webkit-text-fill-color: transparent;\n    background-clip: text;\n  "));
                const s = document.createElement("button");
                ((s.textContent = "×"),
                  (s.className = "nm-2n"),
                  (s.style.cssText =
                    "\n    background: none;\n    border: none;\n    color: var(--neko-md-on-surface-variant);\n    font-size: 24px;\n    cursor: pointer;\n    padding: 0;\n    width: 30px;\n    height: 30px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border-radius: 6px;\n  "),
                  (s.onclick = () => document.body.removeChild(r)),
                  a.appendChild(i),
                  a.appendChild(s));
                const l = document.createElement("div");
                l.style.cssText = "\n    padding: 20px 24px;\n    overflow-y: auto;\n    flex: 1;\n  ";
                const d = document.createElement("div");
                d.style.cssText = "\n    display: flex;\n    flex-direction: column;\n    gap: 12px;\n  ";
                const c = document.createElement("div");
                ((c.style.cssText =
                  "\n    text-align: center;\n    padding: 40px;\n    color: var(--neko-md-on-surface-variant);\n    font-size: 14px;\n  "),
                  (c.textContent = __nekoT("正在加载模板……")),
                  d.appendChild(c),
                  l.appendChild(d));
                const m = document.createElement("div");
                ((m.style.cssText =
                  "\n    display: flex; gap: 12px; padding: 12px 16px; border-top: 1px solid #334155;\n    background: #1b2433; position: sticky; bottom: 0; justify-content: center; align-items: center;"),
                  o.appendChild(a),
                  o.appendChild(l),
                  o.appendChild(m),
                  r.appendChild(o),
                  r.addEventListener("click", (e) => {
                    e.target === r && document.body.removeChild(r);
                  }),
                  document.body.appendChild(r));
                let u = 0;
                const h = () => {
                  const o = Math.min(u + 3, t.length);
                  0 === u && (d.innerHTML = "");
                  for (let a = u; a < o; a++) {
                    const o = t[a],
                      i = n[o],
                      s = i.name || __nekoT("模板 {0}", [o]),
                      l = i.coords || __nekoT("未知位置"),
                      c = i.pixelCount || 0,
                      m = we.On(o),
                      u = document.createElement("div");
                    ((u.className = "nm-27"),
                      (u.style.cssText =
                        "\n      display: flex;\n      flex-direction: column;\n      padding: 16px;\n      background: linear-gradient(145deg, #374151 0%, #1f2937 100%);\n      border-radius: 16px;\n      border: 1px solid rgba(255, 255, 255, 0.1);\n      gap: 14px;\n      max-width: 480px;\n      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);\n    "));
                    const h = document.createElement("div");
                    h.style.cssText =
                      "\n      display: flex;\n      align-items: center;\n      gap: 12px;\n      margin-bottom: 0;\n    ";
                    const g = document.createElement("button");
                    ((g.innerHTML =
                      '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-edit-2"><path d="M17 3a2.828 2.828 0 1 1 4 4L7 21l-4 1 1-4L17 3z"></path></svg>'),
                      (g.title = __nekoT("重命名模板")),
                      (g.style.cssText =
                        "\n      background: rgba(0, 0, 0, 0.3);\n      border: 1px solid rgba(255, 255, 255, 0.1);\n      border-radius: 8px;\n      width: 32px;\n      height: 32px;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      cursor: pointer;\n      transition: all 0.2s ease;\n      flex-shrink: 0;\n    "),
                      (g.onmouseover = () => {
                        ((g.style.background = "rgba(0, 0, 0, 0.4)"),
                          (g.style.borderColor = "rgba(255, 255, 255, 0.2)"),
                          (g.style.transform = "scale(1.05)"));
                      }),
                      (g.onmouseout = () => {
                        ((g.style.background = "rgba(0, 0, 0, 0.3)"),
                          (g.style.borderColor = "rgba(255, 255, 255, 0.1)"),
                          (g.style.transform = ""));
                      }));
                    const f = document.createElement("div");
                    ((f.textContent = s),
                      (f.style.cssText =
                        "\n      color: var(--neko-md-on-surface);\n      font-size: 18px;\n      font-weight: 600;\n      letter-spacing: -0.01em;\n      cursor: pointer;\n      flex: 1;\n      overflow: hidden;\n      text-overflow: ellipsis;\n      white-space: nowrap;\n    "));
                    const x = () => {
                      const n = document.createElement("input");
                      ((n.type = "text"),
                        (n.value = f.textContent || ""),
                        (n.style.cssText =
                          "\n        font-size: 18px;\n        font-weight: 600;\n        color: var(--neko-md-on-surface);\n        border: 2px solid #3b82f6;\n        background: rgba(0, 0, 0, 0.3);\n        border-radius: 8px;\n        padding: 4px 8px;\n        outline: none;\n        width: 100%;\n        letter-spacing: -0.01em;\n      "));
                      const t = async (t) => {
                        const r = n.value.trim();
                        (h.replaceChild(f, n),
                          t &&
                            r &&
                            r !== f.textContent &&
                            ((await we.Xn(o, r))
                              ? ((f.textContent = r), e.ze(__nekoT("已重命名为 \"{0}\"", [r])))
                              : e.Te(__nekoT("重命名模板失败"))));
                      };
                      (n.addEventListener("keydown", (e) => {
                        ("Enter" === e.key ? t(!0) : "Escape" === e.key && t(!1), e.stopPropagation());
                      }),
                        n.addEventListener("blur", () => t(!0)),
                        h.replaceChild(n, f),
                        setTimeout(() => {
                          (n.focus(), n.select());
                        }, 0));
                    };
                    ((g.onclick = (e) => {
                      (e.stopPropagation(), x());
                    }),
                      (f.onclick = (e) => {
                        (e.stopPropagation(), x());
                      }),
                      h.appendChild(g),
                      h.appendChild(f));
                    const y = document.createElement("div");
                    y.style.cssText = "\n      display: flex;\n      gap: 14px;\n      align-items: flex-start;\n    ";
                    const w = document.createElement("div");
                    w.style.cssText =
                      "\n      width: 95px;\n      height: 95px;\n      background: rgba(0, 0, 0, 0.4);\n      border-radius: 10px;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      border: 1px solid rgba(255, 255, 255, 0.08);\n      flex-shrink: 0;\n      position: relative;\n      overflow: hidden;\n    ";
                    const k = document.createElement("div");
                    if (
                      ((k.style.cssText =
                        "\n      position: absolute;\n      inset: 0;\n      background: radial-gradient(circle at center, rgba(59, 130, 246, 0.05) 0%, transparent 70%);\n      pointer-events: none;\n    "),
                      w.appendChild(k),
                      i.thumbnail)
                    ) {
                      const e = document.createElement("img");
                      ((e.src = i.thumbnail),
                        (e.style.cssText =
                          "\n        max-width: 100%;\n        max-height: 100%;\n        object-fit: contain;\n        image-rendering: pixelated;\n        position: relative;\n        z-index: 1;\n      "),
                        w.appendChild(e));
                    } else {
                      const e = document.createElement("span");
                      ((e.textContent = __nekoT("无图片")),
                        (e.style.cssText =
                          "\n        color: var(--neko-md-on-surface-variant);\n        font-size: 10px;\n        font-weight: 500;\n        text-transform: uppercase;\n        letter-spacing: 0.5px;\n        position: relative;\n        z-index: 1;\n      "),
                        w.appendChild(e));
                    }
                    const C = document.createElement("div");
                    C.style.cssText =
                      "\n      flex: 1;\n      display: flex;\n      flex-direction: column;\n      gap: 10px;\n    ";
                    const S = document.createElement("div");
                    S.style.cssText = "\n      display: flex;\n      gap: 8px;\n      flex-wrap: wrap;\n    ";
                    const $ = document.createElement("button");
                    (($.innerHTML =
                      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-upload"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>'),
                      ($.title = __nekoT("导出此模板为 JSON")),
                      $.setAttribute("data-nm-action", "export"),
                      ($.style.cssText =
                        "\n      width: 40px;\n      height: 40px;\n      border: none;\n      border-radius: 10px;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      background: #22c55e;\n      color: white;\n      transition: all 0.2s ease;\n      flex-shrink: 0;\n    "),
                      ($.onmouseover = () => {
                        (($.style.background = "#16a34a"),
                          ($.style.transform = "translateY(-2px)"),
                          ($.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)"));
                      }),
                      ($.onmouseout = () => {
                        (($.style.background = "#22c55e"), ($.style.transform = ""), ($.style.boxShadow = ""));
                      }),
                      ($.onclick = () => {
                        (($.style.transform = "scale(0.95)"),
                          setTimeout(() => {
                            $.style.transform = "";
                          }, 150),
                          we.Pt(o),
                          e.ze(__nekoT("已导出 \"{0}\"", [s])));
                      }));
                    const E = document.createElement("button");
                    ((E.innerHTML = ae),
                      (E.title = __nekoT("飞行到模板坐标")),
                      E.setAttribute("data-nm-action", "fly"),
                      (E.style.cssText =
                        "\n      width: 40px;\n      height: 40px;\n      border: none;\n      border-radius: 10px;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      background: #3b82f6;\n      color: white;\n      transition: all 0.2s ease;\n      flex-shrink: 0;\n    "),
                      (E.onmouseover = () => {
                        ((E.style.background = "#2563eb"),
                          (E.style.transform = "translateY(-2px)"),
                          (E.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)"));
                      }),
                      (E.onmouseout = () => {
                        ((E.style.background = "#3b82f6"), (E.style.transform = ""), (E.style.boxShadow = ""));
                      }),
                      (E.onclick = () => {
                        if (
                          ((E.style.transform = "scale(0.95)"),
                          setTimeout(() => {
                            E.style.transform = "";
                          }, 150),
                          l && __nekoT("未知位置") !== l)
                        ) {
                          const n = l.split(", ");
                          if (4 === n.length) {
                            const [t, o, a, i] = n.map((e) => parseInt(e.trim(), 10)),
                              l = [t, o, a, i],
                              d = document.querySelector("#nm-W"),
                              c = document.querySelector("#nm-X"),
                              m = document.querySelector("#nm-Y"),
                              p = document.querySelector("#nm-Z");
                            (d && (d.value = t), c && (c.value = o), m && (m.value = a), p && (p.value = i));
                            const u = b(l);
                            if (u) {
                              const n = v();
                              if ("openurl" === n) {
                                const e = 13.62,
                                  n = `https://wplace.live/?lat=${u.lat}&lng=${u.t}&zoom=${e}`;
                                window.location.href = n;
                              } else be(u.lat, u.t);
                              (document.body.removeChild(r),
                                e.ze(
                                  __nekoT("🧭 正在{0}到 \"{1}\" ({2}, {3})!坐标已自动填充。", ["openurl" === n ? __nekoT("打开链接") : __nekoT("飞行定位"), s, u.lat.toFixed(6), u.t.toFixed(6)])
                                ));
                            } else e.ze(__nekoT("❌ 无法将坐标转换为地点!"));
                          } else e.ze(__nekoT("❌ 坐标格式无效!"));
                        } else e.ze(__nekoT("❌ 此模板没有可用坐标!"));
                      }));
                    const T = document.createElement("button");
                    ((T.innerHTML =
                      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-trash-2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>'),
                      (T.title = __nekoT("删除此模板")),
                      T.setAttribute("data-nm-action", "delete"),
                      (T.style.cssText =
                        "\n      width: 40px;\n      height: 40px;\n      border: none;\n      border-radius: 10px;\n      cursor: pointer;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      background: #ef4444;\n      color: white;\n      transition: all 0.2s ease;\n      flex-shrink: 0;\n    "),
                      (T.onmouseover = () => {
                        ((T.style.background = "#dc2626"),
                          (T.style.transform = "translateY(-2px)"),
                          (T.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)"));
                      }),
                      (T.onmouseout = () => {
                        ((T.style.background = "#ef4444"), (T.style.transform = ""), (T.style.boxShadow = ""));
                      }),
                      (T.onclick = (n) => {
                        (n.stopPropagation(),
                          (T.style.transform = "scale(0.95)"),
                          setTimeout(() => {
                            T.style.transform = "";
                          }, 150),
                          Me(__nekoT("删除 \"{0}\"?", [s]), __nekoT("确定要删除此模板吗?\n\n此操作无法撤销!"), async () => {
                            try {
                              if (!(await we.zn(o))) throw new Error("Delete operation returned false");
                              (Fe(),
                                u.remove(),
                                e.ze(__nekoT("已成功删除模板 \"{0}\"!", [s])),
                                p(`🗑️ Deleted template: ${s} (${o})`),
                                0 === d.children.length &&
                                  (document.body.removeChild(r), e.ze(__nekoT("已删除全部模板 - 对话框已关闭"))));
                            } catch (n) {
                              (console.error("❌ Failed to delete template:", n),
                                e.Te(__nekoT("删除模板失败。详情请查看控制台。")));
                            }
                          }));
                      }));
                    const M = document.createElement("button");
                    ((M.textContent = m ? __nekoT("已启用") : __nekoT("已禁用")),
                      (M.style.cssText = `\n      background: ${m ? "var(--neko-md-success-container)" : "var(--neko-md-surface-container-highest)"};\n      padding: 0 16px;\n      border-radius: 10px;\n      height: 40px;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      color: ${m ? "var(--neko-md-on-success-container)" : "var(--neko-md-on-surface-variant)"};\n      font-size: 13px;\n      font-weight: 600;\n      border: none;\n      cursor: pointer;\n      transition: all 0.2s ease;\n      flex-shrink: 0;\n    `),
                      (M.onmouseover = () => {
                        const e = we.On(o);
                        ((M.style.background = e
                          ? "var(--neko-md-success-container)"
                          : "var(--neko-md-surface-container-highest)"),
                          (M.style.transform = "translateY(-2px)"),
                          (M.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.3)"));
                      }),
                      (M.onmouseout = () => {
                        const e = we.On(o);
                        ((M.style.background = e
                          ? "var(--neko-md-success-container)"
                          : "var(--neko-md-surface-container-highest)"),
                          (M.style.transform = ""),
                          (M.style.boxShadow = ""));
                      }),
                      (M.onclick = () => {
                        ((M.style.transform = "scale(0.95)"),
                          setTimeout(() => {
                            M.style.transform = "";
                          }, 150));
                        const n = !we.On(o);
                        (we.qn(o, n),
                          Fe(),
                          (M.textContent = n ? __nekoT("已启用") : __nekoT("已禁用")),
                          (M.style.background = n
                            ? "var(--neko-md-success-container)"
                            : "var(--neko-md-surface-container-highest)"),
                          (M.style.color = n ? "var(--neko-md-on-success-container)" : "var(--neko-md-on-surface-variant)"),
                          e.ze(__nekoT("{0}模板 \"{1}\"!", [n ? __nekoT("已启用") : __nekoT("已禁用"), s])),
                          setTimeout(() => {
                            (un(), gn(!1, !0));
                          }, 200));
                      }),
                      S.appendChild($),
                      S.appendChild(E),
                      S.appendChild(T),
                      S.appendChild(M));
                    const I = document.createElement("div");
                    I.style.cssText = "\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n    ";
                    const z = document.createElement("div");
                    if (
                      ((z.style.cssText =
                        "\n      display: flex;\n      gap: 8px;\n      font-size: 13px;\n      align-items: center;\n    "),
                      l && __nekoT("未知位置") !== l)
                    ) {
                      const e = l.split(", ");
                      if (4 === e.length) {
                        const [n, t, r, o] = e,
                          a = document.createElement("span");
                        ((a.textContent = "↑"),
                          (a.style.cssText =
                            "\n          color: var(--neko-md-error);\n          font-weight: bold;\n        "));
                        const i = document.createElement("span");
                        ((i.textContent = __nekoT("瓦片 {0},{1}", [n, t])),
                          (i.style.cssText = "\n          color: var(--neko-md-primary);\n        "));
                        const s = document.createElement("span");
                        ((s.textContent = "•"), (s.style.cssText = "color: var(--neko-md-on-surface-variant);"));
                        const l = document.createElement("span");
                        ((l.textContent = __nekoT("像素 {0},{1}", [r, o])),
                          (l.style.cssText = "\n          color: var(--neko-md-primary);\n        "),
                          z.appendChild(a),
                          z.appendChild(i),
                          z.appendChild(s),
                          z.appendChild(l));
                      }
                    } else ((z.textContent = __nekoT("↑ 未知位置")), (z.style.color = "var(--neko-md-on-surface-variant)"));
                    const L = i.validPixelCount || c,
                      F = i.transparentPixelCount || 0,
                      N = document.createElement("div");
                    ((N.textContent =
                      L !== c && F > 0
                        ? __nekoT("{0} 个像素（{1} 个有效）", [fmtNum(c), fmtNum(L)])
                        : __nekoT("{0} 个像素", [fmtNum(c)])),
                      (N.style.cssText =
                        "\n      color: var(--neko-md-on-surface-variant);\n      font-size: 14px;\n      font-weight: 600;\n    "),
                      I.appendChild(z),
                      I.appendChild(N),
                      C.appendChild(S),
                      C.appendChild(I),
                      y.appendChild(w),
                      y.appendChild(C),
                      u.appendChild(h),
                      u.appendChild(y),
                      d.appendChild(u));
                  }
                  if (((u = o), u < t.length)) requestAnimationFrame(h);
                  else {
                    const t = document.createElement("button");
                    ((t.textContent = __nekoT("全部启用")),
                      (t.style.cssText =
                        "padding: 10px 16px; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; background: var(--neko-md-success-container); color: var(--neko-md-on-success-container);"),
                      (t.onclick = () => {
                        (Object.keys(n).forEach((e) => we.qn(e, !0)),
                          Fe(),
                          e.ze(__nekoT("已启用全部模板")),
                          l.querySelectorAll("button").forEach((e) => {
                            (__nekoT("已禁用") !== e.textContent && __nekoT("已启用") !== e.textContent) ||
                              ((e.textContent = __nekoT("已启用")),
                              (e.style.background = "var(--neko-md-success-container)"),
                              (e.style.color = "var(--neko-md-on-success-container)"));
                          }));
                      }));
                    const r = document.createElement("button");
                    ((r.textContent = __nekoT("全部禁用")),
                      (r.style.cssText =
                        "padding: 10px 16px; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; background: var(--neko-md-error-container); color: var(--neko-md-on-error-container);"),
                      (r.onclick = () => {
                        (Object.keys(n).forEach((e) => we.qn(e, !1)),
                          Fe(),
                          e.ze(__nekoT("已禁用全部模板")),
                          l.querySelectorAll("button").forEach((e) => {
                            (__nekoT("已禁用") !== e.textContent && __nekoT("已启用") !== e.textContent) ||
                              ((e.textContent = __nekoT("已禁用")),
                              (e.style.background = "var(--neko-md-error-container)"),
                              (e.style.color = "var(--neko-md-on-error-container)"));
                          }));
                      }),
                      m.appendChild(t),
                      m.appendChild(r));
                  }
                };
                requestAnimationFrame(h);
              })(e);
            };
          }
        )
        .Z()
        .ce({ id: "nm-l", innerHTML: (X() ? le : se) + (X() ? __nekoT("继续") : __nekoT("暂停")) }, (e, n) => {
          (X() && n.classList.add("paused"),
            (n.onclick = () => {
              const t = Z(we),
                r = ee();
              ((n.innerHTML = `${t ? le : se} ${t ? __nekoT("继续") : __nekoT("暂停")}${t && r > 0 ? ` (${r})` : ""}`),
                t ? n.classList.add("paused") : n.classList.remove("paused"),
                e.ze(
                  t
                    ? __nekoT("🧊 瓦片刷新已暂停！正在显示冻结的模板视图（已缓存 {0} 个瓦片），以获得更好的性能。", [r])
                    : __nekoT("▶️ 瓦片刷新已恢复 —— 模板现在实时更新")
                ));
            }));
        })
        .Z()
        .ce(
          {
            id: "nm-i",
            innerHTML:
              __nekoT("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"feather feather-filter\"><polygon points=\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\"></polygon></svg>颜色过滤"),
          },
          (e, n) => {
            n.onclick = () => {
              Ie();
            };
          }
        )
        .Z()
        .Z()
        .ge({ id: ye.W, placeholder: __nekoT("状态: 待机...\n版本: {0}", [ge]), readOnly: !0 })
        .Z()
        .ne({ id: "nm-5", style: "position: relative;" })
        .ne({ style: "display: flex; gap: 6px; align-items: center;" })
        .ce(
          {
            id: "nm-E",
            className: "nm-12",
            innerHTML:
              '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.5-3.3 2 2 0 0 1 1.5-3.3H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="15" cy="9" r="1"/></svg>',
            title: __nekoT("模板颜色转换器"),
          },
          (e, n) => {
            n.addEventListener("click", () => {
              window.open("https://wplace-color-converter.linalg.tech/", "_blank", "noopener noreferrer");
            });
          }
        )
        .Z()
        .ce(
          {
            id: "nm-11",
            className: "nm-12",
            innerHTML:
              '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>',
            title: __nekoT("地点搜索"),
          },
          (e, n) => {
            n.addEventListener("click", () => {
              const e = document.getElementById("neko-search-draggable");
              e && (e.style.display = "none" !== e.style.display && e.style.display ? "none" : "flex");
            });
          }
        )
        .Z()
        .ce(
          {
            id: "nm-q",
            className: "nm-12",
            innerHTML:
              '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
            title: __nekoT("截取当前模板区域 (自动检测坐标)"),
          },
          (e, n) => {
            n.addEventListener("click", async () => {
              try {
                let n = null;
                if (we.fn && 1 === we.gn.size) {
                  const e = Array.from(we.gn)[0];
                  n = we.F.find((n) => `${n.C} ${n.Ne}` === e);
                }
                if (!n && we.F)
                  for (const e of we.F) {
                    const t = `${e.C} ${e.Ne}`;
                    if (we.On(t)) {
                      n = e;
                      break;
                    }
                  }
                if ((n || (n = we.F?.[0]), !n)) return void e.Te(__nekoT("未加载模板。"));
                if (!n.coords || 4 !== n.coords.length) return void e.Te(__nekoT("模板坐标不可用。请先创建模板。"));
                const [t, r, o, a] = n.coords;
                if (!(Number.isFinite(t) && Number.isFinite(r) && Number.isFinite(o) && Number.isFinite(a)))
                  return void e.Te(__nekoT("检测到无效的模板坐标。"));
                if (!n.imageWidth || !n.imageHeight)
                  try {
                    const e = Object.keys(n.Oe || {});
                    if (e.length > 0) {
                      let t = 1 / 0,
                        r = 1 / 0,
                        o = 0,
                        a = 0;
                      const i = we.un || 3,
                        s = (we.Ie || 1e3) * i;
                      for (const l of e) {
                        const e = n.Oe[l],
                          [d, c, m, p] = l.split(",").map(Number),
                          u = d * s + m * i,
                          h = c * s + p * i,
                          g = u + e.width,
                          b = h + e.height;
                        (u < t && (t = u), h < r && (r = h), g > o && (o = g), b > a && (a = b));
                      }
                      ((n.imageWidth = Math.round((o - t) / i)), (n.imageHeight = Math.round((a - r) / i)));
                    }
                  } catch (e) {}
                if (!n.imageWidth || !n.imageHeight) return void e.Te(__nekoT("模板大小不可用;请先创建或重新加载模板。"));
                const i = Se?.Ut;
                if (!i) return void e.Te(__nekoT("尚未检测到瓦片服务器;请打开画板以加载瓦片。"));
                const s = await we._t(i, [t, r, o, a], [n.imageWidth, n.imageHeight]),
                  l = URL.createObjectURL(s),
                  d = document.createElement("a");
                d.href = l;
                const c = new Date().toISOString().replace(/[:.]/g, "-");
                ((d.download = `wplace_template_area_${String(t).padStart(4, "0")},${String(r).padStart(4, "0")}_${c}.png`),
                  document.body.appendChild(d),
                  d.click(),
                  d.remove(),
                  setTimeout(() => URL.revokeObjectURL(l), 1e3),
                  e.ze(
                    __nekoT("📸 已保存模板区域截图！\n位置：瓦片 {0},{1} • 像素 {2},{3}\n尺寸：{4}×{5}px", [t, r, o, a, n.imageWidth, n.imageHeight])
                  ));
              } catch (n) {
                (console.error(n), e.Te(__nekoT("创建截图失败")));
              }
            });
          }
        )
        .Z()
        .ce(
          {
            id: "nm-L",
            className: "nm-12",
            innerHTML:
              '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v10"/><path d="m8 9 4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
            title: __nekoT("导入模板"),
          },
          (e, n) => {
            n.addEventListener("click", () => {
              !(function (e) {
                const n = document.createElement("div");
                ((n.id = "nm-F"),
                n.setAttribute("data-neko-marble", "1"),
                  (n.style.cssText =
                    "\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    backdrop-filter: blur(8px);\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    z-index: 10001;\n    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n  "));
                const t = document.createElement("div");
                t.style.cssText =
                  "\n    background: #1e293b;\n    color: #f1f5f9;\n    border-radius: 20px;\n    border: 1px solid #334155;\n    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);\n    backdrop-filter: blur(16px);\n    max-width: 500px;\n    width: 90%;\n    padding: 40px;\n    text-align: center;\n    position: relative;\n  ";
                const r = document.createElement("h3");
                ((r.textContent = __nekoT("导入模板")),
                  (r.style.cssText =
                    "\n    margin: 0 0 20px 0;\n    font-size: 1.5em;\n    font-weight: 700;\n    background: linear-gradient(135deg, #f1f5f9, #cbd5e1);\n    -webkit-background-clip: text;\n    -webkit-text-fill-color: transparent;\n    background-clip: text;\n  "));
                const o = document.createElement("div");
                o.style.cssText =
                  "\n    border: 2px dashed #475569;\n    border-radius: 12px;\n    padding: 60px 20px;\n    margin: 20px 0;\n    background: rgba(71, 85, 105, 0.1);\n    transition: all 0.2s ease;\n    cursor: pointer;\n  ";
                const a = document.createElement("div");
                ((a.innerHTML = ie),
                  (a.style.cssText =
                    "\n    font-size: 48px;\n    margin-bottom: 16px;\n    color: #64748b;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n  "));
                const i = a.querySelector("svg");
                i && (i.style.cssText = "\n      width: 48px;\n      height: 48px;\n      margin: 0 auto;\n    ");
                const s = document.createElement("p");
                ((s.innerHTML = __nekoT("将 JSON 文件拖放到此处<br>或 <strong>点击浏览</strong>")),
                  (s.style.cssText =
                    "\n    margin: 0;\n    color: var(--neko-md-on-surface-variant);\n    font-size: 1.1em;\n    line-height: 1.5;\n  "),
                  o.appendChild(a),
                  o.appendChild(s));
                const l = document.createElement("input");
                ((l.type = "file"), (l.accept = ".json,application/json"), (l.style.display = "none"));
                const d = document.createElement("button");
                ((d.innerHTML = "×"),
                  (d.style.cssText =
                    "\n    position: absolute;\n    top: 15px;\n    right: 20px;\n    background: transparent;\n    border: none;\n    color: var(--neko-md-on-surface-variant);\n    font-size: 24px;\n    cursor: pointer;\n    width: 30px;\n    height: 30px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border-radius: 50%;\n    transition: all 0.2s ease;\n  "),
                  (d.onmouseover = () => {
                    ((d.style.background = "rgba(255, 255, 255, 0.1)"), (d.style.color = "#f1f5f9"));
                  }),
                  (d.onmouseout = () => {
                    ((d.style.background = "transparent"), (d.style.color = "#94a3b8"));
                  }),
                  (d.onclick = () => document.body.removeChild(n)));
                const c = async (t) => {
                  if (t)
                    try {
                      // 先做体积与顶层结构预检，避免损坏/恶意的超大 JSON 全量读入内存。
                      if (t.size > 67108864) throw new Error(__nekoT("文件过大（上限 64MB）"));
                      const r = await t.text(),
                        o = JSON.parse(r);
                      if (!o || "object" != typeof o || !o.templates || "object" != typeof o.templates)
                        throw new Error(__nekoT("不是有效的模板文件"));
                      (await we.Gt(o, { At: !0 }), document.body.removeChild(n), e.ze(__nekoT("已从 {0} 导入模板!", [t.name])));
                    } catch (n) {
                      (console.error(n), e.ze(__nekoT("导入 JSON 失败 - 请检查文件格式")));
                    }
                };
                ((l.onchange = () => c(l.files?.[0])),
                  (o.onclick = () => l.click()),
                  (o.ondragover = (e) => {
                    (e.preventDefault(),
                      (o.style.borderColor = "#3b82f6"),
                      (o.style.background = "rgba(59, 130, 246, 0.1)"));
                  }),
                  (o.ondragleave = () => {
                    ((o.style.borderColor = "#475569"), (o.style.background = "rgba(71, 85, 105, 0.1)"));
                  }),
                  (o.ondrop = (n) => {
                    (n.preventDefault(),
                      (o.style.borderColor = "#475569"),
                      (o.style.background = "rgba(71, 85, 105, 0.1)"));
                    const t = n.dataTransfer.files?.[0];
                    t && "application/json" === t.type ? c(t) : e.ze(__nekoT("请拖入有效的 JSON 文件"));
                  }),
                  t.appendChild(d),
                  t.appendChild(r),
                  t.appendChild(o),
                  t.appendChild(l),
                  n.appendChild(t),
                  n.addEventListener("click", (e) => {
                    e.target === n && document.body.removeChild(n);
                  }),
                  document.body.appendChild(n));
              })(e);
            });
          }
        )
        .Z()
        .ce(
          {
            id: "nm-6",
            className: "nm-12",
            innerHTML:
              '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
            title: __nekoT("设置"),
          },
          (e, n) => {
            n.addEventListener("click", () => {
              fn();
            });
          }
        )
        .Z()
        .Z()
        .ne({
          style: "display: none;",
        })
        .oe({
          textContent: "",
          style: "display: none;",
        })
        .Z()
        .Z()
        .Z()
        .Z()
        .ee(document.body);
    })(),
    (function () {
      var e = document.getElementById("nm--");
      if (e) {
        var n = e.querySelector("h1"),
          t = e.querySelector("img");
        if (n) {
          var r = document.createElement("div");
          ((r.className = "nm-hdr"),
            (r.title = __nekoT("拖动以移动面板")),
            e.insertBefore(r, e.firstChild),
            r.appendChild(n),
            t && r.appendChild(t));
          var o = document.createElement("span");
          ((o.className = "nm-version"),
            (o.textContent = "v" + (GM_info && GM_info.script ? GM_info.script.version : "")),
            r.appendChild(o));
          var a = document.createElement("button");
          ((a.className = "nm-toggle"),
            (a.type = "button"),
            (a.title = __nekoT("折叠 / 展开")),
            (a.innerHTML =
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>'),
            a.addEventListener("click", function (e) {
              (e.stopPropagation(), t && t.click());
            }),
            r.appendChild(a));
          var i = new MutationObserver(function () {
            var n = e.style.width,
              t = "72px" === n || "60px" === n || "76px" === n;
            e.classList.toggle("nm-collapsed", t);
          });
          i.observe(e, { attributes: !0, attributeFilter: ["style"] });
        }
      }
    })(),
    applyOverlayVisibility(),
    U(we),
    setTimeout(() => {
      Xe();
    }, 100),
    Te(y()),
    Se.Wt(ye),
    setTimeout(() => Ce(ye), 1200),
    setInterval(() => Ce(ye), 6e4),
    new MutationObserver((e, n) => {
      if (nmColorMoveButton && nmColorMoveButton.isConnected) return;
      // 活地图上 body 级观察器触发频率极高；300ms 节流足以完成定位，避免每次变更都查询整页。
      if (Date.now() - nmColorMoveGate < 300) return;
      nmColorMoveGate = Date.now();
      const t = document.querySelector("#color-1");
      if (!t) return;
      let r = nmColorMoveButton && nmColorMoveButton.isConnected ? nmColorMoveButton : document.querySelector("#nm-Q");
      if (!r) {
        ((r = document.createElement("button")),
          (r.id = "nm-Q"),
          r.setAttribute("data-neko-marble", "1"),
          (r.textContent = __nekoT("上移 ↑")),
          (r.className = "btn btn-soft"),
          (r.onclick = function () {
            const e = this.parentNode.parentNode.parentNode.parentNode,
              n = __nekoT("上移 ↑") == this.textContent;
            ((e.parentNode.className = e.parentNode.className.replace(n ? "bottom" : "top", n ? "top" : "bottom")),
              (e.style.borderTopLeftRadius = n ? "0px" : "var(--neko-radius-box)"),
              (e.style.borderTopRightRadius = n ? "0px" : "var(--neko-radius-box)"),
              (e.style.borderBottomLeftRadius = n ? "var(--neko-radius-box)" : "0px"),
              (e.style.borderBottomRightRadius = n ? "var(--neko-radius-box)" : "0px"),
              (this.textContent = n ? __nekoT("下移 ↓") : __nekoT("上移 ↑")));
          }));
        const e = t.parentNode.parentNode.parentNode.parentNode.querySelector("h2");
        e.parentNode?.appendChild(r);
      }
      nmColorMoveButton = r;
    }).observe(document.body, { childList: !0, subtree: !0 }),
    new MutationObserver(() => {
      if (nmBottomDock && nmBottomDock.isConnected) return;
      if (Date.now() - nmBottomDockGate < 300) return;
      nmBottomDockGate = Date.now();
      let e = nmBottomDock = document.querySelector("#nm-g");
      if (e) return;
      const n = () =>
        document.querySelector(".maplibregl-ctrl-bottom-left") ||
        document.querySelector(".absolute.bottom-3.left-3.z-30") ||
        document.querySelector("[class*='bottom-3'][class*='left-3']") ||
        document.querySelector("[class*='bottom-4'][class*='left-4']") ||
        document.querySelector("[class*='bottom-5'][class*='left-5']");
      if (!n() && !document.querySelector("#color-1") && !document.querySelector("canvas")) return;
      ((e = document.createElement("div")),
        (e.id = "nm-g"),
        e.setAttribute("data-neko-marble", "1"),
        (e.className = "fixed z-30"),
        (e.style.cssText =
          "\n            display: flex;\n            flex-direction: column;\n            gap: 8px;\n            bottom: 230px;\n            left: 12px;\n        "),
        (() => {
          let anchor = null;
          const t = () => {
            const el = anchor && anchor.isConnected ? anchor : (anchor = n());
            if (!el) return;
            const r = el.getBoundingClientRect();
            r.height > 0 && (e.style.bottom = Math.max(12, window.innerHeight - r.top + 8) + "px");
          };
          (t(), window.addEventListener("resize", t));
          // 底部控件位置主要随窗口尺寸变化；保留低频兜底，避免每 2s 查询 5 个选择器。
          setInterval(() => {
            "visible" === document.visibilityState && t();
          }, 5e3);
        })());
      nmBottomDock = e;
      const t = document.createElement("button");
      ((t.id = "nm-1L"),
      t.setAttribute("data-neko-marble", "1"),
        (t.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>'),
        (t.className = "btn btn-lg btn-square sm:btn-xl z-30 shadow-md text-base-content/80"),
        (t.title = __nekoT("查看错误像素坐标")),
        (t.onclick = function () {
          !(function (e) {
            if (!we || !we.mn || 0 === we.mn.size) return void e.Te(__nekoT("没有可用的瓦片数据。请先加载模板!"));
            const n = we.aggregateByColor("wrong");
            if (0 === n.length) return void e.ze(__nekoT("🎉 未发现错误像素!所有像素都与模板匹配!"));
            const t = n.reduce((e, n) => e + (n.total || 0), 0),
              r = document.createElement("div");
            ((r.id = "nm-1G"),
            r.setAttribute("data-neko-marble", "1"),
              (r.style.cssText =
                "\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    backdrop-filter: blur(8px);\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    z-index: 10000;\n    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n  "));
            const o = document.createElement("div");
            o.style.cssText =
              "\n    background: #1e293b;\n    color: #f1f5f9;\n    border-radius: 20px;\n    border: 1px solid #334155;\n    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);\n    backdrop-filter: blur(16px);\n    max-width: 390px;\n    width: 90%;\n    max-height: 85vh;\n    overflow: hidden;\n    display: flex;\n    flex-direction: column;\n    position: relative;\n  ";
            const a = document.createElement("div");
            a.style.cssText =
              "\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 14px 16px 12px 16px;\n    border-bottom: 1px solid #334155;\n    background: linear-gradient(135deg, #1e293b, #293548);\n  ";
            const i = document.createElement("h3");
            ((i.innerHTML = __nekoT("错误像素<br><span style=\"display:block;margin-top:2px;font-size:0.72em;font-weight:500;color:#94a3b8;-webkit-text-fill-color:#94a3b8;\">{0} 种颜色 · {1} 个像素</span>", [n.length, t])),
              (i.style.cssText =
                "\n    margin: 0;\n    font-size: 1.2em;\n    font-weight: 700;\n    background: linear-gradient(135deg, #f87171, #ef4444);\n    -webkit-background-clip: text;\n    -webkit-text-fill-color: transparent;\n    background-clip: text;\n  "));
            const s = document.createElement("button");
            ((s.textContent = "×"),
              (s.className = "nm-2n"),
              (s.style.cssText =
                "\n    background: none;\n    border: none;\n    color: var(--neko-md-on-surface-variant);\n    font-size: 20px;\n    cursor: pointer;\n    padding: 0;\n    width: 26px;\n    height: 26px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border-radius: 6px;\n  "),
              (s.onclick = () => document.body.removeChild(r)),
              (() => {
                const e = document.createElement("div");
                e.style.cssText = "flex: 1; min-width: 0;";
                const n = document.createElement("div");
                ((n.textContent = __nekoT("仅统计已加载且属于启用模板的瓦片")),
                  (n.style.cssText =
                    "font-size: 11px; color: #94a3b8; margin-top: 4px; line-height: 1.4; font-weight: 400;"),
                  e.appendChild(i),
                  e.appendChild(n),
                  a.appendChild(e));
              })(),
              a.appendChild(s));
            const l = document.createElement("div");
            l.style.cssText = "\n    padding: 14px 16px;\n    overflow-y: auto;\n    flex: 1;\n  ";
            const d = document.createElement("div");
            d.style.cssText = "\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n  ";
            const c = document.createElement("div");
            ((c.style.cssText =
              "\n    text-align: center;\n    padding: 40px;\n    color: var(--neko-md-on-surface-variant);\n    font-size: 14px;\n  "),
              (c.textContent = __nekoT("正在加载错误像素……")),
              d.appendChild(c),
              l.appendChild(d),
              o.appendChild(a),
              o.appendChild(l),
              r.appendChild(o),
              r.addEventListener("click", (e) => {
                e.target === r && document.body.removeChild(r);
              }),
              document.body.appendChild(r),
              requestAnimationFrame(() => {
                ((d.innerHTML = ""),
                  n.forEach((n, t) => {
                    const o = document.createElement("div");
                    o.style.cssText =
                      "\n        display: flex;\n        justify-content: space-between;\n        align-items: center;\n        padding: 8px 10px;\n        background: #334155;\n        border-radius: 6px;\n        border: 1px solid #475569;\n        gap: 8px;\n      ";
                    const [a, i, s] = n.color.split(",").map(Number),
                      l = document.createElement("div");
                    l.style.cssText = `\n        width: 16px;\n        height: 16px;\n        border-radius: 3px;\n        background: rgb(${a}, ${i}, ${s});\n        border: 1px solid rgba(255, 255, 255, 0.3);\n        flex-shrink: 0;\n      `;
                    const c = document.createElement("div");
                    ((c.style.cssText = "flex: 1; min-width: 0;"),
                      (c.innerHTML = __nekoT("\n        <div style=\"font-weight: 600; color: var(--neko-md-on-surface, #f1f5f9); margin-bottom: -5px; font-size: 0.9em;\">\n          RGB({0}, {1}, {2})\n        </div>\n        <div style=\"font-size: 0.8em; color: var(--neko-md-on-surface-variant);\">\n          {3} 个错误像素 • 分布在 {4} 个瓦片\n        </div>\n      ", [a, i, s, n.total, n.tiles])));
                    const m = document.createElement("button");
                    ((m.innerHTML = ae),
                      (m.title = __nekoT("飞行到此瓦片")),
                      (m.style.cssText =
                        "\n        padding: 6px;\n        border: none;\n        border-radius: 6px;\n        cursor: pointer;\n        min-width: 32px;\n        height: 32px;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        background: linear-gradient(135deg, #3b82f6, #2563eb);\n        color: white;\n        flex-shrink: 0;\n      "),
                      (m.onclick = () => {
                        const t = n.io,
                          o = n.so,
                          a = [n.no, n.oo, t, o],
                          i = document.querySelector("#nm-W"),
                          s = document.querySelector("#nm-X"),
                          l = document.querySelector("#nm-Y"),
                          d = document.querySelector("#nm-Z");
                        (i && (i.value = n.no), s && (s.value = n.oo), l && (l.value = t), d && (d.value = o));
                        const c = b(a);
                        if (c) {
                          const a = v(),
                            i = 19.5;
                          if ("openurl" === a) {
                            const e = `https://wplace.live/?lat=${c.lat}&lng=${c.t}&zoom=${i}`;
                            window.location.href = e;
                          } else be(c.lat, c.t, i);
                          (document.body.removeChild(r),
                            e.ze(
                              __nekoT("🧭 正在{0}到错误像素(瓦片 {1},{2} ({3}, {4}))!", ["openurl" === a ? __nekoT("打开链接") : __nekoT("飞行定位"), n.no, n.oo, t, o])
                            ));
                        } else e.Te(__nekoT("❌ 无法转换坐标！"));
                      }),
                      o.appendChild(l),
                      o.appendChild(c),
                      o.appendChild(m),
                      d.appendChild(o));
                  }));
              }));
          })(ye);
        }));
      const r = document.createElement("button");
      ((r.id = "nm-1E"),
      r.setAttribute("data-neko-marble", "1"),
        (r.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'),
        (r.className = "btn btn-lg btn-square sm:btn-xl z-30 shadow-md text-base-content/80"),
        (r.title = __nekoT("查看缺失像素坐标")),
        (r.onclick = function () {
          !(function (e) {
            if (!we || !we.mn || 0 === we.mn.size)
              return void e.Te(__nekoT("暂无瓦片统计数据：请先加载模板，并轻微平移或缩放地图以重新统计。"));
            const n = we.aggregateByColor("missing");
            if (0 === n.length) return void e.ze(__nekoT("🎉 未发现缺失像素!所有必需像素都已绘制或为错误像素。"));
            const t = n.reduce((e, n) => e + (n.total || 0), 0),
              r = document.createElement("div");
            ((r.id = "nm-1A"),
            r.setAttribute("data-neko-marble", "1"),
              (r.style.cssText =
                "\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100%;\n    height: 100%;\n    background: rgba(0, 0, 0, 0.8);\n    backdrop-filter: blur(8px);\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    z-index: 10000;\n    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n  "));
            const o = document.createElement("div");
            o.style.cssText =
              "\n    background: #1e293b;\n    color: #f1f5f9;\n    border-radius: 20px;\n    border: 1px solid #334155;\n    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);\n    backdrop-filter: blur(16px);\n    max-width: 390px;\n    width: 90%;\n    max-height: 85vh;\n    overflow: hidden;\n    display: flex;\n    flex-direction: column;\n    position: relative;\n  ";
            const a = document.createElement("div");
            a.style.cssText =
              "\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    padding: 14px 16px 12px 16px;\n    border-bottom: 1px solid #334155;\n    background: linear-gradient(135deg, #1e293b, #293548);\n  ";
            const i = document.createElement("h3");
            ((i.innerHTML = __nekoT("缺失像素<br><span style=\"display:block;margin-top:2px;font-size:0.72em;font-weight:500;color:#94a3b8;-webkit-text-fill-color:#94a3b8;\">{0} 种颜色 · {1} 个像素</span>", [n.length, t])),
              (i.style.cssText =
                "\n    margin: 0;\n    font-size: 1.2em;\n    font-weight: 700;\n    background: linear-gradient(135deg, #38bdf8, #0ea5e9);\n    -webkit-background-clip: text;\n    -webkit-text-fill-color: transparent;\n    background-clip: text;\n  "));
            const s = document.createElement("button");
            ((s.textContent = "×"),
              (s.className = "nm-2n"),
              (s.style.cssText =
                "\n    background: none;\n    border: none;\n    color: var(--neko-md-on-surface-variant);\n    font-size: 20px;\n    cursor: pointer;\n    padding: 0;\n    width: 26px;\n    height: 26px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    border-radius: 6px;\n  "),
              (s.onclick = () => document.body.removeChild(r)),
              (() => {
                const e = document.createElement("div");
                e.style.cssText = "flex: 1; min-width: 0;";
                const n = document.createElement("div");
                ((n.textContent = __nekoT("仅统计已加载且属于启用模板的瓦片")),
                  (n.style.cssText =
                    "font-size: 11px; color: #94a3b8; margin-top: 4px; line-height: 1.4; font-weight: 400;"),
                  e.appendChild(i),
                  e.appendChild(n),
                  a.appendChild(e));
              })(),
              a.appendChild(s));
            const l = document.createElement("div");
            l.style.cssText = "\n    padding: 14px 16px;\n    overflow-y: auto;\n    flex: 1;\n  ";
            const d = document.createElement("div");
            d.style.cssText = "\n    display: flex;\n    flex-direction: column;\n    gap: 6px;\n  ";
            const c = document.createElement("div");
            ((c.style.cssText =
              "\n    text-align: center;\n    padding: 40px;\n    color: var(--neko-md-on-surface-variant);\n    font-size: 14px;\n  "),
              (c.textContent = __nekoT("正在加载缺失像素……")),
              d.appendChild(c),
              l.appendChild(d),
              o.appendChild(a),
              o.appendChild(l),
              r.appendChild(o),
              r.addEventListener("click", (e) => {
                e.target === r && document.body.removeChild(r);
              }),
              document.body.appendChild(r),
              requestAnimationFrame(() => {
                ((d.innerHTML = ""),
                  n.forEach((n) => {
                    const t = document.createElement("div");
                    t.style.cssText =
                      "\n        display: flex;\n        justify-content: space-between;\n        align-items: center;\n        padding: 8px 10px;\n        background: #334155;\n        border-radius: 6px;\n        border: 1px solid #475569;\n        gap: 8px;\n      ";
                    const [o, a, i] = n.color.split(",").map(Number),
                      s = document.createElement("div");
                    s.style.cssText = `\n        width: 16px;\n        height: 16px;\n        border-radius: 3px;\n        background: rgb(${o}, ${a}, ${i});\n        border: 1px solid rgba(255, 255, 255, 0.3);\n        flex-shrink: 0;\n      `;
                    const l = document.createElement("div");
                    ((l.style.cssText = "flex: 1; min-width: 0;"),
                      (l.innerHTML = __nekoT("\n        <div style=\"font-weight: 600; color: var(--neko-md-on-surface, #f1f5f9); margin-bottom: -5px; font-size: 0.9em;\">\n          RGB({0}, {1}, {2})\n        </div>\n        <div style=\"font-size: 0.8em; color: var(--neko-md-on-surface-variant);\">\n          {3} 个缺失像素 • 分布在 {4} 个瓦片\n        </div>\n      ", [o, a, i, n.total, n.tiles])));
                    const c = document.createElement("button");
                    ((c.innerHTML = ae),
                      (c.title = __nekoT("飞行到此瓦片")),
                      (c.style.cssText =
                        "\n        padding: 6px;\n        border: none;\n        border-radius: 6px;\n        cursor: pointer;\n        min-width: 32px;\n        height: 32px;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        background: linear-gradient(135deg, #3b82f6, #2563eb);\n        color: white;\n        flex-shrink: 0;\n      "),
                      (c.onclick = () => {
                        const t = n.io,
                          o = n.so,
                          a = document.querySelector("#nm-W"),
                          i = document.querySelector("#nm-X"),
                          s = document.querySelector("#nm-Y"),
                          l = document.querySelector("#nm-Z");
                        (a && (a.value = n.no), i && (i.value = n.oo), s && (s.value = t), l && (l.value = o));
                        const d = b([n.no, n.oo, t, o]);
                        if (d) {
                          const a = v(),
                            i = 19.5;
                          if ("openurl" === a) {
                            const e = `https://wplace.live/?lat=${d.lat}&lng=${d.t}&zoom=${i}`;
                            window.location.href = e;
                          } else be(d.lat, d.t, i);
                          (document.body.removeChild(r),
                            e.ze(
                              __nekoT("🧭 正在{0}到缺失像素(瓦片 {1},{2} ({3}, {4}))!", ["openurl" === a ? __nekoT("打开链接") : __nekoT("飞行定位"), n.no, n.oo, t, o])
                            ));
                        } else e.Te(__nekoT("❌ 无法转换坐标！"));
                      }),
                      t.appendChild(s),
                      t.appendChild(l),
                      t.appendChild(c),
                      d.appendChild(t));
                  }));
              }));
          })(ye);
        }));
      const o = document.createElement("button");
      ((o.id = "nm-a"),
      o.setAttribute("data-neko-marble", "1"),
        (o.innerHTML =
          '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>'),
        (o.className = "btn btn-lg btn-square sm:btn-xl z-30 shadow-md text-base-content/80"),
        (o.title = __nekoT("错误地图视图")),
        Ne() && ((o.style.background = "linear-gradient(135deg, #10b981, #059669)"), (o.style.color = "white")),
        (o.onclick = function () {
          !(function () {
            const e = !Ne();
            ((function (e) {
              try {
                const n = JSON.stringify(!!e);
                ("undefined" != typeof GM_setValue && GM_setValue("nmErrorMap", n),
                  localStorage.setItem("nmErrorMap", n),
                  p("Error map setting saved:", e),
                  Promise.resolve()
                    .then(() => (oe(), B))
                    .then((e) => {
                      e.S();
                    }));
              } catch (e) {
                console.error("❌ Failed to save error map setting:", e);
              }
            })(e),
              we && we.Nt(e),
              we.F &&
                we.F.length > 0 &&
                (we.Yn(!1),
                setTimeout(() => {
                  we.Yn(!0);
                }, 50)));
          })();
          const e = Ne();
          (e
            ? ((this.style.background = "linear-gradient(135deg, #10b981, #059669)"), (this.style.color = "white"))
            : ((this.style.background = ""), (this.style.color = "")),
            ye.ze(__nekoT("错误地图已{0}!{1}", [e ? __nekoT("启用") : __nekoT("禁用"), e ? __nekoT("绿色=正确，红色=错误像素") : __nekoT("已恢复正常视图")])));
        }),
        e.appendChild(t),
        e.appendChild(r),
        e.appendChild(o),
        document.body.appendChild(e));
    }).observe(document.body, { childList: !0, subtree: !0 }),
    (() => {
      const e = () => {
        try {
          const e = document.createElement("i");
          (document.body.appendChild(e), e.remove());
        } catch (e) {}
      };
      (e(), setTimeout(e, 1500), setTimeout(e, 4e3));
    })(),
    p("🎹 [Keyboard Shortcuts] Initializing X+Click shortcut for enhanced colors..."),
    document.addEventListener("keydown", (e) => {
      if (nmIsTypingTarget(e)) return;
      "KeyX" !== e.code ||
        e.repeat ||
        ((Le = !0),
        (document.body.style.cursor = "crosshair"),
        void 0 !== ye && ye.ze && ye.ze(__nekoT("🎹 X 模式：点击一种颜色即可仅对该颜色启用增强模式")),
        p("🎹 [X-Mode] Enhanced selection mode ACTIVATED"));
    }),
    document.addEventListener("keyup", (e) => {
      "KeyX" === e.code &&
        ((Le = !1), (document.body.style.cursor = ""), p("🎹 [X-Mode] Enhanced selection mode DEACTIVATED"));
    }),
    document.addEventListener(
      "click",
      function (e) {
        if (!Le) return;
        const n = e.target.closest('button[id^="color-"]');
        if (!n) return;
        (e.preventDefault(), e.stopPropagation());
        const t = n.id,
          r = ze[t];
        if (!r) return void console.warn(`🎹 [X-Mode] Unknown color ID: ${t}`);
        if ("color-0" === t) return void (void 0 !== ye && ye.ze && ye.ze(__nekoT("🎹 X 模式:无法增强透明颜色")));
        p(`🎹 [X-Mode] Processing color: ${t} -> RGB(${r.join(", ")})`);
        const o = nmFilterTemplate();
        if (o)
          try {
            (o.enhancedColors.clear(),
              p("🎹 [X-Mode] Cleared all enhanced colors"),
              o.He(r),
              p(`🎹 [X-Mode] Enhanced mode enabled for RGB(${r.join(", ")})`),
              Fe());
            const e = n.getAttribute("aria-label") || t;
            (void 0 !== ye && ye.ze && ye.ze(__nekoT("✅ 已为 {0} 启用增强模式", [e])),
              _e()
                .then(() => {
                  p("🎹 [X-Mode] Template refreshed with new enhanced color");
                })
                .catch((e) => {
                  console.error("🎹 [X-Mode] Error refreshing template:", e);
                }));
            const a = document.getElementById("nm-h");
            a &&
              (a.remove(),
              setTimeout(() => {
                Ie();
              }, 100));
          } catch (e) {
            (console.error("🎹 [X-Mode] Error processing enhanced color:", e),
              void 0 !== ye && ye.Te && ye.Te(__nekoT("🎹 X 模式：设置增强颜色失败")));
          }
        else void 0 !== ye && ye.Te && ye.Te(__nekoT("🎹 X 模式：未加载模板"));
      },
      !0
    ),
    p("[Keyboard Shortcuts] X+Click shortcut initialized successfully"),
    !document.getElementById("nm-r"))
  ) {
    const e = document.createElement("style");
    ((e.id = "nm-r"),
      (e.textContent =
        "\n    #nm-w {\n      display: flex;\n      align-items: center;\n    }\n    #nm-d {\n      margin-right: 0px;\n    }\n    #nm-2 {\n      margin: 0;\n      flex: 1;\n    }\n  "),
      document.head.appendChild(e));
  }
  if (!document.getElementById("nm-tune")) {
    const e = document.createElement("style");
    ((e.id = "nm-tune"),
      (e.textContent =
        "\n    #nm-s > div {\n      justify-content: flex-start !important;\n    }\n    #nm-s > div > p,\n    #nm-s > div > span,\n    #nm-s > div > div:last-child {\n      text-align: left !important;\n    }\n    #nm-M > div svg {\n      width: 24px !important;\n      height: 24px !important;\n    }\n    #nm-1 > div:first-child > button, #nm-template-actions > div > button,\n    #nm-I,\n    #nm-J,\n    #nm-l,\n    #nm-i,\n    #nm-E,\n    #nm-11,\n    #nm-q,\n    #nm-L,\n    #nm-6 {\n      min-height: 40px !important;\n    }\n    /* ===== 折叠态：插件图标 + 颜色过滤 + 展开按钮，一行横向排布 ===== */\n    #nm--.nm-collapsed {\n      width: auto !important;\n      max-width: none !important;\n      min-width: 0 !important;\n      height: auto !important;\n      padding: 4px !important;\n    }\n    #nm--.nm-collapsed > *:not(.nm-hdr) {\n      display: none !important;\n    }\n    #nm--.nm-collapsed .nm-hdr {\n      display: flex !important;\n      align-items: center;\n      justify-content: center;\n      gap: 6px;\n      padding: 6px 8px !important;\n      border-bottom: none !important;\n      position: static !important;\n    }\n    #nm--.nm-collapsed .nm-version {\n      display: none !important;\n    }\n    #nm--.nm-collapsed .nm-toggle {\n      display: inline-flex !important;\n    }\n    #nm--.nm-collapsed .nm-toggle svg {\n      transform: rotate(180deg);\n    }\n    #nm--.nm-collapsed #nm-i,\n    #nm--.nm-collapsed > #nm-i {\n      position: static !important;\n      left: auto !important;\n      top: auto !important;\n      transform: none !important;\n      width: 34px !important;\n      height: 34px !important;\n      min-width: 0 !important;\n      min-height: 0 !important;\n      margin: 0 !important;\n      padding: 0 !important;\n      gap: 0 !important;\n      display: inline-flex !important;\n      align-items: center;\n      justify-content: center;\n      border-radius: 8px !important;\n      z-index: auto !important;\n      flex: 0 0 auto;\n    }\n    #nm--.nm-collapsed #nm-i svg {\n      width: 16px !important;\n      height: 16px !important;\n      margin: 0 !important;\n    }\n    #nm-g {\n      z-index: 30;\n    }\n    #nm-g > button {\n      width: 44px !important;\n      height: 44px !important;\n      min-width: 44px !important;\n      display: inline-flex !important;\n      align-items: center;\n      justify-content: center;\n      font-size: 18px !important;\n      line-height: 1 !important;\n      border-radius: 12px !important;\n      border: 1px solid var(--neko-border) !important;\n      background: var(--neko-card) !important;\n      color: var(--neko-text) !important;\n      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);\n      cursor: pointer;\n      transition: all 0.15s ease;\n    }\n    #nm-g > button:hover {\n      background: var(--neko-card-hover) !important;\n      transform: translateY(-1px);\n    }\n  "),
      document.head.appendChild(e));
  }
  function Me(e, n, t, r = null) {
    if (!document.getElementById("nm-b")) {
      const e = document.createElement("style");
      ((e.id = "nm-b"),
        (e.textContent =
          "\n      .nmcd-overlay-backdrop { \n        position: fixed;\n        top: 0;\n        left: 0;\n        width: 100%;\n        height: 100%;\n        background: rgba(0, 0, 0, 0.9);\n        backdrop-filter: blur(12px);\n        display: flex;\n        justify-content: center;\n        align-items: center;\n        z-index: 15000;\n        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n        animation: nmcd-fadeIn 0.2s ease-out;\n      }\n      \n      @keyframes nmcd-fadeIn {\n        from { opacity: 0; }\n        to { opacity: 1; }\n      }\n      \n      @keyframes nmcd-slideIn {\n        from { \n          opacity: 0;\n          transform: translate(-50%, -50%) scale(0.9) translateY(20px);\n        }\n        to { \n          opacity: 1;\n          transform: translate(-50%, -50%) scale(1) translateY(0);\n        }\n      }\n      \n      .nmcd-container { \n        position: fixed;\n        top: 50%;\n        left: 50%;\n        transform: translate(-50%, -50%);\n        background: var(--neko-slate-900, #0f172a);\n        color: var(--neko-slate-100, #f1f5f9);\n        border-radius: 16px;\n        border: 1px solid var(--neko-slate-700, #334155);\n        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1);\n        backdrop-filter: blur(16px);\n        max-width: 400px;\n        width: 90%;\n        overflow: hidden;\n        animation: nmcd-slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n      }\n      \n      .nmcd-container::before {\n        content: '';\n        position: absolute;\n        inset: 0;\n        border-radius: 16px;\n        background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.05));\n        pointer-events: none;\n      }\n      \n      .nmcd-header { \n        padding: 20px 24px 16px 24px;\n        border-bottom: 1px solid var(--neko-slate-700, #334155);\n        background: linear-gradient(135deg, var(--neko-slate-800, #1e293b), var(--neko-slate-750, #293548));\n        position: relative;\n        z-index: 1;\n      }\n      \n      .nmcd-title {\n        margin: 0;\n        font-size: 1.25em;\n        font-weight: 700;\n        text-align: center;\n        letter-spacing: -0.025em;\n        background: linear-gradient(135deg, var(--neko-red-400, #f87171), var(--neko-red-500, #ef4444));\n        -webkit-background-clip: text;\n        -webkit-text-fill-color: transparent;\n        background-clip: text;\n      }\n      \n      .nmcd-content { \n        padding: 20px 24px;\n        position: relative;\n        z-index: 1;\n        text-align: center;\n      }\n      \n      .nmcd-message {\n        color: var(--neko-slate-300, #cbd5e1);\n        line-height: 1.6;\n        white-space: pre-line;\n        font-size: 0.95em;\n      }\n      \n      .nmcd-footer { \n        display: flex;\n        gap: 12px;\n        justify-content: center;\n        align-items: center;\n        padding: 16px 24px 20px 24px;\n        border-top: 1px solid var(--neko-slate-700, #334155);\n        background: linear-gradient(135deg, var(--neko-slate-800, #1e293b), var(--neko-slate-750, #293548));\n        position: relative;\n        z-index: 1;\n      }\n      \n      .nmcd-btn {\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        height: 40px;\n        padding: 0 20px;\n        min-width: 100px;\n        border-radius: 10px;\n        border: 1px solid;\n        font-size: 0.9em;\n        font-weight: 600;\n        white-space: nowrap;\n        cursor: pointer;\n        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n        position: relative;\n        overflow: hidden;\n        flex: 1;\n      }\n      \n      .nmcd-btn::before {\n        content: '';\n        position: absolute;\n        inset: 0;\n        border-radius: 10px;\n        background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));\n        opacity: 0;\n        transition: opacity 0.2s ease;\n      }\n      \n      .nmcd-btn:hover::before {\n        opacity: 1;\n      }\n      \n      .nmcd-btn:hover {\n        transform: translateY(-2px);\n        box-shadow: 0 8px 25px rgba(0,0,0,0.4);\n      }\n      \n      .nmcd-btn:active {\n        transform: translateY(0);\n      }\n      \n      .nmcd-btn-danger {\n        background: linear-gradient(135deg, var(--neko-red-500, #ef4444), var(--neko-red-600, #dc2626));\n        color: white;\n        border-color: var(--neko-red-600, #dc2626);\n      }\n      \n      .nmcd-btn-danger:hover {\n        background: linear-gradient(135deg, var(--neko-red-600, #dc2626), var(--neko-red-700, #b91c1c));\n        box-shadow: 0 8px 25px rgba(239, 68, 68, 0.5);\n      }\n      \n      .nmcd-btn-secondary {\n        background: var(--neko-slate-700, #334155);\n        color: var(--neko-slate-100, #f1f5f9);\n        border-color: var(--neko-slate-600, #475569);\n      }\n      \n      .nmcd-btn-secondary:hover {\n        background: var(--neko-slate-600, #475569);\n      }\n      \n      @media (max-width: 520px) {\n        .nmcd-container {\n          width: 95%;\n        }\n        \n        .nmcd-btn {\n          min-width: 80px;\n          height: 36px;\n          font-size: 0.85em;\n        }\n        \n        .nmcd-header, .nmcd-content, .nmcd-footer {\n          padding-left: 20px;\n          padding-right: 20px;\n        }\n      }\n    "),
        document.head.appendChild(e));
    }
    const o = document.createElement("div");
    o.className = "nmcd-overlay-backdrop";
    o.setAttribute("data-neko-marble", "1");
    // 统一关闭路径：解绑 keydown、判空移除节点，避免 Esc 对已移除节点 removeChild 抛 NotFoundError。
    let nmClosed = !1;
    function nmOnKey(e) {
      "Escape" === e.key && nmClose(r);
    }
    function nmClose(cb) {
      if (nmClosed) return;
      nmClosed = !0;
      (document.removeEventListener("keydown", nmOnKey), o.isConnected && o.remove(), cb && cb());
    }
    const a = document.createElement("div");
    a.className = "nmcd-container";
    const i = document.createElement("div");
    i.className = "nmcd-header";
    const s = document.createElement("h3");
    ((s.className = "nmcd-title"), (s.textContent = e), i.appendChild(s));
    const l = document.createElement("div");
    l.className = "nmcd-content";
    const d = document.createElement("p");
    ((d.className = "nmcd-message"), (d.textContent = n), l.appendChild(d));
    const c = document.createElement("div");
    if (((c.className = "nmcd-footer"), t)) {
      const e = document.createElement("button");
      ((e.className = "nmcd-btn nmcd-btn-danger"),
        (e.textContent = __nekoT("删除")),
        e.addEventListener("click", () => {
          nmClose(t);
        }));
      const n = document.createElement("button");
      ((n.className = "nmcd-btn nmcd-btn-secondary"),
        (n.textContent = __nekoT("取消")),
        n.addEventListener("click", () => {
          nmClose(r);
        }),
        c.appendChild(n),
        c.appendChild(e));
    } else {
      const e = document.createElement("button");
      ((e.className = "nmcd-btn nmcd-btn-secondary"),
        (e.textContent = __nekoT("确定")),
        (e.style.flex = "none"),
        (e.style.minWidth = "120px"),
        e.addEventListener("click", () => {
          nmClose(r);
        }),
        c.appendChild(e),
        setTimeout(() => e.focus(), 100));
    }
    (a.appendChild(i),
      a.appendChild(l),
      a.appendChild(c),
      o.appendChild(a),
      o.addEventListener("click", (e) => {
        e.target === o && nmClose(r);
      }));
    (document.addEventListener("keydown", nmOnKey),
      document.body.appendChild(o),
      t &&
        setTimeout(() => {
          const e = c.querySelector(".nmcd-btn-secondary");
          e && e.focus();
        }, 100));
  }
  /** 每个像素的平均绘制耗时（秒），用于估算剩余完成时间 */
  const SECONDS_PER_PIXEL = 30;
  /** 把秒数格式化为 “X天X小时X分X秒” */
  function formatDuration(e) {
    const n = Math.max(0, Math.floor(Number(e) || 0)),
      t = Math.floor(n / 86400),
      r = Math.floor((n % 86400) / 3600),
      o = Math.floor((n % 3600) / 60),
      a = n % 60;
    // 省略前导的零值单位：预估常以“分钟/秒”为主，不再显示“0天0小时”。
    if (t > 0) return __nekoT("{0}天{1}小时{2}分{3}秒", [t, r, o, a]);
    if (r > 0) return __nekoT("{0}小时{1}分{2}秒", [r, o, a]);
    if (o > 0) return __nekoT("{0}分{1}秒", [o, a]);
    return __nekoT("{0}秒", [a]);
  }
  /* nm-filter-template:start */
  /* 颜色过滤的“当前模板”选择状态：只存稳定 key（与 nn.templates 的键一致），不放模板 JSON。 */
  const NM_FILTER_TPL_KEY = "nmcf-filter-template";
  /* 面板重建令牌：快速切换选择器/批量操作时，丢弃过期的异步构建结果，避免出现两个 #nm-h。 */
  let nmcfBuildToken = 0;

  function nmTemplateKey(tpl) {
    return tpl ? `${tpl.C} ${tpl.Ne}` : "";
  }

  /** 已启用模板，按 C 升序（与 D() 的排序一致）；禁用模板不参与渲染，也不列进选择器。 */
  function nmFilterTemplateList() {
    return ((we && we.F) || [])
      .filter((tpl) => we.On(nmTemplateKey(tpl)))
      .slice()
      .sort((a, b) => (a.C || 0) - (b.C || 0));
  }

  function nmReadFilterTemplateKey() {
    try {
      return localStorage.getItem(NM_FILTER_TPL_KEY) || "";
    } catch (e) {
      return "";
    }
  }

  /** 当前过滤模板：保存值 → 智能检测单模板 → 第一个启用模板。不写回 localStorage。 */
  function nmFilterTemplate() {
    const list = nmFilterTemplateList();
    if (0 === list.length) return null;

    const savedKey = nmReadFilterTemplateKey();
    const saved = savedKey && list.find((tpl) => nmTemplateKey(tpl) === savedKey);
    if (saved) return saved;

    if (we && we.fn && we.gn && 1 === we.gn.size) {
      const only = Array.from(we.gn)[0];
      const smart = list.find((tpl) => nmTemplateKey(tpl) === only);
      if (smart) return smart;
    }

    return list[0];
  }

  function nmSetFilterTemplate(tpl) {
    try {
      if (tpl) localStorage.setItem(NM_FILTER_TPL_KEY, nmTemplateKey(tpl));
      else localStorage.removeItem(NM_FILTER_TPL_KEY);
    } catch (e) {}
  }

  /** 确保 Vn 已构建（模板位图里出现过的颜色），返回 { "r,g,b": {count, enabled} } 或 null。 */
  function nmEnsureTemplatePalette(tpl) {
    if (!tpl) return null;
    if (!tpl.Vn || 0 === Object.keys(tpl.Vn).length) {
      try {
        tpl.Vn = we.it(tpl);
      } catch (e) {
        console.warn("[Filter Template] Failed to build palette for", tpl.displayName, e);
        return null;
      }
    }
    return tpl.Vn || null;
  }
  /* nm-filter-template:end */

  function Ie() {
    if (!we.F || 0 === we.F.length) return void ye.Te(__nekoT("没有可用于颜色过滤的模板!"));
    const Q = nmFilterTemplate();
    if (!Q) return void ye.Te(__nekoT("没有可用于颜色过滤的模板!"));
    const nmcfToken = ++nmcfBuildToken;
    const e = document.getElementById("nm-h");
    (e && e.remove(), p("[Color Filter] Starting color filter overlay build..."));
    const n = Ue();
    (p("[Color Filter] Mobile mode: " + (n ? "enabled" : "disabled")),
      Promise.resolve()
        .then(() => (f(), l))
        .then((e) => {
          if (nmcfToken !== nmcfBuildToken) return;
          const t = e.l;
          p("[Color Filter] Calculating pixel statistics...");
          /* 只算选中模板自己的像素：卡片数字/进度概览不再混入其他模板。 */
          const r = we.rt(0, !0, nmTemplateKey(Q));
          p("[Color Filter] Pixel statistics received:", r);
          try {
            /* 主面板调色板左侧的剩余数徽标仍按全部启用模板统计。 */
            Ae(nmCachedProgressStats());
          } catch (e) {
            console.warn("Failed to update palette left badges:", e);
          }
          let o = 0,
            a = 0,
            i = 0,
            s = 0;
          const l = JSON.parse(localStorage.getItem("nmcf-excluded-colors") || "[]");
          for (const [e, n] of Object.entries(r)) {
            l.includes(e) || ((o += n.st || 0), (a += n.Ln || 0), (i += n.lt || 0), (s += n._n || 0));
          }
          let d, c, m;
          if (we.kt())
            if (((c = a), (m = o), m > 0))
              if (c === m) d = 100;
              else {
                const e = (c / m) * 100;
                d = Math.min(Math.round(100 * e) / 100, 99.99);
              }
            else d = 0;
          else if (((c = a), (m = o), m > 0))
            if (c === m) d = 100;
            else {
              const e = (c / m) * 100;
              d = Math.min(Math.round(100 * e) / 100, 99.99);
            }
          else d = 0;
          if (!document.getElementById("nmcf-styles")) {
            const e = document.createElement("style");
            ((e.id = "nmcf-styles"),
              (e.textContent =
                "\n        :root { \n          --neko-slate-50: #f8fafc; --neko-slate-100: #f1f5f9; --neko-slate-200: #e2e8f0; --neko-slate-300: #cbd5e1; \n          --neko-slate-400: #94a3b8; --neko-slate-500: #64748b; --neko-slate-600: #475569; --neko-slate-700: #334155; \n          --neko-slate-750: #293548; --neko-slate-800: #1e293b; --neko-slate-900: #0f172a; --neko-slate-950: #020617;\n          --neko-blue-400: #60a5fa; --neko-blue-500: #3b82f6; --neko-blue-600: #2563eb; --neko-blue-700: #1d4ed8;\n          --neko-emerald-400: #34d399; --neko-emerald-500: #10b981; --neko-emerald-600: #059669; --neko-emerald-700: #047857;\n          --neko-cf-bg: var(--neko-slate-900); --neko-cf-card: var(--neko-slate-800); --neko-cf-border: var(--neko-slate-700); \n          --neko-cf-muted: var(--neko-slate-400); --neko-cf-text: var(--neko-slate-100); --neko-cf-text-muted: var(--neko-slate-300);\n        }\n        .nmcf-overlay { \n          width: min(94vw, 1810px); max-height: 92vh; background: var(--neko-cf-bg); color: var(--neko-cf-text); \n          border-radius: 20px; border: 1px solid var(--neko-cf-border); \n          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.05); \n          display: flex; flex-direction: column; overflow: hidden; \n          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; \n          backdrop-filter: blur(16px); position: relative;\n        }\n        .nmcf-overlay::before {\n          content: ''; position: absolute; inset: 0; border-radius: 20px; \n          background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(16, 185, 129, 0.05)); \n          pointer-events: none;\n        }\n        .nmcf-header { \n          display: flex; flex-direction: column; padding: 16px 20px 12px 20px; \n          border-bottom: 1px solid var(--neko-cf-border); \n          background: linear-gradient(135deg, var(--neko-slate-800), var(--neko-slate-750)); \n          position: relative; z-index: 1;\n        }\n        .nmcf-content { padding: 20px; overflow: auto; position: relative; z-index: 1; }\n        .nmcf-footer { \n          display: flex; gap: 12px; justify-content: center; align-items: center; padding: 16px 20px; \n          border-top: 1px solid var(--neko-cf-border); \n          background: linear-gradient(135deg, var(--neko-slate-800), var(--neko-slate-750)); \n          position: relative; z-index: 1;\n        }\n        .nmcf-btn { \n          display: inline-flex; align-items: center; justify-content: center; height: 40px; \n          padding: 0 18px; min-width: 120px; border-radius: 12px; border: 1px solid var(--neko-cf-border); \n          font-size: 0.9em; font-weight: 600; white-space: nowrap; cursor: pointer; \n          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); position: relative; overflow: hidden;\n          background: var(--neko-slate-700); color: var(--neko-cf-text);\n        }\n        .nmcf-btn::before {\n          content: ''; position: absolute; inset: 0; border-radius: 12px; \n          background: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05)); \n          opacity: 0; transition: opacity 0.2s ease;\n        }\n        .nmcf-btn:hover::before { opacity: 1; }\n        .nmcf-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(0,0,0,0.3); }\n        .nmcf-btn.success { \n          background: linear-gradient(135deg, var(--neko-emerald-500), var(--neko-emerald-600)); \n          color: white; border-color: var(--neko-emerald-600);\n        }\n        .nmcf-btn.success:hover { \n          background: linear-gradient(135deg, var(--neko-emerald-600), var(--neko-emerald-700)); \n          box-shadow: 0 8px 25px rgba(16, 185, 129, 0.4);\n        }\n        .nmcf-btn.primary { \n          background: linear-gradient(135deg, var(--neko-blue-500), var(--neko-blue-600)); \n          color: white; border-color: var(--neko-blue-600);\n        }\n        .nmcf-btn.primary:hover { \n          background: linear-gradient(135deg, var(--neko-blue-600), var(--neko-blue-700)); \n          box-shadow: 0 8px 25px rgba(59, 130, 246, 0.4);\n        }\n        .nmcf-input { \n          width: 100%; height: 44px; padding: 12px 16px; border-radius: 12px; \n          border: 1px solid var(--neko-cf-border); background: var(--neko-slate-800); color: var(--neko-cf-text); \n          outline: none; font-size: 0.95em; transition: all 0.2s ease;\n        }\n        .nmcf-input:focus { \n          border-color: var(--neko-blue-500); \n          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2), 0 4px 12px rgba(59, 130, 246, 0.15); \n        }\n        @media (max-width: 520px) { .nmcf-btn { min-width: 100px; height: 36px; font-size: 0.85em; } }\n        \n        /* View toggle guards - prevent grid/list overlap */\n        .nmcf-view-container .nmcf-grid { display: grid; }\n        .nmcf-view-container .nmcf-list { display: none; }\n        .nmcf-view-container.list-mode .nmcf-grid { display: none !important; }\n        .nmcf-view-container.list-mode .nmcf-list { display: flex !important; }\n        \n        /* Mobile Mode will be applied dynamically via applyMobileModeToColorFilter() */\n      "),
              document.head.appendChild(e));
          }
          if (!localStorage.getItem("nmcf-excluded-colors-pending")) {
            const e = localStorage.getItem("nmcf-excluded-colors") || "[]";
            localStorage.setItem("nmcf-excluded-colors-pending", e);
          }
          const u = document.createElement("div");
          ((u.id = "nm-h"),
          u.setAttribute("data-neko-marble", "1"),
            (u.style.cssText = `\n      position: fixed;\n      top: 50%;\n      left: 50%;\n      transform: translate(-50%, -50%);\n      z-index: 9001;\n      ${n ? "max-width: 95vw; max-height: 90vh;" : ""}\n    `),
            (u.className = "nmcf-overlay"));
          const h = document.createElement("div");
          ((h.className = "nmcf-header"),
            (h.style.cssText = "cursor: move; user-select:none; flex-shrink:0; flex-direction: column;"));
          const g = document.createElement("div");
          ((g.className = "nmcf-drag-bar"),
            (g.style.cssText =
              "\n      background: linear-gradient(90deg, #475569 0%, #64748b 50%, #475569 100%);\n      border-radius: 4px;\n      cursor: grab;\n      width: 100%;\n      height: 6px;\n      margin-bottom: 8px;\n      opacity: 0.8;\n      transition: opacity 0.2s ease;\n    "),
            g.addEventListener("mouseenter", () => {
              g.style.opacity = "1";
            }),
            g.addEventListener("mouseleave", () => {
              g.style.opacity = "0.8";
            }));
          const b = document.createElement("div");
          b.style.cssText =
            "\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      width: 100%;\n    ";
          const f = document.createElement("h2");
          f.textContent = __nekoT("模板颜色过滤");
          const x = n ? "1.2em" : "1.5em";
          f.style.cssText = `\n      margin: 0; \n      font-size: ${x}; \n      font-weight: 700;\n      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;\n      text-align: center;\n      flex: 1;\n      pointer-events: none;\n      letter-spacing: -0.025em;\n      background: linear-gradient(135deg, var(--neko-slate-100), var(--neko-slate-300));\n      -webkit-background-clip: text;\n      -webkit-text-fill-color: transparent;\n      background-clip: text;\n    `;
          const v = document.createElement("button");
          v.textContent = "✕";
          const y = n ? "32px" : "36px",
            w = n ? "14px" : "16px";
          ((v.style.cssText = `\n      background: linear-gradient(135deg, #ef4444, #dc2626);\n      border: 1px solid rgba(239, 68, 68, 0.3);\n      color: white;\n      width: ${y};\n      height: ${y};\n      border-radius: 12px;\n      cursor: pointer;\n      font-size: ${w};\n      font-weight: 600;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n      position: relative;\n      overflow: hidden;\n    `),
            (v.onmouseover = () => {
              ((v.style.transform = "translateY(-1px) scale(1.05)"),
                (v.style.boxShadow = "0 6px 20px rgba(239, 68, 68, 0.4)"));
            }),
            (v.onmouseout = () => {
              ((v.style.transform = ""), (v.style.boxShadow = ""));
            }),
            v.addEventListener(
              "touchstart",
              () => {
                ((v.style.transform = ""), (v.style.boxShadow = ""));
              },
              { passive: !0 }
            ),
            (v.onclick = () => {
              (localStorage.removeItem("nmcf-excluded-colors-pending"), u.remove());
            }));
          const k = document.createElement("button");
          ((k.innerHTML =
            '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-settings"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.8a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>'),
            (k.style.cssText = `\n      background: linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700));\n      border: 1px solid var(--neko-slate-500);\n      color: var(--neko-slate-200);\n      width: ${y};\n      height: ${y};\n      border-radius: 12px;\n      cursor: pointer;\n      font-size: ${w};\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      margin-right: 12px;\n      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n      position: relative;\n      overflow: hidden;\n    `),
            (k.onmouseover = () => {
              ((k.style.transform = "translateY(-1px) scale(1.05)"),
                (k.style.background = "linear-gradient(135deg, var(--neko-slate-500), var(--neko-slate-600))"),
                (k.style.boxShadow = "0 6px 20px rgba(71, 85, 105, 0.3)"));
            }),
            (k.onmouseout = () => {
              ((k.style.transform = ""),
                (k.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"),
                (k.style.boxShadow = ""));
            }),
            k.addEventListener(
              "touchstart",
              () => {
                ((k.style.transform = ""),
                  (k.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"),
                  (k.style.boxShadow = ""));
              },
              { passive: !0 }
            ),
            (k.onclick = () => fn()));
          const C = document.createElement("button");
          ((C.innerHTML =
            '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/></svg>'),
            (C.title = __nekoT("切换网格/列表视图")),
            (C.style.cssText = `\n      background: linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700));\n      border: 1px solid var(--neko-slate-500);\n      color: var(--neko-slate-200);\n      width: ${y};\n      height: ${y};\n      border-radius: 12px;\n      cursor: pointer;\n      font-size: ${w};\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      margin-right: 12px;\n      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n      position: relative;\n      overflow: hidden;\n    `));
          let S = "list" === localStorage.getItem("nmcf-view-preference");
          ((C.onmouseover = () => {
            ((C.style.transform = "translateY(-1px) scale(1.05)"),
              (C.style.background = "linear-gradient(135deg, var(--neko-slate-500), var(--neko-slate-600))"),
              (C.style.boxShadow = "0 6px 20px rgba(71, 85, 105, 0.3)"));
          }),
            (C.onmouseout = () => {
              ((C.style.transform = ""),
                (C.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"),
                (C.style.boxShadow = ""));
            }),
            C.addEventListener(
              "touchstart",
              () => {
                ((C.style.transform = ""),
                  (C.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"),
                  (C.style.boxShadow = ""));
              },
              { passive: !0 }
            ),
            (C.onclick = () => {
              if (
                ((S = !S),
                localStorage.setItem("nmcf-view-preference", S ? "list" : "grid"),
                S && nmEnsureListBuilt(),
                S
                  ? (K.classList.add("list-mode"),
                    (C.innerHTML =
                      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'),
                    (C.title = __nekoT("切换到网格视图")))
                  : (K.classList.remove("list-mode"),
                    (C.innerHTML =
                      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/></svg>'),
                    (C.title = __nekoT("切换到列表视图"))),
                K.offsetHeight,
                void 0 !== D && D.value && ne(D.value),
                void 0 !== F && F.value.trim())
              ) {
                const e = F.value.toLowerCase().trim();
                (S
                  ? Array.from(X.querySelectorAll("[data-color-item]"))
                  : Array.from(Z.querySelectorAll("[data-color-item]"))
                ).forEach((n) => {
                  n.getAttribute("data-color-name").toLowerCase().includes(e)
                    ? (n.style.display = "flex")
                    : (n.style.display = "none");
                });
              }
            }));
          const $ = document.createElement("button");
          (($.innerHTML =
            '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'),
            ($.title = __nekoT("切换紧凑颜色列表")),
            ($.style.cssText = `\n      background: linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700));\n      border: 1px solid var(--neko-slate-500);\n      color: var(--neko-slate-200);\n      width: ${y};\n      height: ${y};\n      border-radius: 12px;\n      cursor: pointer;\n      font-size: ${w};\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      margin-right: 12px;\n      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n      position: relative;\n      overflow: hidden;\n    `),
            ($.onmouseover = () => {
              (($.style.transform = "translateY(-1px) scale(1.05)"),
                ($.style.background = "linear-gradient(135deg, var(--neko-slate-500), var(--neko-slate-600))"),
                ($.style.boxShadow = "0 6px 20px rgba(71, 85, 105, 0.3)"));
            }),
            ($.onmouseout = () => {
              (($.style.transform = ""),
                ($.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"),
                ($.style.boxShadow = ""));
            }),
            $.addEventListener(
              "touchstart",
              () => {
                (($.style.transform = ""),
                  ($.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"),
                  ($.style.boxShadow = ""));
              },
              { passive: !0 }
            ),
            b.appendChild(f),
            b.appendChild(C),
            b.appendChild($),
            b.appendChild(k),
            b.appendChild(v),
            h.appendChild(g),
            h.appendChild(b));
          let nmcfWrongNoteEl = null,
            nmcfWrongTotal = 0;
          const E = document.createElement("div");
          ((E.style.cssText =
            "\n      background: linear-gradient(135deg, var(--neko-slate-800), var(--neko-slate-750));\n      border: 1px solid var(--neko-cf-border);\n      border-radius: 16px;\n      padding: 20px;\n      margin-bottom: 24px;\n      color: var(--neko-cf-text);\n      text-align: center;\n      position: relative;\n      overflow: hidden;\n    "),
            (E.innerHTML = __nekoT("\n      <div style=\"\n        position: absolute; inset: 0; \n        background: radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.1), transparent 50%),\n                    radial-gradient(circle at 80% 80%, rgba(16, 185, 129, 0.08), transparent 50%);\n        pointer-events: none;\n      \"></div>\n      <div style=\"position: relative; z-index: 1;\">\n        <div style=\"\n          font-size: 1.2em; font-weight: 700; margin-bottom: 12px; \n          color: var(--neko-cf-text);\n        \">\n          <span style=\"margin-right: 8px;display:inline-flex;align-items:center;\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 20v-8\"/><path d=\"M11 20V5\"/><path d=\"M17 20v-6\"/><path d=\"M2 20h20\"/></svg></span>\n          <span style=\"\n            background: linear-gradient(135deg, var(--neko-blue-400), var(--neko-emerald-400));\n            -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;\n          \">{0}</span>\n        </div>\n        <div style=\"font-size: 0.95em; color: var(--neko-cf-text-muted); margin-bottom: 16px; line-height: 1.5;\">\n          {1}\n          <span class=\"nmcf-wrong-note\">{2}</span>\n        </div>\n        <div style=\"\n          width: 100%; height: 12px; background: var(--neko-slate-700); \n          border-radius: 8px; overflow: hidden; position: relative;\n          box-shadow: inset 0 2px 4px rgba(0,0,0,0.3);\n        \">\n          <div style=\"\n            width: {3}%; height: 100%; \n            background: linear-gradient(90deg, var(--neko-blue-500), var(--neko-emerald-500)); \n            transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);\n            position: relative;\n          \">\n            <div style=\"\n              position: absolute; inset: 0; \n              background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);\n              animation: shimmer 2s infinite;\n            \"></div>\n          </div>\n        </div>\n        <div style=\"\n          display: flex; align-items: center; justify-content: center; flex-wrap: wrap;\n          gap: 8px; row-gap: 4px; margin-top: 12px;\n          font-size: 0.8em; color: var(--neko-cf-text-muted); font-weight: 600;\n          letter-spacing: -0.01em;\n        \">\n          <span style=\"white-space: nowrap;\">剩余 {4} 像素</span>\n          <span class=\"nmcf-stat-sep\" aria-hidden=\"true\" style=\"display: inline-block; flex: 0 0 auto; width: 1px; height: 12px; background: currentColor; opacity: 0.35; border-radius: 1px;\"></span>\n          <span style=\"white-space: nowrap;\">距完成还需 {5}</span>\n        </div>\n      </div>\n      <style>\n        @keyframes shimmer {\n          0% { transform: translateX(-100%); }\n          100% { transform: translateX(100%); }\n        }\n      </style>\n    ", [o > 0 ? __nekoT("模板进度： ") + d + "%" : __nekoT("模板进度：统计中…"), o > 0 ? c.toLocaleString() + " / " + m.toLocaleString() + __nekoT(" 像素已绘制") : __nekoT("正在加载瓦片统计，请轻微平移地图"), we.kt() && s > 0 ? __nekoT(" （包含 {0} 个错误）", [s.toLocaleString()]) : "", o > 0 ? d : 0, o > 0 ? i.toLocaleString() : "—", o > 0 ? formatDuration(i * SECONDS_PER_PIXEL) : "—"])));
          ((nmcfWrongTotal = s), (nmcfWrongNoteEl = E.querySelector(".nmcf-wrong-note")));
          const T = document.createElement("label");
          T.className = "nmcf-switch-row";
          const Ttext = document.createElement("span");
          (Ttext.className = "nmcf-switch-label"), (Ttext.textContent = __nekoT("进度包含错误颜色像素"));
          const M = document.createElement("input");
          ((M.type = "checkbox"), (M.id = "nm-7"), (M.checked = we.kt()));
          const Tswitch = document.createElement("span"),
            Ttrack = document.createElement("span"),
            Tthumb = document.createElement("span");
          (Tswitch.className = "nmcf-switch"),
            (Ttrack.className = "nmcf-switch-track"),
            (Tthumb.className = "nmcf-switch-thumb"),
            Ttrack.appendChild(Tthumb),
            Tswitch.appendChild(M),
            Tswitch.appendChild(Ttrack),
            M.addEventListener("change", async () => {
              const e = M.checked;
              (await we.yt(e),
                ye.ze(__nekoT("进度包含错误颜色已{0}!", [e ? __nekoT("启用") : __nekoT("禁用")])),
                nmcfWrongNoteEl &&
                  ((nmcfWrongNoteEl.textContent =
                    e && nmcfWrongTotal > 0
                      ? __nekoT(" （包含 {0} 个错误）", [nmcfWrongTotal.toLocaleString()])
                      : ""),
                  nmcfSyncListWrongNotes(e)));
            }),
            T.appendChild(Ttext),
            T.appendChild(Tswitch);
          const L = document.createElement("div");
          L.style.cssText = "\n      margin: 0 0 24px 0;\n      position: relative;\n    ";
          const F = document.createElement("input");
          ((F.className = "nmcf-input"),
            (F.type = "text"),
            (F.id = "nm-O"),
            (F.placeholder = __nekoT("按名称或 RGB 搜索颜色……")),
            (F.autocomplete = "off"),
            (F.spellcheck = !1),
            (F.style.cssText =
              "\n      width: 100%;\n      padding: 14px 50px 14px 48px;\n      border: 1px solid var(--neko-cf-border);\n      border-radius: 12px;\n      background: var(--neko-slate-800);\n      color: var(--neko-cf-text);\n      font-size: 0.95em;\n      font-weight: 400;\n      outline: none;\n      transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n      box-sizing: border-box;\n      font-family: inherit;\n      -webkit-user-select: text;\n      -moz-user-select: text;\n      -ms-user-select: text;\n      user-select: text;\n      pointer-events: auto;\n      box-shadow: 0 2px 4px rgba(0,0,0,0.1);\n    "));
          const N = document.createElement("div");
          ((N.innerHTML =
            '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'),
            (N.style.cssText =
              "\n      position: absolute;\n      left: 16px;\n      top: 50%;\n      transform: translateY(-50%);\n      font-size: 1.2em;\n      pointer-events: none;\n      opacity: 0.6;\n    "));
          const A = document.createElement("button");
          ((A.innerHTML = "✕"),
            (A.style.cssText =
              "\n      position: absolute;\n      right: 16px;\n      top: 50%;\n      transform: translateY(-50%);\n      background: var(--neko-slate-600);\n      border: 1px solid var(--neko-slate-500);\n      border-radius: 8px;\n      color: var(--neko-slate-300);\n      font-size: 12px;\n      font-weight: 600;\n      cursor: pointer;\n      padding: 0;\n      width: 24px;\n      height: 24px;\n      display: none;\n      align-items: center;\n      justify-content: center;\n      transition: all 0.2s ease;\n    "),
            (A.onmouseover = () => {
              ((A.style.background = "var(--neko-slate-500)"), (A.style.color = "var(--neko-slate-100)"));
            }),
            (A.onmouseout = () => {
              ((A.style.background = "var(--neko-slate-600)"), (A.style.color = "var(--neko-slate-300)"));
            }),
            L.appendChild(F),
            L.appendChild(N),
            L.appendChild(A));
          const O = (e) => {
            const n = e.toLowerCase().trim(),
              t = Z.querySelectorAll("[data-color-item]"),
              r = X.querySelectorAll("[data-color-item]");
            let o = 0;
            ((S ? r : t).forEach((e) => {
              const t = e.getAttribute("data-color-name").toLowerCase(),
                r = e.getAttribute("data-color-rgb"),
                a = t.includes(n),
                i = r.includes(n),
                s = r.replace(/,/g, " ").includes(n);
              "" === n || a || i || s ? ((e.style.display = "flex"), o++) : (e.style.display = "none");
            }),
              (A.style.display = n ? "flex" : "none"),
              n && 0 === o
                ? ((F.style.borderColor = "#ef4444"), (F.style.boxShadow = "0 0 0 3px rgba(239, 68, 68, 0.2)"))
                : ((F.style.borderColor = "var(--neko-cf-border)"), (F.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)")));
          };
          (F.addEventListener("input", (e) => {
            O(e.target.value);
          }),
            F.addEventListener("focus", () => {
              ((F.style.borderColor = "var(--neko-blue-500)"),
                (F.style.boxShadow = "0 0 0 3px rgba(59, 130, 246, 0.2), 0 4px 12px rgba(59, 130, 246, 0.15)"));
            }),
            F.addEventListener("blur", () => {
              F.value ||
                ((F.style.borderColor = "var(--neko-cf-border)"), (F.style.boxShadow = "0 2px 4px rgba(0,0,0,0.1)"));
            }),
            F.addEventListener("keydown", (e) => {
              e.stopPropagation();
            }),
            F.addEventListener("keyup", (e) => {
              e.stopPropagation();
            }),
            F.addEventListener("keypress", (e) => {
              e.stopPropagation();
            }),
            A.addEventListener("click", () => {
              ((F.value = ""), O(""), F.focus());
            }));
          const B = document.createElement("div");
          B.style.cssText =
            "\n      margin-bottom: 20px;\n      display: flex;\n      flex-direction: column;\n      gap: 6px;\n    ";
          const j = document.createElement("label");
          ((j.htmlFor = "nmcf-sort-select"),
            (j.textContent = __nekoT("排序方式：")),
            (j.style.cssText =
              "\n      color: var(--neko-md-on-surface-variant, var(--neko-text-muted));\n      font-size: 12px;\n      font-weight: 600;\n      letter-spacing: 0.1px;\n      white-space: nowrap;\n      flex: 0 0 auto;\n      min-width: 60px;\n    "));
          const nmcfSortRow = document.createElement("div");
          nmcfSortRow.style.cssText =
            "\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      width: 100%;\n    ";
          const nmcfSortWrap = document.createElement("div");
          nmcfSortWrap.style.cssText =
            "\n      position: relative;\n      display: flex;\n      align-items: center;\n      flex: 1;\n      min-width: 0;\n    ";
          const D = document.createElement("select");
          ((D.id = "nmcf-sort-select"),
            (D.style.cssText =
              "\n      width: 100%;\n      min-height: 38px;\n      padding: 8px 34px 8px 12px;\n      border: 1px solid var(--neko-md-outline, var(--neko-cf-border));\n      border-radius: 8px;\n      background: var(--neko-md-surface-container, rgba(2, 6, 23, 0.55));\n      color: var(--neko-md-on-surface, var(--neko-cf-text));\n      font-size: 13px;\n      font-weight: 500;\n      outline: none;\n      cursor: pointer;\n      appearance: none;\n      -webkit-appearance: none;\n      -moz-appearance: none;\n    "),
            [
              { value: "default", text: __nekoT("默认顺序") },
              { value: "premium", text: __nekoT("高级(缺失最多)") },
              { value: "enhanced", text: __nekoT("仅增强颜色") },
              { value: "wrong-desc", text: __nekoT("错误颜色最多") },
              { value: "wrong-asc", text: __nekoT("错误颜色最少") },
              { value: "missing-desc", text: __nekoT("缺失像素最多") },
              { value: "missing-asc", text: __nekoT("缺失像素最少") },
              { value: "total-desc", text: __nekoT("总像素最多") },
              { value: "total-asc", text: __nekoT("总像素最少") },
              { value: "percentage-desc", text: __nekoT("完成度最高") },
              { value: "percentage-asc", text: __nekoT("完成度最低") },
              { value: "name-asc", text: __nekoT("名称 A-Z") },
              { value: "name-desc", text: __nekoT("名称 Z-A") },
            ].forEach((e) => {
              const n = document.createElement("option");
              ((n.value = e.value),
                (n.textContent = e.text),
                (n.style.cssText =
                  "\n        background: var(--neko-md-surface-container-high, #0f172a);\n        color: var(--neko-md-on-surface, var(--neko-cf-text));\n      "),
                D.appendChild(n));
            }));
          /* 原生下拉箭头在深色/浅色主题下都可能被站点样式隐藏，这里补一个受主题控制的自绘箭头 */
          const nmcfSortChevron = document.createElement("span");
          (nmcfSortChevron.setAttribute("aria-hidden", "true"),
            (nmcfSortChevron.innerHTML =
              '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'),
            (nmcfSortChevron.style.cssText =
              "\n      position: absolute;\n      right: 12px;\n      top: 50%;\n      transform: translateY(-50%);\n      display: flex;\n      align-items: center;\n      pointer-events: none;\n      color: var(--neko-md-on-surface-variant, var(--neko-cf-text-muted));\n      opacity: 0.85;\n    "));
          let _ = [],
            G = [];
          (nmcfSortWrap.appendChild(D),
            nmcfSortWrap.appendChild(nmcfSortChevron),
            nmcfSortRow.appendChild(j),
            nmcfSortRow.appendChild(nmcfSortWrap),
            B.appendChild(nmcfSortRow));
          const H = document.createElement("div");
          H.style.cssText =
            "\n      margin-bottom: 20px;\n      display: flex;\n      flex-direction: column;\n      gap: 10px;\n    ";
          const P = document.createElement("div");
          P.style.cssText = "\n      display: flex;\n      gap: 10px;\n    ";
          const q = document.createElement("button");
          ((q.textContent = __nekoT("全部启用")),
            (q.style.cssText =
              "\n      background: linear-gradient(135deg, var(--neko-success), #047857);\n      border: none;\n      color: white;\n      padding: 8px 16px;\n      border-radius: 9px;\n      cursor: pointer;\n      font-size: 0.9em;\n      white-space: nowrap;\n      flex: 1;\n    "));
          const J = document.createElement("button");
          ((J.textContent = __nekoT("全部禁用")),
            (J.style.cssText =
              "\n      background: linear-gradient(135deg, var(--neko-error), #b91c1c);\n      border: none;\n      color: white;\n      padding: 8px 16px;\n      border-radius: 9px;\n      cursor: pointer;\n      font-size: 0.9em;\n      white-space: nowrap;\n      flex: 1;\n    "));
          const R = document.createElement("button");
          ((R.textContent = __nekoT("禁用全部增强")),
            (R.style.cssText =
              "\n      background: linear-gradient(135deg, var(--neko-slate-500), var(--neko-slate-600));\n      color: var(--neko-text);\n      border: none;\n      padding: 6px 14px;\n      border-radius: 9px;\n      cursor: pointer;\n      width: 100%;\n      font-size: 0.9em;\n    "),
            P.appendChild(q),
            P.appendChild(J),
            H.appendChild(P),
            H.appendChild(R));
          const Y = document.createElement("label");
          Y.className = "nmcf-switch-row";
          const Ytext = document.createElement("span");
          (Ytext.className = "nmcf-switch-label"), (Ytext.textContent = __nekoT("增强错误颜色（准星）"));
          const U = document.createElement("input");
          ((U.type = "checkbox"), (U.id = "nm-8"), (U.checked = we.zt()));
          const Yswitch = document.createElement("span"),
            Ytrack = document.createElement("span"),
            Ythumb = document.createElement("span");
          (Yswitch.className = "nmcf-switch"),
            (Ytrack.className = "nmcf-switch-track"),
            (Ythumb.className = "nmcf-switch-thumb"),
            Ytrack.appendChild(Ythumb),
            Yswitch.appendChild(U),
            Yswitch.appendChild(Ytrack),
            U.addEventListener("change", async () => {
              const e = U.checked;
              (await we.$t(e), ye.ze(__nekoT("错误颜色准星已{0}!", [e ? __nekoT("启用") : __nekoT("禁用")])), Fe());
            }),
            Y.appendChild(Ytext),
            Y.appendChild(Yswitch),
            H.insertBefore(Y, P);
          /* 图例：说明卡片的三个交互（点击卡片 / 增强勾选 / 眼睛图标） */
          const nmcfLegend = document.createElement("div");
          nmcfLegend.style.cssText =
            "\n      display: flex;\n      flex-direction: column;\n      gap: 4px;\n      padding: 10px 12px;\n      background: var(--neko-md-surface-container, rgba(15, 23, 42, 0.6));\n      border: 1px solid var(--neko-md-outline-variant, var(--neko-cf-border));\n      border-radius: 12px;\n      color: var(--neko-md-on-surface-variant, var(--neko-cf-text-muted));\n      font-size: 12px;\n      line-height: 1.5;\n      letter-spacing: -0.005em;\n    ";
          [__nekoT("点击颜色切换可见性"), __nekoT("增强：高亮显示像素")].forEach((text) => {
            const line = document.createElement("div");
            (line.textContent = text, nmcfLegend.appendChild(line));
          });
          const nmcfLegendEyeRow = document.createElement("div"),
            nmcfLegendEyeIcon = document.createElement("span");
          (nmcfLegendEyeRow.style.cssText = "display: flex; align-items: center; gap: 6px;"),
            (nmcfLegendEyeIcon.innerHTML =
              '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>：'),
            (nmcfLegendEyeIcon.style.cssText =
              "display: inline-flex; align-items: center; flex: 0 0 auto; opacity: 0.9;");
          const nmcfLegendEyeText = document.createElement("span");
          (nmcfLegendEyeText.textContent = __nekoT("从进度计算中包含/排除"),
            nmcfLegendEyeRow.appendChild(nmcfLegendEyeIcon),
            nmcfLegendEyeRow.appendChild(nmcfLegendEyeText),
            nmcfLegend.appendChild(nmcfLegendEyeRow));
          /* 图例第 4 行：水滴图标说明「付费像素」（非免费颜色） */
          const nmcfLegendDropRow = document.createElement("div"),
            nmcfLegendDropIcon = document.createElement("span");
          (nmcfLegendDropRow.style.cssText = "display: flex; align-items: center; gap: 6px;"),
            (nmcfLegendDropIcon.innerHTML =
              '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5S6.5 9.6 6.5 13.5a5.5 5.5 0 0 0 11 0C17.5 9.6 12 3.5 12 3.5z"/></svg>：'),
            (nmcfLegendDropIcon.style.cssText =
              "display: inline-flex; align-items: center; flex: 0 0 auto; opacity: 0.9;");
          const nmcfLegendDropText = document.createElement("span");
          (nmcfLegendDropText.textContent = __nekoT("付费像素"),
            nmcfLegendDropRow.appendChild(nmcfLegendDropIcon),
            nmcfLegendDropRow.appendChild(nmcfLegendDropText),
            nmcfLegend.appendChild(nmcfLegendDropRow),
            nmcfLegend.setAttribute("data-nmcf-legend", "1"));
          const Z = document.createElement("div");
          ((Z.className = "nmcf-grid"),
            (Z.style.cssText =
              "\n      display: grid;\n      grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));\n      gap: 4px;\n      margin-bottom: 20px;\n      justify-content: center;\n    "));
          const X = document.createElement("div");
          ((X.className = "nmcf-list"),
            (X.style.cssText =
              "\n      display: none;\n      flex-direction: column;\n      gap: 8px;\n      margin-bottom: 20px;\n    "));
          const K = document.createElement("div");
          ((K.className = "nmcf-view-container"),
            (K.style.cssText = "\n      position: relative;\n      width: 100%;\n    "),
            K.appendChild(Z),
            K.appendChild(X));
          // 排除/待定颜色列表只读一次，供本轮所有卡片复用（旧实现每张卡解析两次 localStorage）。
          const nmExcludedList = readJSONArray("nmcf-excluded-colors"),
            nmPendingRaw = localStorage.getItem("nmcf-excluded-colors-pending") || null,
            nmPendingExcluded = null === nmPendingRaw ? nmExcludedList : readJSONArray("nmcf-excluded-colors-pending");
          // 每色错误像素数一次性聚合：旧实现为每张颜色卡重扫一遍 we.mn × 模板。
          const nmWrongByColor = (function () {
            const n = {};
            try {
              if (!we || !we.mn || 0 === we.mn.size) return n;
              /* 只聚合当前过滤模板自己的错误像素，避免卡片上的 +N wrong 混入其他模板。 */
              const nmSelKey = nmTemplateKey(Q);
              const r = new Set();
              if (Q && Q.Oe)
                for (const k of Object.keys(Q.Oe)) {
                  const p = String(k).split(",");
                  r.add(`${parseInt(p[0])},${parseInt(p[1])}`);
                }
              if (0 === r.size) return n;
              for (const [e, o] of we.mn.entries()) {
                const s = e.split(",");
                if (!r.has(`${parseInt(s[0])},${parseInt(s[1])}`)) continue;
                const t = (o && o.Tpl && o.Tpl[nmSelKey]) || null;
                if (!t) continue;
                for (const [e2, t2] of Object.entries(t)) {
                  const w = t2._n || 0;
                  w > 0 && (n[e2] = (n[e2] || 0) + w);
                }
              }
            } catch (e) {
              console.warn("Failed to aggregate wrong colors:", e);
            }
            return n;
          })();
          let ee = new Set();
          const nmCardCtx = new Map();
          /* ---- 颜色卡片状态同步：网格视图与列表视图共用同一套读写，避免引用到别的元素 ---- */
          const nmEyeOnSvg =
            '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
          const nmEyeOffSvg =
            '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 6.2A10.9 10.9 0 0 1 12 6c6.5 0 10 6 10 6a17.6 17.6 0 0 1-3.4 4.1"/><path d="M6.6 6.6A17.3 17.3 0 0 0 2 12s3.5 6 10 6a10.7 10.7 0 0 0 5.4-1.4"/></svg>';
          const nmDisabledMaskCss =
            "\n            position: absolute;\n            top: 0;\n            left: 0;\n            right: 0;\n            bottom: 0;\n            background: rgba(244, 67, 54, 0.3);\n            border-radius: 5px;\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            color: white;\n            font-weight: bold;\n            font-size: 16px;\n          ";
          const nmExcludedPending = () => {
            const raw =
              localStorage.getItem("nmcf-excluded-colors-pending") ??
              localStorage.getItem("nmcf-excluded-colors");
            try {
              const list = JSON.parse(raw || "[]");
              return Array.isArray(list) ? list : [];
            } catch (e) {
              return [];
            }
          };
          const nmFindColorViews = (key) => ({
            card: Z.querySelector(`.nmcf-card[data-color-rgb="${key}"]`),
            item: X.querySelector(`.nmcf-list-item[data-color-rgb="${key}"]`),
          });
          const nmSyncExcludedEyes = (key) => {
            const excluded = nmExcludedPending().includes(key),
              views = nmFindColorViews(key);
            [views.card && views.card.querySelector(".nmcf-eye"), views.item && views.item.querySelector(".nmcf-eye")].forEach(
              (eye) => {
                if (!eye) return;
                (eye.setAttribute("data-nm-excluded", excluded ? "1" : "0"),
                  (eye.innerHTML = excluded ? nmEyeOffSvg : nmEyeOnSvg),
                  (eye.style.background = excluded ? "rgba(244, 67, 54, 0.8)" : "rgba(0,0,0,0.3)"),
                  (eye.style.opacity = excluded ? "1" : "0.7"));
              }
            );
          };
          const nmSyncColorCards = (key) => {
            const rgb = key.split(",").map(Number),
              disabled = !!Q.Je(rgb),
              enhanced = !!(Q.Ye && Q.Ye(rgb)),
              views = nmFindColorViews(key),
              syncToggle = (root) => {
                const cb = root.querySelector('input[type="checkbox"]');
                if (!cb) return;
                ((cb.checked = enhanced && !disabled), (cb.disabled = disabled));
              };
            if (views.card) {
              ((views.card.style.border = `3px solid ${disabled ? "#f44336" : "#4caf50"}`), syncToggle(views.card));
              const area = views.card.querySelector(".nmcf-toggle-area"),
                mask = area && area.querySelector('[data-nm-mask="1"]');
              if (disabled) {
                if (area && !mask) {
                  const m = document.createElement("div");
                  (m.setAttribute("data-nm-mask", "1"),
                    (m.style.cssText = nmDisabledMaskCss),
                    (m.textContent = "✕"),
                    area.appendChild(m));
                }
              } else if (mask && mask.parentNode) mask.remove();
            }
            if (views.item) {
              ((views.item.style.border = `2px solid ${disabled ? "#f44336" : "#4caf50"}`),
                (views.item.style.opacity = disabled ? "0.7" : "1"),
                syncToggle(views.item));
              const label = views.item.querySelector(".nmcf-enh-label");
              label &&
                (label.style.color = disabled
                  ? "rgba(255,255,255,0.6)"
                  : enhanced
                    ? "#ffd700"
                    : "rgba(255,255,255,0.6)");
            }
          };
          /* 切换“进度包含错误颜色像素”时只改文案，不重建整个面板（否则开关动画会被打断） */
          const nmcfSyncListWrongNotes = (include) => {
            X.querySelectorAll(".nmcf-list-item").forEach((item) => {
              const span = item.querySelector("span");
              if (!span) return;
              const total = parseInt(item.getAttribute("data-total-count") || "0", 10);
              if (!(total > 0)) return;
              const painted = parseInt(item.getAttribute("data-painted-count") || "0", 10),
                missing = parseInt(item.getAttribute("data-missing-count") || "0", 10),
                wrong = parseInt(item.getAttribute("data-wrong-count") || "0", 10),
                pct = Math.round(((total - missing) / total) * 100);
              span.textContent =
                `${painted.toLocaleString()}/${total.toLocaleString()} (${pct}%)` +
                (include && wrong > 0 ? ` +${wrong.toLocaleString()} wrong` : "");
            });
          };
          const nmBuildListCard = (nmCtx) => {
            const { e, i, l, g, u, a, v } = nmCtx,
              s = `${i[0]},${i[1]},${i[2]}`,
              d = !!Q.Je(i),
              c = !!(Q.Ye && Q.Ye(i));
            let o = !1;
              const S = document.createElement("div");
              ((S.className = "nmcf-list-item"),
                S.setAttribute("data-color-item", "true"),
                S.setAttribute("data-color-name", e.name),
                S.setAttribute("data-color-rgb", i.join(",")),
                a.hasAttribute("data-wrong-count") &&
                  (S.setAttribute("data-wrong-count", a.getAttribute("data-wrong-count")),
                  S.setAttribute("data-missing-count", a.getAttribute("data-missing-count")),
                  S.setAttribute("data-total-count", a.getAttribute("data-total-count")),
                  S.setAttribute("data-painted-count", a.getAttribute("data-painted-count"))),
                (S.style.cssText = `\n        display: flex;\n        align-items: center;\n        gap: 12px;\n        padding: 8px 12px;\n        background: var(--neko-slate-800);\n        border: 2px solid ${d ? "#f44336" : "#4caf50"};\n        border-radius: 10px;\n        position: relative;\n        cursor: pointer;\n        transition: all 0.2s ease;\n        box-shadow: 0 2px 4px rgba(0,0,0,0.2);\n        min-height: 50px;\n        opacity: ${d ? "0.7" : "1"};\n      `));
              const $ = document.createElement("div");
              $.style.cssText = `\n        width: 32px;\n        height: 32px;\n        background: rgb(${i[0]}, ${i[1]}, ${i[2]});\n        border-radius: 6px;\n        border: 2px solid rgba(255,255,255,0.3);\n        flex-shrink: 0;\n        box-shadow: 0 2px 4px rgba(0,0,0,0.3);\n      `;
              const E = document.createElement("div");
              E.style.cssText =
                "\n        flex: 1;\n        display: flex;\n        flex-direction: column;\n        gap: 4px;\n        min-width: 0;\n      ";
              const T = document.createElement("div");
              T.style.cssText =
                "\n        position: absolute;\n        top: 0;\n        left: 0;\n        right: 0;\n        bottom: 0;\n        cursor: pointer;\n        z-index: 1;\n      ";
              const M = document.createElement("div");
              M.style.cssText =
                "\n        display: flex;\n        align-items: center;\n        gap: 8px;\n        font-size: 0.9em;\n        line-height: 1.2;\n      ";
              const I = document.createElement("div");
              ((I.textContent = e.name),
                (I.style.cssText =
                  "\n        font-weight: 600;\n        color: var(--neko-slate-100);\n        white-space: nowrap;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        max-width: 120px;\n        flex-shrink: 0;\n      "));
              let z = "",
                L = 0;
              const F = parseInt(S.getAttribute("data-total-count") || "0"),
                N = parseInt(S.getAttribute("data-painted-count") || "0"),
                A = parseInt(S.getAttribute("data-missing-count") || "0"),
                O = parseInt(S.getAttribute("data-wrong-count") || "0");
              if (F > 0) {
                const e = F > 0 ? Math.round(((F - A) / F) * 100) : 0;
                ((z = `${N.toLocaleString()}/${F.toLocaleString()} (${e}%)`),
                  we.kt() && O > 0 && (z += ` +${O.toLocaleString()} wrong`),
                  (L = A));
              } else ((z = __nekoT("未使用")), (L = 0));
              const B = document.createElement("span");
              ((B.textContent = z),
                (B.style.cssText =
                  "\n        color: var(--neko-slate-300);\n        font-size: 0.8em;\n        white-space: nowrap;\n      "));
              const j = document.createElement("div");
              if (
                ((j.style.cssText =
                  "\n        display: flex;\n        align-items: center;\n        gap: 4px;\n        font-size: 0.75em;\n        margin-top: 2px;\n      "),
                __nekoT("未使用") !== z)
              ) {
                const e = document.createElement("span");
                ((e.textContent = __nekoT("剩余 {0}", [L.toLocaleString()])),
                  (e.style.cssText = `\n          color: ${0 === L ? "#10b981" : "#f59e0b"}; // green if 0, orange if > 0\n          font-weight: 500;\n        `),
                  j.appendChild(e));
              }
              (M.appendChild(I), z && M.appendChild(B), E.appendChild(M), __nekoT("未使用") !== z && E.appendChild(j));
              const D = document.createElement("div");
              D.style.cssText =
                "\n        display: flex;\n        align-items: center;\n        gap: 8px;\n        z-index: 2;\n        position: relative;\n      ";
              const _ = document.createElement("input");
              ((_.type = "checkbox"),
                (_.checked = c),
                (_.disabled = d),
                (_.style.cssText =
                  "\n        width: 16px;\n        height: 16px;\n        cursor: pointer;\n        accent-color: #ffd700;\n      "));
              const G = document.createElement("label");
              if (
                ((G.className = "nmcf-enh-label"),
                (G.textContent = __nekoT("增强")),
                (G.title = __nekoT("增强模式 —— 在画布上高亮此颜色")),
                (G.style.cssText = `\n        font-size: 12px;\n        cursor: pointer;\n        color: ${c ? "#ffd700" : "rgba(255,255,255,0.6)"};\n        user-select: none;\n        transition: color 0.2s ease;\n        font-weight: 500;\n      `),
                (G.onclick = (e) => {
                  (e.stopPropagation(), _.disabled || ((_.checked = !_.checked), _.onchange(e)));
                }),
                (_.onchange = (e) => {
                  (e.stopPropagation(),
                    _.checked ? Q.He(i) : Q.We(i),
                    nmSyncColorCards(s),
                    Fe(),
                    _e().catch((err) => {
                      console.error("Error refreshing enhanced mode:", err);
                    }));
                }),
                !l)
              ) {
                const n = document.createElement("div");
                ((n.innerHTML =
                  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5S6.5 9.6 6.5 13.5a5.5 5.5 0 0 0 11 0C17.5 9.6 12 3.5 12 3.5z"/></svg>'),
                  (n.title = __nekoT("点击在调色板中选择此颜色")),
                  (n.style.cssText =
                    "\n          font-size: 16px;\n          cursor: pointer;\n          opacity: 0.7;\n          user-select: none;\n          transition: opacity 0.2s ease;\n        "),
                  (n.onmouseenter = () => (n.style.opacity = "1")),
                  (n.onmouseleave = () => (n.style.opacity = "0.7")),
                  (n.onclick = (n) => {
                    n.stopPropagation();
                    const t = findPaletteButtonForColor(e);
                    t
                      ? (t.click(), void 0 !== ye && ye.ze && ye.ze(__nekoT("已选颜色： {0}", [e.name])))
                      : void 0 !== ye && ye.Te && ye.Te(__nekoT("未在调色板中找到颜色： {0}", [e.name]));
                  }),
                  D.appendChild(n));
              }
              const H = document.createElement("div");
              ((H.className = "nmcf-eye"),
                (H.innerHTML =
                '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'),
                (H.title = __nekoT("点击将该颜色从进度计算中排除/包含")),
                (H.style.cssText =
                  "\n        font-size: 14px;\n        cursor: pointer;\n        opacity: 0.7;\n        transition: all 0.2s ease;\n        background: rgba(0,0,0,0.3);\n        border-radius: 50%;\n        width: 18px;\n        height: 18px;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n      "));
              const P = nmExcludedPending().includes(s);
              (P &&
                (H.setAttribute("data-nm-excluded", "1"),
                (H.innerHTML =
                  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 6.2A10.9 10.9 0 0 1 12 6c6.5 0 10 6 10 6a17.6 17.6 0 0 1-3.4 4.1"/><path d="M6.6 6.6A17.3 17.3 0 0 0 2 12s3.5 6 10 6a10.7 10.7 0 0 0 5.4-1.4"/></svg>'),
                (H.style.opacity = "1"),
                (H.style.background = "rgba(244, 67, 54, 0.8)")),
                P || H.setAttribute("data-nm-excluded", "0"),
                (H.onmouseenter = () => {
                  ((H.style.opacity = "1"), (H.style.transform = "scale(1.1)"));
                }),
                (H.onmouseleave = () => {
                  ((H.style.opacity = "1" === H.getAttribute("data-nm-excluded") ? "1" : "0.7"),
                    (H.style.transform = "scale(1)"));
                }),
                (H.onclick = (e) => {
                  e.stopPropagation();
                  const list = nmExcludedPending(),
                    next = list.includes(s) ? list.filter((c) => c !== s) : [...list, s];
                  (localStorage.setItem("nmcf-excluded-colors-pending", JSON.stringify(next)),
                    nmSyncExcludedEyes(s),
                    void 0 !== ye &&
                      ye.ze &&
                      ye.ze(
                        __nekoT("颜色{0}进度计算 - 点击\"应用颜色\"确认", [
                          next.includes(s) ? __nekoT("已从") : __nekoT("已加入"),
                        ])
                      ));
                }),
                D.appendChild(H),
                D.appendChild(_),
                D.appendChild(G),
                S.appendChild($),
                S.appendChild(E),
                S.appendChild(D),
                S.appendChild(T),
                (T.onclick = (e) => {
                  if ((e.stopPropagation(), o)) return;
                  o = !0;
                  try {
                    Q.Je(i) ? Q.Be(i) : Q.je(i);
                    nmSyncColorCards(s);
                  } finally {
                    o = !1;
                  }
                  (Fe(),
                    _e().catch((err) => {
                      console.error("Error refreshing template:", err);
                    }));
                }),
                X.appendChild(S));
          };
          const nmEnsureListBuilt = () => {
            if (X.children.length) return;
            if (0 === nmCardCtx.size) {
              const nmEmpty = document.createElement("div");
              nmEmpty.className = "nmcf-empty";
              nmEmpty.textContent = __nekoT("没有可用的模板颜色");
              nmEmpty.style.cssText = "padding:20px;text-align:center;font-size:12px;opacity:.8;";
              X.appendChild(nmEmpty);
              return;
            }
            for (const nmCtx of nmCardCtx.values()) nmBuildListCard(nmCtx);
            G = Array.from(X.querySelectorAll("[data-color-item]"));
          };
          ((() => {
            try {
              const e = new Set(),
                n = new Map(),
                o = [];
              t.forEach((e) => {
                if ("Transparent" === e.name) return;
                const t = `${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}`;
                (n.set((e.rgb[0] << 16) | (e.rgb[1] << 8) | e.rgb[2], t), o.push([e.rgb[0], e.rgb[1], e.rgb[2], t]));
              });
              /* 只展示选中模板自己的已用色：不再取“全部启用模板并集”，避免点了别的模板的颜色却没反应。 */
              const nmSelectedPalette = nmEnsureTemplatePalette(Q);
              for (const t of Object.keys(nmSelectedPalette || {})) e.add(t);
              if (0 === e.size) return;
              const a = new Set();
              for (const t of e) {
                const [e, r, i] = t.split(",").map(Number),
                  s = n.get((e << 16) | (r << 8) | i);
                if (s) {
                  a.add(s);
                  continue;
                }
                let l = null,
                  d = 1 / 0,
                  c = null,
                  m = 1 / 0;
                for (const [n, t, a, s] of o) {
                  const o = Math.hypot(n - e, t - r, a - i);
                  o < d ? ((m = d), (c = l), (d = o), (l = s)) : o < m && ((m = o), (c = s));
                }
                l && d <= 12 && (a.add(l), c && m - d <= 3 && a.add(c));
              }
              a.size > 0 && (ee = a);
            } catch (e) {
              (console.warn("Failed to build used-color set from template palettes:", e), (ee = new Set()));
            }
          })(),
            t.forEach((e, t) => {
              if ("Transparent" === e.name) return;
              if (ee && !ee.has(`${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}`)) return;
              let o = !1;
              const a = document.createElement("div");
              a.className = "nmcf-card";
              const i = e.rgb,
                s = `${i[0]},${i[1]},${i[2]}`,
                l = e.free,
                d = Q.Je(i),
                c = !!Q.Ye && Q.Ye(i);
              (a.setAttribute("data-color-item", "true"),
                a.setAttribute("data-color-name", e.name),
                a.setAttribute("data-color-rgb", i.join(",")),
                (a.style.cssText = `\n        background: rgb(${i[0]}, ${i[1]}, ${i[2]});\n        border: 3px solid ${d ? "#f44336" : "#4caf50"};\n        border-radius: 8px;\n        padding: 6px 6px 14px 6px;\n        text-align: center;\n        transition: all 0.2s ease;\n        position: relative;\n        width: 100%;\n        height: 112px;\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        justify-content: flex-start;\n        box-sizing: border-box;\n        overflow: hidden;\n      `),
                n || ((a.style.padding = "12px 8px 16px 8px"), (a.style.justifyContent = "center")));
              const m = document.createElement("div");
              m.style.cssText =
                "\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        gap: 2px;\n        width: 100%;\n        flex-shrink: 0;\n      ";
              const u = document.createElement("div");
              u.className = "nmcf-toggle-area";
              if (
                ((u.style.cssText =
                  "\n        width: 100%;\n        height: 20px;\n        cursor: pointer;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        position: relative;\n        flex-shrink: 0;\n      "),
                d)
              ) {
                const e = document.createElement("div");
                (e.setAttribute("data-nm-mask", "1"),
                  (e.style.cssText =
                    "\n          position: absolute;\n          top: 0;\n          left: 0;\n          right: 0;\n          bottom: 0;\n          background: rgba(244, 67, 54, 0.3);\n          border-radius: 5px;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          color: white;\n          font-weight: bold;\n          font-size: 16px;\n        "),
                  (e.textContent = "✕"),
                  u.appendChild(e));
              }
              const h = document.createElement("div");
              ((h.className = "nmcf-enhanced"),
                (h.style.cssText =
                  "\n        display: flex;\n        align-items: center;\n        gap: 2px;\n        font-size: 9px;\n        color: white;\n        text-shadow: 1px 1px 1px rgba(0,0,0,0.8);\n        font-weight: bold;\n        flex-shrink: 0;\n      "));
              const g = document.createElement("input");
              ((g.type = "checkbox"),
                (g.checked = c),
                (g.disabled = d),
                (g.style.cssText = "\n        width: 12px;\n        height: 12px;\n        cursor: pointer;\n      "));
              const b = document.createElement("label");
              ((b.textContent = __nekoT("增强")),
                (b.style.cssText = "\n        cursor: pointer;\n        user-select: none;\n      "),
                h.appendChild(g),
                h.appendChild(b),
                n || (h.style.marginTop = "6px"),
                m.appendChild(u),
                m.appendChild(h),
                a.appendChild(m));
              const f = document.createElement("div");
              ((f.className = "nmcf-color-name"),
                (f.textContent = e.name),
                (f.style.cssText =
                  "\n        font-size: 0.75em;\n        text-shadow: 1px 1px 2px rgba(0,0,0,0.8);\n        color: white;\n        font-weight: bold;\n        z-index: 1;\n        position: relative;\n        text-align: center;\n        margin-bottom: 6px;\n        flex-shrink: 0;\n        line-height: 1.1;\n      "));
              const x = document.createElement("div");
              ((x.innerHTML =
                '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5S6.5 9.6 6.5 13.5a5.5 5.5 0 0 0 11 0C17.5 9.6 12 3.5 12 3.5z"/></svg>'),
                (x.style.cssText =
                  "\n        font-size: 0.7em;\n        position: absolute;\n        bottom: 2px;\n        right: 4px;\n        z-index: 2;\n      "));
              const v = document.createElement("div");
              v.className = "nmcf-eye";
              v.innerHTML = nmEyeOnSvg;
              v.title = __nekoT("点击将该颜色从进度计算中排除/包含");
              v.style.cssText =
                "\n        font-size: 0.8em;\n        position: absolute;\n        top: 4px;\n        left: 4px;\n        z-index: 3;\n        cursor: pointer;\n        opacity: 0.7;\n        transition: all 0.2s ease;\n        background: rgba(0,0,0,0.3);\n        border-radius: 50%;\n        width: 20px;\n        height: 20px;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n      ";
              const w = nmPendingExcluded.includes(s);
              (w &&
                ((v.innerHTML = nmEyeOffSvg),
                (v.style.opacity = "1"),
                (v.style.background = "rgba(244, 67, 54, 0.8)")),
                v.setAttribute("data-nm-excluded", w ? "1" : "0"),
                (v.onmouseenter = () => {
                  ((v.style.opacity = "1"), (v.style.transform = "scale(1.1)"));
                }),
                (v.onmouseleave = () => {
                  ((v.style.opacity = "1" === v.getAttribute("data-nm-excluded") ? "1" : "0.7"),
                    (v.style.transform = "scale(1)"));
                }),
                (v.onclick = (e) => {
                  e.stopPropagation();
                  const list = nmExcludedPending(),
                    next = list.includes(s) ? list.filter((c) => c !== s) : [...list, s];
                  (localStorage.setItem("nmcf-excluded-colors-pending", JSON.stringify(next)),
                    nmSyncExcludedEyes(s),
                    void 0 !== ye &&
                      ye.ze &&
                      ye.ze(
                        __nekoT("颜色{0}进度计算 - 点击\"应用颜色\"确认", [
                          next.includes(s) ? __nekoT("已从") : __nekoT("已加入"),
                        ])
                      ));
                }));
              const k = r[s],
                C = document.createElement("div");
              if (((C.className = "nmcf-stats"), k && k.st > 0)) {
                let n,
                  t,
                  r,
                  o,
                  i = 0;
                i = nmWrongByColor[s] || 0;
                ((n = k.Ln),
                  (t = k.st),
                  (r = k.ct || 0),
                  (o = k.lt),
                  a.setAttribute("data-wrong-count", i.toString()),
                  a.setAttribute("data-missing-count", o.toString()),
                  a.setAttribute("data-total-count", t.toString()),
                  a.setAttribute("data-painted-count", n.toString()));
                let l = `${n.toLocaleString()}/${t.toLocaleString()} (${r}%)`;
                (i > 0 && (l += `\n+${i.toLocaleString()} wrong`),
                  (C.innerHTML = __nekoT("\n          <div style=\"font-size: 0.6em; color: rgba(255,255,255,0.9); text-shadow: 1px 1px 2px rgba(0,0,0,0.8); line-height: 1.1;\">\n            <div style=\"margin-bottom: 1px;\">\n              {0}\n            </div>\n            <div style=\"color: rgba(255,255,255,0.7); font-size: 0.9em;\">\n              剩余 {1}\n            </div>\n          </div>\n        ", [l, o.toLocaleString()])));
                const d = document.createElement("div");
                d.style.cssText =
                  "\n          position: absolute;\n          left: 20px;\n          right: 20px;\n          bottom: 6px;\n          height: 4px;\n          background: rgba(255,255,255,0.25);\n          border-radius: 2px;\n          overflow: hidden;\n          pointer-events: none;\n          z-index: 1;\n        ";
                const c = document.createElement("div");
                ((c.style.cssText = `\n          width: ${Math.min(r, 100)}%;\n          height: 100%;\n          background: linear-gradient(90deg, #4CAF50, #8BC34A, #CDDC39);\n          transition: width 0.3s ease;\n        `),
                  d.appendChild(c),
                  a.appendChild(d),
                  p(
                    `[Color Filter] Displaying stats for ${e.name} (${s}): ${n}/${t} (${r}%) - ${o} need crosshair${i > 0 ? ` - includes ${i} wrong` : ""}`
                  ));
              } else
                ((C.innerHTML =
                  __nekoT("\n          <div style=\"font-size: 0.65em; color: rgba(255,255,255,0.6); text-shadow: 1px 1px 2px rgba(0,0,0,0.8);\">\n            未使用\n          </div>\n        ")),
                  p(`[Color Filter] Color ${e.name} (${s}) not used in template`));
              ((C.style.cssText =
                "\n        z-index: 1;\n        position: relative;\n        padding: 4px 6px;\n        text-align: center;\n        flex-grow: 1;\n        display: flex;\n        flex-direction: column;\n        justify-content: center;\n        min-height: 0;\n      "),
                a.appendChild(f),
                a.appendChild(C),
                l || a.appendChild(x),
                a.appendChild(v),
                (u.onclick = (e) => {
                  if ((e.stopPropagation(), o)) return;
                  o = !0;
                  try {
                    Q.Je(i) ? Q.Be(i) : Q.je(i);
                    nmSyncColorCards(s);
                  } finally {
                    o = !1;
                  }
                  (Fe(),
                    _e().catch((err) => {
                      console.error("Error refreshing template:", err);
                    }));
                }),
                (g.onchange = (e) => {
                  (e.stopPropagation(),
                    g.checked ? Q.He(i) : Q.We(i),
                    nmSyncColorCards(s),
                    Fe(),
                    _e().catch((err) => {
                      console.error("Error refreshing enhanced mode:", err);
                    }));
                }),
                (b.onclick = (e) => {
                  (e.stopPropagation(), g.disabled || ((g.checked = !g.checked), g.onchange(e)));
                }),
                Z.appendChild(a), nmCardCtx.set(s, { e, i, d, c, l, g, u, a, v }));

            }),
            (() => {
              /* 空模板：给出明确空态，避免误以为还能看到整张调色板。 */
              if (0 === Z.children.length) {
                const nmEmpty = document.createElement("div");
                nmEmpty.className = "nmcf-empty";
                nmEmpty.textContent = __nekoT("没有可用的模板颜色");
                nmEmpty.style.cssText = "padding:20px;text-align:center;font-size:12px;opacity:.8;";
                Z.appendChild(nmEmpty);
              }
            })(),
            (() => {
              _ = Array.from(Z.querySelectorAll("[data-color-item]"));
              S ? nmEnsureListBuilt() : (G = []);
            })());

          const ne = (e) => {
            const n = Array.from(Z.querySelectorAll("[data-color-item]")),
              r = Array.from(X.querySelectorAll("[data-color-item]")),
              o = S ? r : n;
            if ("default" === e) {
              o.forEach((e) => {
                e.style.display = "flex";
              });
              const e = S ? X : Z;
              return void (S ? G : _).forEach((n) => {
                e.appendChild(n);
              });
            }
            if ("enhanced" === e)
              return void o.forEach((e) => {
                const n = e.querySelector('input[type="checkbox"]');
                n && n.checked ? (e.style.display = "flex") : (e.style.display = "none");
              });
            (o.forEach((e) => {
              e.style.display = "flex";
            }),
              o.sort((n, r) => {
                const o = parseInt(n.getAttribute("data-wrong-count") || "0"),
                  a = parseInt(r.getAttribute("data-wrong-count") || "0"),
                  i = parseInt(n.getAttribute("data-missing-count") || "0"),
                  s = parseInt(r.getAttribute("data-missing-count") || "0"),
                  l = parseInt(n.getAttribute("data-total-count") || "0"),
                  d = parseInt(r.getAttribute("data-total-count") || "0"),
                  c = n.getAttribute("data-color-name") || "",
                  m = r.getAttribute("data-color-name") || "",
                  p = l > 0 ? ((l - i) / l) * 100 : 0,
                  u = d > 0 ? ((d - s) / d) * 100 : 0;
                switch (e) {
                  case "premium":
                    const e = n.getAttribute("data-color-rgb"),
                      h = r.getAttribute("data-color-rgb"),
                      g = t.find((n) => `${n.rgb[0]},${n.rgb[1]},${n.rgb[2]}` === e),
                      b = t.find((e) => `${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}` === h),
                      f = g && !1 === g.free,
                      x = b && !1 === b.free;
                    return f && !x ? -1 : !f && x ? 1 : s - i;
                  case "wrong-desc":
                    return a - o;
                  case "wrong-asc":
                    return o - a;
                  case "missing-desc":
                    return s - i;
                  case "missing-asc":
                    return i - s;
                  case "total-desc":
                    return d - l;
                  case "total-asc":
                    return l - d;
                  case "percentage-desc":
                    return u - p;
                  case "percentage-asc":
                    return p - u;
                  case "name-asc":
                    return c.localeCompare(m);
                  case "name-desc":
                    return m.localeCompare(c);
                  default:
                    return 0;
                }
              }));
            const a = S ? X : Z;
            o.forEach((e) => {
              a.appendChild(e);
            });
          };
          (!(function () {
            try {
              const e = (function () {
                try {
                  if ("undefined" != typeof GM_getValue) {
                    const e = GM_getValue("nmTemplateColorSort", null);
                    if (null !== e) return JSON.parse(e);
                  }
                  const e = localStorage.getItem("nmTemplateColorSort");
                  if (null !== e) return JSON.parse(e);
                } catch {}
                return "default";
              })();
              (D && [...D.options].some((n) => n.value === e) && (D.value = e), ne(D ? D.value : "default"));
            } catch {
              ne("default");
            }
          })(),
            D.addEventListener("change", () => {
              try {
                !(function (e) {
                  try {
                    const n = JSON.stringify(e);
                    ("undefined" != typeof GM_setValue && GM_setValue("nmTemplateColorSort", n),
                      localStorage.setItem("nmTemplateColorSort", n));
                  } catch {}
                })(D.value);
              } catch {}
              ne(D.value);
            }),
            (q.onclick = async () => {
              /* 全部启用：直接清空选中模板的禁用色（能一并清掉非调色板颜色）。 */
              (Q.Ve([]),
                Fe(),
                u.remove(),
                ye.ze(__nekoT("正在启用所有颜色……")));
              try {
                (await _e(), Ie());
              } catch (e) {
                (console.error("Error enabling all colors:", e), ye.Te(__nekoT("启用所有颜色失败")));
              }
            }),
            (J.onclick = async () => {
              /* 全部禁用：整张调色板写入选中模板（Je 查询时会用 De() 吸附到调色板）。 */
              const nmAllColors = t.map((e) => `${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}`);
              (Q.Ve(nmAllColors),
                Fe(),
                u.remove(),
                ye.ze(__nekoT("正在禁用所有颜色……")));
              try {
                (await _e(), Ie());
              } catch (e) {
                (console.error("Error disabling all colors:", e), ye.Te(__nekoT("禁用所有颜色失败")));
              }
            }),
            (R.onclick = async () => {
              const e = R.style.background,
                n = R.textContent;
              ((R.style.background = "#dc3545"),
                (R.textContent = __nekoT("禁用中……")),
                (R.style.transform = "scale(0.95)"),
                (R.style.transition = "all 0.1s ease"));
              try {
                Q.enhancedColors && Q.enhancedColors.size > 0
                  ? (Q.Xe([]),
                    Fe(),
                    (R.style.background = "#28a745"),
                    (R.textContent = __nekoT("已禁用！ ✓")),
                    await _e(),
                    Ie(),
                    setTimeout(() => {
                      ((R.style.background = e), (R.textContent = n), (R.style.transform = "scale(1)"));
                    }, 100))
                  : ((R.style.background = "#ffc107"),
                    (R.textContent = __nekoT("无增强颜色")),
                    setTimeout(() => {
                      ((R.style.background = e), (R.textContent = n), (R.style.transform = "scale(1)"));
                    }, 100));
              } catch (t) {
                ((R.style.background = "#dc3545"),
                  (R.textContent = __nekoT("出错！ ✗")),
                  setTimeout(() => {
                    ((R.style.background = e), (R.textContent = n), (R.style.transform = "scale(1)"));
                  }, 100),
                  console.error("Error disabling all enhanced colors:", t),
                  ye.Te(__nekoT("禁用全部增强颜色失败")));
              }
            }));
          const te = document.createElement("div");
          te.className = "nmcf-footer";
          const re = document.createElement("button");
          ((re.innerHTML =
            __nekoT("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px;margin-right:6px\"><path d=\"M20 11a8 8 0 1 0-2.3 5.7\"/><path d=\"M20 5v6h-6\"/></svg>更新统计")),
            (re.className = "nmcf-btn success"),
            (re.onmouseover = () => {
              ((re.style.transform = "translateY(-2px)"), (re.style.boxShadow = "0 4px 15px rgba(76, 175, 80, 0.5)"));
            }),
            (re.onmouseout = () => {
              ((re.style.transform = "translateY(0)"), (re.style.boxShadow = "0 2px 8px rgba(76, 175, 80, 0.3)"));
            }));
          const oe = document.createElement("button");
          ((oe.innerHTML =
            __nekoT("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px;margin-right:6px\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12.5 2.7 2.7L16.5 9\"/></svg>应用颜色")),
            (oe.className = "nmcf-btn primary"),
            (oe.onmouseover = () => {
              ((oe.style.transform = "translateY(-2px)"), (oe.style.boxShadow = "0 4px 15px rgba(33, 150, 243, 0.5)"));
            }),
            (oe.onmouseout = () => {
              ((oe.style.transform = "translateY(0)"), (oe.style.boxShadow = "0 2px 8px rgba(33, 150, 243, 0.3)"));
            }),
            (re.onclick = () => {
              p("[Color Filter] Refreshing statistics...");
              const e = localStorage.getItem("nmcf-excluded-colors-pending");
              (e &&
                (localStorage.setItem("nmcf-excluded-colors", e),
                localStorage.removeItem("nmcf-excluded-colors-pending")),
                Xe(),
                Ie());
            }),
            (oe.onclick = async () => {
              const e = localStorage.getItem("nmcf-excluded-colors-pending");
              (e &&
                (localStorage.setItem("nmcf-excluded-colors", e),
                localStorage.removeItem("nmcf-excluded-colors-pending")),
                u.remove(),
                ye.ze(__nekoT("正在应用颜色过滤……")));
              try {
                (Xe(), await _e(), gn(!1), ye.ze(__nekoT("颜色过滤已成功应用！")));
              } catch (e) {
                (console.error("Error applying color filter:", e), ye.Te(__nekoT("应用颜色过滤失败")));
              }
            }));
          /* 竖屏/窄屏为单栏（<=900px 或移动端模式），此时图例仍置底；两栏时图例放左栏底部 */
          const nmSingleColumnLayout = () =>
            !!n || ("function" == typeof window.matchMedia && window.matchMedia("(max-width: 900px)").matches);
          /* 横向两栏布局：左栏筛选/增强/搜索等功能卡片，右栏颜色卡片（对齐设置面板的列布局） */
          const ae = document.createElement("div"),
            nmcfSideCol = document.createElement("div"),
            nmcfCardCol = document.createElement("div");
          (nmcfSideCol.className = "nmcf-layout-col nmcf-layout-col--side"),
            (nmcfCardCol.className = "nmcf-layout-col nmcf-layout-col--cards"),
            (ae.className = "nmcf-layout"),
            (nmcfSideCol.style.cssText =
              "\n      display: flex;\n      flex-direction: column;\n      gap: 14px;\n      min-width: 0;\n    "),
            (nmcfCardCol.style.cssText =
              "\n      display: flex;\n      flex-direction: column;\n      gap: 12px;\n      min-width: 0;\n    "),
            (ae.style.cssText = `\n      display: grid;\n      grid-template-columns: ${n ? "minmax(0, 1fr)" : "minmax(230px, 250px) minmax(0, 1fr)"};\n      gap: 16px;\n      align-items: start;\n      overflow-y: auto;\n      flex: 1;\n      min-height: 0;\n      padding: ${n ? "8px" : "16px"};\n    `);
          if (!document.getElementById("nmcf-layout-styles")) {
            const nmcfLayoutStyle = document.createElement("style");
            ((nmcfLayoutStyle.id = "nmcf-layout-styles"),
              (nmcfLayoutStyle.textContent =
                "\n    /* 两栏布局：列内元素由 gap 控制间距，去掉各卡片自身的底部外边距 */\n    .nmcf-layout-col > * {\n      margin-bottom: 0 !important;\n    }\n    .nmcf-layout-col--cards .nmcf-list,\n    .nmcf-layout-col--cards .nmcf-grid {\n      margin-bottom: 0 !important;\n    }\n/* 与设置面板同款的 MD3 开关 */\n    .nmcf-switch-row {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 12px 16px;\n      cursor: pointer;\n      background: linear-gradient(135deg, var(--neko-slate-800), var(--neko-slate-750));\n      border: 1px solid var(--neko-cf-border);\n      border-radius: 12px;\n    }\n    .nmcf-switch-label {\n      flex: 1;\n      min-width: 0;\n      color: var(--neko-cf-text);\n      font-size: 0.95em;\n      font-weight: 500;\n      letter-spacing: -0.01em;\n      user-select: none;\n    }\n    .nmcf-switch {\n      position: relative;\n      display: inline-flex;\n      align-items: center;\n      flex: 0 0 auto;\n      cursor: pointer;\n    }\n    .nmcf-switch input[type=checkbox] {\n      position: absolute !important;\n      width: 1px !important;\n      height: 1px !important;\n      margin: 0 !important;\n      padding: 0 !important;\n      opacity: 0 !important;\n      pointer-events: none !important;\n    }\n    .nmcf-switch-track {\n      width: 40px;\n      height: 22px;\n      display: inline-flex;\n      align-items: center;\n      padding: 2px;\n      border: 1px solid var(--neko-md-outline, var(--neko-cf-border));\n      border-radius: 999px;\n      background: var(--neko-md-surface-container, var(--neko-slate-800));\n      box-sizing: border-box;\n      transition: background-color var(--neko-md-dur-short) var(--neko-md-ease), border-color var(--neko-md-dur-short) var(--neko-md-ease);\n    }\n    .nmcf-switch-thumb {\n      width: 16px;\n      height: 16px;\n      border-radius: 50%;\n      background: var(--neko-md-outline, #94a3b8);\n      transition: transform var(--neko-md-dur-short) var(--neko-md-ease), background-color var(--neko-md-dur-short) var(--neko-md-ease);\n    }\n    .nmcf-switch input:checked + .nmcf-switch-track {\n      background: var(--neko-md-primary, #3b82f6);\n      border-color: var(--neko-md-primary, #3b82f6);\n    }\n    .nmcf-switch input:checked + .nmcf-switch-track .nmcf-switch-thumb {\n      transform: translateX(18px);\n      background: var(--neko-md-on-primary, #ffffff);\n    }\n    .nmcf-switch input:focus-visible + .nmcf-switch-track {\n      outline: 2px solid var(--neko-md-primary, #3b82f6);\n      outline-offset: 2px;\n    }\n    /* 与设置面板开关一致：悬停整行时开关轨道描边变主色 */\n    .nmcf-switch-row:hover .nmcf-switch-track {\n      border-color: var(--neko-md-primary, #3b82f6);\n    }\n        /* 横屏不显示进度卡片里的竖线分隔符（竖屏才显示） */\n    @media (orientation: landscape) {\n      .nmcf-stat-sep {\n        display: none !important;\n      }\n    }\n    /* 窄屏（含移动端模式）回落为单栏，颜色卡片排在功能卡片之后 */\n    @media (max-width: 900px) {\n      .nmcf-layout {\n        grid-template-columns: minmax(0, 1fr) !important;\n      }\n    }\n  "),
              document.head.appendChild(nmcfLayoutStyle));
          }
          /* 过滤模板选择器：仅多模板时显示；单模板完全保持旧 UI。 */
          const nmPickerList = nmFilterTemplateList();
          let nmPickerWrap = null;
          if (nmPickerList.length > 1) {
            nmPickerWrap = document.createElement("div");
            nmPickerWrap.className = "nmcf-template-picker";
            nmPickerWrap.style.cssText = "display:flex;flex-direction:column;gap:6px;min-width:0;";

            const nmPickerLabel = document.createElement("label");
            nmPickerLabel.htmlFor = "nmcf-template-select";
            nmPickerLabel.textContent = __nekoT("过滤模板：");
            nmPickerLabel.style.cssText =
              "font:600 12px/16px var(--neko-md-font);color:var(--neko-md-on-surface-variant);";

            const nmPicker = document.createElement("select");
            nmPicker.id = "nmcf-template-select";
            nmPicker.style.cssText =
              "width:100%;min-height:38px;padding:8px 12px;border:1px solid var(--neko-md-outline);" +
              "border-radius:8px;background:var(--neko-md-surface-container-highest);" +
              "color:var(--neko-md-on-surface);font:400 13px/20px var(--neko-md-font);cursor:pointer;appearance:auto;";

            for (const tpl of nmPickerList) {
              const opt = document.createElement("option");
              opt.value = nmTemplateKey(tpl);
              opt.textContent = `${tpl.displayName || nmTemplateKey(tpl)} · ${fmtNum(tpl.pixelCount || 0)} px`;
              if (tpl === Q) opt.selected = true;
              nmPicker.appendChild(opt);
            }

            nmPicker.onchange = () => {
              const next = nmPickerList.find((tpl) => nmTemplateKey(tpl) === nmPicker.value) || null;
              nmSetFilterTemplate(next);
              nmPicker.disabled = true;
              // 紧凑列表挂在 body 上，Ie() 不会清理它的旧行；先移除，让新选择重建。
              const oldCompact = document.getElementById("nmcf-compact-list");
              oldCompact && oldCompact.remove();
              Ie();
              gn(false, true);
            };

            nmPickerWrap.appendChild(nmPickerLabel);
            nmPickerWrap.appendChild(nmPicker);
          }
          ((nmPickerWrap && nmcfSideCol.appendChild(nmPickerWrap),
            te.appendChild(re),
            te.appendChild(oe),
            u.appendChild(h),
            nmcfSideCol.appendChild(E),
            nmcfSideCol.appendChild(L),
            nmcfSideCol.appendChild(B),
            nmcfSideCol.appendChild(T),
            nmcfSideCol.appendChild(H),
            nmcfCardCol.appendChild(K),
            (nmSingleColumnLayout() ? nmcfCardCol : nmcfSideCol).appendChild(nmcfLegend),
            ae.appendChild(nmcfSideCol),
            ae.appendChild(nmcfCardCol)));
          let ie = document.getElementById("nmcf-compact-list");
          if (!ie) {
            ((ie = document.createElement("div")),
              (ie.id = "nmcf-compact-list"),
              (ie.style.cssText =
                "\n      display: none;\n      position: fixed;\n      top: 100px;\n      right: 20px;\n      width: 240px;\n      background: var(--neko-slate-800);\n      border: 1px solid var(--neko-cf-border);\n      border-radius: 12px;\n      box-shadow: 0 10px 30px rgba(0,0,0,0.6);\n      z-index: 999999;\n      font-family: Inter, system-ui, sans-serif;\n      flex-direction: column;\n      min-height: auto;\n      max-height: none;\n    "),
              ie.setAttribute("data-flex-layout", "true"));
            const n = document.createElement("div");
            n.style.cssText =
              "\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      padding: 8px 12px;\n      background: var(--neko-slate-700);\n      border-bottom: 1px solid var(--neko-cf-border);\n      border-radius: 12px 12px 0 0;\n      transition: border-radius 0.3s ease, border-bottom 0.3s ease;\n    ";
            const t = document.createElement("div");
            t.style.cssText = "\n      display: flex;\n      align-items: center;\n      gap: 6px;\n    ";
            const o = document.createElement("span");
            ((o.innerHTML =
              '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'),
              (o.style.cssText =
                "\n      font-size: 10px;\n      color: var(--neko-cf-text-muted);\n      transition: transform 0.2s ease;\n      user-select: none;\n      cursor: pointer;\n      padding: 2px 4px;\n      border-radius: 3px;\n    "),
              o.addEventListener("mouseenter", () => {
                o.style.background = "var(--neko-slate-600)";
              }),
              o.addEventListener("mouseleave", () => {
                o.style.background = "none";
              }),
              o.addEventListener("touchstart", (e) => {
                (e.preventDefault(), (o.style.background = "var(--neko-slate-600)"));
              }),
              o.addEventListener("touchend", () => {
                o.style.background = "none";
              }));
            const a = document.createElement("span");
            ((a.textContent = __nekoT("颜色开关")),
              (a.style.cssText =
                "\n      font-size: 12px;\n      font-weight: 600;\n      color: var(--neko-cf-text);\n      user-select: none;\n      cursor: default;\n    "),
              t.appendChild(o),
              t.appendChild(a));
            const i = document.createElement("button");
            ((i.innerHTML = "✕"),
              (i.title = __nekoT("关闭")),
              (i.style.cssText =
                "\n      background: none;\n      border: none;\n      color: var(--neko-cf-text-muted);\n      cursor: pointer;\n      font-size: 14px;\n      padding: 2px 6px;\n      border-radius: 4px;\n      transition: all 0.15s ease;\n    "),
              (i.onmouseover = () => (i.style.background = "var(--neko-slate-600)")),
              (i.onmouseout = () => (i.style.background = "none")),
              (i.onclick = () => {
                ((ie.style.display = "none"),
                  ($.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"));
              }),
              n.appendChild(t),
              n.appendChild(i),
              ie.appendChild(n));
            const s = document.createElement("div");
            ((s.style.cssText =
              "\n      display: block;\n      transition: height 0.3s ease, opacity 0.2s ease;\n      overflow: hidden;\n      border-radius: 0 0 12px 12px;\n      position: relative;\n      z-index: 1;\n    "),
              ie.appendChild(s));
            const l = "nmcf-compact-collapsed";
            let d = "true" === localStorage.getItem(l);
            d
              ? ((s.style.height = "0px"),
                (s.style.opacity = "0"),
                (s.style.pointerEvents = "none"),
                (o.style.transform = "rotate(-90deg)"),
                (n.style.borderRadius = "12px"),
                (n.style.borderBottom = "none"))
              : ((s.style.height = "auto"),
                (s.style.opacity = "1"),
                (s.style.pointerEvents = "auto"),
                (n.style.borderRadius = "12px 12px 0 0"),
                (n.style.borderBottom = "1px solid var(--neko-cf-border)"));
            const c = (e) => {
              if ((e.stopPropagation(), (d = !d), localStorage.setItem(l, d.toString()), d)) {
                s.style.height = "auto";
                const e = s.offsetHeight;
                ((s.style.height = e + "px"),
                  s.offsetHeight,
                  requestAnimationFrame(() => {
                    ((s.style.height = "0px"),
                      (s.style.opacity = "0"),
                      (s.style.pointerEvents = "none"),
                      (o.style.transform = "rotate(-90deg)"),
                      (n.style.borderRadius = "12px"),
                      (n.style.borderBottom = "none"));
                  }));
              } else {
                ((s.style.pointerEvents = "auto"), (s.style.opacity = "1"));
                const e = s.style.height;
                s.style.height = "auto";
                const t = s.offsetHeight;
                ((s.style.height = e),
                  s.offsetHeight,
                  (s.style.height = t + "px"),
                  (o.style.transform = "rotate(0deg)"),
                  (n.style.borderRadius = "12px 12px 0 0"),
                  (n.style.borderBottom = "1px solid var(--neko-cf-border)"),
                  setTimeout(() => {
                    d || (s.style.height = "auto");
                  }, 300));
              }
            };
            (o.addEventListener("click", c), o.addEventListener("touchstart", c));
            const m = document.createElement("div");
            m.style.cssText =
              "\n      padding: 6px 12px;\n      background: var(--neko-slate-700);\n      border-bottom: 1px solid var(--neko-cf-border);\n      display: flex;\n      align-items: center;\n      gap: 6px;\n    ";
            const p = document.createElement("input");
            ((p.type = "text"),
              (p.placeholder = __nekoT("搜索颜色……")),
              (p.style.cssText =
                "\n      flex: 1;\n      padding: 4px 8px;\n      background: var(--neko-slate-600);\n      border: 1px solid var(--neko-slate-500);\n      border-radius: 4px;\n      color: var(--neko-cf-text);\n      font-size: 11px;\n      height: 24px;\n      outline: none;\n      transition: all 0.2s ease;\n    "),
              p.addEventListener("focus", () => {
                ((p.style.borderColor = "var(--neko-blue-400)"), (p.style.background = "var(--neko-slate-550)"));
              }),
              p.addEventListener("blur", () => {
                ((p.style.borderColor = "var(--neko-slate-500)"), (p.style.background = "var(--neko-slate-600)"));
              }));
            const u = document.createElement("button");
            ((u.innerHTML = "✕"),
              (u.title = __nekoT("清除搜索")),
              (u.style.cssText =
                "\n      background: none;\n      border: none;\n      color: var(--neko-cf-text-muted);\n      cursor: pointer;\n      font-size: 10px;\n      padding: 2px;\n      border-radius: 3px;\n      width: 20px;\n      height: 20px;\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      transition: all 0.15s ease;\n      opacity: 0.7;\n    "),
              u.addEventListener("mouseenter", () => {
                ((u.style.background = "var(--neko-slate-600)"), (u.style.opacity = "1"));
              }),
              u.addEventListener("mouseleave", () => {
                ((u.style.background = "none"), (u.style.opacity = "0.7"));
              }),
              u.addEventListener("click", () => {
                ((p.value = ""), p.dispatchEvent(new Event("input")), p.focus());
              }),
              m.appendChild(p),
              m.appendChild(u),
              s.appendChild(m));
            const h = document.createElement("div");
            h.style.cssText =
              "\n      padding: 3px 8px;\n      background: var(--neko-slate-700);\n      border-bottom: 1px solid var(--neko-cf-border);\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      gap: 4px;\n    ";
            const g = document.createElement("button");
            ((g.textContent = __nekoT("全部禁用")),
              (g.style.cssText =
                "\n      background: #dc2626;\n      color: white;\n      border: none;\n      padding: 2px 6px;\n      border-radius: 3px;\n      font-size: 10px;\n      cursor: pointer;\n      transition: all 0.2s ease;\n      font-weight: 500;\n    "),
              g.addEventListener("mouseenter", () => (g.style.background = "#b91c1c")),
              g.addEventListener("mouseleave", () => (g.style.background = "#dc2626")));
            const b = document.createElement("button");
            ((b.textContent = __nekoT("全部启用")),
              (b.style.cssText =
                "\n      background: #16a34a;\n      color: white;\n      border: none;\n      padding: 2px 6px;\n      border-radius: 3px;\n      font-size: 10px;\n      cursor: pointer;\n      transition: all 0.2s ease;\n      font-weight: 500;\n    "),
              b.addEventListener("mouseenter", () => (b.style.background = "#15803d")),
              b.addEventListener("mouseleave", () => (b.style.background = "#16a34a")),
              g.addEventListener("click", () => {
                const e = Q;
                e &&
                  (y.querySelectorAll(".nmcf-compact-item").forEach((n) => {
                    const t = n.getAttribute("data-color-rgb");
                    if (t) {
                      const [r, o, a] = t.split(",").map(Number);
                      e.Je([r, o, a]) ||
                        (e.je([r, o, a]), (n.style.opacity = "0.5"), (n.style.background = "rgba(244, 67, 54, 0.1)"));
                    }
                  }),
                  Fe(),
                  _e().catch((e) => {
                    console.error("Error refreshing template from compact disable-all:", e);
                  }));
              }),
              b.addEventListener("click", () => {
                const e = Q;
                e &&
                  (y.querySelectorAll(".nmcf-compact-item").forEach((n) => {
                    const t = n.getAttribute("data-color-rgb");
                    if (t) {
                      const [r, o, a] = t.split(",").map(Number);
                      e.Je([r, o, a]) && (e.Be([r, o, a]), (n.style.opacity = "1"), (n.style.background = ""));
                    }
                  }),
                  Fe(),
                  _e().catch((e) => {
                    console.error("Error refreshing template from compact enable-all:", e);
                  }));
              }),
              h.appendChild(g),
              h.appendChild(b),
              s.appendChild(h));
            const f = document.createElement("div");
            f.style.cssText =
              "\n      padding: 8px 12px;\n      background: var(--neko-slate-700);\n      border-bottom: 1px solid var(--neko-cf-border);\n      display: flex;\n      align-items: center;\n      gap: 8px;\n    ";
            const x = document.createElement("span");
            ((x.textContent = __nekoT("排序：")),
              (x.style.cssText =
                "\n      font-size: 11px;\n      color: var(--neko-cf-text-muted);\n      min-width: 30px;\n    "));
            const v = document.createElement("select");
            ((v.style.cssText =
              "\n      flex: 1;\n      padding: 4px 8px;\n      border: 1px solid var(--neko-border);\n      border-radius: 7px;\n      background: rgba(2, 6, 23, 0.55);\n      color: var(--neko-text);\n      font-size: 10px;\n      outline: none;\n      cursor: pointer;\n    "),
              [
                { value: "default", text: __nekoT("默认顺序") },
                { value: "name", text: __nekoT("按名称") },
                { value: "premium", text: __nekoT("高级(缺失最多)") },
                { value: "most-missing", text: __nekoT("缺失像素最多") },
                { value: "less-missing", text: __nekoT("缺失像素较少") },
                { value: "remaining", text: __nekoT("按剩余") },
                { value: "progress", text: __nekoT("按进度") },
                { value: "most-painted", text: __nekoT("已绘最多") },
                { value: "less-painted", text: __nekoT("已绘较少") },
                { value: "enhanced", text: __nekoT("仅增强") },
              ].forEach((e) => {
                const n = document.createElement("option");
                ((n.value = e.value),
                  (n.textContent = e.text),
                  (n.style.cssText = "\n        background: #0f172a;\n        color: var(--neko-text);\n      "),
                  v.appendChild(n));
              }),
              f.appendChild(x),
              f.appendChild(v),
              s.appendChild(f));
            const y = document.createElement("div");
            ((y.style.cssText = "\n      overflow-y: auto;\n      max-height: 300px;\n      min-height: 0;\n    "),
              s.appendChild(y));
            let w = !1,
              k = 0,
              C = 0,
              S = 0,
              E = 0;
            ((n.style.cursor = "move"),
              n.addEventListener("mousedown", (e) => {
                if (e.target === i || e.target === o) return;
                ((w = !0), (k = e.clientX), (C = e.clientY));
                const t = ie.getBoundingClientRect();
                ((S = t.left),
                  (E = t.top),
                  (n.style.cursor = "grabbing"),
                  (ie.style.userSelect = "none"),
                  (document.body.style.userSelect = "none"),
                  e.preventDefault());
              }),
              document.addEventListener("mousemove", (e) => {
                if (!w) return;
                const n = e.clientX - k,
                  t = e.clientY - C,
                  r = S + n,
                  o = E + t,
                  a = window.innerWidth - ie.offsetWidth,
                  i = window.innerHeight - ie.offsetHeight;
                ((ie.style.left = Math.max(0, Math.min(a, r)) + "px"),
                  (ie.style.top = Math.max(0, Math.min(i, o)) + "px"),
                  (ie.style.right = "auto"));
              }),
              document.addEventListener("mouseup", () => {
                w &&
                  ((w = !1),
                  (n.style.cursor = "move"),
                  (ie.style.userSelect = ""),
                  (document.body.style.userSelect = ""));
              }),
              n.addEventListener(
                "touchstart",
                (e) => {
                  if (e.target === i) return;
                  const n = e.touches[0];
                  ((w = !0), (k = n.clientX), (C = n.clientY));
                  const t = ie.getBoundingClientRect();
                  ((S = t.left), (E = t.top), (ie.style.userSelect = "none"), e.preventDefault());
                },
                { passive: !1 }
              ),
              document.addEventListener(
                "touchmove",
                (e) => {
                  if (!w) return;
                  const n = e.touches[0],
                    t = n.clientX - k,
                    r = n.clientY - C,
                    o = S + t,
                    a = E + r,
                    i = window.innerWidth - ie.offsetWidth,
                    s = window.innerHeight - ie.offsetHeight;
                  ((ie.style.left = Math.max(0, Math.min(i, o)) + "px"),
                    (ie.style.top = Math.max(0, Math.min(s, a)) + "px"),
                    (ie.style.right = "auto"));
                },
                { passive: !1 }
              ),
              document.addEventListener("touchend", () => {
                w && ((w = !1), (ie.style.userSelect = ""));
              }));
            const T = (n) => {
              const t = [...I];
              switch (n) {
                case "name":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((e, n) => {
                      const t = e.querySelector(".nmcf-compact-name div").textContent.toLowerCase(),
                        r = n.querySelector(".nmcf-compact-name div").textContent.toLowerCase();
                      return t.localeCompare(r);
                    }));
                  break;
                case "premium":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((n, t) => {
                      const r = n.getAttribute("data-color-rgb"),
                        o = t.getAttribute("data-color-rgb"),
                        a = e.l.find((e) => "Transparent" !== e.name && `${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}` === r),
                        i = e.l.find((e) => "Transparent" !== e.name && `${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}` === o),
                        s = a && !1 === a.free,
                        l = i && !1 === i.free;
                      if (s && !l) return -1;
                      if (!s && l) return 1;
                      const d = parseInt(n.getAttribute("data-remaining") || "0"),
                        c = parseInt(t.getAttribute("data-remaining") || "0"),
                        m = parseInt(n.getAttribute("data-total") || "0"),
                        p = parseInt(t.getAttribute("data-total") || "0");
                      return 0 === m && p > 0 ? 1 : 0 === p && m > 0 ? -1 : 0 === m && 0 === p ? 0 : c - d;
                    }));
                  break;
                case "most-missing":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((e, n) => {
                      const t = parseInt(e.getAttribute("data-remaining") || "0"),
                        r = parseInt(n.getAttribute("data-remaining") || "0"),
                        o = parseInt(e.getAttribute("data-total") || "0"),
                        a = parseInt(n.getAttribute("data-total") || "0");
                      return 0 === o && a > 0 ? 1 : 0 === a && o > 0 ? -1 : 0 === o && 0 === a ? 0 : r - t;
                    }));
                  break;
                case "less-missing":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((e, n) => {
                      const t = parseInt(e.getAttribute("data-remaining") || "0"),
                        r = parseInt(n.getAttribute("data-remaining") || "0"),
                        o = parseInt(e.getAttribute("data-total") || "0"),
                        a = parseInt(n.getAttribute("data-total") || "0");
                      return 0 === o && a > 0 ? 1 : 0 === a && o > 0 ? -1 : 0 === o && 0 === a ? 0 : t - r;
                    }));
                  break;
                case "remaining":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((e, n) => {
                      const t = parseInt(e.getAttribute("data-remaining") || "0");
                      return parseInt(n.getAttribute("data-remaining") || "0") - t;
                    }));
                  break;
                case "progress":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((e, n) => {
                      const t = parseFloat(e.getAttribute("data-progress") || "0");
                      return parseFloat(n.getAttribute("data-progress") || "0") - t;
                    }));
                  break;
                case "most-painted":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((e, n) => {
                      const t = parseInt(e.getAttribute("data-painted") || "0");
                      return parseInt(n.getAttribute("data-painted") || "0") - t;
                    }));
                  break;
                case "less-painted":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((e, n) => {
                      const t = parseInt(e.getAttribute("data-painted") || "0"),
                        r = parseInt(n.getAttribute("data-painted") || "0"),
                        o = parseInt(e.getAttribute("data-total") || "0"),
                        a = parseInt(n.getAttribute("data-total") || "0");
                      return 0 === o && a > 0 ? 1 : 0 === a && o > 0 ? -1 : 0 === o && 0 === a ? 0 : t - r;
                    }));
                  break;
                case "enhanced":
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort((e, n) => {
                      const t = e.querySelector('input[type="checkbox"]').checked,
                        r = n.querySelector('input[type="checkbox"]').checked;
                      return t && !r ? -1 : !t && r ? 1 : 0;
                    }),
                    t.forEach((e) => {
                      const n = e.querySelector('input[type="checkbox"]').checked;
                      e.style.display = n ? "flex" : "none";
                    }));
                  break;
                default:
                  (t.forEach((e) => {
                    e.style.display = "flex";
                  }),
                    t.sort(
                      (e, n) =>
                        parseInt(e.getAttribute("data-original-index") || "0") -
                        parseInt(n.getAttribute("data-original-index") || "0")
                    ));
              }
              ((y.innerHTML = ""),
                t.forEach((e) => {
                  y.appendChild(e);
                }),
                hn(y, ".nmcf-compact-item", 300));
            };
            v.addEventListener("change", () => {
              (!(function (e) {
                try {
                  ("undefined" != typeof GM_setValue && GM_setValue("nmcf-compact-sort", JSON.stringify(e)),
                    localStorage.setItem("nmcf-compact-sort", e));
                } catch {}
              })(v.value),
                T(v.value));
            });
            const M = (function () {
              try {
                if ("undefined" != typeof GM_getValue) {
                  const e = GM_getValue("nmcf-compact-sort", null);
                  if (null !== e) return JSON.parse(e);
                }
                const e = localStorage.getItem("nmcf-compact-sort");
                if (null !== e) return e;
              } catch {}
              return "default";
            })();
            [...v.options].some((e) => e.value === M) ? (v.value = M) : (v.value = "default");
            let I = [];
            (e.l.forEach((e, n) => {
              const t = `${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}`;
              if (0 === n) return;
              const o = r[t] || {};
              if (ee && !ee.has(t)) return;
              const a = Q,
                i = !!a && a.Je(e.rgb),
                s = o.Ln || 0,
                l = o.lt || 0,
                d = s + l,
                c = d > 0 ? Math.round((s / d) * 100) : 0,
                m = document.createElement("div");
              ((m.className = "nmcf-compact-item"),
                m.setAttribute("data-color-rgb", t),
                m.setAttribute("data-original-index", n.toString()),
                m.setAttribute("data-remaining", l.toString()),
                m.setAttribute("data-painted", s.toString()),
                m.setAttribute("data-total", d.toString()),
                m.setAttribute("data-progress", c.toString()),
                (m.style.cssText = `\n        display: flex;\n        align-items: center;\n        gap: 6px;\n        padding: 4px 8px;\n        border-bottom: 1px solid var(--neko-slate-700);\n        cursor: pointer;\n        transition: background-color 0.15s ease;\n        min-height: 32px;\n        ${i ? "opacity: 0.5; background: rgba(244, 67, 54, 0.1);" : ""}\n      `),
                (m.onmouseover = () => (m.style.backgroundColor = "var(--neko-slate-700)")),
                (m.onmouseout = () => (m.style.backgroundColor = "")));
              const p = document.createElement("div");
              p.style.cssText = `\n        width: 14px;\n        height: 14px;\n        border-radius: 2px;\n        background: rgb(${e.rgb.join(",")});\n        border: 1px solid rgba(255,255,255,0.2);\n        flex-shrink: 0;\n      `;
              const u = document.createElement("div");
              ((u.className = "nmcf-compact-name"),
                (u.style.cssText =
                  "\n        font-size: 10px;\n        color: var(--neko-cf-text);\n        flex: 1;\n        min-width: 0;\n        overflow: hidden;\n      "),
                (u.innerHTML = __nekoT("\n        <div style=\"font-weight: 600; margin-bottom: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\">{0}</div>\n        <div style=\"font-size: 8px; color: var(--neko-cf-text-muted); opacity: 0.8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\">\n          {1}/{2} ({3}%) | 剩余 {4}\n        </div>\n      ", [e.name, s.toLocaleString(), d.toLocaleString(), c, l.toLocaleString()])));
              const h = document.createElement("div");
              h.style.cssText =
                "\n        display: flex;\n        align-items: center;\n        gap: 4px;\n        flex-shrink: 0;\n      ";
              const g = document.createElement("input");
              if (
                ((g.type = "checkbox"),
                (g.style.cssText = "\n        width: 12px;\n        height: 12px;\n        cursor: pointer;\n      "),
                (g.title = __nekoT("为此颜色启用增强模式")),
                a && a.enhancedColors)
              ) {
                const n = e.rgb.join(",");
                g.checked = a.enhancedColors.has(n);
              }
              ((g.onclick = (e) => {
                e.stopPropagation();
              }),
                (g.onchange = (n) => {
                  n.stopPropagation();
                  const r = Q;
                  if (!r) return;
                  (g.checked
                    ? (r.He(e.rgb), ye.ze(__nekoT("已启用增强模式： {0}", [e.name])))
                    : (r.We(e.rgb), ye.ze(__nekoT("已禁用增强模式： {0}", [e.name]))),
                    Fe());
                  const o = K.querySelector(`[data-color-rgb="${t}"]`),
                    a = K.querySelector(`[data-color-rgb="${t}"].nmcf-list-item`);
                  if (o) {
                    const e = o.querySelector('input[type="checkbox"]');
                    e && (e.checked = g.checked);
                  }
                  if (a) {
                    const e = a.querySelector('input[type="checkbox"]');
                    e && (e.checked = g.checked);
                  }
                  _e().catch((e) => {
                    console.error("Error refreshing enhanced mode from Color Toggle:", e);
                  });
                }));
              const b = document.createElement("div");
              (e.free
                ? (b.style.cssText =
                    "\n          width: 14px;\n          height: 14px;\n          flex-shrink: 0;\n        ")
                : ((b.innerHTML =
                    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5S6.5 9.6 6.5 13.5a5.5 5.5 0 0 0 11 0C17.5 9.6 12 3.5 12 3.5z"/></svg>'),
                  (b.title = __nekoT("高级颜色")),
                  (b.style.cssText =
                    "\n          width: 14px;\n          height: 14px;\n          display: flex;\n          align-items: center;\n          justify-content: center;\n          font-size: 10px;\n          opacity: 0.8;\n          flex-shrink: 0;\n        ")),
                h.appendChild(b),
                h.appendChild(g),
                (m.onclick = (n) => {
                  n.stopPropagation();
                  const r = Q;
                  if (!r) return void ye.ze(__nekoT("未加载模板"));
                  const o = e.rgb,
                    a = r.Je(o),
                    i = K.querySelector(`[data-color-rgb="${t}"]`),
                    s = K.querySelector(`[data-color-rgb="${t}"].nmcf-list-item`);
                  if (a) {
                    if ((r.Be(o), i)) {
                      i.style.border = "3px solid #4caf50";
                      const e = i.querySelector('div[style*="position: absolute"]');
                      e && e.remove();
                      const n = i.querySelector('input[type="checkbox"]');
                      n && (n.disabled = !1);
                    }
                    if (s) {
                      ((s.style.border = "2px solid #4caf50"), (s.style.opacity = "1"));
                      const e = s.querySelector('input[type="checkbox"]');
                      e && (e.disabled = !1);
                    }
                    ((m.style.opacity = "1"), (m.style.background = ""), ye.ze(__nekoT("已启用颜色： {0}", [e.name])));
                  } else {
                    if ((r.je(o), i)) {
                      i.style.border = "3px solid #f44336";
                      const e = i.querySelector('[style*="cursor: pointer"]');
                      if (e && !e.querySelector('div[style*="position: absolute"]')) {
                        const n = document.createElement("div");
                        ((n.style.cssText =
                          "\n                position: absolute; top: 0; left: 0; right: 0; bottom: 0;\n                background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center;\n                font-size: 24px; color: #f44336; pointer-events: none;\n              "),
                          (n.textContent = "✕"),
                          e.appendChild(n));
                      }
                      const n = i.querySelector('input[type="checkbox"]');
                      n && (n.disabled = !0);
                    }
                    if (s) {
                      ((s.style.border = "2px solid #f44336"), (s.style.opacity = "0.5"));
                      const e = s.querySelector('input[type="checkbox"]');
                      e && (e.disabled = !0);
                    }
                    ((m.style.opacity = "0.5"),
                      (m.style.background = "rgba(244, 67, 54, 0.1)"),
                      ye.ze(__nekoT("已禁用颜色： {0}", [e.name])));
                  }
                  (Fe(),
                    _e().catch((e) => {
                      console.error("Error refreshing template from compact color toggle:", e);
                    }),
                    setTimeout(() => {
                      const n = we.rt(0, !0, nmTemplateKey(Q)),
                        r = n[t]?.Ln || 0,
                        o = n[t]?.lt || 0,
                        a = r + o,
                        i = a > 0 ? Math.round((r / a) * 100) : 0;
                      u.innerHTML = __nekoT("\n            <div style=\"font-weight: 600; margin-bottom: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\">{0}</div>\n            <div style=\"font-size: 8px; color: var(--neko-cf-text-muted); opacity: 0.8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\">\n              {1}/{2} ({3}%) | 剩余 {4}\n            </div>\n          ", [e.name, r.toLocaleString(), a.toLocaleString(), i, o.toLocaleString()]);
                    }, 100));
                }),
                m.appendChild(p),
                m.appendChild(u),
                m.appendChild(h),
                y.appendChild(m),
                I.push(m));
            }),
              T(M));
            const z = (e) => {
              const n = Array.from(y.children),
                t = e.toLowerCase().trim();
              let r = 0;
              n.forEach((e) => {
                if (e.classList.contains("no-results-msg")) return;
                const n = e.querySelector(".nmcf-compact-name"),
                  o = n?.textContent.toLowerCase() || "",
                  a = "" === t || o.includes(t);
                ((e.style.display = a ? "flex" : "none"), a && r++);
              });
              let o = y.querySelector(".no-results-msg");
              0 === r && "" !== t
                ? (o ||
                    ((o = document.createElement("div")),
                    (o.className = "no-results-msg"),
                    (o.style.cssText =
                      "\n            padding: 20px;\n            text-align: center;\n            color: var(--neko-cf-text-muted);\n            font-size: 12px;\n            font-style: italic;\n          "),
                    (o.textContent = __nekoT("未找到颜色")),
                    y.appendChild(o)),
                  (o.style.display = "block"))
                : o && (o.style.display = "none");
            };
            (p.addEventListener("input", (e) => {
              z(e.target.value);
            }),
              p.addEventListener("keydown", (e) => {
                e.stopPropagation();
              }),
              p.addEventListener("keyup", (e) => {
                e.stopPropagation();
              }),
              p.addEventListener("keypress", (e) => {
                e.stopPropagation();
              }),
              ie.addEventListener("keydown", (e) => {
                (e.ctrlKey && "f" === e.key && (e.preventDefault(), p.focus(), p.select()),
                  "Escape" === e.key && document.activeElement === p && ((p.value = ""), z(""), p.blur()));
              }),
              document.body.appendChild(ie));
          }
          ((window.nekoUpdateCompactListData = function (n) {
            const t = n.querySelector('div[style*="overflow-y: auto"]');
            if (!t) return;
            const r = we.rt(0, !0, nmTemplateKey(nmFilterTemplate())),
              o = nmFilterTemplate();
            e.l.forEach((e, n) => {
              if (0 === n) return;
              const a = `${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}`,
                i = t.querySelector(`[data-color-rgb="${a}"]`);
              if (i) {
                const n = r[a] || {},
                  t = n.Ln || 0,
                  s = n.lt || 0,
                  l = t + s,
                  d = l > 0 ? Math.round((t / l) * 100) : 0;
                (i.setAttribute("data-remaining", s.toString()),
                  i.setAttribute("data-painted", t.toString()),
                  i.setAttribute("data-total", l.toString()),
                  i.setAttribute("data-progress", d.toString()));
                const c = i.querySelector('div[style*="flex: 1"]');
                if (c) {
                  const nmHtml = __nekoT("\n              <div style=\"font-weight: 600; margin-bottom: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\">{0}</div>\n              <div style=\"font-size: 8px; color: var(--neko-cf-text-muted); opacity: 0.8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\">\n                {1}/{2} ({3}%) | 剩余 {4}\n              </div>\n            ", [e.name, t.toLocaleString(), l.toLocaleString(), d, s.toLocaleString()]);
                  // 只有数字变化时才重写 DOM，避免每 5 秒整批 innerHTML 重排。
                  nmHtml !== c.__nmLastHtml && ((c.__nmLastHtml = nmHtml), (c.innerHTML = nmHtml));
                }
                o && o.Je(e.rgb)
                  ? ((i.style.opacity = "0.5"), (i.style.background = "rgba(244, 67, 54, 0.1)"))
                  : ((i.style.opacity = "1"), (i.style.background = ""));
                const m = i.querySelector('input[type="checkbox"]');
                if (m && o && o.enhancedColors) {
                  const n = e.rgb.join(",");
                  m.checked = o.enhancedColors.has(n);
                }
              }
            });
          }),
            ($.onclick = () => {
              const e = document.getElementById("nmcf-compact-list");
              e
                ? "none" !== e.style.display
                  ? ((e.style.display = "none"),
                    ($.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"))
                  : ((e.style.display = "flex"),
                    (e.style.flexDirection = "column"),
                    ($.style.background = "linear-gradient(135deg, var(--neko-blue-600), var(--neko-blue-700))"),
                    nekoUpdateCompactListData(e))
                : "none" !== ie.style.display
                  ? ((ie.style.display = "none"),
                    ($.style.background = "linear-gradient(135deg, var(--neko-slate-600), var(--neko-slate-700))"))
                  : ((ie.style.display = "flex"),
                    (ie.style.flexDirection = "column"),
                    ($.style.background = "linear-gradient(135deg, var(--neko-blue-600), var(--neko-blue-700))"));
            }));
          const se = window.nekoRefreshTemplateDisplay;
          (se &&
            "function" == typeof se &&
            (window.nekoRefreshTemplateDisplay = async function (...e) {
              const n = await se.apply(this, e),
                t = document.getElementById("nmcf-compact-list");
              return (
                t &&
                  "none" !== t.style.display &&
                  setTimeout(() => {
                    window.nekoUpdateCompactListData && window.nekoUpdateCompactListData(t);
                  }, 200),
                n
              );
            }),
            u.appendChild(ae),
            u.appendChild(te),
            document.body.appendChild(u),
            S
              ? (K.classList.add("list-mode"),
                (C.innerHTML =
                  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>'),
                (C.title = __nekoT("切换到网格视图")))
              : (K.classList.remove("list-mode"),
                (C.innerHTML =
                  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/></svg>'),
                (C.title = __nekoT("切换到列表视图"))),
            K.offsetHeight,
            Ze(!!n),
            p(
              n
                ? "[Initial Build] Mobile mode applied immediately"
                : "[Initial Build] Mobile mode is OFF - ensuring desktop styles"
            ));
          let le = !1,
            de = 0,
            ce = 0,
            me = 0,
            pe = 0;
          (h.addEventListener("mousedown", (e) => {
            ((le = !0), (de = e.clientX), (ce = e.clientY));
            const n = u.getBoundingClientRect();
            ((me = n.left),
              (pe = n.top),
              (u.style.position = "fixed"),
              (u.style.transform = "none"),
              (u.style.left = me + "px"),
              (u.style.top = pe + "px"),
              (h.style.cursor = "grabbing"),
              (g.style.cursor = "grabbing"),
              (g.style.opacity = "1"),
              (u.style.userSelect = "none"),
              e.preventDefault());
          }),
            h.addEventListener(
              "touchstart",
              (e) => {
                const n = e.touches && e.touches[0];
                if (!n) return;
                const t = e.target;
                if ("BUTTON" === t.tagName || t.closest("button")) return;
                ((le = !0), (de = n.clientX), (ce = n.clientY));
                const r = u.getBoundingClientRect();
                ((me = r.left),
                  (pe = r.top),
                  (u.style.position = "fixed"),
                  (u.style.transform = "none"),
                  (u.style.left = me + "px"),
                  (u.style.top = pe + "px"),
                  (u.style.userSelect = "none"),
                  e.preventDefault());
              },
              { passive: !1 }
            ),
            document.addEventListener("mousemove", (e) => {
              if (!le) return;
              const n = e.clientX - de,
                t = e.clientY - ce,
                r = me + n,
                o = pe + t,
                a = window.innerWidth - u.offsetWidth,
                i = window.innerHeight - u.offsetHeight,
                s = Math.max(0, Math.min(r, a)),
                l = Math.max(0, Math.min(o, i));
              ((u.style.left = s + "px"), (u.style.top = l + "px"));
            }),
            document.addEventListener(
              "touchmove",
              (e) => {
                if (!le) return;
                const n = e.touches && e.touches[0];
                if (!n) return;
                const t = n.clientX - de,
                  r = n.clientY - ce,
                  o = me + t,
                  a = pe + r,
                  i = window.innerWidth - u.offsetWidth,
                  s = window.innerHeight - u.offsetHeight,
                  l = Math.max(0, Math.min(o, i)),
                  d = Math.max(0, Math.min(a, s));
                ((u.style.left = l + "px"), (u.style.top = d + "px"), e.preventDefault());
              },
              { passive: !1 }
            ),
            document.addEventListener("mouseup", () => {
              le &&
                ((le = !1),
                (h.style.cursor = "move"),
                (g.style.cursor = "grab"),
                (g.style.opacity = "0.8"),
                (u.style.userSelect = ""));
            }),
            document.addEventListener("touchend", () => {
              le && ((le = !1), (u.style.userSelect = ""));
            }));
        })
        .catch((e) => {
          (console.error("Failed to load color palette:", e), ye.Te(__nekoT("加载调色板失败！")));
        }));
  }
  p(`%c${he}%c (${ge}) userscript has loaded!`, "color: cornflowerblue;", "");
  var ze = {
      "color-0": [255, 255, 255, 0],
      "color-1": [0, 0, 0],
      "color-2": [60, 60, 60],
      "color-3": [120, 120, 120],
      "color-4": [210, 210, 210],
      "color-5": [255, 255, 255],
      "color-6": [96, 0, 24],
      "color-7": [237, 28, 36],
      "color-8": [255, 127, 39],
      "color-9": [246, 170, 9],
      "color-10": [249, 221, 59],
      "color-11": [255, 250, 188],
      "color-12": [14, 185, 104],
      "color-13": [19, 230, 123],
      "color-14": [135, 255, 94],
      "color-15": [12, 129, 110],
      "color-16": [16, 174, 166],
      "color-17": [19, 225, 190],
      "color-18": [40, 80, 158],
      "color-19": [64, 147, 228],
      "color-20": [96, 247, 242],
      "color-21": [107, 80, 246],
      "color-22": [153, 177, 251],
      "color-23": [120, 12, 153],
      "color-24": [170, 56, 185],
      "color-25": [224, 159, 249],
      "color-26": [203, 0, 122],
      "color-27": [236, 31, 128],
      "color-28": [243, 141, 169],
      "color-29": [104, 70, 52],
      "color-30": [149, 104, 42],
      "color-31": [248, 178, 119],
      "color-32": [170, 170, 170],
      "color-33": [165, 14, 30],
      "color-34": [250, 128, 114],
      "color-35": [228, 92, 26],
      "color-36": [214, 181, 148],
      "color-37": [156, 132, 49],
      "color-38": [197, 173, 49],
      "color-39": [232, 212, 95],
      "color-40": [74, 107, 58],
      "color-41": [90, 148, 74],
      "color-42": [132, 197, 115],
      "color-43": [15, 121, 159],
      "color-44": [187, 250, 242],
      "color-45": [125, 199, 255],
      "color-46": [77, 49, 184],
      "color-47": [74, 66, 132],
      "color-48": [122, 113, 196],
      "color-49": [181, 174, 241],
      "color-50": [219, 164, 99],
      "color-51": [209, 128, 81],
      "color-52": [255, 197, 165],
      "color-53": [155, 82, 73],
      "color-54": [209, 128, 120],
      "color-55": [250, 182, 164],
      "color-56": [123, 99, 82],
      "color-57": [156, 132, 107],
      "color-58": [51, 57, 65],
      "color-59": [109, 117, 141],
      "color-60": [179, 185, 209],
      "color-61": [109, 100, 63],
      "color-62": [148, 140, 107],
      "color-63": [205, 197, 158],
    },
    Le = !1;
  /** 解析 rgb()/rgba()/rgb(a b c / d) 为 [r,g,b,a]，解析失败返回 null */
  function parseCssColor(e) {
    if ("string" != typeof e) return null;
    const n = /rgba?\(([^)]+)\)/i.exec(e);
    if (!n) return null;
    const t = n[1].split(/[,\s/]+/).filter((e) => "" !== e),
      r = parseFloat(t[0]),
      o = parseFloat(t[1]),
      a = parseFloat(t[2]);
    if (!Number.isFinite(r) || !Number.isFinite(o) || !Number.isFinite(a)) return null;
    let i = 1;
    if (t.length > 3) {
      const e = parseFloat(t[3]);
      Number.isFinite(e) && (i = t[3].endsWith("%") ? e / 100 : e);
    }
    return [Math.round(r), Math.round(o), Math.round(a), i];
  }
  /** 透明色按钮 id 集合（alpha=0，如 color-0）；这些按钮永远不应被取色选中 */
  var transparentPaletteIdCache = null;
  function getTransparentPaletteIds() {
    if (null === transparentPaletteIdCache) {
      transparentPaletteIdCache = new Set();
      for (const e of Object.keys(ze)) {
        const n = ze[e];
        n && n.length > 3 && 0 === n[3] && transparentPaletteIdCache.add(e);
      }
    }
    return transparentPaletteIdCache;
  }
  /** 收集按钮自身与首层子元素的背景色（新版站点可能把色块移到子元素上） */
  function collectPaletteColors(e) {
    const n = [],
      t = (e) => {
        const r = parseCssColor(e);
        r && n.push(r);
      },
      r = (e) => {
        if (!e) return;
        try {
          t(e.style && e.style.backgroundColor);
        } catch (e) {}
        try {
          t(window.getComputedStyle(e).backgroundColor);
        } catch (e) {}
      };
    if ((r(e), e && e.children)) for (const o of e.children) r(o);
    return n;
  }
  /** rgbKey → 调色板按钮缓存：避免每次取色都对全部按钮做 getComputedStyle */
  let nmPalettePickerCache = null;
  function buildPaletteButtonCache() {
    const map = new Map(),
      transparent = getTransparentPaletteIds();
    // 优先内置 id→RGB 映射（与原实现的优先顺序一致）
    for (const id of Object.keys(ze)) {
      const rgb = ze[id];
      if (!rgb || rgb.length < 3 || transparent.has(id)) continue;
      const el = document.getElementById(id);
      el && map.set(`${rgb[0]},${rgb[1]},${rgb[2]}`, el);
    }
    for (const el of document.querySelectorAll('button[id^="color-"]')) {
      if (transparent.has(el.id)) continue;
      for (const c of collectPaletteColors(el)) {
        if (c[3] <= 0.01) continue;
        const key = `${c[0]},${c[1]},${c[2]}`;
        map.has(key) || map.set(key, el);
      }
    }
    return map;
  }
  /** 定位站点调色板里对应颜色的按钮：排除透明色，优先采用内置 id→RGB 映射 */
  function findPaletteButtonForColor(e) {
    const n = (e && e.rgb) || [],
      t = Math.round(n[0]),
      r = Math.round(n[1]),
      o = Math.round(n[2]);
    if (!Number.isFinite(t) || !Number.isFinite(r) || !Number.isFinite(o)) return null;
    const a = getTransparentPaletteIds(),
      i = "Transparent" === e.name || (n.length > 3 && 0 === n[3]);
    if (i)
      for (const e of a) {
        const n = document.getElementById(e);
        if (n) return n;
      }
    const s = document.querySelectorAll('button[id^="color-"]');
    const d = Object.keys(ze).find((e) => !a.has(e) && ze[e] && ze[e][0] === t && ze[e][1] === r && ze[e][2] === o);
    if (0 === s.length) return d ? document.getElementById(d) : null;
    nmPalettePickerCache || (nmPalettePickerCache = buildPaletteButtonCache());
    const key = `${t},${r},${o}`;
    let btn = nmPalettePickerCache.get(key);
    if (btn && !btn.isConnected) {
      // 站点重绘了调色板：重建一次缓存。
      nmPalettePickerCache = buildPaletteButtonCache();
      btn = nmPalettePickerCache.get(key);
    }
    return btn || (d ? document.getElementById(d) : null);
  }
  function Fe() {
    Promise.resolve()
      .then(() => (oe(), B))
      .then((e) => {
        e.S && e.S();
      })
      .catch(() => {});
  }
  function Ne() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmErrorMap", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmErrorMap");
        null !== n && (e = JSON.parse(n));
      }
      return null !== e && e;
    } catch (e) {
      console.warn("Failed to load error map setting:", e);
    }
    return !1;
  }
  var nmPaletteButtonCache = new Map();
  function Ae(e) {
    if (!We()) return;
    if (!e || "object" != typeof e) return;
    const n = ze || {};
    for (const key in n) {
      if ("color-0" === key) continue;
      const t = n[key];
      if (!t || t.length < 3) continue;
      let r = nmPaletteButtonCache.get(key);
      if (!r || !r.isConnected) {
        r = document.querySelector(`button#${CSS.escape(key)}`);
        if (!r) {
          nmPaletteButtonCache.delete(key);
          continue;
        }
        nmPaletteButtonCache.set(key, r);
      }
      const o = `${t[0]},${t[1]},${t[2]}`,
        a = e[o],
        i = a && "number" == typeof a.lt ? a.lt : 0;
      let s = r.__nmPaletteBadge;
      if (!s || !s.isConnected) {
        s = r.querySelector(".nm-R");
        if (!s) {
          s = document.createElement("div");
          ((s.className = "nm-R"),
            (s.style.cssText =
              "\n        position: absolute;\n        bottom: 2px;\n        right: 2px;\n        max-width: calc(100% - 4px);\n        background: rgba(0,0,0,0.65);\n        color: #fff;\n        font-weight: 800;\n        font-size: 9px;\n        line-height: 1;\n        letter-spacing: -0.02em;\n        font-variant-numeric: tabular-nums;\n        padding: 1px 3px;\n        border-radius: 4px;\n        box-sizing: border-box;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        pointer-events: none;\n        user-select: none;\n        z-index: 2;\n      "),
            r.style.position || (r.style.position = "relative"),
            r.appendChild(s));
        }
        r.__nmPaletteBadge = s;
      }
      if (s.__nmLastValue !== i) {
        s.__nmLastValue = i;
        s.textContent = fmtNum(i);
        // 数字越长字越小，配合 max-width + 省略号，避免覆盖色块与其他按钮。
        const digits = s.textContent.length,
          btnWidth = r.clientWidth || 0;
        s.style.fontSize = (digits >= 7 ? 8 : digits >= 5 ? 8.5 : btnWidth && btnWidth < 36 ? 8.5 : 9) + "px";
        s.style.display = i > 0 ? "block" : "none";
      }
    }
  }
  var Oe = new Map(),
    Be = null;
  function je(e, n, t) {
    var r = (e << 16) | (n << 8) | t,
      o = Oe.get(r);
    if (void 0 !== o) return o;
    if (!Be) {
      if (void 0 === ze || !ze) return r;
      for (var a in ((Be = []), ze)) {
        var i = ze[a];
        !i ||
          i.length < 3 ||
          (i.length > 3 && 0 === i[3]) ||
          Be.push([i[0], i[1], i[2], (i[0] << 16) | (i[1] << 8) | i[2]]);
      }
    }
    for (var s = r, l = 145, d = 0; d < Be.length; d++) {
      var c = Be[d],
        m = c[0] - e,
        u = c[1] - n,
        h = c[2] - t,
        g = m * m + u * u + h * h;
      g < l && ((l = g), (s = c[3]));
    }
    return (
      s !== r && p(`[Color Snap] ${e},${n},${t} -> ${(s >> 16) & 255},${(s >> 8) & 255},${255 & s}`),
      Oe.set(r, s),
      s
    );
  }
  function De(e, n, t) {
    var r = je(e, n, t);
    return ((r >> 16) & 255) + "," + ((r >> 8) & 255) + "," + (255 & r);
  }
  function forceMapTileRefresh() {
    try {
      const map =
        (typeof unsafeWindow !== "undefined" && unsafeWindow.nekoMap) || window.nekoMap;
      if (!map) return;
      const style = map.style;
      let cleared = false;
      if (style && style.sourceCaches) {
        for (const id in style.sourceCaches) {
          const cache = style.sourceCaches[id];
          if (cache && typeof cache.clearTiles === "function") {
            cache.clearTiles();
            cleared = true;
          }
        }
      }
      if (cleared && style && typeof style._updateSources === "function") style._updateSources();
      if (typeof map.triggerRepaint === "function") map.triggerRepaint();
      else if (typeof map.redraw === "function") map.redraw();
    } catch (e) {
      console.warn("Neko Marble map tile refresh skipped:", e);
    }
  }
  async function _e() {
    if (we.F && we.F.length > 0)
      try {
        p("Starting template refresh with color filter...");
        /* 逐个模板刷新自己的集合；保存时也写回各自的数组，不做全局镜像。 */
        for (const tpl of we.F) {
          p(`Current disabled colors (${tpl.displayName}):`, tpl.Re());
          tpl.Ue();
        }
        (B.G(),
          Fe(),
          we.Yn(!1),
          await new Promise((e) => setTimeout(e, 50)),
          p("Recreating template tiles with color filter..."),
          await we.nt(),
          p("Template refresh completed successfully"));
      } catch (e) {
        throw (console.error("Error refreshing template display:", e), ye.Te(__nekoT("应用颜色过滤失败")), e);
      } finally {
        we.Yn(!0);
        forceMapTileRefresh();
      }
    else console.warn("No templates available to refresh");
    (Xe(), setTimeout(() => gn(!1, !0), 100));
  }
  function Ge() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmCrosshairColor", null);
        n && (e = JSON.parse(n));
      }
      if (!e) {
        const n = localStorage.getItem("nmCrosshairColor");
        n && (e = JSON.parse(n));
      }
      if (
        (e && 180 === e.alpha && ((e.alpha = 255), He(e), p("Auto-migrated crosshair transparency from 71% to 100%")),
        e)
      )
        return e;
    } catch (e) {
      console.warn("Failed to load crosshair color:", e);
    }
    return { name: "Red", rgb: [255, 0, 0], alpha: 255 };
  }
  function He(e) {
    try {
      const n = JSON.stringify(e),
        nmChanged = localStorage.getItem("nmCrosshairColor") !== n;
      ("undefined" != typeof GM_setValue && GM_setValue("nmCrosshairColor", n),
        localStorage.setItem("nmCrosshairColor", n),
        // 只有值真的变化时才失效快照/递增合成版本，避免“应用设置”里无关改动也重算缓存。
        nmChanged && (we && (we.nmCrosshairCache = null), nmCompositeVersion++),
        p("Crosshair color saved:", e));
    } catch (e) {
      console.error("Failed to save crosshair color:", e);
    }
  }
  function Ve() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmCrosshairBorder", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmCrosshairBorder");
        null !== n && (e = JSON.parse(n));
      }
      if (null !== e) return (p("🔲 Border setting loaded:", e), e);
    } catch (e) {
      console.warn("Failed to load border setting:", e);
    }
    return (p("🔲 Using default border setting: false"), !1);
  }
  function Pe() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmCrosshairEnhancedSize", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmCrosshairEnhancedSize");
        null !== n && (e = JSON.parse(n));
      }
      if (null !== e) return e;
    } catch (e) {
      console.error("Failed to load enhanced size setting:", e);
    }
    return !1;
  }
  function qe() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmCrosshairRadius", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmCrosshairRadius");
        null !== n && (e = JSON.parse(n));
      }
      if (null !== e) return Math.max(12, Math.min(32, e));
    } catch (e) {
      console.error("Failed to load crosshair radius setting:", e);
    }
    return 16;
  }
  function Je() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmMiniTracker", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmMiniTracker");
        null !== n && (e = JSON.parse(n));
      }
      if (null !== e) return (p("Mini tracker setting loaded:", e), e);
    } catch (e) {
      console.warn("Failed to load mini tracker setting:", e);
    }
    return !1;
  }
  function Re() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmTopBar", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmTopBar");
        null !== n && (e = JSON.parse(n));
      }
      if (null !== e) return e;
    } catch (e) {
      console.warn("Failed to load top bar setting:", e);
    }
    return !1;
  }
  function Ye() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmCollapseMin", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmCollapseMin");
        null !== n && (e = JSON.parse(n));
      }
      if (null !== e) return (p("Collapse mini template setting loaded:", e), e);
    } catch (e) {
      console.warn("Failed to load collapse mini template setting:", e);
    }
    return !0;
  }
  function Ue() {
    try {
      p("Loading mobile mode setting...");
      const e = localStorage.getItem("nmMobileMode") || "false",
        n = JSON.parse(e);
      return (p("Mobile mode setting loaded:", n), n);
    } catch (e) {
      return (console.error("❌ Failed to load mobile mode setting:", e), !1);
    }
  }
  function We() {
    try {
      let e = null;
      if ("undefined" != typeof GM_getValue) {
        const n = GM_getValue("nmShowLeftOnColor", null);
        null !== n && (e = JSON.parse(n));
      }
      if (null === e) {
        const n = localStorage.getItem("nmShowLeftOnColor");
        null !== n && (e = JSON.parse(n));
      }
      if (null !== e) return (p("Show Left-on-Color setting loaded:", e), e);
    } catch (e) {
      console.warn("Failed to load Show Left-on-Color setting:", e);
    }
    return !1;
  }
  let nmcfMobileStyleEl = null,
    nmcfMobileStyleApplied = null;
  function Ze(e) {
    if (!document.getElementById("nm-h")) return void p("[Dynamic Mobile] No Color Filter overlay found");
    if (!nmcfMobileStyleEl || !nmcfMobileStyleEl.isConnected) {
      nmcfMobileStyleEl = document.getElementById("nmcf-mobile-styles");
      if (!nmcfMobileStyleEl) {
        ((nmcfMobileStyleEl = document.createElement("style")),
          (nmcfMobileStyleEl.id = "nmcf-mobile-styles"),
          (nmcfMobileStyleEl.textContent = "\n      /* Dynamic Mobile Mode Styles - Applied Fresh */\n      .nmcf-overlay { \n        width: min(96vw, 420px) !important; \n        max-height: 75vh !important; \n        border-radius: 12px !important; \n        padding: 6px !important;\n      }\n      .nmcf-header { \n        padding: 8px 10px 6px 10px !important; \n      }\n      .nmcf-drag-bar { \n        height: 4px !important; \n        margin-bottom: 6px !important; \n      }\n      .nmcf-title { \n        font-size: 1.12em !important; \n      }\n      .nmcf-close { \n        width: 22px !important; \n        height: 22px !important; \n      }\n      .nmcf-search { \n        height: 28px !important; \n        padding: 6px 10px !important; \n        font-size: 0.75em !important; \n      }\n      .nmcf-select { \n        height: 28px !important; \n        padding: 4px 8px !important; \n        font-size: 0.85em !important; \n      }\n      .nmcf-grid { \n        grid-template-columns: repeat(3, minmax(0, 1fr)) !important; \n        gap: 4px !important; \n        justify-content: stretch !important;\n      }\n      .nmcf-card { \n        padding: 6px 8px 10px 8px !important; \n        border-radius: 6px !important; \n        width: auto !important;\n        height: 108px !important;\n        box-sizing: border-box !important;\n      }\n      /* Enhanced row and label compact spacing */\n      .nmcf-card .nmcf-enhanced { \n        padding: 0 2px !important; \n        margin-top: 2px !important; \n        margin-bottom: 2px !important; \n        gap: 2px !important; \n      }\n      .nmcf-card .nmcf-enhanced input { \n        width: 12px !important; \n        height: 12px !important; \n      }\n      .nmcf-card .nmcf-color-name { \n        margin-bottom: 1px !important; \n        font-size: 0.9em !important; \n        line-height: 1.05 !important;\n      }\n      .nmcf-card .nmcf-stats { \n        padding: 0 2px !important; \n        font-size: 0.8em !important; \n        line-height: 1.05 !important;\n      }\n      .nmcf-color-box { \n        width: 18px !important; \n        height: 18px !important; \n        border-radius: 3px !important; \n      }\n      .nmcf-color-name { \n        font-size: 0.75em !important; \n      }\n      .nmcf-stats { \n        font-size: 0.65em !important; \n        gap: 2px !important; \n      }\n      .nmcf-btn { \n        height: 28px !important; \n        padding: 0 10px !important; \n        min-width: 70px !important; \n        font-size: 0.75em !important; \n      }\n      .nmcf-footer { \n        padding: 6px 8px !important; \n        gap: 6px !important; \n      }\n      .nmcf-progress-container { \n        padding: 6px 10px !important; \n      }\n      .nmcf-instructions { \n        font-size: 0.7em !important; \n        padding: 6px 10px !important; \n      }\n      /* List view styles for mobile */\n      .nmcf-list { \n        gap: 4px !important; \n      }\n      .nmcf-list-item { \n        padding: 6px 8px !important; \n        min-height: 40px !important;\n        gap: 8px !important;\n      }\n      .nmcf-list-item .info-container { \n        font-size: 0.8em !important; \n      }\n      .nmcf-list-item .color-swatch { \n        width: 24px !important; \n        height: 24px !important; \n      }\n    "),
          document.head.appendChild(nmcfMobileStyleEl));
      }
    }
    // 同一样式节点只翻转 disabled，避免每次调用 remove + 重建触发全页样式重算。
    if (nmcfMobileStyleApplied === e) return;
    nmcfMobileStyleApplied = e;
    try {
      nmcfMobileStyleEl.disabled = !e;
    } catch (err) {
      try {
        nmcfMobileStyleEl.sheet && (nmcfMobileStyleEl.sheet.disabled = !e);
      } catch (e2) {}
    }
    p(e ? "[Dynamic Mobile] Mobile mode styles applied" : "[Dynamic Mobile] Mobile mode disabled - styles removed");
  }
  function Xe() {
    try {
      const e = Je(),
        n = Ye(),
        t = document.getElementById("nm-P"),
        r = document.getElementById("nm--");
      if (!r) return void console.warn("Main overlay not found, skipping mini tracker update");
      const o = r && ("60px" === r.style.width || "76px" === r.style.height || "72px" === r.style.width);
      if (!e || (n && o))
        return void (t && (t.remove(), p("Mini tracker hidden - " + (e ? "collapsed with main overlay" : "disabled"))));
      let a,
        i = 0,
        s = 0,
        l = 0,
        d = !1;
      if (we.F && we.F.length > 0) {
        const e = we.rt(0, !0),
          n = JSON.parse(localStorage.getItem("nmcf-excluded-colors") || "[]");
        d = Object.keys(e).length > 0;
        for (const [t, r] of Object.entries(e)) n.includes(t) || ((i += r.st || 0), (s += r.Ln || 0), (l += r.lt || 0));
      }
      if (i > 0)
        if (s === i) a = 100;
        else {
          const e = (s / i) * 100;
          a = Math.min(Math.round(100 * e) / 100, 99.99);
        }
      else a = 0;
      let c = t;
      if (!c) {
        ((c = document.createElement("div")), (c.id = "nm-P"), c.setAttribute("data-neko-marble", "1"));
        const e = document.getElementById("nm-1"),
          n = document.getElementById("nm--");
        if (e && n)
          try {
            const t = document.getElementById(ye.W);
            t && t.parentNode === n
              ? n.insertBefore(c, t)
              : e.parentNode && e.nextSibling
                ? e.parentNode.insertBefore(c, e.nextSibling)
                : n.appendChild(c);
          } catch (e) {
            console.error("Error inserting mini tracker:", e);
            try {
              n.appendChild(c);
            } catch (e) {
              console.error("Failed to append mini tracker:", e);
            }
          }
      }
      const m = r && ("60px" === r.style.width || "76px" === r.style.height || "72px" === r.style.width),
        css = `\n    background: linear-gradient(135deg, #1e293b, #334155);\n    border: 1px solid #475569;\n    border-radius: 12px;\n    padding: 12px 16px;\n    margin-top: 8px;\n    color: #f1f5f9;\n    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);\n    width: ${m ? "230px" : "100%"};\n    font-size: 0.85rem;\n    display: grid;\n    grid-template-columns: 1fr;\n    grid-template-rows: auto auto auto auto;\n    grid-gap: 6px;\n    letter-spacing: -0.01em;\n    box-sizing: border-box;\n  `,
        html = d
          ? 0 === i
            ? __nekoT("\n      <div class=\"tracker-title\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px;margin-right:6px\"><path d=\"M5 20v-8\"/><path d=\"M11 20V5\"/><path d=\"M17 20v-6\"/><path d=\"M2 20h20\"/></svg>模板进度： 0%</div>\n      <div class=\"tracker-pixels\">0 / 0 像素已绘制</div>\n      <div class=\"tracker-progress\">\n        <div class=\"tracker-bar\" style=\"width: 0%;\"></div>\n      </div>\n      <div class=\"tracker-left\">剩余 0 像素</div>\n    ")
            : __nekoT("\n      <div class=\"tracker-title\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px;margin-right:6px\"><path d=\"M5 20v-8\"/><path d=\"M11 20V5\"/><path d=\"M17 20v-6\"/><path d=\"M2 20h20\"/></svg>模板进度： {0}%</div>\n      <div class=\"tracker-pixels\">{1} / {2} 像素已绘制</div>\n      <div class=\"tracker-progress\">\n        <div class=\"tracker-bar\" style=\"width: {3}%;\"></div>\n      </div>\n      <div class=\"tracker-left\">剩余 {4} 像素</div>\n    ", [a, s.toLocaleString(), i.toLocaleString(), a, l.toLocaleString()])
          : __nekoT("\n      <div class=\"tracker-title\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px;margin-right:6px\"><path d=\"M5 20v-8\"/><path d=\"M11 20V5\"/><path d=\"M17 20v-6\"/><path d=\"M2 20h20\"/></svg>模板进度：统计中…</div>\n      <div class=\"tracker-pixels\">正在加载瓦片统计，请轻微平移地图</div>\n      <div class=\"tracker-progress\">\n        <div class=\"tracker-bar\" style=\"width: 0%;\"></div>\n      </div>\n      <div class=\"tracker-left\">剩余 —</div>\n    ");
      c.__nmTrackerCss !== css && ((c.style.cssText = css), (c.__nmTrackerCss = css));
      c.__nmTrackerHtml !== html && ((c.innerHTML = html), (c.__nmTrackerHtml = html));
      if (!document.getElementById("tracker-styles")) {
        const u = document.createElement("style");
        ((u.id = "tracker-styles"),
          (u.textContent =
            "\n    .tracker-title {\n      font-size: 1rem;\n      font-weight: 700;\n      grid-row: 1;\n      width: 100%;\n      text-align: left;\n      color: #f1f5f9;\n      letter-spacing: -0.02em;\n      line-height: 1.2;\n    }\n    .tracker-pixels {\n      font-size: 0.8rem;\n      color: var(--neko-md-on-surface);\n      grid-row: 2;\n      width: 100%;\n      text-align: left;\n      font-weight: 500;\n      line-height: 1.2;\n    }\n    .tracker-progress {\n      height: 8px;\n      background: #475569;\n      border-radius: 6px;\n      overflow: hidden;\n      grid-row: 3;\n      width: 100%;\n      border: 1px solid #64748b;\n      min-width: 0;\n    }\n    .tracker-bar {\n      height: 100%;\n      background: linear-gradient(90deg, #3b82f6, #10b981);\n      border-radius: 4px;\n      transition: width 0.3s ease;\n      min-width: 0;\n    }\n    .tracker-left {\n      font-size: 0.8rem;\n      color: #fbbf24;\n      grid-row: 4;\n      width: 100%;\n      text-align: left;\n      font-weight: 600;\n      line-height: 1.2;\n    }\n  "),
          document.head.appendChild(u));
      }
      p(`Mini tracker updated: ${s}/${i} (${a}%) - ${l} need crosshair`);
    } catch (e) {
      console.error("❌ Error updating mini tracker:", e);
      const n = document.getElementById("nm-P");
      if (n)
        try {
          n.remove();
        } catch (e) {
          console.error("Failed to remove problematic tracker:", e);
        }
    }
  }
  function Ke() {
    const e = document.getElementById("nm-1X");
    if (!Re()) return void (e && e.remove());
    if (!we.F || 0 === we.F.length) return void (e && e.remove());
    let n = 0,
      t = 0;
    const r = we.rt(0, !0),
      o = JSON.parse(localStorage.getItem("nmcf-excluded-colors") || "[]");
    for (const [e, a] of Object.entries(r)) o.includes(e) || ((n += a.st || 0), (t += a.Ln || 0));
    const a = Object.keys(r).length > 0;
    let i;
    if (n > 0)
      if (t === n) i = "100.00";
      else {
        const e = (t / n) * 100;
        i = Math.min(e, 99.99).toFixed(2);
      }
    else i = "0.00";
    if (e) {
      const key = `${t}|${n}|${a ? i : "?"}|${window.innerWidth < 450 ? 1 : 0}`;
      if (e.__nmTopBarKey === key) return;
      e.__nmTopBarKey = key;
      const r = window.innerWidth < 450,
        o = r ? "6px 12px" : "8px 20px",
        s = r ? "8px" : "12px",
        l = r ? "0.75rem" : "0.9rem";
      return (
        (e.style.padding = o),
        (e.style.gap = s),
        (e.style.fontSize = l),
        void (e.innerHTML = `\n      <span style="color: var(--neko-md-primary);">${t.toLocaleString()}</span>\n      <span style="color: var(--neko-md-on-surface-variant);">/</span>\n      <span style="color: var(--neko-md-on-surface);">${n.toLocaleString()}</span>\n      <span style="color: #fbbf24;">• ${a ? i + "%" : __nekoT("统计中…")}</span>\n    `)
      );
    }
    const s = document.createElement("div");
    s.id = "nm-1X";
    s.setAttribute("data-neko-marble", "1");
    const l = window.innerWidth < 450,
      d = l ? "6px 12px" : "8px 20px",
      c = l ? "8px" : "12px",
      m = l ? "0.75rem" : "0.9rem";
    ((s.style.cssText = `\n    position: fixed;\n    top: 5px;\n    left: 50%;\n    transform: translateX(-50%);\n    background: linear-gradient(135deg, #1e293b, #334155);\n    border: 1px solid #475569;\n    border-radius: 12px;\n    padding: ${d};\n    color: #f1f5f9;\n    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);\n    z-index: 9999;\n    display: flex;\n    align-items: center;\n    gap: ${c};\n    font-size: ${m};\n    font-weight: 600;\n    letter-spacing: -0.01em;\n    user-select: none;\n    max-width: 95vw;\n    white-space: nowrap;\n    overflow: hidden;\n  `),
      (s.innerHTML = `\n    <span style="color: var(--neko-md-primary);">${t.toLocaleString()}</span>\n    <span style="color: var(--neko-md-on-surface-variant);">/</span>\n    <span style="color: var(--neko-md-on-surface);">${n.toLocaleString()}</span>\n    <span style="color: #fbbf24;">• ${a ? i + "%" : __nekoT("统计中…")}</span>\n  `),
      document.body.appendChild(s));
  }
  ((window.nekoRefreshColorFilterOverlay = function () {
    const e = document.getElementById("nm-h");
    e &&
      (e.remove(),
      setTimeout(() => {
        Ie();
      }, 100));
  }),
    (window.nekoForceTemplateRedraw = function () {
      we.F &&
        we.F.length > 0 &&
        (we.Yn(!1),
        setTimeout(() => {
          (we.Yn(!0), Xe());
        }, 100));
    }));
  var Qe = null;
  window.addEventListener("resize", () => {
    Re() &&
      (clearTimeout(Qe),
      (Qe = setTimeout(() => {
        Ke();
      }, 250)));
  });
  // 多个 5s 定时器几乎同时触发；共享一次 we.rt() 扫描结果，避免同一次 tick 重复 O(tiles×colors)。
  let nmProgressStatsCache = null,
    nmProgressStatsAt = 0;
  function nmCachedProgressStats() {
    const e = Date.now();
    return (
      (nmProgressStatsCache && e - nmProgressStatsAt < 1200) ||
        ((nmProgressStatsCache = we.rt(0, !0)), (nmProgressStatsAt = e)),
      nmProgressStatsCache
    );
  }
  var en = null;
  function nn() {
    (en && clearInterval(en),
      Je() &&
        ((en = setInterval(() => {
          Je()
            ? (Xe(), p("Mini tracker auto-updated"))
            : (clearInterval(en), (en = null), p("Mini tracker auto-update stopped (disabled)"));
        }, 5e3)),
        p("Mini tracker auto-update started (every 5 seconds)")));
  }
  var tn = null;
  function rn() {
    (tn && clearInterval(tn),
      Re() &&
        ((tn = setInterval(() => {
          Re()
            ? (Ke(), p("Top bar auto-updated"))
            : (clearInterval(tn), (tn = null), p("Top bar auto-update stopped (disabled)"));
        }, 5e3)),
        p("Top bar auto-update started (every 5 seconds)")));
  }
  var on = null;
  function an() {
    (on && clearInterval(on),
      We() &&
        ((on = setInterval(() => {
          We()
            ? (function () {
                if (We() && we.F && 0 !== we.F.length)
                  try {
                    (Ae(nmCachedProgressStats()), p("Left badges auto-updated independently"));
                  } catch (e) {
                    console.warn("Failed to auto-update left badges:", e);
                  }
              })()
            : (clearInterval(on), (on = null), p("Left badges auto-update stopped (disabled)"));
        }, 5e3)),
        p("Left badges auto-update started (every 5 seconds)")));
  }
  var sn = null,
    ln = null;
  function dn(e, n) {
    try {
      if ("nmShowInformationHeader" === e) {
        const el = document.getElementById("nm-s");
        el && (el.style.display = n ? "" : "none");
        return;
      }
      if ("nmShowTemplateHeader" !== e) return;
      // 模板栏内容已被收进 #nm-template-section（统一背景），整块切换即可；
      // 容器尚未生成时退回逐块隐藏（坐标卡 + 上传/创建/管理按钮）。
      const section = document.getElementById("nm-template-section");
      if (section) {
        section.style.display = n ? "" : "none";
        return;
      }
      const uploadInput = document.getElementById("nm-j");
      [
        document.getElementById("nm-A"),
        uploadInput && uploadInput.parentElement,
        document.getElementById("nm-I"),
        document.getElementById("nm-J"),
      ].forEach((el) => el && (el.style.display = n ? "" : "none"));
    } catch (e) {
      console.error("Failed to apply header visibility:", e);
    }
  }
  /** 把模板栏（坐标卡 + 上传/创建/管理按钮）收进同一个背景容器，便于统一显隐与视觉分组。 */
  function nmWrapTemplateSection() {
    try {
      if (!document.getElementById("nm--")) return;
      if (document.getElementById("nm-template-section")) return;
      const card = document.getElementById("nm-A");
      if (!card || !card.parentNode) return;
      const section = document.createElement("div");
      section.id = "nm-template-section";
      section.setAttribute("data-neko-marble", "1");
      const actions = document.createElement("div");
      actions.id = "nm-template-actions";
      card.parentNode.insertBefore(section, card);
      section.appendChild(card);
      section.appendChild(actions);
      const uploadInput = document.getElementById("nm-j");
      [uploadInput && uploadInput.parentElement, document.getElementById("nm-I"), document.getElementById("nm-J")].forEach(
        (el) => el && actions.appendChild(el)
      );
    } catch (e) {
      console.warn("Failed to wrap template section:", e);
    }
  }
  /** 重新应用悬浮层可见性设置（含颜色菜单），供折叠/展开恢复与调试入口使用 */
  function applyOverlayVisibility() {
    try {
      nmWrapTemplateSection();
      const e = JSON.parse(localStorage.getItem("nmShowInformationHeader") ?? "true"),
        n = JSON.parse(localStorage.getItem("nmShowTemplateHeader") ?? "true"),
        t = JSON.parse(localStorage.getItem("nmShowColorMenu") ?? "false");
      (dn("nmShowInformationHeader", e), dn("nmShowTemplateHeader", n));
      const r = document.getElementById("nm-23");
      r && (r.style.display = t ? "" : "none");
    } catch (e) {
      console.error("Failed to apply stored overlay settings:", e);
    }
  }
  (setTimeout(() => {
    (nn(),
      rn(),
      an(),
      sn && clearInterval(sn),
      (sn = setInterval(() => {
        const e = document.getElementById("nm-23"),
          n = document.getElementById("nm-25");
        mn
          ? p("🎨 Color Menu auto-update skipped (manual change in progress)")
          : e &&
            n &&
            "none" !== e.style.display &&
            null !== e.offsetParent &&
            we?.F?.length > 0 &&
            ((function () {
              const e = document.getElementById("nm-25");
              if (!e) return;
              hn(e, ".nm-27", 140, "nmColorMenuHeight");
              const n = we.rt(0, !0, nmTemplateKey(nmFilterTemplate()));
              if (!n) return;
              // 调色板只取一次并建 name→color 索引；旧实现每张卡片都重新初始化一遍调色板模块。
              Promise.resolve()
                .then(() => (f(), l))
                .then((r) => {
                  const nmByName = new Map();
                  for (const c of r.l) nmByName.set(c.name.toLowerCase(), c);
                  e.querySelectorAll(".nm-27").forEach((el) => {
                    const t = el.getAttribute("data-name");
                    if (!t) return;
                    const o = nmByName.get(t);
                    if (!o) return;
                    const a = `${o.rgb[0]},${o.rgb[1]},${o.rgb[2]}`,
                      i = n[a] || {},
                      s = i.Ln || 0,
                      left = i.lt || 0,
                      d = s + left,
                      c = d > 0 ? Math.round((s / d) * 100) : 0;
                    (el.setAttribute("data-painted", s),
                      el.setAttribute("data-total", d),
                      el.setAttribute("data-left", left),
                      el.setAttribute("data-percentage", c));
                    const m = el.querySelector('div[style*="flex: 1"]');
                    if (!m) return;
                    const free = !1 === o.free;
                    const nmHtml = `\n          <div style="color: white; font-weight: 500; line-height: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-right: ${free ? "18px" : "0"};">\n            ${o.name} <span style="color: #888;">${s} / ${d}</span> <span style="color: #888;">(${c}%)</span> <span style="color: #ff8c42; font-weight: bold;">${left.toLocaleString()}</span>\n          </div>\n          ${free ? '<span style="position: absolute; right: 0; top: 50%; transform: translateY(-50%); font-size: 10px; opacity: 0.7;"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5S6.5 9.6 6.5 13.5a5.5 5.5 0 0 0 11 0C17.5 9.6 12 3.5 12 3.5z"/></svg></span>' : ""}\n        `;
                    // 数字没变就不重写 innerHTML，避免每 5 秒整片颜色菜单重排。
                    nmHtml !== m.__nmLastHtml && ((m.__nmLastHtml = nmHtml), (m.innerHTML = nmHtml));
                  });
                })
                .catch(() => {});
            })(),
            p("🎨 Color Menu numbers auto-updated"));
      }, 5e3)),
      p("🎨 Color Menu auto-update started"),
      ln && clearInterval(ln),
      (ln = setInterval(() => {
        const e = document.getElementById("nmcf-compact-list");
        e &&
          "none" !== e.style.display &&
          window.nekoUpdateCompactListData &&
          (window.nekoUpdateCompactListData(e), p("📌 Compact list auto-updated"));
      }, 5e3)),
      p("📌 Compact list auto-update started (every 5 seconds)"),
      Ke());
  }, 2e3),
    (window.nekoTestOverlaySettings = applyOverlayVisibility));
  var cn = { co: null, do: null, enhancedColors: null, disabledColors: null, po: null },
    mn = !1;
  function pn() {
    const e = nmFilterTemplate();
    if (!e) return void un();
    const n = `${e.C}_${e.Ne}`,
      t = Array.from(e.enhancedColors || [])
        .sort()
        .join(","),
      r = (e.Re?.() || []).sort().join(","),
      o = [];
    if (we.F)
      for (const e of we.F) {
        const n = `${e.C} ${e.Ne}`;
        we.On(n) && o.push(n);
      }
    const a = o.sort().join("|");
    ((cn.co = n), (cn.enhancedColors = t), (cn.disabledColors = r), (cn.po = a));
  }
  function un() {
    cn = { co: null, do: null, enhancedColors: null, disabledColors: null, po: null };
  }
  function hn(e, n, t, r, o) {
    try {
      if (!e) return 0;
      const a = e.querySelectorAll(n);
      if (0 === a.length) return 0;
      const i =
        a.length > 1 ? a[1].offsetTop - a[0].offsetTop : a[0].offsetHeight + (parseFloat(getComputedStyle(e).gap) || 0);
      if (!(i > 0)) return 0;
      let s;
      if ("number" == typeof o) s = Math.max(i, Math.round(o / i) * i);
      else {
        const n = (r && parseFloat(localStorage.getItem(r))) || t;
        s = Math.max(i, Math.ceil(n / i - 1e-6) * i);
        const o = e.scrollHeight;
        o > s && o <= s + i && (s = o);
      }
      return ((e.style.maxHeight = s + "px"), s);
    } catch (e) {
      return 0;
    }
  }
  function gn(e = !0, n = !1) {
    const t = document.getElementById("nm-25");
    if (!t) return;
    const r = (function () {
      const e = nmFilterTemplate();
      if (!e) {
        const e = null !== cn.co;
        return (e && un(), e);
      }
      const n = `${e.C}_${e.Ne}`,
        t = Array.from(e.enhancedColors || [])
          .sort()
          .join(","),
        r = (e.Re?.() || []).sort().join(","),
        o = [];
      if (we.F)
        for (const e of we.F) {
          const n = `${e.C} ${e.Ne}`;
          we.On(n) && o.push(n);
        }
      const a = o.sort().join("|");
      return null === cn.co || cn.co !== n || cn.enhancedColors !== t || cn.disabledColors !== r || cn.po !== a;
    })();
    if (!n && !r) return;
    t.innerHTML = "";
    const o = nmFilterTemplate();
    o
      ? Promise.resolve()
          .then(() => (f(), l))
          .then((n) => {
            const r = n.l;
            (p("[Color Menu] Template Manager:", we),
              p("[Color Menu] Current Template:", o),
              p("[Color Menu] Color Palette Length:", r?.length));
            const a = we.rt(0, !0, nmTemplateKey(nmFilterTemplate()));
            (p("[Color Menu] Pixel statistics received:", a),
              p("[Color Menu] Pixel stats keys:", a ? Object.keys(a) : "null"));
            const i = new Set(o.Re?.() || []),
              s = o.enhancedColors || new Set();
            (p("[Color Menu] Disabled colors:", i.size), p("[Color Menu] Enhanced colors:", s.size));
            let l = 0,
              d = 0;
            if (
              (r.forEach((e, n) => {
                if (0 === n) return;
                const r = `${e.rgb[0]},${e.rgb[1]},${e.rgb[2]}`,
                  c = a[r] || {};
                p(`[Color Menu] Processing color ${e.name} (${r}):`, c);
                const m = c.Ln || 0,
                  u = c.lt || 0,
                  h = m + u;
                if (h <= 0) return void p(`[Color Menu] Skipping ${e.name} - totalPixels <= 0`);
                (l++, p(`[Color Menu] Adding color ${e.name} to menu`));
                const [g, b, f] = e.rgb,
                  x = i.has(r),
                  v = s.has(r),
                  y = document.createElement("div");
                ((y.className = "nm-27"), y.setAttribute("data-original-index", d++));
                const w = u,
                  k = h,
                  C = k > 0 ? Math.round((m / k) * 100) : 0,
                  S = !1 === e.free;
                (y.setAttribute("data-name", e.name.toLowerCase()),
                  y.setAttribute("data-painted", m),
                  y.setAttribute("data-total", k),
                  y.setAttribute("data-left", w),
                  y.setAttribute("data-percentage", C),
                  y.setAttribute("data-enhanced", v ? "1" : "0"),
                  y.setAttribute("data-disabled", x ? "1" : "0"),
                  y.setAttribute("data-premium", S ? "1" : "0"),
                  (y.style.cssText = `\n        display: flex;\n        align-items: center;\n        gap: 6px;\n        padding: 6px 8px;\n        border-radius: 4px;\n        border: 1px solid rgba(255, 255, 255, 0.1);\n        background: rgba(255, 255, 255, 0.05);\n        font-size: 11px;\n        line-height: 1.3;\n        min-height: 28px;\n        transition: all 0.2s;\n        ${x ? "opacity: 0.5;" : ""}\n      `));
                const $ = document.createElement("input");
                (($.type = "checkbox"),
                  ($.checked = v),
                  ($.style.cssText =
                    "\n        width: 16px;\n        height: 16px;\n        cursor: pointer;\n        accent-color: gold;\n        flex-shrink: 0;\n      "),
                  ($.onchange = (e) => {
                    if (
                      (e.stopPropagation(),
                      $.checked ? o.enhancedColors.add(r) : o.enhancedColors.delete(r),
                      Fe(),
                      _e().catch((e) => {
                        console.error("Error refreshing template from color menu enhanced toggle:", e);
                      }),
                      y.setAttribute("data-enhanced", $.checked ? "1" : "0"),
                      cn.co)
                    ) {
                      const e = Array.from(o.enhancedColors || [])
                        .sort()
                        .join(",");
                      cn.enhancedColors = e;
                    }
                    ((mn = !0),
                      setTimeout(() => {
                        mn = !1;
                      }, 2e3));
                  }));
                const E = document.createElement("div");
                E.style.cssText = `\n        width: 16px;\n        height: 16px;\n        border-radius: 2px;\n        background: rgb(${g}, ${b}, ${f});\n        border: 1px solid rgba(255, 255, 255, 0.2);\n        flex-shrink: 0;\n        cursor: pointer;\n      `;
                const T = document.createElement("div");
                ((T.style.cssText = "flex: 1; overflow: hidden; cursor: pointer; min-width: 0; position: relative;"),
                  (T.innerHTML = `\n        <div style="color: white; font-weight: 500; line-height: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding-right: ${S ? "18px" : "0"};">\n          ${e.name} <span style="color: #888;">${m} / ${k}</span> <span style="color: #888;">(${C}%)</span> <span style="color: #ff8c42; font-weight: bold;">${w.toLocaleString()}</span>\n        </div>\n        ${S ? '<span style="position: absolute; right: 0; top: 50%; transform: translateY(-50%); font-size: 10px; opacity: 0.7;"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5S6.5 9.6 6.5 13.5a5.5 5.5 0 0 0 11 0C17.5 9.6 12 3.5 12 3.5z"/></svg></span>' : ""}\n      `));
                const M = (e) => {
                  e.stopPropagation();
                  const n = "1" === y.getAttribute("data-disabled"),
                    t = !n;
                  if (
                    (n ? o.Be?.([g, b, f]) : o.je?.([g, b, f]),
                    (y.style.opacity = t ? "0.5" : "1"),
                    y.setAttribute("data-disabled", t ? "1" : "0"),
                    Fe(),
                    _e().catch((e) => {
                      console.error("Error refreshing template from color menu visibility toggle:", e);
                    }),
                    cn.co)
                  ) {
                    const e = (o.Re?.() || []).sort().join(",");
                    cn.disabledColors = e;
                  }
                  ((mn = !0),
                    setTimeout(() => {
                      mn = !1;
                    }, 2e3));
                };
                ((E.onclick = M),
                  (T.onclick = M),
                  y.appendChild($),
                  y.appendChild(E),
                  y.appendChild(T),
                  t.appendChild(y));
              }),
              p(`[Color Menu] Processing complete. Colors added: ${l}`),
              p(`[Color Menu] Color list children count: ${t.children.length}`),
              0 === t.children.length)
            )
              return (
                p('[Color Menu] No colors in DOM - showing "no colors available" message'),
                void (t.innerHTML = __nekoT("<p style=\"margin: 0; color: #888; text-align: center;\">没有可用的模板颜色</p>"))
              );
            (p("[Color Menu] Setting up filters and updating cache"),
              (function (e) {
                const n = document.getElementById("nm-O"),
                  t = document.getElementById("nm-24"),
                  r = document.getElementById("nm-25");
                if (!n || !t || !r) return;
                (hn(r, ".nm-27", 140, "nmColorMenuHeight"),
                  n.uo ||
                    (n.addEventListener("keydown", (e) => {
                      e.stopPropagation();
                    }),
                    n.addEventListener("keyup", (e) => {
                      e.stopPropagation();
                    }),
                    n.addEventListener("keypress", (e) => {
                      e.stopPropagation();
                    }),
                    (n.uo = !0)));
                const o = n.mo,
                  a = t.mo;
                (o && (n.removeEventListener("input", o), delete n.mo),
                  a && (t.removeEventListener("change", a), delete t.mo));
                const i = document.getElementById("nm-1P");
                (i &&
                  !i.bo &&
                  (i.addEventListener("click", () => {
                    const e = nmFilterTemplate();
                    if (!e) return;
                    const n = Array.from(r.querySelectorAll(".nm-27"));
                    if (0 === n.length) return;
                    const t = n.every((e) => "1" === e.getAttribute("data-disabled"));
                    if (
                      (n.forEach((n) => {
                        const r = n.querySelector('div[style*="background: rgb"]');
                        if (!r) return;
                        const o = r.style.background.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
                        if (!o) return;
                        const a = [parseInt(o[1]), parseInt(o[2]), parseInt(o[3])];
                        t
                          ? (e.Be?.(a), (n.style.opacity = "1"), n.setAttribute("data-disabled", "0"))
                          : (e.je?.(a), (n.style.opacity = "0.5"), n.setAttribute("data-disabled", "1"));
                      }),
                      Fe(),
                      _e().catch((e) => {
                        console.error("Error refreshing template from color menu all colors:", e);
                      }),
                      cn.co)
                    ) {
                      const n = (e.Re?.() || []).sort().join(",");
                      cn.disabledColors = n;
                    }
                    ((mn = !0),
                      setTimeout(() => {
                        mn = !1;
                      }, 2e3));
                  }),
                  (i.bo = !0)),
                  e &&
                    (n.matches(":focus") || "" !== n.value || (n.value = ""),
                    t.matches(":focus") || "default" !== t.value || (t.value = "default")));
                const s = () => Array.from(r.querySelectorAll(".nm-27"));
                s().forEach((e, n) => {
                  e.hasAttribute("data-original-index") || e.setAttribute("data-original-index", n);
                });
                const l = () => {
                  const e = s(),
                    o = n.value.toLowerCase().trim(),
                    a = t.value,
                    i = r.querySelector(".nm-28");
                  i && i.remove();
                  let l = e.filter((e) => {
                    const n = e.getAttribute("data-name") || "",
                      t = "1" === e.getAttribute("data-enhanced");
                    return (!o || n.includes(o)) && ("enhanced" !== a || t);
                  });
                  if (
                    (l.sort((e, n) => {
                      if (!a || "default" === a)
                        return (
                          parseInt(e.getAttribute("data-original-index") || "0") -
                          parseInt(n.getAttribute("data-original-index") || "0")
                        );
                      switch (a) {
                        case "premium": {
                          const t = "1" === e.getAttribute("data-premium"),
                            r = "1" === n.getAttribute("data-premium");
                          return t && !r
                            ? -1
                            : !t && r
                              ? 1
                              : parseInt(n.getAttribute("data-left") || "0") -
                                parseInt(e.getAttribute("data-left") || "0");
                        }
                        case "most-wrong": {
                          const t =
                            parseInt(e.getAttribute("data-total") || "0") -
                            parseInt(e.getAttribute("data-painted") || "0");
                          return (
                            parseInt(n.getAttribute("data-total") || "0") -
                            parseInt(n.getAttribute("data-painted") || "0") -
                            t
                          );
                        }
                        case "most-missing":
                          return (
                            parseInt(n.getAttribute("data-left") || "0") - parseInt(e.getAttribute("data-left") || "0")
                          );
                        case "less-missing":
                          return (
                            parseInt(e.getAttribute("data-left") || "0") - parseInt(n.getAttribute("data-left") || "0")
                          );
                        case "most-painted":
                          return (
                            parseInt(n.getAttribute("data-painted") || "0") -
                            parseInt(e.getAttribute("data-painted") || "0")
                          );
                        case "less-painted":
                          return (
                            parseInt(e.getAttribute("data-painted") || "0") -
                            parseInt(n.getAttribute("data-painted") || "0")
                          );
                        case "name-asc":
                          return (e.getAttribute("data-name") || "").localeCompare(n.getAttribute("data-name") || "");
                        case "name-desc":
                          return (n.getAttribute("data-name") || "").localeCompare(e.getAttribute("data-name") || "");
                        default:
                          return (
                            parseInt(e.getAttribute("data-original-index") || "0") -
                            parseInt(n.getAttribute("data-original-index") || "0")
                          );
                      }
                    }),
                    e.forEach((e) => {
                      e.style.display = "none";
                    }),
                    l.length > 0)
                  )
                    l.forEach((e) => {
                      ((e.style.display = "flex"), r.appendChild(e));
                    });
                  else {
                    const e = document.createElement("p");
                    ((e.className = "nm-28"),
                      (e.style.cssText = "margin: 8px 0; color: #888; text-align: center; font-size: 10px;"),
                      (e.textContent = o ? "No colors match your search" : "No colors available"),
                      r.appendChild(e));
                  }
                };
                ((n.mo = l),
                  (t.mo = l),
                  n.addEventListener("input", l),
                  t.addEventListener("change", l),
                  setTimeout(l, 50));
              })(e),
              pn());
          })
          .catch((e) => {
            (console.error("[Color Menu] Failed to load utils:", e),
              (t.innerHTML = __nekoT("<p style=\"margin: 0; color: #f88; text-align: center;\">加载颜色出错</p>")));
          })
      : (t.innerHTML = __nekoT("<p style=\"margin: 0; color: #888; text-align: center;\">未加载模板</p>"));
  }
  window.addEventListener("message", (e) => {
    ("template-loaded" !== e.data?.source && "template-changed" !== e.data?.source) ||
      (un(), setTimeout(() => gn(!0, !0), 500));
  });
  function fn() {
    try {
      const previous = document.getElementById("nm-0");
      previous && previous.remove();

      const presets = [
          { name: "Red", rgb: [255, 0, 0], alpha: 255 },
          { name: "Blue", rgb: [64, 147, 228], alpha: 255 },
          { name: "Green", rgb: [0, 255, 0], alpha: 255 },
          { name: "Purple", rgb: [170, 56, 185], alpha: 255 },
          { name: "Yellow", rgb: [249, 221, 59], alpha: 255 },
          { name: "Orange", rgb: [255, 127, 39], alpha: 255 },
          { name: "Cyan", rgb: [96, 247, 242], alpha: 255 },
          { name: "Pink", rgb: [236, 31, 128], alpha: 255 },
        ],
        initialColor = Ge();
      let a = { ...initialColor };
      if (!a.fo) {
        const preset = presets.find((p) => JSON.stringify(p.rgb) === JSON.stringify(a.rgb));
        if (!preset) {
          a.fo = !0;
          a.name = "Custom";
        }
      }
      let i = Ve(),
        s = Je(),
        l = Re(),
        d = Ye(),
        c = Ue(),
        m = We(),
        re = Pe(),
        de = qe(),
        Zn = v(),
        rt = J().enabled,
        pt = readJSONBool("nmTilePassthrough", !1),
        mt = getDebugLoggingEnabled(),
        Cn = y();

      const make = (tag, cls, text) => {
        const el = document.createElement(tag);
        if (cls) el.className = cls;
        if (text !== void 0) el.textContent = text;
        return el;
      };
      const append = (parent, ...children) => {
        children.forEach((child) => child && parent.appendChild(child));
        return parent;
      };
      const readBool = (key, fallback) => {
        try {
          return JSON.parse(localStorage.getItem(key) ?? fallback);
        } catch (e) {
          return fallback !== "false";
        }
      };
      const saveJSON = (key, value) => {
        try {
          const encoded = JSON.stringify(value),
            nmChanged = localStorage.getItem(key) !== encoded;
          typeof GM_setValue !== "undefined" && GM_setValue(key, encoded);
          localStorage.setItem(key, encoded);
          // 准星相关设置参与瓦片合成；值变化时才失效快照并递增合成版本（缓存键随之变化）。
          nmChanged &&
            0 === key.indexOf("nmCrosshair") &&
            (nmCompositeVersion++, we && (we.nmCrosshairCache = null));
        } catch (e) {
          console.error("Failed to save setting:", key, e);
        }
      };
      const body = make("div", "nm-set-body");
      const makeColumn = (titleText, icon) => {
        const col = make("div", "nm-set-col"),
          head = make("div", "nm-set-col-head"),
          iconEl = make("span", "nm-set-col-icon");
        iconEl.innerHTML = icon;
        append(head, iconEl, make("span", "nm-set-col-title", titleText));
        append(col, head);
        body.appendChild(col);
        return col;
      };
      const makeCard = (parent, compact) => {
        const card = make("div", compact ? "nm-set-card nm-set-card--compact" : "nm-set-card");
        parent.appendChild(card);
        return card;
      };
      const makeSwitch = (parent, opts) => {
        const row = make("label", "nm-set-row nm-set-row--toggle"),
          text = make("span", "nm-set-row-text");
        text.appendChild(make("span", "nm-set-row-label", opts.label));
        opts.desc && text.appendChild(make("span", "nm-set-row-desc", opts.desc));
        const shell = make("span", "nm-set-switch"),
          input = document.createElement("input"),
          track = make("span", "nm-set-switch-track");
        input.type = "checkbox";
        input.checked = !!opts.checked;
        track.appendChild(make("span", "nm-set-switch-thumb"));
        append(shell, input, track);
        append(row, text, shell);
        input.addEventListener("change", () => opts.onChange(input.checked));
        parent.appendChild(row);
        return {
          row,
          input,
          set(value) {
            input.checked = !!value;
          },
        };
      };
      const makeSegmented = (parent, options, current, onSelect) => {
        const seg = make("div", "nm-set-seg");
        seg.setAttribute("role", "group");
        const buttons = options.map((opt) => {
          const btn = make("button", "", opt.label);
          btn.type = "button";
          btn.setAttribute("aria-pressed", String(opt.value === current));
          btn.addEventListener("click", () => {
            current = opt.value;
            buttons.forEach((b, idx) => b.setAttribute("aria-pressed", String(options[idx].value === current)));
            onSelect(current);
          });
          seg.appendChild(btn);
          return btn;
        });
        parent.appendChild(seg);
        return {
          set(value) {
            current = value;
            buttons.forEach((b, idx) => b.setAttribute("aria-pressed", String(options[idx].value === current)));
          },
        };
      };
      const makeSlider = (parent, opts) => {
        const row = make("div", "nm-set-slider"),
          input = document.createElement("input"),
          format = opts.format || ((v) => String(v));
        input.type = "range";
        input.min = String(opts.min);
        input.max = String(opts.max);
        input.step = String(opts.step || 1);
        input.value = String(opts.value);
        input.setAttribute("aria-label", opts.label || "");
        const valueEl = make("span", "nm-set-value", format(Number(opts.value)));
        input.addEventListener("input", () => {
          const value = Number(input.value);
          valueEl.textContent = format(value);
          opts.onInput(value);
        });
        append(row, input, valueEl);
        parent.appendChild(row);
        return {
          input,
          valueEl,
          set(value) {
            input.value = String(value);
            valueEl.textContent = format(Number(value));
          },
        };
      };

      const u = document.createElement("div");
      u.id = "nm-0";
      u.className = "nm-settings-v2";
      u.setAttribute("data-neko-marble", "1");
      u.setAttribute("role", "dialog");
      u.setAttribute("aria-label", __nekoT("设置"));
      u.style.cssText =
        "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:9002;display:flex;flex-direction:column;";

      const header = make("div", "nm-set-header"),
        mark = make("span", "nm-set-header-mark");
      mark.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h7"/><path d="M15 7h5"/><circle cx="13" cy="7" r="2"/><path d="M4 17h5"/><path d="M13 17h7"/><circle cx="11" cy="17" r="2"/></svg>';
      const title = make("h2", "nm-set-title", __nekoT("设置")),
        closeBtn = make("button", "nm-set-close", "✕");
      closeBtn.type = "button";
      closeBtn.title = __nekoT("关闭");
      closeBtn.setAttribute("aria-label", __nekoT("关闭"));
      closeBtn.addEventListener("click", () => u.remove());
      append(header, mark, title, closeBtn);

      const iconCrosshair =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="M2 12h4"/><path d="M18 12h4"/></svg>';
      const iconInterface =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>';
      const iconTrackers =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></svg>';
      const iconPerformance =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z"/></svg>';

      const col1 = makeColumn(__nekoT("准星"), iconCrosshair),
        col2 = makeColumn(__nekoT("界面"), iconInterface),
        col3 = makeColumn(__nekoT("追踪器与交互"), iconTrackers),
        col4 = makeColumn(__nekoT("性能与数据"), iconPerformance);

      let previewBox = null,
        previewName = null,
        previewMeta = null,
        swatchItems = [],
        rgbInputs = [],
        opacitySlider = null,
        radiusWrap = null,
        radiusSlider = null,
        cacheStatus = null;

      const updatePreview = () => {
        if (!previewBox) return;
        const rgba = `rgba(${a.rgb[0]}, ${a.rgb[1]}, ${a.rgb[2]}, ${(a.alpha / 255).toFixed(3)})`;
        const borderColor = "rgba(0, 100, 255, 0.8)";
        const size = re ? 5 : 3,
          mid = re ? 2 : 1;
        const cells = [];
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            if (x === mid && y === mid) {
              cells.push(
                '<div style="background:#000;border:2px solid rgba(255,255,255,0.4);box-sizing:border-box;"></div>'
              );
            } else if (x === mid || y === mid) {
              cells.push(`<div style="background:${rgba};"></div>`);
            } else {
              cells.push(`<div style="background:${i ? borderColor : "transparent"};"></div>`);
            }
          }
        }
        previewBox.innerHTML = `<div style="position:absolute;inset:0;display:grid;grid-template-columns:repeat(${size},1fr);grid-template-rows:repeat(${size},1fr);gap:1px;background:rgba(0,0,0,0.08);">${cells.join("")}</div>`;
        if (previewName) previewName.textContent = a.fo ? __nekoT("自定义 RGB({0}, {1}, {2})", a.rgb) : a.name;
        if (previewMeta)
          previewMeta.textContent = `RGB(${a.rgb.join(", ")}) · ${Math.round((a.alpha / 255) * 100)}%`;
      };
      const updatePalette = () => {
        swatchItems.forEach(({ btn, preset }) => {
          const selected = !a.fo && JSON.stringify(preset.rgb) === JSON.stringify(a.rgb);
          btn.setAttribute("aria-pressed", String(selected));
        });
      };
      const syncRgb = () => {
        rgbInputs.forEach((input, idx) => {
          input.value = String(a.rgb[idx] ?? 0);
        });
      };
      const updateRadiusState = () => {
        if (!radiusWrap) return;
        radiusWrap.classList.toggle("nm-set-control--disabled", !re);
        if (radiusSlider) radiusSlider.input.disabled = !re;
      };
      const updateCacheStatus = () => {
        if (!cacheStatus) return;
        const info = J(),
          enabled = typeof rt === "boolean" ? rt : info.enabled;
        cacheStatus.innerHTML = __nekoT(
          "\n      <div>状态 <span style=\"color: {0};\">{1}</span></div>\n      <div>已缓存瓦片: <span style=\"color: var(--neko-blue-400);\">{2}</span>/{3}</div>\n    ",
          [
            enabled ? "var(--neko-md-success)" : "var(--neko-md-error)",
            enabled ? __nekoT("已启用") : __nekoT("已禁用"),
            info.size,
            info.O,
          ]
        );
      };

      /* 第一栏：准星 */
      const colorCard = makeCard(col1),
        previewWrap = make("div", "nm-set-preview");
      colorCard.appendChild(make("div", "nm-set-card-title", __nekoT("当前颜色")));
      previewBox = make("div");
      previewBox.id = "nm-c";
      const previewText = make("div", "nm-set-preview-text");
      previewName = make("div");
      previewName.id = "nm-o";
      previewMeta = make("div", "nm-set-preview-meta");
      append(previewText, previewName, previewMeta);
      append(previewWrap, previewBox, previewText);
      colorCard.appendChild(previewWrap);

      const palette = make("div", "nm-set-palette");
      swatchItems = presets.map((preset) => {
        const btn = make("button", "nm-set-swatch");
        btn.type = "button";
        btn.style.background = `rgba(${preset.rgb[0]}, ${preset.rgb[1]}, ${preset.rgb[2]}, 1)`;
        if (0.2126 * preset.rgb[0] + 0.7152 * preset.rgb[1] + 0.0722 * preset.rgb[2] > 150)
          btn.classList.add("nm-set-swatch--light");
        btn.innerHTML = `<span class="nm-set-swatch-name">${preset.name}</span><span class="nm-set-swatch-rgb">${preset.rgb.join(",")}</span>`;
        btn.addEventListener("click", () => {
          a = { ...preset };
          opacitySlider && opacitySlider.set(a.alpha);
          syncRgb();
          updatePalette();
          updatePreview();
        });
        palette.appendChild(btn);
        return { btn, preset };
      });
      colorCard.appendChild(palette);

      const rgbRow = make("div", "nm-set-rgb-row");
      rgbRow.appendChild(make("span", "nm-set-rgb-caption", "RGB"));
      ["R", "G", "B"].forEach((letter, idx) => {
        const field = make("label", "nm-set-rgb-field", letter),
          input = document.createElement("input");
        input.type = "number";
        input.min = "0";
        input.max = "255";
        input.value = String(a.rgb[idx] ?? 0);
        input.setAttribute("aria-label", letter);
        const applyRgb = () => {
          const value = Math.max(0, Math.min(255, parseInt(input.value, 10) || 0)),
            rgb = a.rgb.slice();
          rgb[idx] = value;
          a = { name: "Custom", rgb, alpha: a.alpha, fo: !0 };
          updatePreview();
          updatePalette();
        };
        input.addEventListener("input", applyRgb);
        input.addEventListener("change", applyRgb);
        field.appendChild(input);
        rgbInputs.push(input);
        rgbRow.appendChild(field);
      });
      colorCard.appendChild(rgbRow);

      const opacityCard = makeCard(col1),
        opacityWrap = make("div", "nm-set-row--stack"),
        opacityHead = make("div", "nm-set-row");
      opacityHead.appendChild(make("span", "nm-set-row-label", __nekoT("准星透明度")));
      opacityWrap.appendChild(opacityHead);
      opacitySlider = makeSlider(opacityWrap, {
        min: 50,
        max: 255,
        step: 1,
        value: a.alpha,
        label: __nekoT("准星透明度"),
        format: (v) => `${Math.round((v / 255) * 100)}%`,
        onInput: (v) => {
          a.alpha = v;
          updatePreview();
        },
      });
      opacityCard.appendChild(opacityWrap);

      const shapeCard = makeCard(col1);
      makeSwitch(shapeCard, {
        label: __nekoT("边角边框"),
        desc: __nekoT("在准星边角像素周围添加细边框。"),
        checked: i,
        onChange: (v) => {
          i = v;
          updatePreview();
        },
      });
      shapeCard.appendChild(make("div", "nm-set-divider"));
      makeSwitch(shapeCard, {
        label: __nekoT("准星大小"),
        desc: __nekoT("将准星放大 5 倍，延伸出像素边界。"),
        checked: re,
        onChange: (v) => {
          re = v;
          updateRadiusState();
          updatePreview();
        },
      });
      radiusWrap = make("div", "nm-set-row--stack");
      const radiusHead = make("div", "nm-set-row");
      radiusHead.appendChild(make("span", "nm-set-row-label", __nekoT("准星半径")));
      radiusWrap.appendChild(radiusHead);
      radiusWrap.appendChild(make("span", "nm-set-row-desc", __nekoT("控制准星从中心像素向外延伸的距离。")));
      radiusSlider = makeSlider(radiusWrap, {
        min: 12,
        max: 32,
        step: 1,
        value: de,
        label: __nekoT("准星半径"),
        format: (v) => String(v),
        onInput: (v) => {
          de = v;
        },
      });
      shapeCard.appendChild(radiusWrap);

      /* 第二栏：界面 */
      const interfaceCard = makeCard(col2);
      interfaceCard.appendChild(make("div", "nm-set-card-title", __nekoT("界面设置")));
      interfaceCard.setAttribute("data-nm-settings-slot", "interface");

      const visibilityCard = makeCard(col2);
      visibilityCard.appendChild(make("div", "nm-set-card-title", __nekoT("悬浮层元素可见性")));
      const visibilitySwitches = new Map();
      const applyVisibility = (item, v) => {
        localStorage.setItem(item.key, JSON.stringify(!!v));
        if (item.id) {
          const target = document.getElementById(item.id);
          target && (target.style.display = v ? "" : "none");
        } else dn(item.key, v);
      };
      const nmInfoHeaderChildKeys = ["nmShowUsername", "nmShowDroplets", "nmShowNextLevel", "nmShowFullCharge"];
      const nmVisibilityChildren = {
        nmShowUsername: { key: "nmShowUsername", label: __nekoT("用户名"), id: "nm-S" },
        nmShowDroplets: { key: "nmShowDroplets", label: __nekoT("水滴"), id: "nm-K" },
        nmShowNextLevel: { key: "nmShowNextLevel", label: __nekoT("下一等级"), id: "nm-C" },
        nmShowFullCharge: { key: "nmShowFullCharge", label: __nekoT("充能"), id: "nm-w" },
      };
      const addVisibilitySwitch = (parent, item) => {
        const sw = makeSwitch(parent, {
          label: item.label,
          checked: readBool(item.key, item.fallback || "true"),
          onChange: (v) => {
            applyVisibility(item, v);
            if ("nmShowInformationHeader" !== item.key) return;
            /* 信息栏是父级：开/关都带着它下面的四项一起走。 */
            nmInfoHeaderChildKeys.forEach((key) => {
              const child = nmVisibilityChildren[key];
              if (!child) return;
              (applyVisibility(child, !!v), visibilitySwitches.get(key)?.set(!!v));
            });
          },
        });
        visibilitySwitches.set(item.key, sw);
        return sw;
      };
      addVisibilitySwitch(visibilityCard, { key: "nmShowInformationHeader", label: __nekoT("信息栏") });
      /* 子项分组：缩进 + 左侧竖线，直观呈现从属关系 */
      const nmVisibilityChildrenWrap = document.createElement("div");
      (nmVisibilityChildrenWrap.setAttribute("data-nm-visibility-children", "1"),
        (nmVisibilityChildrenWrap.style.cssText =
          "\n      display: flex;\n      flex-direction: column;\n      gap: 8px;\n      margin-left: 4px;\n      padding-left: 12px;\n      border-left: 1px solid var(--neko-md-outline-variant, var(--neko-border));\n    "),
        visibilityCard.appendChild(nmVisibilityChildrenWrap));
      nmInfoHeaderChildKeys.forEach((key) => addVisibilitySwitch(nmVisibilityChildrenWrap, nmVisibilityChildren[key]));
      addVisibilitySwitch(visibilityCard, { key: "nmShowTemplateHeader", label: __nekoT("模板栏") });
      addVisibilitySwitch(visibilityCard, {
        key: "nmShowColorMenu",
        label: __nekoT("颜色菜单"),
        id: "nm-23",
        fallback: "false",
      });

      const remainCard = makeCard(col2);
      makeSwitch(remainCard, {
        label: __nekoT("在颜色卡片上显示剩余像素数"),
        checked: m,
        onChange: (v) => {
          m = v;
        },
      });

      /* 第三栏：追踪器与交互 */
      const trackersCard = makeCard(col3);
      makeSwitch(trackersCard, {
        label: __nekoT("迷你进度追踪器"),
        desc: __nekoT("在主面板上显示进度追踪器。"),
        checked: s,
        onChange: (v) => {
          s = v;
        },
      });
      makeSwitch(trackersCard, {
        label: __nekoT("顶部进度条"),
        desc: __nekoT("在屏幕顶部显示居中进度条。"),
        checked: l,
        onChange: (v) => {
          l = v;
        },
      });
      makeSwitch(trackersCard, {
        label: __nekoT("折叠迷你追踪器"),
        desc: __nekoT("模板区域折叠时隐藏迷你追踪器。"),
        checked: d,
        onChange: (v) => {
          d = v;
        },
      });

      const mobileCard = makeCard(col3);
      makeSwitch(mobileCard, {
        label: __nekoT("移动端模式"),
        desc: __nekoT(
          "精简主面板：仅保留模板模块与主要按钮，颜色过滤同时更紧凑。"
        ),
        checked: c,
        onChange: (v) => {
          c = v;
        },
      });

      const interactionCard = makeCard(col3),
        dragHead = make("div", "nm-set-row"),
        dragWrap = make("div", "nm-set-row--stack");
      dragHead.appendChild(make("span", "nm-set-row-label", __nekoT("拖动模式")));
      dragWrap.appendChild(dragHead);
      dragWrap.appendChild(
        make(
          "span",
          "nm-set-row-desc",
          __nekoT("选择拖动悬浮层的方式：完整悬浮层（移动端更易用）或仅拖动条。")
        )
      );
      makeSegmented(
        dragWrap,
        [
          { value: !0, label: __nekoT("完整悬浮层") },
          { value: !1, label: __nekoT("仅拖动条") },
        ],
        Cn,
        (v) => {
          Cn = v;
          w(v);
          Te(v);
        }
      );
      interactionCard.appendChild(dragWrap);
      interactionCard.appendChild(make("div", "nm-set-divider"));
      const navWrap = make("div", "nm-set-row--stack"),
        navHead = make("div", "nm-set-row");
      navHead.appendChild(make("span", "nm-set-row-label", __nekoT("导航方式")));
      navWrap.appendChild(navHead);
      navWrap.appendChild(make("span", "nm-set-row-desc", __nekoT("选择点击搜索结果和收藏时如何导航。")));
      makeSegmented(
        navWrap,
        [
          { value: "flyto", label: __nekoT("飞行定位") },
          { value: "openurl", label: __nekoT("打开链接") },
        ],
        Zn,
        (v) => {
          Zn = v;
        }
      );
      interactionCard.appendChild(navWrap);

      /* 第四栏：性能与数据 */
      const cacheCard = makeCard(col4);
      makeSwitch(cacheCard, {
        label: __nekoT("瓦片缓存"),
        desc: __nekoT("缓存已处理的瓦片以减少重访区域时的卡顿。自动检测画布变化。"),
        checked: rt,
        onChange: (v) => {
          rt = v;
          updateCacheStatus();
        },
      });
      cacheStatus = make("div", "nm-set-status");
      cacheCard.appendChild(cacheStatus);
      makeSwitch(cacheCard, {
        label: __nekoT("无模板瓦片直接透传（实验）"),
        desc: __nekoT("没有模板覆盖的瓦片跳过合成，减少 CPU/内存占用；如遇显示异常请关闭。"),
        checked: pt,
        onChange: (v) => {
          pt = v;
        },
      });

      const debugCard = makeCard(col4);
      makeSwitch(debugCard, {
        label: __nekoT("调试控制台日志"),
        desc: __nekoT("启用调试控制台消息以排查问题。"),
        checked: mt,
        onChange: (v) => {
          mt = v;
        },
      });

      const storageCard = makeCard(col4);
      storageCard.appendChild(make("div", "nm-set-card-title", __nekoT("存储")));
      storageCard.appendChild(
        make(
          "div",
          "nm-set-card-desc",
          __nekoT("删除本插件的全部本地数据，此操作无法撤销！")
        )
      );
      const clearBtn = make("button", "nm-set-danger");
      clearBtn.id = "nm-clear-storage";
      clearBtn.type = "button";
      clearBtn.innerHTML = __nekoT(
        "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px;margin-right:6px\"><path d=\"M4 7h16\"/><path d=\"M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\"/><path d=\"M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13\"/></svg>清除全部存储"
      );
      clearBtn.addEventListener("click", () => {
        Me(
          __nekoT("清除全部存储？"),
          __nekoT(
            "这将删除 Neko Marble 的全部数据，包括：\n\n• 模板\n• 设置\n• 颜色过滤\n• 准星偏好\n• 所有缓存数据\n\n此操作无法撤销！\n\n确定吗？"
          ),
          () => {
            try {
              const keys = [
                "nmTemplates",
                "nmTemplates_timestamp",
                "nmLanguage",
                "nmErrorMap",
                "nmCrosshairColor",
                "nmCrosshairBorder",
                "nmCrosshairEnhancedSize",
                "nmCrosshairRadius",
                "nmCrosshairThickness",
                "nmMiniTracker",
                "nmCollapseMin",
                "nmMobileMode",
                "nmTileRefreshPaused",
                "nmShowLeftOnColor",
                "nmShowWrongOnColor",
                "nmQuickfillEnabled",
                "nmQuickfillPixels",
                "nmQuickfillSelectedColor",
                "nmcf-excluded-colors",
                "nmcf-excluded-colors-pending",
                "nmcf-view-preference",
                "nmcf-filter-template",
                "nmEnhanceWrongColors",
                "nmTemplates_chunkCount",
                "nmTilePassthrough",
              ];
              // 分块模板数据也必须清掉，否则损坏的分块会让下次启动继续失败。
              for (let i = 0; i < 50; i++) keys.push(`nmTemplates_part_${i}`);
              let count = 0;
              keys.forEach((key) => {
                null !== localStorage.getItem(key) && (localStorage.removeItem(key), count++);
              });
              typeof GM_deleteValue !== "undefined" &&
                keys.forEach((key) => {
                  try {
                    GM_deleteValue(key);
                  } catch (e) {}
                });
              typeof GM !== "undefined" &&
                GM.deleteValue &&
                keys.forEach(async (key) => {
                  try {
                    await GM.deleteValue(key);
                  } catch (e) {}
                });
              we && ((we.nn = null), (we.F = []), (we.Mn = !1), (we.nmCrosshairCache = null));
              try {
                Object.keys(sessionStorage).forEach((key) => {
                  (key.indexOf("nm") === 0 || key.toLowerCase().includes("nekomarble")) &&
                    sessionStorage.removeItem(key);
                });
              } catch (e) {
                console.warn("Could not clear session storage:", e);
              }
              ye.ze(__nekoT("🧹 存储已清除！已删除 {0} 个键。请刷新页面。", [count]));
              setTimeout(() => {
                confirm(__nekoT("存储已成功清除！\n\n刷新页面以完成重置？")) && window.location.reload();
              }, 2e3);
            } catch (e) {
              console.error("❌ Error clearing storage:", e);
              ye.Te(__nekoT("清除存储失败。详情请查看控制台。"));
            }
          },
          () => {
            ye.ze(__nekoT("已取消清除存储"));
          }
        );
      });
      storageCard.appendChild(clearBtn);

      /* 底部操作栏 */
      const footer = make("div", "nm-set-footer"),
        credit = make("span", "nm-set-credit", "Made by AzulCat"),
        actions = make("div", "nm-set-footer-actions");
      const cancelBtn = make("button", "nm-set-btn", __nekoT("取消")),
        applyBtn = make("button", "nm-set-btn nm-set-btn--primary", __nekoT("应用设置"));
      cancelBtn.type = "button";
      applyBtn.type = "button";
      append(actions, cancelBtn, applyBtn);
      /* 左下角：署名 + 问题反馈 */
      const footerMeta = make("div", "nm-set-meta"),
        feedback = make("span", "nm-set-link", __nekoT("问题反馈"));
      (footerMeta.style.cssText = "display: flex; align-items: center; gap: 10px; margin-right: auto; min-width: 0;"),
        (credit.style.marginRight = "0"),
        (feedback.style.cssText =
          "font: 500 11px/16px var(--neko-md-font); color: var(--neko-md-on-surface-variant); opacity: 0.7; white-space: nowrap; cursor: pointer;"),
        (feedback.setAttribute("role", "link"),
        (feedback.tabIndex = 0),
        (feedback.title = "https://github.com/AzulCat7720/Neko-Marble/issues"));
      const nmOpenIssues = () =>
        window.open("https://github.com/AzulCat7720/Neko-Marble/issues", "_blank", "noopener,noreferrer");
      (feedback.addEventListener("click", nmOpenIssues),
        feedback.addEventListener("keydown", (e) => {
          ("Enter" !== e.key && " " !== e.key) || (e.preventDefault(), nmOpenIssues());
        }),
        append(footerMeta, credit, feedback),
        append(footer, footerMeta, actions));
      /* 署名：点击/回车在新窗口打开 GitHub 仓库 */
      const nmCreditUrl = "https://github.com/AzulCat7720/Neko-Marble";
      const nmOpenCredit = () => window.open(nmCreditUrl, "_blank", "noopener,noreferrer");
      (credit.setAttribute("role", "link"),
        (credit.tabIndex = 0),
        (credit.title = nmCreditUrl),
        (credit.style.cursor = "pointer"),
        credit.addEventListener("click", nmOpenCredit),
        credit.addEventListener("keydown", (e) => {
          ("Enter" !== e.key && " " !== e.key) || (e.preventDefault(), nmOpenCredit());
        }));

      cancelBtn.addEventListener("click", () => {
        const unchanged =
          JSON.stringify(a) === JSON.stringify(Ge()) &&
          i === Ve() &&
          re === Pe() &&
          de === qe() &&
          s === Je() &&
          d === Ye() &&
          c === Ue() &&
          m === We() &&
          Zn === v() &&
          pt === readJSONBool("nmTilePassthrough", !1);
        unchanged
          ? u.remove()
          : confirm(__nekoT("放弃更改？所有未保存的设置将丢失。")) &&
            (u.remove(), ye.ze(__nekoT("已取消准星设置 —— 更改已丢弃")));
      });

      applyBtn.addEventListener("click", async () => {
        applyBtn.disabled = !0;
        applyBtn.classList.remove("is-success", "is-error");
        applyBtn.textContent = __nekoT("应用中……");
        try {
          p("Applying crosshair settings:", {
            color: a,
            border: i,
            miniTracker: s,
            topBar: l,
            collapse: d,
            mobile: c,
            showLeftOnColor: m,
            enhancedSize: re,
            radius: de,
            navigation: Zn,
            debug: mt,
            smartTileCache: rt,
          });
          He(a);
          saveJSON("nmCrosshairBorder", i);
          saveJSON("nmCrosshairEnhancedSize", re);
          saveJSON("nmCrosshairRadius", Math.max(12, Math.min(32, de)));
          saveJSON("nmMiniTracker", s);
          saveJSON("nmTopBar", l);
          saveJSON("nmCollapseMin", d);
          try {
            localStorage.setItem("nmMobileMode", JSON.stringify(c));
          } catch (e) {
            console.error("Failed to save mobile mode setting:", e);
          }
          window.__nekoApplyMobile && window.__nekoApplyMobile();
          saveJSON("nmShowLeftOnColor", !!m);
          an();
          saveJSON("nmNavigationMethod", Zn);
          saveJSON("nmTilePassthrough", !!pt);
          nmTilePassthroughEnabled = !!pt;
          saveDebugLoggingEnabled(mt);
          J().enabled !== rt && (R(), updateCacheStatus());
          Ze(c);
          Ke();
          rn();
          try {
            Ae(we.rt(0, !0));
          } catch (e) {
            console.warn("Failed to refresh palette left badges after apply:", e);
          }
          applyBtn.classList.add("is-success");
          applyBtn.textContent = __nekoT("已应用！ ✓");
          Xe();
          nn();
          we.F &&
            we.F.length > 0 &&
            we.F.forEach((entry) => {
              entry.Ue && entry.Ue();
            });
          await _e();
          setTimeout(() => {
            (u.remove(),
              ye.ze(
                __nekoT("准星设置已应用： {0},{1}边框,追踪器{2},折叠{3},移动端{4},左键取色{5}!", [
                  a.name,
                  i ? __nekoT("带") : __nekoT("不带"),
                  s ? __nekoT("已启用") : __nekoT("已禁用"),
                  d ? __nekoT("已启用") : __nekoT("已禁用"),
                  c ? __nekoT("已启用") : __nekoT("已禁用"),
                  m ? __nekoT("已启用") : __nekoT("已禁用"),
                ])
              ));
          }, 800);
          p("Crosshair settings successfully applied and templates refreshed");
        } catch (err) {
          applyBtn.classList.add("is-error");
          applyBtn.textContent = __nekoT("出错！ ✗");
          setTimeout(() => {
            applyBtn.classList.remove("is-error", "is-success");
            applyBtn.textContent = __nekoT("应用设置");
            applyBtn.disabled = !1;
          }, 2e3);
          console.error("❌ Error applying crosshair settings:", err);
          ye.Te(__nekoT("应用准星设置失败"));
        }
      });

      append(u, header, body, footer);
      window.__nekoThemeRow && window.__nekoThemeRow(u);
      document.body.appendChild(u);

      updatePalette();
      syncRgb();
      updateRadiusState();
      updatePreview();
      updateCacheStatus();

      let gt = !1,
        bt = 0,
        ft = 0,
        xt = 0,
        vt = 0;
      header.addEventListener("mousedown", (e) => {
        if (e.target && e.target.closest && e.target.closest("button")) return;
        ((gt = !0), (bt = e.clientX), (ft = e.clientY));
        const rect = u.getBoundingClientRect();
        ((xt = rect.left),
          (vt = rect.top),
          (u.style.position = "fixed"),
          (u.style.transform = "none"),
          (u.style.left = xt + "px"),
          (u.style.top = vt + "px"),
          e.preventDefault());
      });
      // 每次打开都注册 document 级拖动监听；先解绑上一轮的，避免累积。
      window.__nmSettingsDragCleanup && window.__nmSettingsDragCleanup();
      const nmSettingsMove = (e) => {
          if (!gt) return;
          const dx = e.clientX - bt,
            dy = e.clientY - ft,
            left = xt + dx,
            top = vt + dy,
            maxLeft = window.innerWidth - u.offsetWidth,
            maxTop = window.innerHeight - u.offsetHeight,
            nextLeft = Math.max(0, Math.min(left, maxLeft)),
            nextTop = Math.max(0, Math.min(top, maxTop));
          ((u.style.left = nextLeft + "px"), (u.style.top = nextTop + "px"));
        },
        nmSettingsUp = () => {
          gt = !1;
        };
      (document.addEventListener("mousemove", nmSettingsMove),
        document.addEventListener("mouseup", nmSettingsUp),
        (window.__nmSettingsDragCleanup = () => {
          (document.removeEventListener("mousemove", nmSettingsMove),
            document.removeEventListener("mouseup", nmSettingsUp),
            (window.__nmSettingsDragCleanup = null));
        }));
    } catch (e) {
      (console.error("Failed to build Crosshair Settings overlay:", e), ye.Te(__nekoT("打开准星设置失败")));
    }
  }
  function xn() {
    if (document.getElementById("neko-search-draggable"))
      return void console.warn("Search window already exists, skipping creation");
    const e = document.createElement("div");
    ((e.id = "neko-search-draggable"),
      e.setAttribute("data-neko-marble", "1"),
      (e.innerHTML =
        __nekoT("\n<div class=\"drag-handle\"></div>\n<div class=\"hdr\">\n  <h3>\n    <img class=\"neko-icon\" src=\"data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMTAwMCAxMDAwIj4KICA8ZGVmcz4KICAgIDxzdHlsZT4KICAgICAgLmNscy0xe2ZpbGw6IzAwMDAwMH0KICAgICAgLmNscy0ye2ZpbGw6I2ZmZmZmZn0KICAgICAgLmNscy0ze2ZpbGw6bm9uZTtzdHJva2U6I2ZmZmZmZjtzdHJva2Utd2lkdGg6MTA7c3Ryb2tlLW1pdGVybGltaXQ6MTB9CiAgICA8L3N0eWxlPgogIDwvZGVmcz4KICA8dGl0bGU+QXJ0Ym9hcmQgMTwvdGl0bGU+CiAgPGcgaWQ9IkxheWVyXzEiIGRhdGEtbmFtZT0iTGF5ZXIgMSI+CiAgICA8ZyBpZD0i5aSn6YOoIj4KICAgICAgPGcgaWQ9Iui6q+S9kyI+CiAgICAgICAgPGNpcmNsZSBjeD0iNDMxLjI5MiIgY3k9Ijc1MS40ODkiIHI9IjUyMC43NzYiIGNsYXNzPSJjbHMtMSIvPgogICAgICAgIDxwYXRoIGQ9Ik00MTYuODg2IDIzMC45MDggQzQxNi44ODYgMjMwLjkwOCAzMTguNTM2IDIzMi41MDcgMjkzLjcwNSAyMDguNDcyIEMyNjguODc0IDE4NC40MzggMTMyLjkgNS43NDUgMTMyLjkgNS43NDUgQzEzMi45IDUuNzQ1IDgyLjcyOSAtNzMuNTA0IDQ0LjYzMyAzNTYuNjk0IEM0NC4xMTUgMzYzLjU1IDM5Ljc3MSA0MDkuODE5IDI3Ljk3NiA0MjIuMDAzIEMzOS45MSA0MTAuMTExIDE2Ny40NDMgMjQ3LjQyMyA0MTYuODg2IDIzMC45MDggWiIgY2xhc3M9ImNscy0xIi8+CiAgICAgICAgPHBhdGggZD0iTTYwNS4xNDYgMjYwLjQzOSBDNzA5Ljg5MiAzMDkuMTA0IDcxNS4xMjYgMjcyLjk3OCA5NjguMzUyIDE2Ni42ODQgQzk2OC4zNTIgMTY2LjY4NCAxMDY0LjA3MyAxMDQuNjY2IDkyMi41NzQgNTQ5LjQ5NCBDOTIxLjI3MyA1NTQuNDQxIDkyMi43MzIgNTc4Ljc0MSA5MjIuNzMyIDU3OC43NDEgWiIgY2xhc3M9ImNscy0xIi8+CiAgICAgIDwvZz4KICAgICAgPGcgaWQ9IuiAs+W7kyI+CiAgICAgICAgPHBhdGggZD0iTTEyOC4yNTUgOTIuMTk0IEMxNjIuNjA1IDgxLjkzMiAyODMuMDE3IDIyNi43MDQgMjM1LjIzMSAyNTQuNzA0IEMxODcuNDE3IDI4Mi43MiA5My43MTMgMzI0LjQ4NiA5NC4xMjggMjk2Ljk0NCBDOTQuNTQ0IDI2OS40MDEgMTAxLjE5MyAxMDIuMDEgMTI4LjI1NSA5Mi4xOTQgWiIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBhdGggZD0iTTk1MC4wOTQgMjI3LjU3NiBDOTc4LjU5MiAyNDkuMzI3IDkzMi4yODggNDMxLjg0OCA4ODEuNTQzIDQwOS42NTggQzgzMC43NjggMzg3LjQ1NSA3NDEuODg4IDMzNi4yMTcgNzY0LjQxMSAzMjAuMzU5IEM3ODYuOTM0IDMwNC41MDEgOTI2LjI0MyAyMTEuNDU3IDk1MC4wOTQgMjI3LjU3NiBaIiBjbGFzcz0iY2xzLTIiLz4KICAgICAgPC9nPgogICAgPC9nPgogICAgPGcgaWQ9IuS6lOWumCI+CiAgICAgIDxnIGlkPSLnnLwiPgogICAgICAgIDxwYXRoIGQ9Ik0yOTIuMTQ5IDM4Ny4zMiBDMjk2LjczMiAzNzAuMjE1IDMxNC4zMTQgMzYwLjA2NCAzMzEuNDIgMzY0LjY0NyBDMzQ4LjUyNSAzNjkuMjMxIDM1OC42NzYgMzg2LjgxMyAzNTQuMDkzIDQwMy45MTggQzM0OS41MDkgNDIxLjAyNCAzMzEuOTI3IDQzMS4xNzUgMzE0LjgyMiA0MjYuNTkyIEMyOTcuNzE2IDQyMi4wMDggMjg3LjU2NSA0MDQuNDI2IDI5Mi4xNDkgMzg3LjMyIFoiIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwb2x5Z29uIHBvaW50cz0iMjkyLjE0OSwzODcuMzIgMzU0LjA5Myw0MDMuOTE4IDMxNy4zOSw1NDAuODk2IDI1NS40NDUsNTI0LjI5OCIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBhdGggZD0iTTI1NS40NDUgNTI0LjI5OCBDMjYwLjAyOSA1MDcuMTkzIDI3Ny42MTEgNDk3LjA0MiAyOTQuNzE3IDUwMS42MjUgQzMxMS44MjIgNTA2LjIwOCAzMjEuOTczIDUyMy43OTEgMzE3LjM5IDU0MC44OTYgQzMxMi44MDYgNTU4LjAwMiAyOTUuMjI0IDU2OC4xNTMgMjc4LjExOSA1NjMuNTY5IEMyNjEuMDEzIDU1OC45ODYgMjUwLjg2MiA1NDEuNDA0IDI1NS40NDUgNTI0LjI5OCBaIiBjbGFzcz0iY2xzLTIiLz4KICAgICAgICA8cGF0aCBkPSJNNjI5LjU1MSA0NTUuODA5IEM2NDAuMzY0IDQxNS40NTMgNzAxLjU3MyA0MzEuMTkxIDY5MS42ODcgNDcxLjY1OCBDNjgxLjUzNCA1MTMuMjE1IDYxOC41MTIgNDk3LjAwOCA2MjkuNTUxIDQ1NS44MDkgWiIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPHBvbHlnb24gcG9pbnRzPSI2MjkuNTUxLDQ1NS44MDkgNjkxLjQ5NSw0NzIuNDA3IDY1NC43OTIsNjA5LjM4NSA1OTIuODQ4LDU5Mi43ODciIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwYXRoIGQ9Ik01OTIuODQ4IDU5Mi43ODcgQzYwMy42NjEgNTUyLjQzMSA2NjQuODcgNTY4LjE2OCA2NTQuOTg0IDYwOC42MzYgQzY0NC44MzEgNjUwLjE5MyA1ODEuODA5IDYzMy45ODUgNTkyLjg0OCA1OTIuNzg3IFoiIGNsYXNzPSJjbHMtMiIvPgogICAgICA8L2c+CiAgICAgIDxnPgogICAgICAgIDxjaXJjbGUgY3g9IjQ3NC4xMDEiIGN5PSI3NDIuNTk5IiByPSIzLjk0NSIgY2xhc3M9ImNscy0yIi8+CiAgICAgICAgPGNpcmNsZSBjeD0iMzc4LjkiIGN5PSI3MTcuNyIgcj0iMy45NDUiIGNsYXNzPSJjbHMtMiIvPgogICAgICAgIDxwb2x5bGluZSBpZD0i5Zi0IiBwb2ludHM9IjM3OC45LDcxNy43MDIgNDQwLjY5OCw2ODUuODkyIDQ3NC4xMDEsNzQyLjU5OSIgY2xhc3M9ImNscy0zIi8+CiAgICAgIDwvZz4KICAgIDwvZz4KICA8L2c+Cjwvc3ZnPgo=\" alt=\"Neko Marble\" draggable=\"false\" style=\"width:42px;height:42px;user-select:none;-webkit-user-drag:none;\">\n    地点搜索\n  </h3>\n  <div class=\"actions\">\n    <button id=\"neko-location-btn\">定位</button>\n    <button id=\"neko-search-close\">关闭</button>\n  </div>\n</div>\n<div class=\"body\">\n  <input type=\"text\" id=\"neko-search-input\" placeholder=\"搜索地点……\">\n  <div id=\"neko-search-results\"></div>\n  <div id=\"neko-favorites-menu\" style=\"display: none;\">\n    <div id=\"neko-favorites-header\">\n      <div id=\"neko-favorites-title\" style=\"cursor: pointer;\">\n        <span id=\"neko-favorites-toggle\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"12\" height=\"12\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/></svg></span><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"14\" height=\"14\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:-2px;margin-right:4px\"><path d=\"M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.4 9.8l6-.8z\"/></svg>收藏\n        <span id=\"neko-favorites-count\">0</span>\n      </div>\n\n      <button id=\"neko-clear-favorites\">全部清除</button>\n    </div>\n    <input type=\"text\" id=\"neko-favorites-filter\" class=\"neko-favorites-filter\" placeholder=\"筛选收藏……\">\n    <div id=\"neko-favorites-list\"></div>\n  </div>\n</div>")),
      document.body.appendChild(e),
      e.querySelector("#neko-search-close").addEventListener("click", () => (e.style.display = "none")));
    const n = "nm-u";
    function t() {
      try {
        const e = localStorage.getItem(n);
        if (null == e) return [];
        const t = JSON.parse(e);
        return Array.isArray(t) ? t : [];
      } catch (e) {
        return (console.error("Error getting favorites:", e), []);
      }
    }
    function r(e) {
      try {
        (localStorage.setItem(n, JSON.stringify(e)), i());
      } catch (e) {
        console.error("Error saving favorites:", e);
      }
    }
    function o(e) {
      const n = t();
      n.find((n) => n.lat === e.lat && n.lon === e.lon) || (n.push(e), r(n));
    }
    function a(e, n) {
      r(t().filter((t) => !(t.lat === e && t.lon === n)));
    }
    let nmFavSignature = "";
    function i() {
      const n = e.querySelector("#neko-favorites-filter"),
        r = n ? n.value : "",
        o = t(),
        s = e.querySelector("#neko-favorites-menu"),
        l = e.querySelector("#neko-favorites-count"),
        d = e.querySelector("#neko-favorites-list");
      ((l.textContent = o.length), o.length > 0 || (s.style.display = "none"));
      if (0 === o.length) return;
      s.style.display = "block";
      // 收藏数据变化时才重建条目；筛选输入只切换 display，避免每次按键整批销毁重建 DOM。
      const nmSig = JSON.stringify(o);
      if (nmSig !== nmFavSignature) {
        nmFavSignature = nmSig;
        d.innerHTML = "";
        o.forEach((n) => {
          const t = document.createElement("div");
          ((t.className = "neko-favorite-item"),
            (t.innerHTML = __nekoT("\n          <div class=\"neko-result-content\">\n            <div class=\"neko-result-name\">{0}</div>\n            <div class=\"neko-result-address\">{1}</div>\n          </div>\n          <span class=\"neko-favorite-remove\" title=\"取消收藏\">×</span>\n        ", [nmEscapeHtml(n.ko), nmEscapeHtml(n.$o)])),
            (t.__nmSearch = `${n.ko || ""} ${n.$o || ""} ${n.Mo || ""}`.toLowerCase()),
            t.querySelector(".neko-result-content").addEventListener("click", () => {
              (M(n.lat, n.lon), (e.style.display = "none"));
            }),
            t.querySelector(".neko-favorite-remove").addEventListener("click", (e) => {
              (e.stopPropagation(), a(n.lat, n.lon));
            }),
            d.appendChild(t));
        });
      }
      const nmQuery = (r || "").toLowerCase();
      let shown = 0;
      for (const el of d.children) {
        if (!el.classList || !el.classList.contains("neko-favorite-item")) continue;
        const match = !nmQuery || (el.__nmSearch || "").includes(nmQuery);
        (el.style.display = match ? "" : "none"), match && shown++;
      }
      let nmEmpty = d.querySelector(".neko-no-results");
      shown > 0
        ? nmEmpty && (nmEmpty.style.display = "none")
        : (nmEmpty ||
            ((nmEmpty = document.createElement("div")),
            (nmEmpty.className = "neko-no-results"),
            (nmEmpty.innerHTML = __nekoT("<div class=\"neko-no-results\">没有符合筛选条件的收藏</div>")),
            d.appendChild(nmEmpty)),
          (nmEmpty.style.display = ""));
    }
    e.querySelector("#neko-clear-favorites").addEventListener("click", () => {
      confirm(__nekoT("确定要清除所有收藏吗？")) && r([]);
    });
    const s = e.querySelector("#neko-favorites-filter");
    if (s) {
      let e;
      const n = () => {
        (clearTimeout(e), (e = setTimeout(() => i(), 120)));
      };
      s.addEventListener("input", n);
    }
    i();
    const l = document.createElement("div");
    ((l.id = "neko-location-modal"),
      (l.innerHTML =
        __nekoT("\n    <div id=\"neko-location-dialog\">\n      <h3>添加自定义地点</h3>\n      <div class=\"form-group\">\n        <label for=\"location-name\">名称：</label>\n        <input type=\"text\" id=\"location-name\" placeholder=\"例如：我的家、我的作品、工作地点\">\n      </div>\n      \n      <div class=\"form-group\">\n        <label for=\"location-link\">粘贴 wplace.live 链接：</label>\n        <input type=\"text\" id=\"location-link\" placeholder=\"https://wplace.live/?lat=-19.037942104984218&lng=-42.420498378222675&zoom=16.078281108991245\">\n      </div>\n      \n      <div class=\"form-group\" style=\"display: flex; gap: 8px;\">\n        <div style=\"flex: 1;\">\n          <label for=\"location-lat\">纬度：</label>\n          <input type=\"text\" id=\"location-lat\" placeholder=\"e.g., -23.5506507\" readonly>\n        </div>\n        <div style=\"flex: 1;\">\n          <label for=\"location-lon\">经度：</label>\n          <input type=\"text\" id=\"location-lon\" placeholder=\"e.g., -46.6333824\" readonly>\n        </div>\n      </div>\n      \n      <div class=\"button-group\">\n        <button class=\"btn-secondary\" id=\"location-cancel\">取消</button>\n        <button class=\"btn-primary\" id=\"location-save\">保存到收藏</button>\n      </div>\n    </div>\n  ")),
      document.body.appendChild(l),
      e.querySelector("#neko-location-btn").addEventListener("click", () => {
        ((l.style.display = "flex"), l.querySelector("#location-name").focus());
      }));
    const d = l.querySelector("#location-link"),
      c = l.querySelector("#location-lat"),
      m = l.querySelector("#location-lon");
    (d.addEventListener("input", () => {
      const e = d.value.trim();
      if (!e) return ((c.value = ""), void (m.value = ""));
      const n = e.match(/lat=([^&]+)/),
        t = e.match(/lng=([^&]+)/);
      if (n && t) {
        const e = parseFloat(n[1]),
          r = parseFloat(t[1]);
        isNaN(e) || isNaN(r)
          ? ((c.value = ""), (m.value = ""), (c.style.color = "#f87171"), (m.style.color = "#f87171"))
          : ((c.value = e.toString()),
            (m.value = r.toString()),
            (c.style.color = "#4ade80"),
            (m.style.color = "#4ade80"));
      } else ((c.value = ""), (m.value = ""), (c.style.color = "#f87171"), (m.style.color = "#f87171"));
    }),
      l.querySelector("#location-cancel").addEventListener("click", () => {
        ((l.style.display = "none"),
          (l.querySelector("#location-name").value = ""),
          (l.querySelector("#location-link").value = ""),
          (l.querySelector("#location-lat").value = ""),
          (l.querySelector("#location-lon").value = ""),
          (c.style.color = "#f1f5f9"),
          (m.style.color = "#f1f5f9"));
      }),
      l.querySelector("#location-save").addEventListener("click", () => {
        const e = l.querySelector("#location-name").value.trim(),
          n = l.querySelector("#location-lat").value.trim(),
          t = l.querySelector("#location-lon").value.trim();
        e && n && t
          ? isNaN(parseFloat(n)) || isNaN(parseFloat(t))
            ? alert(__nekoT("请输入有效坐标"))
            : (o({ lat: n, lon: t, ko: e, $o: __nekoT("自定义地点 ({0}, {1})", [n, t]), Mo: "" }),
              (l.style.display = "none"),
              (l.querySelector("#location-name").value = ""),
              (l.querySelector("#location-link").value = ""),
              (l.querySelector("#location-lat").value = ""),
              (l.querySelector("#location-lon").value = ""),
              (c.style.color = "#f1f5f9"),
              (m.style.color = "#f1f5f9"))
          : alert(__nekoT("请填写所有字段"));
      }),
      l.addEventListener("click", (e) => {
        e.target === l && l.querySelector("#location-cancel").click();
      }));
    let u = !1;
    e.querySelector("#neko-favorites-title").addEventListener("click", () => {
      u = !u;
      const n = e.querySelector("#neko-favorites-toggle"),
        t = e.querySelector("#neko-favorites-list");
      u
        ? (n.classList.add("collapsed"), (t.style.display = "none"))
        : (n.classList.remove("collapsed"), (t.style.display = "block"));
    });
    const h = e.querySelector(".drag-handle");
    let g = !1,
      b = 0,
      f = 0,
      x = 0,
      y = 0,
      w = 0;
    function k() {
      g && ((e.style.transform = `translate(${x}px, ${y}px)`), (w = requestAnimationFrame(k)));
    }
    function C(n, t) {
      ((g = !0), e.classList.add("dragging"));
      const r = e.getBoundingClientRect();
      let [o, a] = (function (e) {
        const n = window.getComputedStyle(e).transform;
        if (n && "none" !== n) {
          const e = new DOMMatrix(n);
          return [e.m41, e.m42];
        }
        return [0, 0];
      })(e);
      ((b = n - r.left),
        (f = t - r.top),
        (e.style.left = "0px"),
        (e.style.top = "0px"),
        (e.style.right = "auto"),
        (e.style.bottom = "auto"),
        (e.style.position = "fixed"),
        0 === o && 0 === a
          ? ((x = r.left), (y = r.top), (e.style.transform = `translate(${x}px, ${y}px)`))
          : ((x = o), (y = a)),
        (document.body.style.userSelect = "none"),
        w && cancelAnimationFrame(w),
        k());
    }
    function S() {
      ((g = !1), w && cancelAnimationFrame(w), (document.body.style.userSelect = ""), e.classList.remove("dragging"));
    }
    function $(e, n) {
      g && ((x = e - b), (y = n - f));
    }
    (h.addEventListener("mousedown", function (e) {
      (e.preventDefault(), C(e.clientX, e.clientY));
    }),
      document.addEventListener(
        "mousemove",
        function (e) {
          g && $(e.clientX, e.clientY);
        },
        { passive: !0 }
      ),
      document.addEventListener("mouseup", S),
      h.addEventListener(
        "touchstart",
        function (e) {
          const n = e?.touches?.[0];
          n && (C(n.clientX, n.clientY), e.preventDefault());
        },
        { passive: !1 }
      ),
      document.addEventListener(
        "touchmove",
        function (e) {
          if (g) {
            const n = e?.touches?.[0];
            if (!n) return;
            ($(n.clientX, n.clientY), e.preventDefault());
          }
        },
        { passive: !1 }
      ),
      document.addEventListener("touchend", S),
      document.addEventListener("touchcancel", S));
    const E = e.querySelector("#neko-search-input"),
      T = e.querySelector("#neko-search-results");
    function M(e, n) {
      if ("openurl" === v()) {
        const t = `https://wplace.live/?lat=${e}&lng=${n}&zoom=13.62`;
        window.location.href = t;
      } else be(e, n);
    }
    async function I() {
      const n = E.value.trim();
      if (n) {
        T.innerHTML = __nekoT("<div class=\"neko-loading\">搜索中……</div>");
        try {
          const r = await (function (e) {
            return new Promise((n, t) => {
              (p("Searching for:", e),
                GM_xmlhttpRequest({
                  method: "GET",
                  url: `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(e)}&limit=5&addressdetails=1`,
                  headers: { "User-Agent": "NekoMarble-Search-UserScript/1.0" },
                  onload: function (e) {
                    (p("Search API Response Status:", e.status), p("Search API Response Text:", e.responseText));
                    try {
                      const t = JSON.parse(e.responseText);
                      (p("Parsed data:", t), n(t));
                    } catch (e) {
                      (console.error("JSON Parse error:", e), t(e));
                    }
                  },
                  onerror: function (e) {
                    (console.error("Search API error:", e), t(e));
                  },
                }));
            });
          })(n);
          !(function (n) {
            (p("Search results received:", n),
              0 !== n.length
                ? ((T.innerHTML = ""),
                  n.forEach((n) => {
                    (p("Raw result object:", n), p("Object keys:", Object.keys(n)));
                    const r = nmEscapeHtml(n.display_name || n.name || __nekoT("未知位置")),
                      i = n.lat,
                      s = n.lon;
                    p("Extracted values:", { displayName: r, lat: i, lon: s });
                    const l = document.createElement("div");
                    ((l.className = "neko-search-result"),
                      (l.dataset.lat = String(i || "")),
                      (l.dataset.lon = String(s || "")));
                    const d = r.split(","),
                      c = d[0]?.trim() || __nekoT("未知"),
                      m = d.slice(1, 3).join(",").trim(),
                      u = d.slice(3).join(",").trim();
                    (p("Display parts:", { ko: c, $o: m, Mo: u }),
                      (l.innerHTML = __nekoT("\n        <div class=\"neko-result-content\">\n          <div class=\"neko-result-name\">{0}</div>\n          {1}\n          {2}\n        </div>\n        <span class=\"neko-favorite-star {3}\" title=\"添加到收藏\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3.5l2.6 5.5 6 .8-4.4 4.2 1.1 5.9-5.3-2.9-5.3 2.9 1.1-5.9L3.4 9.8l6-.8z\"/></svg></span>\n      ", [c, m ? `<div class="neko-result-address secondary">${m}</div>` : "", u ? `<div class="neko-result-address">${u}</div>` : "", 
                        (function (e, n) {
                          return t().some((t) => t.lat === e && t.lon === n);
                        })(i, s)
                          ? "favorited"
                          : ""
                      ])),
                      l.querySelector(".neko-result-content").addEventListener("click", (n) => {
                        const t = n.currentTarget.parentElement.dataset.lat,
                          r = n.currentTarget.parentElement.dataset.lon;
                        (p("=== NAVIGATION DEBUG ==="),
                          p("Clicking result with lat:", t, "lon:", r),
                          p("URL will be:", `https://wplace.live/?lat=${t}&lng=${r}&zoom=14.62`),
                          t && r && "undefined" !== t && "undefined" !== r
                            ? (M(t, r), (e.style.display = "none"), (E.value = ""), (T.innerHTML = ""))
                            : (console.error("Invalid coordinates, not navigating"), alert(__nekoT("错误：该位置坐标无效"))));
                      }),
                      l.querySelector(".neko-favorite-star").addEventListener("click", (e) => {
                        e.stopPropagation();
                        const n = e.target;
                        n.classList.contains("favorited")
                          ? (a(i, s), n.classList.remove("favorited"), (n.title = __nekoT("添加到收藏")))
                          : (o({ lat: i, lon: s, ko: c, $o: m || "", Mo: u || "" }),
                            n.classList.add("favorited"),
                            (n.title = __nekoT("取消收藏")));
                      }),
                      T.appendChild(l));
                  }))
                : (T.innerHTML = __nekoT("<div class=\"neko-no-results\">未找到结果</div>")));
          })(r);
        } catch (e) {
          (console.error("Search error:", e), (T.innerHTML = __nekoT("<div class=\"neko-no-results\">搜索出错，请重试。</div>")));
        }
      }
    }
    let z;
    (E.addEventListener("keypress", (e) => {
      "Enter" === e.key && I();
    }),
      E.addEventListener("input", () => {
        (clearTimeout(z), E.value.trim() ? (z = setTimeout(I, 500)) : (T.innerHTML = ""));
      }));
  }
  ((window.nekoUpdateColorMenuDisplay = gn),
    (window.nekoClearColorMenuCache = un),
    (window.nekoUpdateColorMenuCache = pn),
    "loading" === document.readyState ? document.addEventListener("DOMContentLoaded", xn) : xn());
})();
