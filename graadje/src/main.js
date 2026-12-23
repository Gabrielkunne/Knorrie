import { Stage } from './stage.js';
import { PHONES, DEFAULT_ID, phoneById, detectPhone } from './phones.js';
import { PARTS, partById, readParts, hottest, rampCss, fmt, loadOf, STATES } from './heat.js';
import { nativeSource, demoSource, SCENES } from './source.js';
import { drawChart, summary, tableRows } from './chart.js';

const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const native = window.GraadjeNative;
const source = native ? nativeSource(native) : demoSource();

/* ---------- Voorkeuren ---------- */
const KEY = 'graadje';
let prefs = { phone: null, color: {}, view: 'inside', range: 24 }; // phone null = zelf herkennen
try { prefs = { ...prefs, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { /* geen opslag */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* geen opslag */ } };

/* ---------- Welke telefoon ---------- */
let device = source.device();
let found = detectPhone(device);
const realName = () => {
  if (found) return found.name;
  if (device.marketName) return device.marketName;
  const maker = device.manufacturer ? device.manufacturer[0].toUpperCase() + device.manufacturer.slice(1) : '';
  const model = device.model || '';
  return model.toLowerCase().startsWith(maker.toLowerCase()) ? model : `${maker} ${model}`.trim();
};
function current() {
  if (prefs.phone) { const ph = phoneById(prefs.phone); return { phone: ph, name: ph.name, note: '' }; }
  if (found) return { phone: found.phone, name: found.name, note: found.exact ? '' : `Getoond als ${found.phone.name}` };
  const ph = phoneById(DEFAULT_ID);
  return { phone: ph, name: realName() || ph.name, note: realName() ? 'Getoond als standaardtelefoon' : 'Tik om je eigen model te kiezen' };
}

/* ---------- Podium ---------- */
let stage = null, parts = null, selected = null;
const box = $('stage');
try {
  stage = new Stage($('phone'), { reducedMotion: calm, onFrame: placeLabels, onPick: (id) => pick(id === selected ? null : id) });
} catch {
  // Geen 3D beschikbaar: toon een foto van hetzelfde model
  $('phone').remove(); box.append(el('img', { id: 'photo', alt: '' }));
}

/* Labels rond de telefoon */
const labels = {};
for (const p of PARTS) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = '<path/><circle r="5"/>';
  $('lines').append(g);
  const value = el('b'), b = el('button', { onclick: () => pick(selected === p.id ? null : p.id) }, value, el('span', { textContent: p.name }));
  $('labels').append(b);
  labels[p.id] = { g, path: g.firstChild, dot: g.lastChild, b, value };
}
let sides = null, built = false;

function arrange() {
  if (!stage?.phone) return;
  // Elk label aan de kant van zijn onderdeel, op hoogte gesorteerd zodat lijnen elkaar niet kruisen
  const a = stage.phone.anchors;
  const height = (id) => (id === 'display' ? -stage.phone.size.H * 0.04 : a[id].y);
  const by = (m, n) => height(n) - height(m);
  const left = PARTS.map((p) => p.id).filter((id) => ['camera', 'battery', 'port'].includes(id) || (id !== 'display' && a[id].x < -2));
  sides = { left: left.sort(by), right: PARTS.map((p) => p.id).filter((id) => !left.includes(id)).sort(by) };
}

function placeLabels() {
  if (!built || !sides || !stage) return;
  const w = box.clientWidth, h = box.clientHeight;
  const wide = innerWidth >= 900, lw = wide ? 110 : 88, pad = Math.max(wide ? 24 : 10, w / 2 - 300);
  const back = stage.backness > 0.12, front = stage.backness < -0.12;
  const on = prefs.view !== 'outside';
  for (const [side, ids] of Object.entries(sides)) {
    const pos = ids.map((id) => ({ id, at: stage.where(id, side === 'left' ? -1 : 1) }));
    // Hoogtes uit elkaar duwen tot niets overlapt
    const gap = Math.min(50, (h - 40) / ids.length);
    let ys = pos.map((p) => p.at.y);
    for (let i = 1; i < ys.length; i++) ys[i] = Math.max(ys[i], ys[i - 1] + gap);
    const over = ys[ys.length - 1] - (h - 24);
    if (over > 0) { ys[ys.length - 1] -= over; for (let i = ys.length - 2; i >= 0; i--) ys[i] = Math.min(ys[i], ys[i + 1] - gap); }
    pos.forEach(({ id, at }, i) => {
      const L = labels[id], y = Math.max(22, ys[i]);
      const show = on && (id === 'display' ? back || front : back);
      L.b.classList.toggle('off', !show); L.g.classList.toggle('off', !show); L.b.tabIndex = show ? 0 : -1;
      L.b.classList.toggle('r', side === 'right');
      const x = side === 'left' ? pad : w - pad - lw;
      L.b.style.transform = `translate(${x}px, ${y}px)`;
      const from = side === 'left' ? x + textWidth(L) + 7 : x + lw - textWidth(L) - 7;
      const knee = side === 'left' ? Math.min(from + 14, at.x) : Math.max(from - 14, at.x);
      L.path.setAttribute('d', `M${from} ${y}L${knee} ${y}L${at.x} ${at.y}`);
      L.dot.setAttribute('cx', at.x); L.dot.setAttribute('cy', at.y);
    });
  }
}
const widths = {};
const textWidth = (L) => {
  const key = `${L.value.textContent}|${L.b.lastChild.textContent}|${innerWidth >= 900}`;
  return (widths[key] ??= Math.max(measure(L.value), L.b.lastChild.getBoundingClientRect().width));
};
function measure(node) { const r = document.createRange(); r.selectNodeContents(node); return r.getBoundingClientRect().width; }

