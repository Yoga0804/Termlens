/* TermLens 词境 —— app.js（与 index.html 的 ID / 内联事件一一对应）
 * 设计要点：
 * 1) 点词直出解释（废弃定位易漂移的悬浮层）；
 * 2) 正文用 DOM API 安全渲染，不用 innerHTML 注入用户文本；
 * 3) 精华词条（origin:core）与 AI 扩展草稿（origin:draft）视觉区分；
 * 4) KaTeX 渲染 $...$ 公式；5) 移动端底部抽屉；6) 演示版禁用 BYOK，管理端 BYOK_ENABLED=true 即开放。
 */
'use strict';

/* ---------- 基础工具 ---------- */
const $ = id => document.getElementById(id);
const make = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
};

/* ---------- 全局配置 ---------- */
const WORKER_BASE = 'https://api.termlens.yoga'; // 线上 Worker 地址（自有域名）

/* ---------- 本地存储 ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('tl.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('tl.' + k, JSON.stringify(v)); } catch (e) {} },
  del(k)    { try { localStorage.removeItem('tl.' + k); } catch (e) {} }
};

/* ---------- 词库 ---------- */
const CORE_DICT = window.TL_DICT || {};

function personalDict() {
  const out = {};
  const pt = store.get('personalTerms', {});
  for (const t in pt) out[t] = { cat: '我的词条', def: pt[t].def, aliases: pt[t].aliases || [], origin: 'personal' };
  return out;
}

function getEntry(t) {
  const d = CORE_DICT[t] || personalDict()[t];
  if (d) return d;
  const norm = t.toLowerCase();
  let hit = null;
  const scan = obj => { for (const k in obj) { const e = obj[k]; if (k.toLowerCase() === norm || (e.aliases || []).some(a => a.toLowerCase() === norm)) { hit = e; return; } } };
  scan(CORE_DICT); if (!hit) scan(personalDict());
  return hit;
}
const getOrigin = t => (getEntry(t) || {}).origin || 'core';
const isDraft = t => getOrigin(t) === 'draft';

/* ---------- 轻提示 ---------- */
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- 模态框 ---------- */
function openModal(id) {
  const m = $(id);
  if (!m) return;
  m.classList.add('open');
  document.body.classList.add('modal-open');
}
function closeModal(id) {
  const m = typeof id === 'string' ? $(id) : id;
  if (!m) return;
  m.classList.remove('open');
  if (!document.querySelector('.modal-wrap.open')) document.body.classList.remove('modal-open');
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector('.modal-wrap.open');
  if (open) closeModal(open);
  else if (document.body.classList.contains('sheet-open')) closeSheet();
});
document.addEventListener('click', e => {
  if (e.target.classList && e.target.classList.contains('modal-wrap')) closeModal(e.target);
  const dd = $('userDropdown');
  if (dd && !dd.hidden && !e.target.closest('.user-menu')) dd.hidden = true;
});

/* ---------- 视图切换 ---------- */
function showView(i) {
  [0, 1, 2, 3].forEach(n => {
    $('v' + n).classList.toggle('active', n === i);
    const btn = document.querySelector('.tabs .tab[data-view="' + n + '"]');
    if (btn) btn.classList.toggle('active', n === i);
  });
  if (i === 1) renderLibrary();
  if (i === 3) renderHelp();
  closeSheet();
  window.scrollTo({ top: 0 });
}
function openHelp() { showView(3); }
function openAbout() { openModal('aboutModal'); }

/* ---------- 全局状态 ---------- */
const state = {
  current: null,
  currentText: '',
  health: null,
  aiToken: null,
  aiBusy: false,
  aiController: null,
  page: 1,
  libFilter: { q: '', cat: '', source: '' }
};

/* ---------- 用户菜单 ---------- */
function initUserMenu() {
  const dd = $('userDropdown');
  $('userMenuBtn').addEventListener('click', e => { e.stopPropagation(); dd.hidden = !dd.hidden; });
}
function openAIStatus() {
  const body = $('statusBody');
  const h = state.health;
  if (!h || !h.ai) { body.textContent = '正在连接后端…'; openModal('statusModal'); fetchHealth().then(openAIStatus); return; }
  body.textContent = [
    'AI 服务：' + (h.ai.enabled ? '已启用' : '未启用（未配置密钥）'),
    '接口提供商：' + (h.ai.provider || '—'),
    '当前模型：' + (h.ai.model || '—'),
    '额度控制：服务端每日预算上限 + 每分钟限流（防滥用）',
    '自定义 Key：' + (h.ai.byokEnabled ? '管理端已开放' : '演示版未启用')
  ].join('\n');
  openModal('statusModal');
}

