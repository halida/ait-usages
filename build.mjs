import { readFileSync, writeFileSync } from "node:fs";
import { diagrams } from "./diagrams.mjs";

const usages = JSON.parse(readFileSync(new URL("./usages.json", import.meta.url), "utf8"));

const categories = {
  all: "全部",
  plan: "计划与续跑",
  agent: "上下文与多 Agent",
  code: "工作区与代码",
  connect: "连接与协作",
};

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const counts = Object.fromEntries(
  Object.keys(categories).map((k) => [k, k === "all" ? usages.length : usages.filter((u) => u.category === k).length]),
);

const filters = Object.entries(categories)
  .map(
    ([key, label]) =>
      `<button class="filter-btn${key === "all" ? " active" : ""}" type="button" data-filter="${key}">${label}<span>${counts[key]}</span></button>`,
  )
  .join("\n      ");

const renderCard = (u, i) => {
    const num = String(i + 1).padStart(2, "0");
    const originLabel = u.origin === "user" ? "亲测" : "AI 补充";
    const points = u.points.map((p) => `<li>${esc(p)}</li>`).join("\n            ");
    return `<article class="card" id="${u.id}" data-cat="${u.category}" data-origin="${u.origin}">
      <div class="card-head">
        <div class="num">${num}</div>
        <div class="titles">
          <h2>${esc(u.title)}</h2>
          <div class="badges">
            <span class="tag">${esc(u.tag)}</span>
            <span class="origin ${u.origin}">${originLabel}</span>
          </div>
        </div>
      </div>
      <p class="summary">${esc(u.summary)}</p>

      <div class="blk">
        <div class="label">场景</div>
        <p class="scenario">${esc(u.scenario)}</p>
      </div>

      <div class="blk">
        <div class="label">你可以这样说</div>
        <div class="bubble">
          <p class="prompt-text">${esc(u.prompt)}</p>
          <button class="copy-btn" type="button">复制提示词</button>
        </div>
      </div>

      <div class="blk">
        <div class="label">发生了什么</div>
        ${diagrams[u.id]}
      </div>

      <div class="blk">
        <div class="label">关键点</div>
        <ul class="points">
            ${points}
        </ul>
      </div>
    </article>`;
};

