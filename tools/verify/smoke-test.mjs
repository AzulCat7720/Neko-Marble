/**
 * 冒烟测试:在最小 DOM stub 中分别运行 旧包/新包,
 * 比较两者的初始化路径是否一致(不引入新异常)。
 */
import fs from "fs";
import vm from "vm";

// 期望版本号取自源码头部，避免每次发版都要手改测试
const expectedVersion = (() => {
  try {
    const src = fs.readFileSync("src/Neko-Marble.source.js", "utf8");
    return (src.match(/^\/\/\s*@version\s+(\S+)/m) || [])[1] || "";
  } catch {
    return "";
  }
})();

function makeNode(id, registry) {
  const listeners = {};
  const node = {
    dataset: {},
    classList: {
      _set: new Set(),
      add(...c) { c.forEach((x) => this._set.add(x)); },
      remove(...c) { c.forEach((x) => this._set.delete(x)); },
      toggle(c, force) { const on = force !== undefined ? force : !this._set.has(c); on ? this._set.add(c) : this._set.delete(c); return on; },
      contains(c) { return this._set.has(c); },
    },
    attributes: {},
    children: [],
    parentNode: null,
    parentElement: null,
    nextSibling: null,
    files: [],
    value: "",
    checked: false,
    className: "",
    textContent: "",
    innerHTML: "",
    title: "",
    alt: "",
    src: "",
    placeholder: "",
    disabled: false,
    offsetWidth: 100,
    offsetHeight: 30,
    setAttribute(k, v) { this.attributes[k] = String(v); this[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    hasAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attributes, k); },
    removeAttribute(k) { delete this.attributes[k]; },
    appendChild(c) { c.parentNode = this; c.parentElement = this; this.children.push(c); return c; },
    insertBefore(c, ref) {
      // stub 的 querySelector 每次返回新节点，ref 通常不在 children 中；
      // 真实 DOM 会抛错，这里退化为 append，避免把测试桩缺陷当成脚本回归。
      c.parentNode = this; c.parentElement = this;
      const i = this.children.indexOf(ref);
      i >= 0 ? this.children.splice(i, 0, c) : this.children.push(c);
      return c;
    },
    remove() { if (this.parentNode) { const i = this.parentNode.children.indexOf(this); if (i >= 0) this.parentNode.children.splice(i, 1); } },
    addEventListener(ev, fn) { (listeners[ev] ||= []).push(fn); },
    removeEventListener() {},
    dispatchEvent(ev) { (listeners[ev.type] || []).forEach((f) => f.call(this, ev)); return true; },
    querySelector(sel) {
      // 仅为标题栏补丁提供 tag 级递归查找，其余复杂选择器仍返回桩节点。
      if (sel === "h1" || sel === "img") {
        const want = sel.toUpperCase();
        const walk = (node) => {
          for (const c of node.children || []) {
            if (String(c.tagName).toUpperCase() === want) return c;
            const deep = walk(c);
            if (deep) return deep;
          }
          return null;
        };
        const found = walk(this);
        if (found) return found;
      }
      return makeNode("", registry);
    },
    querySelectorAll(sel) {
      const all = [];
      const walk = (node) => {
        for (const c of node.children || []) {
          all.push(c);
          walk(c);
        }
      };
      walk(doc.body);
      walk(doc.head);
      if (sel === "[data-neko-marble]") {
        return all.filter((n) => n.attributes && n.attributes["data-neko-marble"] !== undefined);
      }
      if (typeof sel === "string" && sel.includes("#nm--")) {
        return all.filter((n) => n.id === "nm--" || n.id === "neko-search-draggable");
      }
      return [];
    },
    matches() { return false; },
    closest() { return makeNode("", registry); },
    getBoundingClientRect() { return { left: 0, top: 0, width: 100, height: 30 }; },
    click() {},
    focus() {},
    select() {},
    scrollIntoView() {},
    checkValidity() { return true; },
    reportValidity() {},
  };
  if (registry) {
    Object.defineProperty(node, "id", {
      get() { return node._id || ""; },
      set(v) { node._id = v; if (v) registry.set(v, node); },
      configurable: true,
    });
    node.id = id;
    // style:字符串赋值(DSL 会 element.style = "...")时转为对象,兼容后续 .style.xxx 写入
    let styleObj = {};
    Object.defineProperty(node, "style", {
      get() { return styleObj; },
      set(v) { if (typeof v === "string") { styleObj = { cssText: v }; } else { styleObj = v; } },
      configurable: true,
    });
  } else {
    node.id = id || "";
  }
  return node;
}