/* ---------- 后端健康状态 ---------- */
async function fetchHealth() {
  try {
    const r = await fetch(WORKER_BASE + '/api/health', { signal: AbortSignal.timeout(5000) });
    state.health = await r.json();
    state.aiToken = state.health.token || null;
  } catch (e) {
    state.health = { ai: { enabled: false, provider: '（无法连接）', model: '—' } };
  }
  const b = $('aiStatusBadge');
  const on = state.health.ai && state.health.ai.enabled;
  b.textContent = on ? 'AI 可用' : 'AI 离线';
  b.classList.toggle('on', on);
  updateAiStatusMsg();
  return state.health;
}
function updateAiStatusMsg() {
  const el = $('aiStatus');
  if (!el) return;
  const on = state.health && state.health.ai && state.health.ai.enabled;
  el.textContent = on
    ? 'AI 服务已就绪。解析仅发送当前术语与所选原句（≤2000 字）。'
    : 'AI 服务未启用：本地词库解释不受影响；部署后端并配置密钥后可使用 AI 解析。';
}

/* ---------- 正文渲染：安全高亮 + KaTeX ---------- */
function markTerms(container) {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  if (!nodes.length) return;
  const escRe = /[.*+?^${}()|[\]\\]/g;
  const all = Object.assign({}, CORE_DICT, personalDict());
  // 单字中文词条（如"图"=Graph、"矩"=Moment）不参与正文自动标注，避免"图像""矩阵"误标；仍可在词库搜索
  const words = Object.keys(all)
    .filter(w => !(w.length === 1 && /[\u4e00-\u9fff]/.test(w)))
    .sort((a, b) => b.length - a.length);
  if (!words.length) return;
  const pattern = new RegExp('(^|[^A-Za-z0-9])(' +
    words.map(w => w.replace(escRe, '\\$&')).join('|') +
    ')(?![A-Za-z0-9])', 'gi');
  nodes.forEach(node => {
    const text = node.nodeValue;
    if (!text || !text.trim()) return;
    pattern.lastIndex = 0;
    if (!pattern.test(text)) return;
    pattern.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0, m;
    while ((m = pattern.exec(text))) {
      const preEnd = m.index + m[1].length;
      frag.appendChild(document.createTextNode(text.slice(last, preEnd)));
      const a = make('a', 'term' + (isDraft(m[2]) ? ' ext' : ''), m[2]);
      a.href = 'javascript:;';
      a.dataset.term = m[2];
      frag.appendChild(a);
      last = m.index + m[0].length;
      if (m.index === pattern.lastIndex) pattern.lastIndex++;
    }
    frag.appendChild(document.createTextNode(text.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });
  if (window.renderMathInElement) {
    try {
      renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    } catch (e) { /* 公式失败不阻塞正文 */ }
  }
}

function setDocText(title, text, stats) {
  $('docTitle').textContent = title;
  $('docStats').textContent = stats || (text.length + ' 字');
  const body = $('docBody');
  body.textContent = text;
  markTerms(body);
  state.currentText = text;
}

function loadDemo() {
  const d = window.TL_DEMO;
  if (d) setDocText(d.title, d.text, '示例');
  toast('已载入示例');
}

/* ---------- 导入 ---------- */
function initImport() {
  $('paperFile').addEventListener('change', e => {
    const f = e.target.files[0];
    if (f) handleFile(f);
    e.target.value = '';
  });
}
function importUserText() {
  const t = $('importText').value.trim();
  if (t.length < 10) { toast('正文太短，请至少输入 10 个字符'); return; }
  setDocText('粘贴的正文', t);
  closeModal('importModal');
  toast('正文已载入');
}
async function handleFile(file) {
  const st = $('fileStatus');
  if (/\.(txt|md)$/i.test(file.name)) {
    const t = (await file.text()).trim();
    if (t.length < 10) { toast('文件内容太短'); return; }
    setDocText(file.name, t);
    closeModal('importModal');
    return;
  }
  st.textContent = '正在解析 PDF：' + file.name + ' …';
  try {
    if (!window.pdfjsLib) throw new Error('PDF 组件未加载，请联网后刷新重试');
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const buf = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
    let out = '';
    for (let p = 1; p <= pdf.numPages; p++) {
      st.textContent = '正在解析 PDF：' + file.name + '（' + p + '/' + pdf.numPages + ' 页）…';
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      out += tc.items.map(it => it.str).join(' ') + '\n\n';
    }
    out = out.trim();
    if (!out) throw new Error('未能提取文字（可能是扫描件图片）');
    setDocText(file.name.replace(/\.pdf$/i, ''), out);
    closeModal('importModal');
    toast('导入成功');
  } catch (err) {
    toast('导入失败：' + err.message);
  } finally {
    st.textContent = 'PDF 最大 25MB；纯文字无需下载额外组件。';
  }
}

/* ---------- 划词：解释选中词 / 重述选中段 ---------- */
function currentSelection() { return (window.getSelection().toString() || '').trim(); }
function initSelection() {
  document.addEventListener('selectionchange', () => {
    const sel = currentSelection();
    $('explainSelectionBtn').disabled = !sel;
    $('rephraseSelectionBtn').disabled = !sel;
  });
  $('quickLookupForm').addEventListener('submit', e => {
    e.preventDefault();
    const t = $('quickTerm').value.trim();
    if (t) selectTerm(t);
  });
  $('explainSelectionBtn').addEventListener('click', () => {
    const sel = currentSelection();
    if (sel) selectTerm(sel.slice(0, 80));
  });
  $('rephraseSelectionBtn').addEventListener('click', () => {
    const sel = currentSelection();
    if (sel) rephraseText(sel);
  });
}

/* ---------- 字号 ---------- */
function initFont() {
  let size = store.get('fontSize', 16);
  const apply = () => document.documentElement.style.setProperty('--reader-font-size', size + 'px');
  apply();
  $('fontDown').addEventListener('click', () => { size = Math.max(13, size - 1); store.set('fontSize', size); apply(); });
  $('fontUp').addEventListener('click', () => { size = Math.min(24, size + 1); store.set('fontSize', size); apply(); });
}

/* ---------- 移动端抽屉 ---------- */
function openSheet() {
  $('analysisPanel').classList.add('sheet-open');
  document.body.classList.add('sheet-open');
}
function closeSheet() {
  $('analysisPanel').classList.remove('sheet-open');
  document.body.classList.remove('sheet-open');
}

/* ---------- 翻译（独立弹层，不再和导入共用） ---------- */
function openTranslate(title, text) {
  $('translateTitle').textContent = title;
  $('translateSrc').textContent = text.slice(0, 300) + (text.length > 300 ? '…' : '');
  $('translateOutput').value = '翻译中…（免费公共接口，偶发限流）';
  openModal('translateModal');
  const u = new URL('https://api.mymemory.translated.net/get');
  u.searchParams.set('q', text.slice(0, 1500));
  u.searchParams.set('langpair', 'en|zh-CN');
  fetch(u, { signal: AbortSignal.timeout(9000) }).then(r => r.json()).then(j => {
    $('translateOutput').value = (j.responseData && j.responseData.translatedText) || '翻译失败，请稍后再试';
  }).catch(() => { $('translateOutput').value = '翻译服务暂不可用'; });
}
function translateCurrentTerm() {
  if (state.current) openTranslate('翻译：' + state.current, state.current);
}
function translateContext() {
  const c = currentSentence();
  if (c) openTranslate('翻译所在句', c);
}
function copyTranslation() {
  const v = $('translateOutput').value;
  if (v && navigator.clipboard) navigator.clipboard.writeText(v).then(() => toast('已复制'));
}
function currentSentence() {
  const t = state.currentText, term = state.current;
  if (!t || !term) return '';
  const i = t.toLowerCase().indexOf(term.toLowerCase());
  if (i < 0) return '';
  let s = t.lastIndexOf('.', i), e = t.indexOf('.', i + term.length);
  s = s < 0 ? Math.max(0, i - 60) : s + 1;
  e = e < 0 ? Math.min(t.length, i + term.length + 120) : e + 1;
  return t.slice(s, e).trim();
}

/* ---------- 选词：点击 → 面板直接展示 ---------- */
function selectTerm(term) {
  const d = getEntry(term);
  if (!d) {
    $('lookupStatus').textContent = '词库暂未收录：' + term + '，可点下方「＋ 添加自己的词条」。';
    toast('词库暂未收录：' + term);
    return;
  }
  $('lookupStatus').textContent = '';
  state.current = term;
  renderPanel(term, d);
  openSheet();
  $('fabTerm').textContent = term;
  document.querySelectorAll('#docBody .term.selected').forEach(x => x.classList.remove('selected'));
  const mark = document.querySelector('#docBody .term[data-term="' + CSS.escape(term) + '"]');
  if (mark) mark.classList.add('selected');
}

function renderPanel(term, d) {
  $('pTerm').textContent = term;
  $('pCat').textContent = d.cat || '论文阅读';
  $('pSource').textContent = d.origin === 'core' ? '精华词条' : d.origin === 'draft' ? '普通词条' : d.origin === 'personal' ? '我的词条' : '本地词库';

  $('definition').textContent = d.def || '（暂无释义）';
  document.querySelector('.draft-note').textContent = d.origin === 'draft'
    ? '本词来自扩展词库，释义供参考。'
    : '释义供参考，欢迎指正。';

  const sent = currentSentence();
  const ctxBox = $('termContext');
  if (sent) { ctxBox.hidden = false; $('contextText').textContent = sent; }
  else ctxBox.hidden = true;

  const an = $('analogy');
  if (d.analogy) { an.hidden = false; an.textContent = '💡 ' + d.analogy; } else an.hidden = true;

  const tl = $('timeline');
  tl.textContent = ''; tl.hidden = true;
  if (Array.isArray(d.timeline) && d.timeline.length) {
    tl.hidden = false;
    d.timeline.forEach(it => {
      const li = make('li', '');
      const b = make('b', '', it.t || it.year || '');
      li.appendChild(b);
      li.appendChild(document.createTextNode(' ' + (it.text || it.desc || '')));
      tl.appendChild(li);
    });
  }

  const rel = $('related');
  rel.textContent = '';
  (d.related || []).forEach(r => {
    const b = make('button', '', r);
    b.addEventListener('click', () => selectTerm(r));
    rel.appendChild(b);
  });

  const fav = store.get('favorites', []);
  $('favoriteBtn').disabled = false;
  $('favoriteBtn').textContent = fav.includes(term) ? '★ 已收藏' : '☆ 收藏';
  $('termNote').value = store.get('note:' + term, '');
  $('localFeedback').hidden = false;

  $('aiResult').hidden = true;
  $('aiLoading').hidden = true;
  $('aiCancelBtn').hidden = true;
  $('fuTurns').textContent = '';
  $('aiContextInput').value = sent || '';
  const aiOn = state.health && state.health.ai && state.health.ai.enabled;
  $('aiExpandBtn').disabled = !aiOn;
  renderFuChips();
  updateAiStatusMsg();
}

function renderFuChips() {
  const box = $('fuChips');
  box.textContent = '';
  ['它和相近概念有什么区别？', '能举一个论文里的例子吗？', '初学者最容易误解什么？'].forEach(q => {
    const b = make('button', '', q);
    b.addEventListener('click', () => askFollow(q));
    box.appendChild(b);
  });
}

function toggleFav() {
  const term = state.current;
  if (!term) return;
  let fav = store.get('favorites', []);
  fav = fav.includes(term) ? fav.filter(x => x !== term) : [...fav, term];
  store.set('favorites', fav);
  $('favoriteBtn').textContent = fav.includes(term) ? '★ 已收藏' : '☆ 收藏';
  toast(fav.includes(term) ? '已收藏' : '已取消收藏');
}

function saveNote() {
  const term = state.current;
  if (term) store.set('note:' + term, $('termNote').value);
}

function feedback(kind, val) {
  const fb = store.get('feedback', []);
  fb.push({ kind, val, term: state.current, ts: Date.now() });
  store.set('feedback', fb);
  $(kind === 'ai' ? 'aiFeedbackThanks' : 'localFeedbackThanks').hidden = false;
}

/* ---------- AI 请求（与 worker.js 协议对齐：/api/ai/explain，X-TermLens-Token） ---------- */
const AI_ERR = {
  NOT_CONFIGURED: '后端未配置模型密钥', BUDGET_OFF: '今日平台额度已用完', QUOTA: '请求过于频繁，请稍后再试',
  BUSY: '服务繁忙，请稍后再试', AUTH: '状态已过期，刷新页面重试', INVALID_KEY: '模型密钥无效',
  TIMEOUT: '模型响应超时', NETWORK: '网络异常', INVALID_JSON: '模型返回格式异常', MISSING_CONTEXT: '缺少上下文'
};

function byokHeaders() {
  const h = state.health;
  if (!(h && h.ai && h.ai.byokEnabled)) return {};
  const k = store.get('userApi', null);
  if (!k || !k.key) return {};
  return { 'X-User-Key': k.key, 'X-User-Model': k.model || '', 'X-User-Base': k.base || '' };
}

async function aiRequest(body, onStream) {
  if (state.aiBusy) { toast('AI 正在处理中…'); return null; }
  state.aiBusy = true;
  state.aiController = new AbortController();
  $('aiLoading').hidden = false;
  $('aiCancelBtn').hidden = false;
  try {
    const r = await fetch(WORKER_BASE + '/api/ai/explain', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-TermLens-Token': state.aiToken || '', ...byokHeaders() },
      body: JSON.stringify(body),
      signal: state.aiController.signal
    });
    const ct = r.headers.get('content-type') || '';
    if (ct.includes('text/event-stream')) {
      const reader = r.body.getReader();
      const dec = new TextDecoder();
      let buf = '', acc = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop();
        for (const line of lines) {
          if (!line.startsWith('data:')) continue;
          const data = line.slice(5).trim();
          if (!data || data === '[DONE]') continue;
          try {
            const j = JSON.parse(data);
            acc += j.delta || (j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content) || '';
            if (onStream) onStream(acc);
          } catch (e) {}
        }
      }
      return acc;
    }
    const j = await r.json();
    if (j && j.ok === false) { toast('AI：' + (AI_ERR[j.code] || j.code || '服务异常')); return null; }
    return j;
  } catch (e) {
    if (e.name !== 'AbortError') toast('AI 请求失败：' + e.message);
    return null;
  } finally {
    state.aiBusy = false;
    $('aiLoading').hidden = true;
    $('aiCancelBtn').hidden = true;
  }
}

