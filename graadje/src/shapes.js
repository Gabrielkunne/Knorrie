/*
 * Bouwstenen voor de telefoon: vloeiende afgeronde rechthoeken die langs een
 * profiel worden getrokken. Zo krijgt elk frame echte, glanzende randen.
 */
import * as THREE from 'three';

/** Omtrek met de klok tegen. n = 2 geeft een cirkelhoek, hoger een vloeiendere. */
export function outline(w, h, r, n = 2, seg = 18) {
  const R = Math.min(r * (1 + (n - 2) * 0.32), w / 2, h / 2);
  const pts = [];
  const corners = [[w / 2 - R, h / 2 - R, 0], [-w / 2 + R, h / 2 - R, 1], [-w / 2 + R, -h / 2 + R, 2], [w / 2 - R, -h / 2 + R, 3]];
  const pw = (v, e) => Math.sign(v) * Math.abs(v) ** e;
  for (const [cx, cy, q] of corners) {
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * (Math.PI / 2);
      let x = Math.cos(a), y = Math.sin(a);
      let nx = pw(x, 2 - 2 / n), ny = pw(y, 2 - 2 / n);
      x = pw(x, 2 / n); y = pw(y, 2 / n);
      for (let k = 0; k < q; k++) { [x, y] = [-y, x]; [nx, ny] = [-ny, nx]; }
      const l = Math.hypot(nx, ny) || 1;
      pts.push({ x: cx + R * x, y: cy + R * y, nx: nx / l, ny: ny / l });
    }
  }
  return pts;
}

/** Kwartboog als profiel: van (d0,z0) naar (d1,z1), bol naar buiten. */
export function arc(d0, z0, d1, z1, steps = 6) {
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    // begint verticaal (zijkant), eindigt horizontaal (bovenkant)
    out.push([d0 + (d1 - d0) * (1 - Math.cos(a)), z0 + (z1 - z0) * Math.sin(a)]);
  }
  return out;
}

/**
 * Trekt profielstroken langs een omtrek. Een strook is een lijst [inzet, z];
 * binnen een strook is de schaduw vloeiend, tussen stroken zit een scherpe rand.
 * cap sluit de bovenkant met een vlak op [inzet, z].
 */
export function sweep(pts, strips, { cap, floor, w = 1, h = 1, from = 0, to = 1 } = {}) {
  const pos = [], nor = [], uv = [], idx = [];
  const N = pts.length;
  const open = from !== 0 || to !== 1;
  const a = Math.floor(from * N), b = Math.floor(to * N);
  const ring = open ? Array.from({ length: b - a + 1 }, (_, i) => pts[(a + i) % N]) : [...pts, pts[0]];
  const put = (p, d, z, nd, nz) => {
    const x = p.x - p.nx * d, y = p.y - p.ny * d;
    pos.push(x, y, z); nor.push(p.nx * nd, p.ny * nd, nz); uv.push(x / w + 0.5, y / h + 0.5);
  };
  for (const strip of strips) {
    const start = pos.length / 3;
    strip.forEach(([d, z], i) => {
      const A = strip[Math.max(0, i - 1)], B = strip[Math.min(strip.length - 1, i + 1)];
      const td = B[0] - A[0], tz = B[1] - A[1], l = Math.hypot(td, tz) || 1;
      // raaklijn (td,tz) -> buitennormaal; d telt naar binnen, dus het teken draait mee
      for (const p of ring) put(p, d, z, tz / l, td / l);
    });
    const M = ring.length;
    for (let i = 0; i < strip.length - 1; i++) for (let j = 0; j < M - 1; j++) {
      const k = start + i * M + j;
      idx.push(k, k + 1, k + M, k + 1, k + M + 1, k + M);
    }
  }
  const disc = (d, z, up) => {
    const c0 = pos.length / 3;
    pos.push(0, 0, z); nor.push(0, 0, up); uv.push(0.5, 0.5);
    for (const p of ring) { put(p, d, z, 0, up); }
    for (let j = 1; j < ring.length; j++) up > 0 ? idx.push(c0, c0 + j, c0 + j + 1) : idx.push(c0, c0 + j + 1, c0 + j);
  };
  if (cap) disc(cap[0], cap[1], 1);
  if (floor) disc(floor[0], floor[1], -1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/** Blokje met afgeronde hoeken en zachte bovenrand, van z=0 tot z=t. */
export function slab(w, h, r, t, { n = 2, soft = 0.3, seg = 8 } = {}) {
  const s = Math.min(soft, t);
  const pts = outline(w, h, Math.max(r, 0.01), n, seg);
  return sweep(pts, [[[0, 0], [0, t - s]], arc(0, t - s, s, t, 5)], { cap: [s, t], w, h });
}

/** Platte ring (voor lensranden), z van 0 tot t. */
export function ring(rOut, rIn, t, soft = 0.25) {
  const pts = outline(rOut * 2, rOut * 2, rOut, 2, 16);
  const d = rOut - rIn, s = Math.min(soft, d / 2);
  return sweep(pts, [[[0, 0], [0, t - s]], arc(0, t - s, s, t, 5), [[s, t], [d - s * 0.5, t]], [[d - s * 0.5, t], [d, t - s * 0.5], [d, 0]]]);
}

export const disc = (r, z = 0) => new THREE.CircleGeometry(r, 48).translate(0, 0, z);

export function canvasTexture(w, h, draw, { srgb = true } = {}) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
