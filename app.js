'use strict';
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ua = navigator.userAgent, phone = /Android|iPhone|iPad/.test(ua);
const os = /Mac/.test(ua) && !phone ? 'mac' : /Win/.test(ua) ? 'windows' : /Linux|X11|CrOS/.test(ua) && !phone ? 'linux' : '';

// ---- Tabs, with arrow keys
function tabs(list, pick) {
  const all = $$('[role=tab]', list);
  const go = (b, focus) => {
    all.forEach((x) => { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; });
    if (focus) b.focus();
    pick(b);
  };
  all.forEach((b, i) => {
    b.onclick = () => go(b);
    b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(all[(i + d + all.length) % all.length], true); } };
  });
  return go;
}
const TOUR = {
  comment: [$('#shotText').textContent, $('#shotImg').alt],
  edit: ['Click a line of text to change it, or move and replace a picture. Crop, add links, number the pages, or put a watermark on all of them at once.', 'Quire with a large Draft watermark across every page'],
  pages: ['See the whole document at a glance. Delete the pages you don’t need, turn the ones that came out sideways, and drag the rest into order.', 'Quire showing five pages in a grid, two of them selected'],
  sign: ['Draw your signature, type it, or use a photo of it. Quire remembers it for next time. For a contract, add a digital ID that shows if anything changes later.', 'Quire with a handwritten signature on the line for the hirer'],
  protect: ['Lock a document with a password, or take one off. Choose whether others may print or copy it, and black out what they shouldn’t see.', 'Quire asking for a password to lock the document'],
};
tabs($('.tour .tabs'), (b) => {
  const k = b.id.slice(2), img = $('#shotImg');
  $('#shotText').textContent = TOUR[k][0];
  img.src = `img/${k}.webp`; img.alt = TOUR[k][1];
  $('#shot').setAttribute('aria-labelledby', b.id);
});
const system = tabs($('.install .tabs'), (b) => $$('.install [role=tabpanel]').forEach((p) => { p.hidden = p.id !== 'p-' + b.id.slice(2); }));
if (os) {
  system($('#i-' + os));
  $('#get').textContent = 'Download for ' + { mac: 'Mac', windows: 'Windows', linux: 'Linux' }[os];
}
$$('.copy').forEach((b) => { b.onclick = async () => {
  const c = b.previousElementSibling;
  try { await navigator.clipboard.writeText(c.textContent); b.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren(c); b.textContent = 'Selected'; }
  setTimeout(() => { b.textContent = 'Copy'; }, 1800);
}; });

// ---- Keys. "mod" is Command on a Mac and Ctrl elsewhere.
const KEYS = [
  ['Mark up', [['Highlight', 'h'], ['Underline', 'u'], ['Strike through', 'k'], ['Pen', 'p'], ['Pencil', 'b'], ['Marker', 'm'], ['Eraser', 'e'], ['Note', 'n'], ['Stamp', 's']]],
  ['Edit', [['Edit text on the page', 'i'], ['Text box', 't'], ['Rectangle', 'r'], ['Ellipse', 'o'], ['Line', 'l'], ['Arrow', 'a'], ['Signature', 'g'], ['Mark to redact', 'x'], ['Select', 'v']]],
  ['Pages', [['Delete this page', 'mod+backspace'], ['Turn right', ']'], ['Turn left', '['], ['Add a watermark', 'mod+shift+k'], ['Find', 'mod+f'], ['Zoom in', 'mod+='], ['Zoom out', 'mod+-'], ['Fit width', 'mod+0'], ['Side panel', 'mod+b']]],
  ['Document', [['Open', 'mod+o'], ['Save', 'mod+s'], ['Save as', 'mod+shift+s'], ['Print', 'mod+p'], ['Undo', 'mod+z'], ['Redo', 'mod+shift+z'], ['Combine files', 'mod+shift+m'], ['Export', 'mod+shift+e'], ['All shortcuts', 'f1']]],
];
const cap = (k, mac) => {
  const p = k.split('+'), end = p.pop(), last = { backspace: mac ? '⌫' : 'Backspace', '=': '+', '-': '−' }[end] || end.toUpperCase();
  return mac ? (p.includes('shift') ? '⇧ ' : '') + (p.includes('mod') ? '⌘ ' : '') + last : [...p.map((x) => ({ mod: 'Ctrl', shift: 'Shift' })[x]), last].join(' + ');
};
const maps = $('#maps');
function keys(mac) {
  maps.replaceChildren(...KEYS.map(([t, l]) => {
    const d = document.createElement('div'), h = document.createElement('h3');
    h.textContent = t; d.append(h);
    for (const [n, k] of l) { const p = document.createElement('p'), s = document.createElement('span'), b = document.createElement('kbd'); s.textContent = n; b.textContent = cap(k, mac); p.dataset.k = k; p.append(s, b); d.append(p); }
    return d;
  }));
  $$('.os button').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.os === 'mac') === mac));
}
$$('.os button').forEach((b) => { b.onclick = () => keys(b.dataset.os === 'mac'); });
keys(os === 'mac');
const TOOL = { h: 'mark', p: 'pen', s: 'stamp' };
addEventListener('keydown', (e) => {
  const mod = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
  if (e.altKey) return;
  const c = [mod && 'mod', e.shiftKey && 'shift', k].filter(Boolean).join('+'), p = maps.querySelector(`[data-k="${CSS.escape(c)}"]`);
  $$('.lit').forEach((x) => x.classList.remove('lit'));
  if (!p) return;
  p.classList.add('lit'); // only shown; the browser keeps its own shortcuts
  if (TOOL[c]) choose(TOOL[c]);
});
addEventListener('keyup', () => setTimeout(() => $$('.lit').forEach((x) => x.classList.remove('lit')), 350));