function makeSandbox() {
  const ids = new Map();
  const doc = {
    readyState: "complete",
    head: makeNode("head", ids),
    body: makeNode("body", ids),
    documentElement: makeNode("html"),
    title: "",
    createElement(tag) {
      const n = makeNode("", ids);
      n.tagName = String(tag).toUpperCase();
      return n;
    },
    createTextNode(t) { return makeNode(""); },
    createDocumentFragment() { return makeNode("", ids); },
    getElementById(id) { return ids.get(id) || null; },
    querySelector(sel) {
      if (typeof sel === "string" && sel.startsWith("#")) return ids.get(sel.slice(1)) || makeNode("");
      return makeNode("");
    },
    querySelectorAll(sel) {
      const all = [];
      const walk = (node) => {
        for (const c of node.children || []) {
          all.push(c);
          walk(c);
        }
      };
      walk(doc.body);
      walk(doc.head);
      if (sel === "[data-neko-marble]") {
        return all.filter((n) => n.attributes && n.attributes["data-neko-marble"] !== undefined);
      }
      if (typeof sel === "string" && sel.includes("#nm--")) {
        return all.filter((n) => n.id === "nm--" || n.id === "neko-search-draggable");
      }
      return [];
    },
    addEventListener() {},
    removeEventListener() {},
    bodyContains() { return true; },
  };
  doc.head.parentNode = doc;
  doc.body.parentNode = doc;
  ids.set("head", doc.head);
  ids.set("body", doc.body);
  const store = new Map();
  const sandbox = {
    console,
    document: doc,
    window: null, // 下面补
    navigator: { userAgent: "test" },
    location: { href: "https://wplace.live/", search: "", hash: "" },
    history: { pushState() {}, replaceState() {} },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
      key: (i) => [...store.keys()][i] ?? null,
      get length() { return store.size; },
    },
    sessionStorage: {
      getItem: (k) => null,
      setItem() {},
      removeItem() {},
      key: () => null,
      get length() { return 0; },
    },
    MutationObserver: class { constructor() {} observe() {} disconnect() {} takeRecords() { return []; } },
    requestAnimationFrame: (cb) => setTimeout(() => cb(Date.now()), 0),
    cancelAnimationFrame: clearTimeout,
    getComputedStyle: () => new Proxy({}, { get: () => "" }),
    DOMMatrix: class { constructor() { this.m41 = 0; this.m42 = 0; } },
    Image: class { set src(v) {} },
    HTMLImageElement: class {},
    HTMLElement: class {},
    CSS: { escape: (s) => s },
    URL: { createObjectURL: () => "blob:test", revokeObjectURL() {} },
    Blob: class {},
    FileReader: class { readAsText() {} },
    fetch: () => new Promise((res, rej) => rej(new Error("no net"))),
    alert() {},
    confirm: () => true,
    prompt: () => null,
    matchMedia: () => ({ matches: false, addListener() {}, removeListener() {} }),
    setTimeout, clearTimeout, setInterval, clearInterval,
    Date, Math, JSON, Object, Array, String, Number, Boolean, RegExp, Error, Promise, Map, Set, WeakMap, Symbol, parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent,
    GM_info: { script: { name: "Neko Marble", version: expectedVersion, namespace: "neko-marble" } },
    GM_getResourceText: () => "",
    GM_addStyle: () => {},
    GM_xmlhttpRequest: () => {},
    GM_getValue: (k, d) => d,
    GM_setValue: () => {},
    GM_deleteValue: () => {},
    GM: { getValue: async () => null, setValue: async () => {}, deleteValue: async () => {} },
    unsafeWindow: null,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  sandbox.top = sandbox;
  sandbox.parent = sandbox;
  sandbox.unsafeWindow = sandbox;
  sandbox.addEventListener = () => {};
  sandbox.removeEventListener = () => {};
  sandbox.setInterval = setInterval;
  sandbox.clearInterval = clearInterval;
  sandbox.setTimeout = setTimeout;
  sandbox.clearTimeout = clearTimeout;
  sandbox.innerWidth = 1280;
  sandbox.innerHeight = 800;
  sandbox.devicePixelRatio = 1;
  sandbox.open = () => null;
  sandbox.postMessage = () => {};
  sandbox.scrollTo = () => {};
  sandbox.getSelection = () => ({ toString: () => "" });
  return { sandbox, ids };
}