function aiContext() {
  const manual = $('aiContextInput').value.trim();
  return (manual || currentSentence() || state.currentText.slice(0, 800)).slice(0, 2000);
}

async function runAIExplain() {
  const term = state.current;
  if (!term || state.aiBusy) return;
  const res = await aiRequest({ term, context: aiContext(), level: $('aiLevel').value });
  if (!res) return;
  if (typeof res === 'string') { showAiText(res); return; }
  if (res.result) showAiResult(term, res.result);
  else showAiText(JSON.stringify(res));
}

function showAiText(text) {
  $('aiResult').hidden = false;
  $('aiExplanation').textContent = text || '没有拿到有效结果，请重试';
}

function showAiResult(term, res) {
  $('aiResult').hidden = false;
  $('aiProvenance').textContent = '由模型结合所选原句生成 · 深度：' + ({ simple: '通俗', standard: '标准', deep: '深入' }[$('aiLevel').value] || '标准');
  $('aiExplanation').textContent = res.explanation || '';
  $('aiContextNote').textContent = res.contextNote || '';
  $('aiAnalogy').textContent = res.analogy || '';
  const misuse = res.commonMisuse || res.misuse;
  $('aiMisuseTitle').hidden = $('aiMisuse').hidden = !misuse;
  $('aiMisuse').textContent = misuse || '';
  const ex = res.example;
  $('aiExampleTitle').hidden = $('aiExample').hidden = !ex;
  $('aiExample').textContent = ex || '';
  $('aiCaveat').textContent = res.caveat || 'AI 结果由模型生成，请回到论文核对。';
  renderGraph(term, res.graph);
  $('aiFeedbackThanks').hidden = true;
}