// ---- The document at the top takes ink
const NS = 'http://www.w3.org/2000/svg', spread = $('#spread'), hint = $('#hint'), done = [];
let tool = 'mark', line = null;
const btn = (t) => $(`.tools [data-t=${t}]`);
const SAY = { mark: 'Drag across the words.', pen: 'Circle something.', stamp: 'Click where it goes.' };
function choose(t) { tool = t; for (const k in SAY) btn(k).setAttribute('aria-pressed', k === t); hint.textContent = SAY[t]; }
const did = (undo) => { done.push(undo); btn('undo').disabled = false; };
const layer = (s) => s.querySelector('.layer') || s.appendChild(Object.assign(document.createElementNS(NS, 'svg'), {}));
$$('.sheet').forEach((s) => { const l = layer(s); l.setAttribute('class', 'layer'); l.setAttribute('aria-hidden', 'true'); });
const at = (s, e) => { const r = s.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function el(s, tag, a) { const x = document.createElementNS(NS, tag); for (const k in a) x.setAttribute(k, a[k]); s.querySelector('.layer').append(x); return x; }
spread.addEventListener('pointerdown', (e) => {
  const s = e.target.closest('.sheet');
  if (!s || e.button) return;
  const [x, y] = at(s, e);
  if (tool === 'stamp') {
    const g = el(s, 'g', { transform: `translate(${x} ${y}) rotate(-6)` });
    g.innerHTML = '<rect x="-68" y="-20" width="136" height="40" rx="6" fill="none" stroke="#1f7a4d" stroke-width="3"/><text y="7" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="20" fill="#1f7a4d">APPROVED</text>';
    return did(() => g.remove());
  }
  const m = tool === 'mark';
  line = { s, d: `M${x} ${y}`, x, y, m, p: el(s, 'path', { d: `M${x} ${y}h.1`, fill: 'none', stroke: m ? '#ffd84d' : '#1d3f94', 'stroke-width': m ? 19 : 2.6, 'stroke-linecap': m ? 'butt' : 'round', 'stroke-linejoin': 'round' }) };
  s.setPointerCapture(e.pointerId);
});
spread.addEventListener('pointermove', (e) => {
  if (!line) return;
  const [x, y] = at(line.s, e);
  if (line.m) line.p.setAttribute('d', `M${line.x} ${line.y}H${x}`);
  else line.p.setAttribute('d', (line.d += `L${x.toFixed(1)} ${y.toFixed(1)}`));
});
const end = () => { if (line) { const p = line.p; line = null; did(() => p.remove()); } };
spread.addEventListener('pointerup', end);
spread.addEventListener('pointercancel', end);
const left = () => $$('.sheet').filter((s) => !s.hidden);
const fit = () => { const l = left(); spread.classList.toggle('few', l.length < 3); $$('.sheet').forEach((s) => s.classList.toggle('only', s === l[0])); };
fit();
function water(on) {
  btn('water').setAttribute('aria-pressed', on);
  $$('.wm').forEach((x) => x.remove());
  if (on) $$('.sheet').forEach((s) => { const w = document.createElement('div'); w.className = 'wm'; w.textContent = 'DRAFT'; s.append(w); });
}
$('.tools').addEventListener('click', (e) => {
  const t = e.target.closest('button')?.dataset.t;
  if (SAY[t]) return choose(t);
  if (t === 'water') { const on = btn('water').getAttribute('aria-pressed') !== 'true'; water(on); did(() => water(!on)); hint.textContent = on ? 'On every page.' : 'And gone.'; }
  if (t === 'cut') {
    const l = left();
    if (l.length < 2) { hint.textContent = 'A document needs one page.'; return; }
    const s = l.find((x) => getComputedStyle(x).display !== 'none' && x.dataset.p !== '1') || l[0];
    s.classList.add('out');
    setTimeout(() => { s.hidden = true; fit(); }, 250);
    hint.textContent = `Page ${s.dataset.p} is gone.`;
    did(() => { s.hidden = false; fit(); requestAnimationFrame(() => s.classList.remove('out')); });
  }
  if (t === 'undo') { done.pop()?.(); btn('undo').disabled = !done.length; hint.textContent = 'As you were.'; }
});
// Two marks to start with, so the page shows what it is for.
requestAnimationFrame(() => {
  const s = $('.sheet'), b = $('h3+p', s), r = s.getBoundingClientRect(), g = document.createRange();
  g.selectNodeContents(b);
  for (const q of [...new Map([...g.getClientRects()].map((q) => [Math.round(q.top), q])).values()].slice(0, 2)) {
    const y = q.top - r.top + q.height / 2, x = b.getBoundingClientRect().left - r.left;
    el(s, 'path', { d: `M${x} ${y}h${b.clientWidth * (q.top === g.getClientRects()[0].top ? 0.98 : 0.6)}`, stroke: '#ffd84d', 'stroke-width': 19, fill: 'none' });
  }
});
}
