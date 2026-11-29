/**
 * 源码体检：在构建前发现头部元数据与语法问题。
 *
 * 用法: node tools/check.mjs
 */
import fs from "fs";
import path from "path";
import os from "os";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
import { loadLocales, validateLocales } from "./i18n.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = path.join(ROOT, "src", "Neko-Marble.source.js");

let failed = 0;
let warned = 0;
const ok = (msg) => console.log(`✅ ${msg}`);
const bad = (msg) => {
  failed++;
  console.log(`❌ ${msg}`);
};
const warn = (msg) => {
  warned++;
  console.log(`⚠️  ${msg}`);
};

if (!fs.existsSync(SRC)) {
  console.error(`源码不存在: ${SRC}`);
  process.exit(1);
}
const src = fs.readFileSync(SRC, "utf8");

// ---- userscript 头部 ----
const headerEnd = src.indexOf("// ==/UserScript==");
const header = headerEnd >= 0 ? src.slice(0, headerEnd) : "";
if (src.startsWith("// ==UserScript==") && headerEnd >= 0) ok("userscript 头部存在");
else bad("缺少 // ==UserScript== 头部（必须位于文件开头）");

const field = (key) => {
  const m = header.match(new RegExp(`^//\\s*@${key}\\s+(.+?)\\s*$`, "m"));
  return m?.[1] ?? null;
};

const name = field("name");
if (name === "Neko Marble") ok("@name = Neko Marble");
else bad(`@name 应为 Neko Marble，实际为 ${name ?? "<缺失>"}`);

if (field("namespace") === "neko-marble") ok("@namespace 已固定为 neko-marble");
else bad(`@namespace 应为 neko-marble，实际为 ${field("namespace") ?? "<缺失>"}`);

const version = field("version");
if (version && /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(version)) ok(`@version = ${version}`);
else bad(`@version 不是合法版本号: ${version ?? "<缺失>"}`);

if (field("license") === "MPL-2.0") ok("@license = MPL-2.0");
else bad(`@license 应为 MPL-2.0，实际为 ${field("license") ?? "<缺失>"}`);

if ((field("match") ?? "").includes("wplace.live")) ok("@match 指向 wplace.live");
else bad("@match 未包含 wplace.live");

for (const key of ["name:zh-CN", "name:zh-TW", "name:ja", "name:es", "name:ru"]) {
  if (field(key)) ok(`已提供 @${key}`);
  else warn(`缺少本地化元数据 @${key}`);
}

for (const key of ["description", "description:zh-CN", "description:zh-TW", "description:ja", "description:es", "description:ru"]) {
  if (field(key)) ok(`已提供 @${key}`);
  else warn(`缺少本地化元数据 @${key}`);
}

if (!field("updateURL") || !field("downloadURL")) {
  warn("尚未设置 @updateURL / @downloadURL（发布前补上，见 docs/RELEASE.md）");
} else {
  const update = field("updateURL");
  if (update.includes("OWNER") || update.includes("<")) bad(`@updateURL 仍是占位符: ${update}`);
  else ok("@updateURL 已设置");
}

// ---- 语法 ----
const tmp = path.join(os.tmpdir(), `neko-marble-check-${process.pid}.js`);
fs.writeFileSync(tmp, src);
try {
  execFileSync(process.execPath, ["--check", tmp]);
  ok("源码语法通过 node --check");
} catch {
  bad("源码语法检查失败");
} finally {
  fs.rmSync(tmp, { force: true });
}

// ---- 多语言文案 ----
try {
  const locales = loadLocales(ROOT);
  const result = validateLocales(locales, src);
  for (const [code, n] of Object.entries(result.counts)) ok(`语言 ${code}: ${n} 条文案`);
  for (const w of result.warnings) warn(w);
  for (const e of result.errors) bad(e);
} catch (e) {
  bad(`语言文案检查失败: ${e.message}`);
}

// ---- 占位符提醒 ----
if (/OWNER\/NekoMarble/.test(header)) {
  warn("头部仍有 OWNER 占位仓库地址，发布前替换");
}

console.log("");
if (failed) {
  console.error(`${failed} 项检查失败${warned ? `，${warned} 项提醒` : ""}`);
  process.exit(1);
}
console.log(`检查通过${warned ? `（${warned} 项提醒）` : ""}`);