function run(code, { legacy = false, language = null, browserLanguages = null } = {}) {
  const { sandbox, ids } = makeSandbox();
  if (language) sandbox.localStorage.setItem("nmLanguage", language);
  if (browserLanguages) sandbox.navigator.languages = browserLanguages;
  if (legacy) {
    // 模拟已启用的旧脚本：旧 DOM id + 旧存储键
    sandbox.localStorage.setItem("bmTemplates", '{"whoami":"BlueMarble","templates":{}}');
    sandbox.localStorage.setItem("bm-u", "[]");
    sandbox.localStorage.setItem("bmSmartTileCache", "true");
    const oldRoot = makeNode("bm--", ids);
    sandbox.document.body.appendChild(oldRoot);
  }
  const err = { value: null, phase: "none" };
  try {
    vm.runInNewContext(code, sandbox, { timeout: 8000 });
    err.phase = "completed";
  } catch (e) {
    err.value = e;
    err.phase = "threw";
  }
  return { err, ids, sandbox };
}

const target = process.argv[2] || "Neko-Marble.user.js";
if (!fs.existsSync(target)) {
  console.error(`找不到产物: ${target}\n先运行 node tools/build.mjs --stable`);
  process.exit(1);
}
const code = fs.readFileSync(target, "utf8");
const { err, ids, sandbox } = run(code);
console.log("RUN:", err.phase, err.value ? err.value.message : "");

let failed = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "✅" : "❌"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failed++;
};

check("脚本完成初始化（未抛异常）", err.phase === "completed", err.phase);

const root = ids.get("nm--");
check("主面板 #nm-- 已创建", !!root);
if (root) {
  const hdr = root.children.find((c) => c.className === "nm-hdr");
  check("标题栏 .nm-hdr 已创建", !!hdr);
  if (hdr) {
    const h1 = hdr.children.find((c) => String(c.tagName).toUpperCase() === "H1");
    const img = hdr.children.find((c) => String(c.tagName).toUpperCase() === "IMG");
    const ver = hdr.children.find((c) => c.className === "nm-version");
    const btn = hdr.children.find((c) => c.className === "nm-toggle");
    check("标题为 Neko Marble", h1?.textContent === "Neko Marble", JSON.stringify(h1?.textContent));
    check("版本号来自 GM_info", ver?.textContent === `v${expectedVersion}`, JSON.stringify(ver?.textContent));
    check("logo 禁止拖动", img?.draggable === false);
    check("图标与折叠按钮存在", !!img && !!btn);
    check("使用内嵌 SVG 图标", typeof img?.src === "string" && img.src.startsWith("data:image/svg+xml"));
    const clicks = [];
    if (img) img.click = () => clicks.push(1);
    if (btn) btn.dispatchEvent({ type: "click", stopPropagation() {} });
    check("折叠按钮可触发最小化", clicks.length === 1, `${clicks.length} 次`);
  }
}