/* 概念关系图：优先用模型返回的 nodes/edges，兜底用词库相关词 */
function renderGraph(term, graph) {
  const svgNS = 'http://www.w3.org/2000/svg';
  const box = $('aiGraph');
  box.textContent = '';
  let nodes = [], edges = [];
  if (graph && Array.isArray(graph.nodes) && graph.nodes.length) {
    nodes = graph.nodes.slice(0, 6);
    edges = (graph.edges || []).slice(0, 8);
  } else {
    const rel = ((getEntry(term) || {}).related || []).slice(0, 5);
    nodes = [{ id: 'center', label: term }].concat(rel.map((r, i) => ({ id: 'n' + i, label: r })));
    edges = rel.map((r, i) => ({ from: 'center', to: 'n' + i, label: '相关' }));
  }
  const W = 560, H = 240, cx = W / 2, cy = H / 2;
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  const n = nodes.length;
  const pos = nodes.map((_, i) => {
    if (i === 0) return [cx, cy];
    const ang = -Math.PI / 2 + (i - 1) * (2 * Math.PI / Math.max(n - 1, 1));
    return [cx + Math.cos(ang) * 195, cy + Math.sin(ang) * 82];
  });
  edges.forEach(e => {
    const fi = nodes.findIndex(x => x.id === e.from), ti = nodes.findIndex(x => x.id === e.to);
    if (fi < 0 || ti < 0) return;
    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', pos[fi][0]); line.setAttribute('y1', pos[fi][1]);
    line.setAttribute('x2', pos[ti][0]); line.setAttribute('y2', pos[ti][1]);
    line.setAttribute('stroke', '#d9cff5'); line.setAttribute('stroke-width', '1.5');
    svg.appendChild(line);
    const mx = (pos[fi][0] + pos[ti][0]) / 2, my = (pos[fi][1] + pos[ti][1]) / 2;
    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', mx); t.setAttribute('y', my - 3);
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('font-size', '9');
    t.setAttribute('fill', '#8b96a8');
    t.textContent = (e.label || '').slice(0, 14);
    svg.appendChild(t);
  });
  nodes.forEach((nd, i) => {
    const g = document.createElementNS(svgNS, 'g');
    const [x, y] = pos[i];
    const main = i === 0;
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', x); c.setAttribute('cy', y);
    c.setAttribute('r', main ? 36 : 27);
    c.setAttribute('fill', main ? '#5944ad' : '#f0edfb');
    c.setAttribute('stroke', main ? '#5944ad' : '#c9bdf0');
    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', x); t.setAttribute('y', y + 4);
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('font-size', main ? '12' : '10');
    t.setAttribute('fill', main ? '#fff' : '#4a3a8a');
    t.textContent = (nd.label || '').length > 10 ? (nd.label || '').slice(0, 9) + '…' : (nd.label || '');
    if (!main && getEntry(nd.label)) {
      g.style.cursor = 'pointer';
      g.addEventListener('click', () => selectTerm(nd.label));
    }
    g.appendChild(c); g.appendChild(t);
    svg.appendChild(g);
  });
  box.appendChild(svg);
  const nb = $('aiNodeButtons');
  nb.textContent = '';
  nodes.slice(1).forEach(nd => {
    if (!getEntry(nd.label)) return;
    const b = make('button', '', nd.label);
    b.addEventListener('click', () => selectTerm(nd.label));
    nb.appendChild(b);
  });
}