/* ---------- Tonen ---------- */
function showPhone() {
  const { phone, name, note } = current();
  $('model-name').textContent = name; $('model-note').textContent = [note, source.live ? '' : 'Voorbeeldwaarden'].filter(Boolean).slice(-1)[0] || '';
  const k = Math.min(prefs.color[phone.id] || 0, phone.colors.length - 1);
  if (stage) { stage.setPhone(phone, phone.colors[k]); arrange(); } else $('photo').src = `thumbs/${phone.id}.webp`;
  $('swatches').replaceChildren(...phone.colors.map((c, i) => {
    const b = el('button', { title: c.name, onclick: () => { prefs.color[phone.id] = i; save(); showPhone(); } }, el('i'));
    b.setAttribute('role', 'radio'); b.setAttribute('aria-label', c.name); b.setAttribute('aria-checked', i === k);
    b.firstChild.style.background = c.back;
    return b;
  }));
}

function showView(instant) {
  for (const b of $('views').children) b.setAttribute('aria-checked', b.dataset.view === prefs.view);
  $('swatches').hidden = prefs.view !== 'outside' || !stage;
  if (stage) {
    const room = prefs.view === 'outside' ? 0 : innerWidth >= 900 ? 120 : 76;
    if (stage.labelRoom !== room) { stage.labelRoom = room; stage.resize(); }
    stage.setView(prefs.view, instant);
  }
  flipLabel();
}
const flipLabel = () => $('flip').setAttribute('aria-label', !stage || stage.facingBack() ? 'Voorkant tonen' : 'Achterkant tonen');

const rows = {};
for (const p of PARTS) {
  const how = el('small'), temp = el('em'), bar = el('i');
  const b = el('button', { onclick: () => { pick(selected === p.id ? null : p.id); } },
    el('span', {}, el('b', { textContent: p.name }), how), temp, el('span', { className: 'track' }, bar),
    el('p', { textContent: `${p.what} Warm vanaf ${p.warm}°, te heet vanaf ${p.hot}°.` }));
  b.setAttribute('aria-pressed', 'false');
  $('parts').append(el('li', {}, b));
  rows[p.id] = { b, how, temp, bar };
}

const txt = (p) => (p.measured ? `${fmt(p.temp)}°` : `±${fmt(p.temp, false)}°`);

function show() {
  if (!parts) {
    $('big-temp').textContent = '–'; $('big-part').textContent = 'Geen meting'; $('big-state').textContent = '';
    $('big-why').textContent = 'Deze telefoon geeft op dit moment geen batterijtemperatuur door.';
    return;
  }
  const top = hottest(parts);
  // De kleur van het scherm volgt het onderdeel dat er het slechtst aan toe is
  document.body.dataset.state = top.state.id;
  const p = parts.find((x) => x.id === selected) || (top.level >= 0.6 ? top : parts[0]);
  const big = $('big-temp');
  big.replaceChildren(...(p.measured ? [] : [el('i', { textContent: '±' })]), `${fmt(p.temp, p.measured)}°`);
  $('big-part').textContent = p.name;
  $('big-state').textContent = `${p.state.name}, ${p.measured ? 'gemeten' : 'geschat'}`;
  $('big-why').textContent = p.what;
  for (const q of parts) {
    const L = labels[q.id], R = rows[q.id];
    L.value.textContent = txt(q); L.dot.setAttribute('fill', rampCss(q.level));
    L.b.setAttribute('aria-label', `${q.name}, ${txt(q)}, ${q.state.name}`);
    for (const n of [L.b, L.g]) n.classList.toggle('on', q.id === selected);
    R.how.textContent = q.measured ? 'gemeten' : 'geschat';
    R.temp.replaceChildren(el('small', { textContent: q.state.name }), txt(q));
    R.bar.style.width = `${Math.max(3, q.level * 100)}%`; R.bar.style.backgroundColor = rampCss(q.level);
    R.b.setAttribute('aria-pressed', q.id === selected);
  }
}