check("设置界面标题为“界面设置”", code.includes("界面设置") && !code.includes("外观模式"));
check("设置包含语言下拉", code.includes("nm-language-select") && code.includes("nm-set-select") && code.includes("跟随浏览器"));
check("署名位于设置底部", code.includes("Made by AzulCat") && code.includes("nm-set-credit") && code.includes("nm-set-footer"));
check("设置快捷入口旧标题已移除", !code.includes("快捷入口") && !code.includes("Quick Access"));

// ---- 简体中文：显式选择 zh-Hans ----
const zhHansRun = run(code, { language: "zh-Hans" });
check("简体中文场景可初始化", zhHansRun.err.phase === "completed", zhHansRun.err.phase);
check("解析语言为 zh-Hans", zhHansRun.sandbox.__nekoLocale === "zh-Hans", String(zhHansRun.sandbox.__nekoLocale));
check("设置快捷入口标题为“设置”（简体）", zhHansRun.ids.get("nm-6")?.title === "设置", JSON.stringify(zhHansRun.ids.get("nm-6")?.title));

// ---- 繁体中文：显式选择 zh-Hant 后，界面应使用繁体文案 ----
const zhRun = run(code, { language: "zh-Hant" });
console.log("ZH-HANT:", zhRun.err.phase, zhRun.err.value ? zhRun.err.value.message : "");
check("繁体中文场景可初始化", zhRun.err.phase === "completed", zhRun.err.phase);
check("解析语言为 zh-Hant", zhRun.sandbox.__nekoLocale === "zh-Hant", String(zhRun.sandbox.__nekoLocale));
check("html lang = zh-Hant", zhRun.sandbox.document.documentElement.lang === "zh-Hant", String(zhRun.sandbox.document.documentElement.lang));
check("data-neko-language = zh-Hant", zhRun.sandbox.document.documentElement.getAttribute("data-neko-language") === "zh-Hant");
check("信息栏占位文案为繁体", zhRun.ids.get("nm-4")?.textContent === "升級還需...", JSON.stringify(zhRun.ids.get("nm-4")?.textContent));
check("信息栏用户名为繁体", (zhRun.ids.get("nm-p")?.innerHTML || "").includes("使用者名稱"), JSON.stringify(zhRun.ids.get("nm-p")?.innerHTML));
check("颜色过滤按钮为繁体", (zhRun.ids.get("nm-i")?.innerHTML || "").includes("顏色篩選"), JSON.stringify(zhRun.ids.get("nm-i")?.innerHTML));
check("暂停按钮为繁体", (zhRun.ids.get("nm-l")?.innerHTML || "").includes("暫停"), JSON.stringify(zhRun.ids.get("nm-l")?.innerHTML));
check("语言下拉包含繁体选项", code.includes("zh-Hant") && code.includes("繁體中文"));
check("语言下拉包含俄语选项", code.includes("Русский"));
check("繁体相同文案不走英语回退", zhRun.sandbox.__nekoT("取消") === "取消" && zhRun.sandbox.__nekoT("未知位置") === "未知位置", `${zhRun.sandbox.__nekoT("取消")} / ${zhRun.sandbox.__nekoT("未知位置")}`);
check("设置快捷入口标题为繁体", zhRun.ids.get("nm-6")?.title === "設定", JSON.stringify(zhRun.ids.get("nm-6")?.title));
check("模板操作按钮使用语言无关选择器", code.includes('data-nm-action="export"') && code.includes('data-nm-action="fly"') && code.includes('data-nm-action="delete"'));