async function askFollow(q) {
  const term = state.current;
  if (!term || state.aiBusy || !q) return;
  $('fuInput').value = '';
  const ans = make('div', 'fu-turn', '');
  ans.appendChild(make('div', 'q', 'Q：' + q));
  const a = make('div', 'a', '思考中…');
  ans.appendChild(a);
  $('fuTurns').appendChild(ans);
  const turns = store.get('aiTurns:' + term, []);
  const res = await aiRequest({ term, question: q, turns: turns.slice(-4), stream: true, level: $('aiLevel').value },
    acc => { a.textContent = acc; });
  if (typeof res === 'string') {
    if (res) { a.textContent = res; turns.push({ q, a: res }); store.set('aiTurns:' + term, turns); }
    else a.textContent = '（已取消或失败）';
  }
}

async function rephraseText(text) {
  if (state.aiBusy) { toast('AI 正在处理中…'); return; }
  toast('正在按「' + ({ simple: '通俗', standard: '标准', deep: '深入' }[$('aiLevel').value]) + '」改写所选段落…');
  const res = await aiRequest({ mode: 'rephrase', text: text.slice(0, 2000), stream: true, level: $('aiLevel').value });
  if (typeof res === 'string' && res) openTranslate('改写结果（可对照原文）', res);
}

