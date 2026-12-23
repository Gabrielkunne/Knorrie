/* Lijngrafiek van de batterijtemperatuur, met aanwijzer. */
const nf = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const clock = (s) => new Date(s * 1000).toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
const day = (s) => new Date(s * 1000).toLocaleDateString('nl-NL', { weekday: 'short' });

/** Neemt het gemiddelde per tijdvak, zodat een week net zo vlot tekent als een uur. */
export function bucket(rows, from, to, count) {
  const size = (to - from) / count, out = [];
  for (const [t, v] of rows) {
    if (t < from || t > to || !Number.isFinite(v)) continue;
    const i = Math.min(count - 1, Math.floor((t - from) / size));
    const last = out[out.length - 1];
    if (last && last.i === i) { last.sum += v; last.n++; last.t += (t - last.t) / last.n; } else out.push({ i, t, sum: v, n: 1 });
  }
  return out.map((b) => ({ t: b.t, v: b.sum / b.n }));
}

export function summary(rows, from) {
  const use = rows.filter(([t, v]) => t >= from && Number.isFinite(v));
  if (!use.length) return null;
  // Gewogen naar tijd: tijdens gebruik wordt vaker gemeten dan op de achtergrond
  let sum = 0, time = 0;
  use.forEach(([t, v], i) => { const w = Math.min(1800, Math.max(1, (use[i + 1]?.[0] ?? t + 60) - t)); sum += v * w; time += w; });
  const vs = use.map((r) => r[1]);
  return { min: Math.min(...vs), max: Math.max(...vs), avg: sum / time, count: use.length };
}

export function drawChart(box, rows, hours, limits) {
  const to = Date.now() / 1000, from = to - hours * 3600;
  const pts = bucket(rows, from, to, hours === 1 ? 60 : hours === 24 ? 96 : 168);
  if (pts.length < 2) {
    box.innerHTML = '<p class="empty">Nog te weinig metingen voor deze periode. Graadje meet elk kwartier, ook als de app dicht is.</p>';
    return;
  }
  const w = box.clientWidth, h = box.clientHeight, L = 34, R = 8, T = 14, B = 26;
  let lo = Math.floor((Math.min(...pts.map((p) => p.v)) - 1.5) / 5) * 5, hi = Math.ceil((Math.max(...pts.map((p) => p.v)) + 1.5) / 5) * 5;
  if (hi - lo < 10) hi = lo + 10;
  const x = (t) => L + ((t - from) / (to - from)) * (w - L - R), y = (v) => T + (1 - (v - lo) / (hi - lo)) * (h - T - B);

  // Een gat in de metingen (telefoon uit) blijft een gat in de lijn
  const gap = Math.max((hours * 3600) / 24, 2700);
  let d = '';
  pts.forEach((p, i) => { d += `${i && p.t - pts[i - 1].t < gap ? 'L' : 'M'}${x(p.t).toFixed(1)} ${y(p.v).toFixed(1)}`; });

  let grid = '';
  for (let v = lo; v <= hi; v += hi - lo > 20 ? 10 : 5) grid += `<line class="grid" x1="${L}" x2="${w - R}" y1="${y(v)}" y2="${y(v)}"/><text x="0" y="${y(v) + 4.5}">${v}°</text>`;
  for (const [v, name] of limits) if (v > lo && v < hi) grid += `<line class="limit" x1="${L}" x2="${w - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${w - R}" y="${y(v) - 5}" text-anchor="end">${name}</text>`;

  const ticks = [];
  if (hours === 168) { const m = new Date(from * 1000); m.setHours(12, 0, 0, 0); for (; m / 1000 < to; m.setDate(m.getDate() + 1)) if (m / 1000 > from) ticks.push([m / 1000, day(m / 1000)]); }
  else { const step = hours === 1 ? 900 : 21600; const m = new Date(from * 1000); m.setMinutes(0, 0, 0); if (hours === 24) m.setHours(0); for (let t = m / 1000; t < to; t += step) if (t > from) ticks.push([t, clock(t)]); }
  const axis = ticks.filter(([t]) => x(t) > L + 16 && x(t) < w - R - 14).map(([t, s]) => `<text x="${x(t)}" y="${h - 4}" text-anchor="middle">${s}</text>`).join('');

  const end = pts[pts.length - 1];
  box.innerHTML = `<svg role="img" aria-label="Batterijtemperatuur, nu ${nf.format(end.v)} graden">${grid}${axis}<path class="data" d="${d}"/><circle class="dot" r="5" cx="${x(end.t)}" cy="${y(end.v)}"/><g class="hover" visibility="hidden"><line class="cross" y1="${T}" y2="${h - B}"/><circle class="dot" r="5"/></g></svg><div class="tip" hidden></div>`;
  const tip = box.querySelector('.tip'), hov = box.querySelector('.hover'), [line, dot] = hov.children;
  const move = (e) => {
    const px = e.clientX - box.getBoundingClientRect().left;
    const p = pts.reduce((a, b) => (Math.abs(x(b.t) - px) < Math.abs(x(a.t) - px) ? b : a));
    line.setAttribute('x1', x(p.t)); line.setAttribute('x2', x(p.t)); dot.setAttribute('cx', x(p.t)); dot.setAttribute('cy', y(p.v));
    hov.setAttribute('visibility', 'visible'); tip.hidden = false;
    tip.textContent = `${nf.format(p.v)}° om ${hours === 168 ? `${day(p.t)} ` : ''}${clock(p.t)}`;
    tip.style.transform = `translateX(${Math.min(w - tip.offsetWidth, Math.max(0, x(p.t) - tip.offsetWidth / 2))}px)`;
  };
  box.onpointermove = box.onpointerdown = move;
  box.onpointerleave = () => { hov.setAttribute('visibility', 'hidden'); tip.hidden = true; };
}

export function tableRows(rows, hours) {
  const to = Date.now() / 1000, size = hours === 1 ? 600 : hours === 24 ? 7200 : 86400;
  const groups = new Map();
  for (const [t, v] of rows) {
    if (t < to - hours * 3600 || !Number.isFinite(v)) continue;
    const d = new Date(t * 1000);
    if (hours === 168) d.setHours(0, 0, 0, 0); else if (hours === 24) d.setHours(d.getHours() - (d.getHours() % 2), 0, 0, 0); else d.setMinutes(d.getMinutes() - (d.getMinutes() % 10), 0, 0);
    const k = d / 1000; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(v);
  }
  return [...groups].reverse().map(([t, v]) => [hours === 168 ? new Date(t * 1000).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'short' }) : `${clock(t)} tot ${clock(t + size)}`, Math.min(...v), v.reduce((a, b) => a + b) / v.length, Math.max(...v)]);
}