function pick(id) {
  selected = id;
  if (stage) {
    if (id && id !== 'display' && !stage.facingBack()) stage.face('back');
    stage.select(id); flipLabel();
  }
  show(); if (stage) placeLabels();
}

const THERMAL = ['Geen beperking', 'Licht afgeremd', 'Matig afgeremd', 'Sterk afgeremd', 'Kritiek', 'Noodstand', 'Schakelt uit'];
function showFacts(s) {
  const load = s?.load ?? loadOf(s?.cores), b = s?.battery || {};
  const watt = b.charging && b.current && b.volt ? Math.abs(b.current / 1000) * b.volt : null;
  const facts = [
    ['Batterij', b.level >= 0 ? `${b.level}%${b.charging ? ', laadt op' : ''}` : 'Onbekend'],
    ['Laadvermogen', b.charging ? (watt ? `${Math.round(watt)} watt` : 'Onbekend') : 'Niet aan de lader'],
    ['Drukte processor', load == null ? 'Afgeschermd' : `${Math.round(load * 100)}%`],
    ['Ingreep door Android', s?.thermalStatus >= 0 ? THERMAL[s.thermalStatus] : 'Onbekend'],
  ];
  $('facts').replaceChildren(...facts.map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v }))));
}

function showHistory() {
  const data = source.history(), h = prefs.range;
  for (const b of $('ranges').children) b.setAttribute('aria-checked', +b.dataset.range === h);
  const s = summary(data, Date.now() / 1000 - h * 3600), bat = partById('battery');
  $('stats').replaceChildren(...[['Laagst', s?.min], ['Gemiddeld', s?.avg], ['Hoogst', s?.max]].map(([k, v]) => el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v === undefined ? '–' : `${fmt(v)}°` }))));
  drawChart($('chart'), data, h, [[bat.warm, 'warm'], [bat.hot, 'te heet']]);
  const head = el('tr'); for (const t of ['Periode', 'Laagst', 'Gemiddeld', 'Hoogst']) head.append(el('th', { textContent: t }));
  $('table').replaceChildren(el('thead', {}, head), el('tbody', {}, ...tableRows(data, h).map((r) => el('tr', {}, ...r.map((v, i) => el('td', { textContent: i ? `${fmt(v)}°` : v }))))));
}

const COMMAND = 'adb shell pm grant nl.graadje.app android.permission.DUMP';
let howKey = '';
function showHow(s) {
  const n = parts?.filter((p) => p.measured).length ?? 0, key = `${n}${s?.precise}`;
  if (key === howKey) return; howKey = key;
  const kids = [el('h2', { textContent: source.live ? `${n} van de ${PARTS.length} onderdelen gemeten` : 'Gemeten of geschat' })];
  kids.push(el('p', { textContent: 'Android geeft elke app de echte temperatuur van de batterij. De rest houden de meeste fabrikanten afgeschermd. Die onderdelen schat Graadje uit de batterij, de drukte van de processor, het laden en de helderheid. Een schatting herken je aan ±.' }));
  if (source.live && !s?.precise) {
    const copy = el('button', { textContent: 'Kopieer', onclick: () => source.copy(COMMAND).then(() => { copy.textContent = 'Gekopieerd'; setTimeout(() => { copy.textContent = 'Kopieer'; }, 1800); }).catch(() => {}) });
    kids.push(el('p', { textContent: 'Wil je meer echte metingen? Geef Graadje dan eenmalig toegang vanaf een computer. Zet USB-foutopsporing aan, sluit je telefoon aan en voer dit uit:' }),
      el('div', { className: 'code' }, el('code', { textContent: COMMAND }), copy),
      el('p', { textContent: 'Open Graadje daarna opnieuw. Welke onderdelen erbij komen, verschilt per fabrikant.' }));
  }
  if (source.live && s?.precise) kids.push(el('p', { textContent: 'Uitgebreid meten staat aan. Graadje toont alle sensoren die jouw fabrikant doorgeeft.' }));
  if (!source.live) kids.push(el('p', { textContent: 'Een iPhone geeft geen enkele app temperaturen in graden. Je kunt iPhones hier wel bekijken, maar niet meten.' }));
  kids.push(el('p', { textContent: 'De plek van de onderdelen binnenin is bij benadering getekend.' }));
  $('how').replaceChildren(...kids);
}