/* ---------- 词库页面 ---------- */
function allEntries() {
  return Object.assign({}, CORE_DICT, personalDict());
}
function libraryEntries() {
  const f = state.libFilter;
  let list = Object.entries(allEntries());
  if (f.source === 'personal') list = list.filter(([, d]) => d.origin === 'personal');
  else if (f.source === 'favorite') { const fav = store.get('favorites', []); list = list.filter(([t]) => fav.includes(t)); }
  else if (f.source) list = list.filter(([, d]) => (d.origin || 'core') === f.source);
  if (f.cat) list = list.filter(([, d]) => d.cat === f.cat);
  if (f.q) {
    const nq = f.q.toLowerCase();
    list = list.filter(([t, d]) => t.toLowerCase().indexOf(nq) >= 0 ||
      (d.def || '').toLowerCase().indexOf(nq) >= 0 ||
      (d.aliases || []).some(a => a.toLowerCase().indexOf(nq) >= 0));
  }
  const rank = o => o === 'core' ? 0 : o === 'draft' ? 1 : 2;
  list.sort((a, b) => rank(a[1].origin || 'core') - rank(b[1].origin || 'core') || a[0].localeCompare(b[0], 'zh'));
  return list;
}

function renderLibrary() {
  const PER = 24;
  const list = libraryEntries();
  const pages = Math.max(1, Math.ceil(list.length / PER));
  state.page = Math.min(Math.max(1, state.page), pages);
  const slice = list.slice((state.page - 1) * PER, state.page * PER);
  const box = $('libraryList');
  box.textContent = '';
  if (!slice.length) box.appendChild(make('div', 'empty-state', '没有匹配的词条'));
  slice.forEach(([t, d]) => {
    const isD = (d.origin || 'core') === 'draft';
    const card = make('button', 'word-card' + (isD ? ' draft-card' : ''));
    const top = make('div', 'word-top', '');
    top.appendChild(make('strong', '', t));
    top.appendChild(make('span', 'word-cat', d.cat || ''));
    card.appendChild(top);
    card.appendChild(make('div', 'word-def', (d.def || '').slice(0, 90)));
    const foot = make('div', 'word-footer', '');
    const badge = make('span', 'badge ' + (isD ? 'draft' : d.origin === 'personal' ? 'local' : 'core'),
      isD ? '普通词条' : d.origin === 'personal' ? '我的词条' : '精华词条');
    foot.appendChild(badge);
    if ((d.aliases || []).length) foot.appendChild(make('span', 'badge', d.aliases[0]));
    card.appendChild(foot);
    card.addEventListener('click', () => openEntry(t));
    box.appendChild(card);
  });
  $('libraryCount').textContent = '共 ' + list.length + ' 条 · 第 ' + state.page + '/' + pages + ' 页（实线卡片：精华词条；虚线卡片：扩展词条）';
  $('pageLabel').textContent = state.page + ' / ' + pages;
  $('prevPageBtn').disabled = state.page <= 1;
  $('nextPageBtn').disabled = state.page >= pages;
}

function initLibrary() {
  const cats = {};
  Object.values(allEntries()).forEach(d => { if (d.cat) cats[d.cat] = 1; });
  const sel = $('libraryCategory');
  Object.keys(cats).sort((a, b) => a.localeCompare(b, 'zh')).forEach(c => {
    const o = make('option', '', c); o.value = c; sel.appendChild(o);
  });
  $('libraryFilter').addEventListener('input', e => { state.libFilter.q = e.target.value.trim(); state.page = 1; renderLibrary(); });
  sel.addEventListener('change', e => { state.libFilter.cat = e.target.value; state.page = 1; renderLibrary(); });
  $('librarySource').addEventListener('change', e => { state.libFilter.source = e.target.value; state.page = 1; renderLibrary(); });
  $('prevPageBtn').addEventListener('click', () => { state.page--; renderLibrary(); });
  $('nextPageBtn').addEventListener('click', () => { state.page++; renderLibrary(); });
}

/* ---------- 词条卡（词库点开） ---------- */
let entryTerm = null;
function openEntry(term) {
  const d = getEntry(term);
  if (!d) return;
  entryTerm = term;
  const isD = (d.origin || 'core') === 'draft';
  $('entryTitle').textContent = term;
  $('entryMeta').textContent = (d.cat || '') + ' · ' + (isD ? '普通词条' : d.origin === 'personal' ? '我的词条' : '精华词条');
  $('entryDef').textContent = d.def || '—';
  const ea = $('entryAnalogy');
  if (d.analogy) { ea.hidden = false; ea.textContent = '💡 ' + d.analogy; } else ea.hidden = true;
  const er = $('entryRelated');
  er.textContent = '';
  (d.related || []).forEach(r => {
    const b = make('button', '', r);
    b.addEventListener('click', () => { closeModal('entryModal'); selectTerm(r); });
    er.appendChild(b);
  });
  openModal('entryModal');
}
function entryToPanel() {
  if (!entryTerm) return;
  closeModal('entryModal');
  showView(0);
  selectTerm(entryTerm);
}