const userUsages = usages.filter((u) => u.origin === "user");
const aiUsages = usages.filter((u) => u.origin === "ai");
const userCards = userUsages.map((u, i) => renderCard(u, i)).join("\n\n    ");
const aiCards = aiUsages.map((u, i) => renderCard(u, userUsages.length + i)).join("\n\n    ");

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AIT 实战用法合集 · ${usages.length} 个用法</title>
<style>
  :root {
    --bg: #f5f2ea;
    --paper: #fffdf8;
    --ink: #20242a;
    --muted: #6b7280;
    --line: #e5dfd3;
    --radius: 18px;
    --font: "Noto Sans CJK SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, -apple-system, sans-serif;
    --mono: ui-monospace, "JetBrains Mono", "SFMono-Regular", Menlo, Consolas, monospace;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    font-family: var(--font);
    color: var(--ink);
    background:
      radial-gradient(900px 420px at 12% -8%, rgba(15,118,110,.10), transparent 60%),
      radial-gradient(760px 380px at 92% 4%, rgba(180,83,9,.09), transparent 60%),
      var(--bg);
    line-height: 1.7;
    -webkit-font-smoothing: antialiased;
  }
  .wrap { max-width: 1180px; margin: 0 auto; padding: 44px 22px 72px; }

  header.hero { padding: 8px 4px 18px; }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 13px; font-weight: 600; letter-spacing: .08em;
    color: var(--teal, #0f766e); background: #e3f3f0;
    padding: 5px 12px; border-radius: 999px;
  }
  .eyebrow::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #0f766e; }
  h1 { font-size: clamp(28px, 4.2vw, 42px); line-height: 1.25; margin: 16px 0 10px; letter-spacing: -.01em; }
  h1 em { font-style: normal; color: #0f766e; }
  .lead { font-size: 16px; color: var(--muted); max-width: 780px; margin: 0; }

  .note {
    display: flex; gap: 10px; align-items: flex-start;
    margin: 18px 0 20px; padding: 11px 14px;
    background: #fff8e8; border: 1px solid #f0dfbd; border-radius: 12px;
    font-size: 13.5px; color: #7c5a1e; line-height: 1.65;
  }
  .note b { font-weight: 700; }

  .filter-bar {
    position: sticky; top: 0; z-index: 5;
    display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
    padding: 12px 0 14px; margin-bottom: 8px;
    background: linear-gradient(var(--bg) 82%, rgba(245,242,234,0));
  }
  .filter-btn {
    display: inline-flex; align-items: center; gap: 6px;
    border: 1px solid var(--line); background: var(--paper); color: #374151;
    font-family: var(--font); font-size: 13.5px; font-weight: 600;
    padding: 6px 12px; border-radius: 999px; cursor: pointer;
    transition: all .15s ease;
  }
  .filter-btn span { font-family: var(--mono); font-size: 11.5px; color: var(--muted); }
  .filter-btn:hover { border-color: #cfc7b8; }
  .filter-btn.active { background: #20242a; border-color: #20242a; color: #fff; }
  .filter-btn.active span { color: #cbd5e1; }

  .section-block { margin-top: 10px; }
  .section-block + .section-block { margin-top: 42px; padding-top: 8px; border-top: 2px dashed #ddd5c5; }
  .section-head { margin: 8px 0 16px; }
  .section-head h2 { font-size: 24px; margin: 0 0 3px; letter-spacing: -.01em; }
  .section-head h2 span {
    display: inline-block; vertical-align: 2px; margin-left: 6px;
    font-family: var(--mono); font-size: 13px; font-weight: 700; color: #0f766e;
    background: #e3f3f0; padding: 2px 9px; border-radius: 999px;
  }
  .section-head p { margin: 0; font-size: 14px; color: var(--muted); }
  #ai-section .section-head h2 span { color: #6b7280; background: #efede7; }

  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; align-items: start; }

  .card {
    --accent: #0f766e; --accent-soft: #e3f3f0;
    background: var(--paper); border: 1px solid var(--line);
    border-radius: var(--radius); padding: 22px 24px 24px;
    box-shadow: 0 2px 10px rgba(32,36,42,.04);
    scroll-margin-top: 70px;
  }
  .card[data-cat="agent"] { --accent: #b45309; --accent-soft: #fdf0dc; }
  .card[data-cat="code"] { --accent: #1d4ed8; --accent-soft: #e8efff; }
  .card[data-cat="connect"] { --accent: #6d28d9; --accent-soft: #f0e9ff; }

  .card-head { display: flex; align-items: flex-start; gap: 13px; }
  .num {
    flex: none; width: 40px; height: 40px; border-radius: 12px;
    display: grid; place-items: center; font-family: var(--mono);
    font-size: 16px; font-weight: 700; color: #fff;
    background: var(--accent);
    box-shadow: 0 5px 12px rgba(32,36,42,.16);
  }
  .titles { min-width: 0; }
  .card h2 { font-size: 18px; line-height: 1.4; margin: 0 0 5px; }
  .badges { display: flex; flex-wrap: wrap; gap: 6px; }
  .tag, .origin {
    display: inline-block; font-size: 11.5px; font-weight: 700;
    padding: 1px 9px; border-radius: 999px; line-height: 1.7;
  }
  .tag { color: var(--accent); background: var(--accent-soft); }
  .origin.user { color: #0b5d55; background: #d3efe8; border: 1px solid #a9dcd1; }
  .origin.ai { color: #6b7280; background: #f1f0ec; border: 1px solid #e0ddd5; }

  .summary { margin: 12px 0 14px; color: #4b5563; font-size: 14.5px; line-height: 1.65; }

  .blk { margin-top: 13px; }
  .label {
    font-size: 11.5px; font-weight: 700; letter-spacing: .1em;
    color: var(--muted); text-transform: uppercase; margin-bottom: 5px;
  }
  .scenario { margin: 0; font-size: 14px; line-height: 1.65; color: #374151; white-space: pre-line; }

  .bubble {
    background: var(--accent-soft);
    border: 1px solid color-mix(in srgb, var(--accent) 22%, white);
    border-radius: 4px 14px 14px 14px; padding: 12px 14px;
  }
  .prompt-text { margin: 0; font-size: 14px; line-height: 1.7; white-space: pre-line; }
  .copy-btn {
    margin-top: 8px; border: 1px solid rgba(0,0,0,.12); background: rgba(255,255,255,.78);
    color: var(--ink); font-family: var(--font); font-size: 12px; font-weight: 600;
    padding: 3px 10px; border-radius: 8px; cursor: pointer; transition: background .15s ease;
  }
  .copy-btn:hover { background: #fff; }
  .copy-btn.copied { color: var(--accent); border-color: var(--accent); }

  /* ---------- Flow diagrams ---------- */
  .diagram {
    background: #faf8f3; border: 1px dashed #d8d0bf; border-radius: 14px;
    padding: 12px 10px; display: flex; flex-direction: column; gap: 3px;
  }
  .darrow {
    display: flex; align-items: center; justify-content: center; gap: 5px;
    color: #b3a892; font-size: 11px; line-height: 1.1; min-height: 15px;
  }
  .darrow span { font-size: 10.5px; color: #7c8594; background: #faf8f3; padding: 0 5px; }
  .darrow::after { content: "↓"; font-size: 13px; line-height: 1; }
  .darrow.h::after { content: "→"; }
  .drow { display: flex; align-items: stretch; gap: 4px; }
  .drow > .dnode, .drow > .dtl-node { flex: 1; }
  .drow > .darrow { flex-direction: column; align-self: center; min-width: 22px; }
  .darrow.h span { display: none; }
  .drow > .darrow.h span { display: block; }
  .dnode {
    background: #fff; border: 1px solid #e2dbcd; border-radius: 10px;
    padding: 7px 7px; text-align: center; min-width: 0;
  }
  .dnode b { display: block; font-size: 12px; font-weight: 700; line-height: 1.4; }
  .dnode span { display: block; margin-top: 1px; font-size: 10.5px; line-height: 1.45; color: #6b7280; }
  .dnode.accent { background: var(--accent-soft); border-color: color-mix(in srgb, var(--accent) 30%, white); }
  .dnode.accent b { color: var(--accent); }
  .dnode.good { background: #e9f6f2; border-color: #b9e0d5; }
  .dnode.good b { color: #0b5d55; }
  .dnode.warn { background: #fff1e6; border-color: #f4cfa8; }
  .dnode.warn b { color: #9a3d06; }
  .dnode.ghost { background: #f5f3ee; border-style: dashed; color: #6b7280; }
  .dnode.ghost b { color: #6b7280; font-weight: 600; }
  .dgrid { display: grid; gap: 6px; align-items: start; }
  .dgrid.g2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dgrid.g3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .dpath-label {
    font-size: 10px; font-weight: 700; text-align: center; margin-bottom: 3px;
    color: var(--accent); letter-spacing: .04em;
  }
  .dpath-label.good { color: #0b7a6c; }
  .dpath-label.bad { color: #9a3d06; }
  .dpath {
    border: 1px solid #e7e1d5; border-radius: 11px; padding: 6px;
    background: rgba(255,255,255,.45);
  }
  .dgate {
    align-self: center; background: #fff; border: 1.5px solid var(--accent);
    color: var(--accent); font-weight: 700; font-size: 11px;
    padding: 3px 12px; border-radius: 999px; text-align: center;
  }
  .dloop {
    position: relative; border: 1.5px dashed var(--accent); border-radius: 12px;
    padding: 12px 7px 8px; margin-top: 3px;
    background: color-mix(in srgb, var(--accent-soft) 35%, transparent);
  }
  .dloop-tag {
    position: absolute; top: -9px; left: 10px; background: #faf8f3;
    padding: 0 6px; font-size: 10px; font-weight: 700; color: var(--accent); white-space: nowrap;
  }
  .dnote {
    margin-top: 6px; font-size: 10.5px; line-height: 1.5; font-weight: 600;
    text-align: center; color: var(--accent);
    background: var(--accent-soft); border-radius: 8px; padding: 4px 8px;
  }
  .dchips { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }
  .dchip {
    font-size: 10.5px; line-height: 1.7; color: #4b5563; white-space: nowrap;
    background: #fff; border: 1px solid #e2dbcd; border-radius: 6px; padding: 1px 7px;
  }
  .dboundary {
    position: relative; border: 1.5px solid var(--accent); border-radius: 12px;
    padding: 12px 8px 8px; background: color-mix(in srgb, var(--accent-soft) 50%, white);
  }
  .dboundary-tag {
    position: absolute; top: -9px; left: 10px; background: #faf8f3; padding: 0 6px;
    font-size: 10px; font-weight: 700; color: var(--accent); white-space: nowrap;
  }
  .dlanes { display: flex; flex-direction: column; gap: 5px; }
  .dlane { display: flex; align-items: stretch; gap: 6px; }
  .dlane-label {
    flex: none; width: 50px; display: flex; align-items: center; justify-content: flex-end;
    font-size: 10px; font-weight: 700; color: var(--accent); text-align: right; line-height: 1.3;
  }
  .dlane > .dnode, .dlane > .drow { flex: 1; }
  .dhost { border: 1.5px solid var(--accent); border-radius: 12px; padding: 8px; background: #fff; }
  .dhost-tag {
    font-size: 10px; font-weight: 700; color: var(--accent);
    letter-spacing: .05em; margin-bottom: 5px;
  }
  .dtimeline { display: flex; align-items: stretch; gap: 0; }
  .dtl-node { flex: 1; min-width: 0; }
  .dtl-node .dnode { height: 100%; display: flex; flex-direction: column; justify-content: center; }
  .dtl-line {
    flex: none; width: 80px; display: flex; flex-direction: column; align-items: center;
    justify-content: center; position: relative; padding-top: 0;
  }
  .dtl-line::before {
    content: ""; position: absolute; left: 4px; right: 4px; top: 50%; height: 1.5px;
    background: repeating-linear-gradient(90deg, var(--accent) 0 4px, transparent 4px 8px);
    opacity: .55;
  }
  .dtl-line::after {
    content: "→"; position: relative; z-index: 1; color: var(--accent);
    font-size: 12px; line-height: 1; background: #faf8f3; padding: 0 2px;
  }
  .dtl-line span {
    position: relative; z-index: 1; margin-top: 3px; max-width: 76px;
    font-size: 10px; line-height: 1.3; text-align: center; color: #7c8594;
    background: #faf8f3; padding: 0 2px;
  }
  .dtimeline.compact .dtl-line { width: 62px; }
  .dtimeline.compact .dtl-line span { max-width: 60px; }
  .dtimeline.compact .dnode b { font-size: 11px; }
  .dtimeline.compact .dnode span { font-size: 9.5px; }

  .points { list-style: none; padding: 0; margin: 0; }
  .points li { position: relative; padding-left: 18px; font-size: 13.5px; color: #374151; line-height: 1.65; }
  .points li + li { margin-top: 4px; }
  .points li::before { content: "✓"; position: absolute; left: 0; top: 0; color: var(--accent); font-weight: 700; font-size: 12px; }

  footer { margin-top: 30px; color: var(--muted); font-size: 12.5px; text-align: center; line-height: 1.8; }
  .hidden { display: none !important; }

  @media (max-width: 900px) {
    .grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 520px) {
    .wrap { padding: 28px 14px 48px; }
    .card { padding: 18px 16px 20px; }
    .card h2 { font-size: 17px; }
    .filter-bar { gap: 6px; }
    .filter-btn { font-size: 12.5px; padding: 5px 10px; }
  }
  @media print {
    body { background: #fff; }
    .filter-bar, .copy-btn { display: none; }
    .card { break-inside: avoid; box-shadow: none; }
  }
</style>
</head>
<body>
<div class="wrap">
  <header class="hero">
    <span class="eyebrow">AIT 实战用法 · 非官方摸索笔记</span>
    <h1>把 AIT 用顺手：<em>${usages.length} 个实战用法</em></h1>
    <p class="lead">每条都配了场景、可以直接照着说的提示词、执行流程和关键点。按下面的分类筛选，挑你需要的那条试起来。</p>
  </header>

  <div class="note">
    <span>💡</span>
    <span><b>说明：</b>编号 01–04 是用户日常实测的用法；05–24 是 AI 根据 AIT 已有能力补充的 20 个点子（标有「AI 补充」），其中 2 个入门简单款、18 个进阶复杂组合用法，欢迎按需取用和验证。</span>
  </div>

  <nav class="filter-bar" aria-label="按分类筛选">
      ${filters}
  </nav>

  <section class="section-block" id="user-section">
    <div class="section-head">
      <h2>我的亲测用法 <span>${userUsages.length}</span></h2>
      <p>来自日常实际使用，已验证有效的 4 个做法。</p>
    </div>
    <div class="grid">
    ${userCards}
    </div>
  </section>

  <section class="section-block" id="ai-section">
    <div class="section-head">
      <h2>AI 补充的用法 <span>${aiUsages.length}</span></h2>
      <p>AI 根据 AIT 已有能力补充的 20 个点子：2 个简单入门款 + 18 个进阶复杂组合用法。</p>
    </div>
    <div class="grid">
    ${aiCards}
    </div>
  </section>

  <footer>
    <p>前 4 条整理自个人日常使用经验，其余 20 条为 AI 补充建议（2 个简单款 + 18 个进阶组合用法），并非 AIT 官方文档；不同版本的界面与按钮可能略有差异，核心是提示词里的思路。</p>
  </footer>
</div>

<script>
  (function () {
    var btns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
    var sections = Array.prototype.slice.call(document.querySelectorAll('.section-block'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var f = btn.getAttribute('data-filter');
        btns.forEach(function (b) { b.classList.toggle('active', b === btn); });
        cards.forEach(function (card) {
          var show = f === 'all' || card.getAttribute('data-cat') === f;
          card.classList.toggle('hidden', !show);
        });
        sections.forEach(function (sec) {
          var visible = sec.querySelectorAll('.card:not(.hidden)').length > 0;
          sec.classList.toggle('hidden', !visible);
        });
      });
    });
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.closest('.bubble').querySelector('.prompt-text').innerText;
        function done() {
          var old = btn.textContent;
          btn.textContent = '已复制';
          btn.classList.add('copied');
          setTimeout(function () { btn.textContent = old; btn.classList.remove('copied'); }, 1600);
        }
        function fallback() {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, fallback);
        } else {
          fallback();
        }
      });
    });
  })();
</script>
</body>
</html>
`;

writeFileSync(new URL("./index.html", import.meta.url), html);
console.log(`built index.html with ${usages.length} usages`);
