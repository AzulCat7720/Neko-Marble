/**
 * 吸管取色修复的静态自检
 *
 * 背景：站点吸管按瓦片原生尺寸换算像素下标，而插件默认回传 3 倍合成图。
 * v1.0.6 起按请求来源分流：
 *   - 地图渲染 fetch(Request)      -> 3 倍合成图（模板小点）
 *   - 站点瓦片读取器 fetch(字符串) -> 1:1 原生合成图（吸管/预览/比对）
 *
 * 用法：node tools/verify/verify-eyedropper.mjs
 */
import fs from "fs";

const SRC = "src/Neko-Marble.source.js";
const PROD = "Neko-Marble.user.js";
const src = fs.readFileSync(SRC, "utf8");
const expectedVersion = (src.match(/^\/\/\s*@version\s+(\S+)/m) || [])[1] || "";

let failed = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "✅" : "❌"} ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failed++;
}

// 1. 旧临时开关彻底移除
check("源码不再包含 nmTileNativeSize", !src.includes("nmTileNativeSize"));
check("源码不再包含吸管兼容按钮", !src.includes("nm-pick-compat") && !src.includes("nm-filter-group"));

// 2. fetch 钩子按 Request/字符串区分来源
check("fetch 钩子计算 nmNative 标记", /h\s*=\s*!\(e\[0\]\s*instanceof Request\)/.test(src));
check("tile 消息携带 nmNative", /nmNative:\s*h\b/.test(src));

// 3. 瓦片处理函数接收 native 参数并生成原生尺寸图
check("D(e, n, native) 签名", /async D\(e,\s*n,\s*native\)/.test(src));
check("D 内使用原生宽高", /nativeWidth\s*=\s*tileBitmap\.width/.test(src) && /nativeHeight\s*=\s*tileBitmap\.height/.test(src));
check("D 内按 native 降采样", /if\s*\(\s*native\s*&&/.test(src) && /downCtx\.drawImage\(s,\s*0,\s*0,\s*down\.width,\s*down\.height\)/.test(src));

// 4. 消息处理时传递标记
check("tiles 消息调用 D 时传递 nmNative", /this\.Jt\.D\(g,\s*m,\s*!0\s*===\s*t\.nmNative\)/.test(src));

// 5. 缓存包装器对原生请求跳过缓存，避免 3000/1000 互相污染
const bypassCount = (src.match(/if \(native\) return C\(e, n, !0\);/g) || []).length;
check("缓存包装器原生请求旁路", bypassCount === 3, `找到 ${bypassCount} 处（期望 3）`);

// 6. 构建产物同步
if (fs.existsSync(PROD)) {
  const prod = fs.readFileSync(PROD, "utf8");
  check("产物包含 nmNative", prod.includes("nmNative"));
  check("产物不含旧兼容开关", !prod.includes("nmTileNativeSize") && !prod.includes("nm-pick-compat"));
  const version = (prod.match(/^\/\/\s*@version\s+(\S+)/m) || [])[1] || "";
  check(`产物版本与源码一致（${expectedVersion}）`, version === expectedVersion, version);
} else {
  console.log("ℹ️ 未找到产物，跳过产物检查（先运行 node tools/build.mjs --stable）");
}

if (failed) {
  console.error(`\n${failed} 项检查失败`);
  process.exit(1);
}
console.log("\n全部检查通过");