/* ---------- Telefoon kiezen ---------- */
const dlg = $('picker');
const thumb = (id) => el('img', { src: `thumbs/${id}.webp`, alt: '', loading: 'lazy', width: 78, height: 120 });
function choose(id) { prefs.phone = id; save(); dlg.close(); showPhone(); showView(true); show(); }
function listPhones() {
  const q = $('search').value.trim().toLowerCase(), out = [];
  if (source.live && !q) {
    const b = el('button', { className: 'mine', onclick: () => choose(null) }, thumb(found?.phone.id || DEFAULT_ID),
      el('span', {}, el('b', { textContent: realName() || 'Deze telefoon' }), el('small', { textContent: found ? 'Automatisch herkend' : 'Staat nog niet in de lijst, dus getoond als standaardtelefoon' })));
    b.setAttribute('aria-pressed', !prefs.phone); out.push(b);
  }
  const brands = [...new Set(PHONES.map((p) => p.brand))];
  for (const brand of brands) {
    const hits = PHONES.filter((p) => p.brand === brand && `${p.brand} ${p.name}`.toLowerCase().includes(q));
    if (!hits.length) continue;
    out.push(el('h3', { textContent: brand === 'Standaard' ? 'Staat je telefoon er niet bij?' : brand }), el('div', { className: 'grid' }, ...hits.map((p) => {
      const b = el('button', { onclick: () => choose(p.id) }, thumb(p.id), el('span', { textContent: p.name }));
      b.setAttribute('aria-pressed', prefs.phone ? prefs.phone === p.id : !source.live && p.id === DEFAULT_ID);
      return b;
    })));
  }
  if (!out.length) out.push(el('p', { className: 'none' }, 'Niets gevonden. ', el('button', { textContent: 'Gebruik de standaardtelefoon', style: 'text-decoration:underline;min-height:44px', onclick: () => choose(DEFAULT_ID) })));
  $('phones').replaceChildren(...out);
}
$('open-picker').onclick = () => { $('search').value = ''; listPhones(); dlg.showModal(); dlg.scrollTop = 0; };
$('close-picker').onclick = () => dlg.close();
dlg.addEventListener('click', (e) => e.target === dlg && dlg.close());
$('search').oninput = listPhones;
// De terugknop van Android sluit eerst wat openstaat
window.graadjeBack = () => { if (dlg.open) { dlg.close(); return true; } if (selected) { pick(null); return true; } return false; };

/* ---------- Bediening ---------- */
$('views').onclick = (e) => { const v = e.target.dataset?.view; if (v) { prefs.view = v; save(); if (v === 'outside') pick(null); showView(); show(); } };
$('ranges').onclick = (e) => { const r = e.target.dataset?.range; if (r) { prefs.range = +r; save(); showHistory(); } };
$('flip').onclick = () => {
  if (!stage) return;
  if (stage.facingBack() && prefs.view === 'inside') { prefs.view = 'heat'; save(); showView(); } // binnenin heeft geen voorkant
  stage.flip(); flipLabel();
};
for (const group of document.querySelectorAll('[role=radiogroup]')) {
  group.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    const all = [...group.children], n = all[(all.indexOf(document.activeElement) + d + all.length) % all.length];
    e.preventDefault(); n.focus(); n.click();
  });
}
if (!source.live) {
  $('demo').hidden = false;
  const draw = () => $('scenes').replaceChildren(...SCENES.map((s) => { const b = el('button', { textContent: s.name, onclick: () => { source.scene = s.id; draw(); update(); } }); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', s.id === source.scene); return b; }));
  source.scene = 'game'; draw();
}

/* ---------- Meten ---------- */
let timer = 0, beats = 0;
function update() {
  const s = source.sample();
  parts = readParts(s);
  if (parts && stage) stage.setHeat(parts);
  show(); showFacts(s); showHow(s);
  if (stage) placeLabels();
}
function run() {
  clearInterval(timer);
  if (document.hidden) return; // niets doen als niemand kijkt
  update(); showHistory();
  timer = setInterval(() => { update(); if (++beats % 20 === 0) showHistory(); }, 3000);
}
document.addEventListener('visibilitychange', run);
new ResizeObserver(() => showHistory()).observe($('chart'));

showPhone();
// Begin met de echte buitenkant en til daarna het achterglas eraf
const first = prefs.view;
if (stage && !calm && first === 'inside') { stage.labelRoom = innerWidth >= 900 ? 120 : 76; stage.resize(); stage.setView('outside', true); for (const b of $('views').children) b.setAttribute('aria-checked', b.dataset.view === first); setTimeout(() => { built = true; showView(); }, 850); } else { built = true; showView(true); }
run();
document.fonts?.ready.then(() => { for (const k in widths) delete widths[k]; showPhone(); showView(); if (stage) placeLabels(); });
addEventListener('resize', () => { showView(); });