const enRun = run(code, { language: "en" });
check("英语场景可初始化", enRun.err.phase === "completed", enRun.err.phase);
check("解析语言为 en", enRun.sandbox.__nekoLocale === "en", String(enRun.sandbox.__nekoLocale));
check("英语信息栏占位文案", enRun.ids.get("nm-4")?.textContent === "Next level in...", JSON.stringify(enRun.ids.get("nm-4")?.textContent));
check("英语信息栏用户名", (enRun.ids.get("nm-p")?.innerHTML || "").includes("Username"), JSON.stringify(enRun.ids.get("nm-p")?.innerHTML));
check("英语颜色过滤按钮", (enRun.ids.get("nm-i")?.innerHTML || "").includes("Color filter"), JSON.stringify(enRun.ids.get("nm-i")?.innerHTML));
check("英语暂停按钮", (enRun.ids.get("nm-l")?.innerHTML || "").includes("Pause"), JSON.stringify(enRun.ids.get("nm-l")?.innerHTML));
check("英语取消按钮", enRun.sandbox.__nekoT("取消") === "Cancel", String(enRun.sandbox.__nekoT("取消")));
check("设置快捷入口标题为英语", enRun.ids.get("nm-6")?.title === "Settings", JSON.stringify(enRun.ids.get("nm-6")?.title));

const esRun = run(code, { language: "es" });
check("西班牙语场景可初始化", esRun.err.phase === "completed", esRun.err.phase);
check("解析语言为 es", esRun.sandbox.__nekoLocale === "es", String(esRun.sandbox.__nekoLocale));
check("西班牙语信息栏占位文案", esRun.ids.get("nm-4")?.textContent === "Faltan...", JSON.stringify(esRun.ids.get("nm-4")?.textContent));
check("西班牙语信息栏用户名", (esRun.ids.get("nm-p")?.innerHTML || "").includes("Usuario"), JSON.stringify(esRun.ids.get("nm-p")?.innerHTML));
check("西班牙语颜色过滤按钮", (esRun.ids.get("nm-i")?.innerHTML || "").includes("Filtro de color"), JSON.stringify(esRun.ids.get("nm-i")?.innerHTML));
check("西班牙语暂停按钮", (esRun.ids.get("nm-l")?.innerHTML || "").includes("Pausar"), JSON.stringify(esRun.ids.get("nm-l")?.innerHTML));
check("西班牙语取消按钮", esRun.sandbox.__nekoT("取消") === "Cancelar", String(esRun.sandbox.__nekoT("取消")));
check("设置快捷入口标题为西班牙语", esRun.ids.get("nm-6")?.title === "Ajustes", JSON.stringify(esRun.ids.get("nm-6")?.title));

const jaRun = run(code, { language: "ja" });
check("日语场景可初始化", jaRun.err.phase === "completed", jaRun.err.phase);
check("解析语言为 ja", jaRun.sandbox.__nekoLocale === "ja", String(jaRun.sandbox.__nekoLocale));
check("日语信息栏占位文案", jaRun.ids.get("nm-4")?.textContent === "次のレベルまで...", JSON.stringify(jaRun.ids.get("nm-4")?.textContent));
check("日语信息栏用户名", (jaRun.ids.get("nm-p")?.innerHTML || "").includes("ユーザー名"), JSON.stringify(jaRun.ids.get("nm-p")?.innerHTML));
check("日语颜色过滤按钮", (jaRun.ids.get("nm-i")?.innerHTML || "").includes("カラーフィルター"), JSON.stringify(jaRun.ids.get("nm-i")?.innerHTML));
check("日语暂停按钮", (jaRun.ids.get("nm-l")?.innerHTML || "").includes("一時停止"), JSON.stringify(jaRun.ids.get("nm-l")?.innerHTML));
check("日语同形文案不走英语回退", jaRun.sandbox.__nekoT("未使用") === "未使用" && jaRun.sandbox.__nekoT("管理") === "管理", `${jaRun.sandbox.__nekoT("未使用")} / ${jaRun.sandbox.__nekoT("管理")}`);
check("日语状态标签", jaRun.sandbox.__nekoT("已启用") === "有効", String(jaRun.sandbox.__nekoT("已启用")));
check("设置快捷入口标题为日语", jaRun.ids.get("nm-6")?.title === "設定", JSON.stringify(jaRun.ids.get("nm-6")?.title));