/* ---------- 专题论文 ---------- */
function loadPapers() {
  const list = window.TL_PAPERS || [];
  const box = $('paperShelf');
  box.textContent = '';
  list.forEach(p => {
    const card = make('div', 'paper-card' + (p.demo ? ' demo-card' : ''), '');
    card.appendChild(make('div', p.demo ? 'badge demo-badge' : 'badge', p.tags || '论文'));
    card.appendChild(make('h2', '', p.title));
    card.appendChild(make('p', '', (p.year || '') + (p.authors ? ' · ' + p.authors : '')));
    if (p.question) card.appendChild(make('p', 'q', '📌 ' + p.question));
    const btn = make('button', 'btn small', '设为正文');
    btn.addEventListener('click', () => {
      setDocText(p.title, p.abstract || '（该论文暂无导读文本）', p.year || '');
      showView(0);
    });
    card.appendChild(btn);
    box.appendChild(card);
  });
}

/* ---------- 帮助页（站内图文） ---------- */
function renderHelp() {
  const box = $('helpBody');
  if (box.dataset.done) return;
  box.dataset.done = '1';
  const secs = [
    ['三分钟上手', [
      ['① 导入文献', '阅读论文页点「打开 / 粘贴论文」上传 PDF（≤25MB）或直接粘贴英文段落；工具栏「示例」随时载入范文练习。'],
      ['② 点击高亮词', '紫色实线为精华词条（人工精修、带类比与关联）；青色虚线为扩展词条（覆盖广）。点击任意词，右侧滑出解释面板。'],
      ['③ 双源对照', '面板先看本地词库释义（含类比、相关词、原句上下文）；再点「✨ AI 深度解析」生成结合上下文的分层解释。']
    ]],
    ['AI 深度解析', [
      ['深度档位', '通俗 / 标准（本科）/ 深入 三档：通俗给类比和一句话结论；标准补常见误用与例句；深入再补推导脉络。'],
      ['概念关系图', '解析结果带一张概念图：中心是本词，周围节点可点击跳转，帮你把概念织成网。'],
      ['继续追问', '下方有 3 条预设问题可点击即问，也可自由输入；AI 会记住最近几轮，围绕同一个词追问。'],
      ['段落改写', '拖选一段文字点「重述选中段」，按当前档位改写（通俗=降难度，深入=学术严谨版）。']
    ]],
    ['移动端用法', [
      ['底部抽屉', '手机访问时解释面板默认收起，右下角悬浮按钮点开/收起，不遮挡正文；再点「收起」即可关闭。'],
      ['划词翻译', '点「翻译这个词 / 翻译该词所在句」走免费公共接口，偶发限流属正常现象。']
    ]],
    ['数据与隐私', [
      ['数据管理', '右上角「我」→ 数据管理：收藏、笔记、个人词条、反馈全部只存在本机浏览器，可导出 JSON 备份或一键清除。'],
      ['自定义 API Key', '演示版未启用。正式部署时管理员在 Worker 环境变量设 BYOK_ENABLED=true，此入口自动开放——用户填自己的 Key，请求直走用户额度，平台不计费。'],
      ['离线词库', '词库分两层：精华词条 + 扩展词条，总数 2600+，离线可用。']
    ]],
    ['常见问题', [
      ['点词没反应？', '扫描版 PDF 提不出文字，请改用文字版 PDF 或直接粘贴；词库未收录的词可先「＋ 添加自己的词条」。'],
      ['公式显示成源码？', '正文中的 $...$ / $$...$$ 会自动渲染为公式；仍显示源码说明原文写法不标准。'],
      ['AI 按钮灰色？', '说明后端未配置密钥或无法连接；本地词库解释不受影响。部署 Worker 并配置密钥后自动点亮。']
    ]]
  ];
  secs.forEach(([title, items]) => {
    box.appendChild(make('h2', '', title));
    items.forEach(([k, v]) => {
      const p = make('p', '', '');
      p.appendChild(make('strong', '', k + '　'));
      p.appendChild(document.createTextNode(v));
      box.appendChild(p);
    });
  });
}