const ruRun = run(code, { language: "ru" });
check("俄语场景可初始化", ruRun.err.phase === "completed", ruRun.err.phase);
check("解析语言为 ru", ruRun.sandbox.__nekoLocale === "ru", String(ruRun.sandbox.__nekoLocale));
check("俄语信息栏占位文案", ruRun.ids.get("nm-4")?.textContent === "До следующего уровня...", JSON.stringify(ruRun.ids.get("nm-4")?.textContent));
check("俄语信息栏用户名", (ruRun.ids.get("nm-p")?.innerHTML || "").includes("Имя пользователя"), JSON.stringify(ruRun.ids.get("nm-p")?.innerHTML));
check("俄语颜色过滤按钮", (ruRun.ids.get("nm-i")?.innerHTML || "").includes("Цветовой фильтр"), JSON.stringify(ruRun.ids.get("nm-i")?.innerHTML));
check("俄语暂停按钮", (ruRun.ids.get("nm-l")?.innerHTML || "").includes("Пауза"), JSON.stringify(ruRun.ids.get("nm-l")?.innerHTML));
check("俄语状态标签", ruRun.sandbox.__nekoT("已启用") === "вкл.", String(ruRun.sandbox.__nekoT("已启用")));
check("设置快捷入口标题为俄语", ruRun.ids.get("nm-6")?.title === "Настройки", JSON.stringify(ruRun.ids.get("nm-6")?.title));

const autoTW = run(code, { browserLanguages: ["zh-TW", "zh-Hans"] });
check("自动检测 zh-TW", autoTW.err.phase === "completed" && autoTW.sandbox.__nekoLocale === "zh-Hant", String(autoTW.sandbox.__nekoLocale));
check("自动检测写入 lang=zh-Hant", autoTW.sandbox.document.documentElement.lang === "zh-Hant", String(autoTW.sandbox.document.documentElement.lang));
const autoCN = run(code, { browserLanguages: ["zh-CN"] });
check("自动检测 zh-CN", autoCN.sandbox.__nekoLocale === "zh-Hans", String(autoCN.sandbox.__nekoLocale));
const autoEN = run(code, { browserLanguages: ["en-US"] });
check("自动检测 en-US", autoEN.sandbox.__nekoLocale === "en", String(autoEN.sandbox.__nekoLocale));
const autoES = run(code, { browserLanguages: ["es-ES"] });
check("自动检测 es-ES", autoES.sandbox.__nekoLocale === "es", String(autoES.sandbox.__nekoLocale));
const autoJA = run(code, { browserLanguages: ["ja-JP"] });
check("自动检测 ja-JP", autoJA.sandbox.__nekoLocale === "ja", String(autoJA.sandbox.__nekoLocale));
const autoRU = run(code, { browserLanguages: ["ru-RU"] });
check("自动检测 ru-RU", autoRU.sandbox.__nekoLocale === "ru", String(autoRU.sandbox.__nekoLocale));

// ---- 独立性：旧脚本同时存在时，Neko 仍以自身命名空间启动，且不读取旧存储 ----
const legacyRun = run(code, { legacy: true });
console.log("LEGACY:", legacyRun.err.phase, legacyRun.err.value ? legacyRun.err.value.message : "");
check("旧脚本面板存在时仍独立启动", legacyRun.err.phase === "completed" && !!legacyRun.ids.get("nm--"));
check("旧脚本面板不受影响", !!legacyRun.ids.get("bm--"));
check("不注入共存提示", !legacyRun.ids.get("nm-coexistence-notice"));
check("不设置为暂停", !legacyRun.sandbox.__NEKO_MARBLE_PAUSED__);
check("不迁移旧收藏键", legacyRun.sandbox.localStorage.getItem("nm-u") === null);
check("不迁移旧设置键", legacyRun.sandbox.localStorage.getItem("nmSmartTileCache") === null);
check("不写入迁移标记", legacyRun.sandbox.localStorage.getItem("nmStorageMigrated") === null);
check("旧存储键保持不变", !!legacyRun.sandbox.localStorage.getItem("bmTemplates"));

process.exit(failed ? 1 : 0);