/* ---------- 数据管理 ---------- */
function openDataManage() {
  const fav = store.get('favorites', []);
  const pt = store.get('personalTerms', {});
  let notes = 0, turns = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.indexOf('tl.note:') === 0) notes++;
    if (k && k.indexOf('tl.aiTurns:') === 0) turns++;
  }
  $('dataInfo').textContent = [
    '收藏：' + fav.length + ' 条',
    '阅读笔记：' + notes + ' 条',
    'AI 追问记录：' + turns + ' 组',
    '个人词条：' + Object.keys(pt).length + ' 条',
    '全部仅保存在本机浏览器，清除后不可恢复。'
  ].join('\n');
  openModal('dataModal');
}
function clearMyData() {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.indexOf('tl.') === 0) keys.push(k);
  }
  keys.forEach(k => localStorage.removeItem(k));
  closeModal('dataModal');
  toast('已清空本机数据');
}
function exportMyData() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.indexOf('tl.') === 0) data[k] = store.get(k.slice(3), null);
  }
  downloadJSON(data, 'termlens-my-data.json');
}
function importMyData(e) {
  const f = e.target.files[0];
  if (!f) return;
  f.text().then(t => {
    const j = JSON.parse(t);
    let n = 0;
    for (const k in j) { if (k.indexOf('tl.') === 0) { store.set(k.slice(3), j[k]); n++; } }
    toast('已导入 ' + n + ' 项');
  }).catch(() => toast('导入失败：文件格式不正确'));
  e.target.value = '';
}
function downloadJSON(obj, name) {
  const a = make('a', '');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ---------- 自定义 API Key（演示版未启用） ---------- */
function openApiSettings() {
  const h = state.health;
  const enabled = h && h.ai && h.ai.byokEnabled;
  $('apiEnabledBox').hidden = !enabled;
  $('apiDisabledBox').hidden = !!enabled;
  $('byokTag').textContent = enabled ? '已开放' : '演示版未启用';
  if (enabled) {
    const k = store.get('userApi', null) || {};
    $('userApiBase').value = k.base || '';
    $('userApiModel').value = k.model || '';
    $('userApiKey').value = k.key || '';
  }
  openModal('apiModal');
}
function saveUserApi() {
  const key = $('userApiKey').value.trim();
  if (!key) { toast('请输入 API Key'); return; }
  store.set('userApi', { key, base: $('userApiBase').value.trim(), model: $('userApiModel').value.trim() });
  closeModal('apiModal');
  toast('已保存，AI 解析将使用你的 Key');
}
function clearUserApi() {
  store.del('userApi');
  $('userApiKey').value = '';
  toast('已清除');
}

/* ---------- 个人词条 ---------- */
function addPersonalTerm() {
  const t = $('newTerm').value.trim();
  const d = $('newDef').value.trim();
  if (!t || !d) { toast('请填写术语和解释'); return; }
  const pt = store.get('personalTerms', {});
  pt[t] = { def: d, aliases: $('newAliases').value.split(/[,，]/).map(s => s.trim()).filter(Boolean) };
  store.set('personalTerms', pt);
  closeModal('addTermModal');
  $('newTerm').value = ''; $('newDef').value = ''; $('newAliases').value = '';
  toast('已保存到我的词条');
}
function exportDictionary() {
  downloadJSON(allEntries(), 'termlens-dict.json');
}
function importDictionary(e) {
  const f = e.target.files[0];
  if (!f) return;
  f.text().then(t => {
    const j = JSON.parse(t);
    const pt = store.get('personalTerms', {});
    let n = 0;
    for (const k in j) if (j[k] && typeof j[k] === 'object' && j[k].def) { pt[k] = { def: j[k].def, aliases: j[k].aliases || [] }; n++; }
    store.set('personalTerms', pt);
    toast('已导入 ' + n + ' 条个人词条');
  }).catch(() => toast('导入失败：文件格式不正确'));
  e.target.value = '';
}

/* ---------- 启动 ---------- */
function init() {
  document.querySelectorAll('.tabs .tab[data-view]').forEach(b =>
    b.addEventListener('click', () => showView(+b.dataset.view)));
  initUserMenu();
  initImport();
  initSelection();
  initFont();
  initLibrary();
  loadDemo();
  loadPapers();
  renderHelp();
  fetchHealth();

  $('docBody').addEventListener('click', e => {
    const a = e.target.closest('a.term');
    if (a) { e.preventDefault(); selectTerm(a.dataset.term); }
  });
  $('favoriteBtn').addEventListener('click', toggleFav);
  $('termNote').addEventListener('input', saveNote);
  $('aiExpandBtn').addEventListener('click', runAIExplain);
  $('aiCancelBtn').addEventListener('click', () => { if (state.aiController) state.aiController.abort(); });
  $('fuAsk').addEventListener('click', () => askFollow($('fuInput').value.trim()));
  $('fuInput').addEventListener('keydown', e => { if (e.key === 'Enter') askFollow($('fuInput').value.trim()); });
  $('panelFab').addEventListener('click', () => {
    if (!state.current) { toast('先在正文中点击一个术语'); return; }
    document.body.classList.contains('sheet-open') ? closeSheet() : openSheet();
  });
  $('sheetCloseBtn').addEventListener('click', closeSheet);

  /* 微信内置浏览器：弹引导图，提示"在浏览器中打开" */
  if (/MicroMessenger/i.test(navigator.userAgent)) {
    let seen = false;
    try { seen = !!sessionStorage.getItem('tl.wxguide'); } catch (e) {}
    const wg = document.getElementById('wxGuide');
    if (wg && !seen) wg.hidden = false;
  }
}

/* ---------- 微信引导 ---------- */
function wxGuideDismiss() {
  const g = document.getElementById('wxGuide');
  if (g) g.hidden = true;
  try { sessionStorage.setItem('tl.wxguide', '1'); } catch (e) {}
}
document.addEventListener('DOMContentLoaded', init);
