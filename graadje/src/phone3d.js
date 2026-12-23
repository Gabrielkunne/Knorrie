/*
 * Bouwt één telefoon uit de gegevens in phones.js. De achterkant wijst naar +z.
 *  exterior  achterglas, eilanden, logo: tilt eraf om binnenin te kijken
 *  shell     frame, scherm, lenzen: blijft altijd staan
 *  internals batterij, printplaat, enz.
 */
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { siApple, siGoogle, siSamsung, siOneplus, siXiaomi, siFairphone } from 'simple-icons';
import { outline, sweep, slab, ring, disc, arc, canvasTexture } from './shapes.js';

const ICONS = { apple: siApple, google: siGoogle, samsung: siSamsung, oneplus: siOneplus, xiaomi: siXiaomi, fairphone: siFairphone };
const V = (x) => new THREE.Color(x);
const lum = (hex) => { const k = V(hex); return 0.3 * k.r + 0.59 * k.g + 0.11 * k.b; };

/* ---------- Waar zit wat ---------- */

/** Rechthoeken per onderdeel in mm: { x, y, w, h } met het midden, y naar beneden vanaf de bovenrand. */
export function layoutOf(ph) {
  const [W, H] = ph.size;
  const L = ph.lenses;
  const cam = {
    x0: Math.min(...L.map((l) => l.x - l.r)), x1: Math.max(...L.map((l) => l.x + l.r)),
    y0: Math.min(...L.map((l) => l.y - l.r)), y1: Math.max(...L.map((l) => l.y + l.r)),
  };
  const box = (x0, y0, x1, y1) => ({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 });
  const m = 4.2; // afstand tot de rand
  const o = { camera: box(cam.x0, cam.y0, cam.x1, cam.y1) };
  const sub = H - 25;
  o.speaker = box(W * 0.6, H - 20.5, W - m - 2, H - 7);
  o.port = box(W / 2 - 5.6, H - 11.6, W / 2 + 5.6, H - 3.2);
  o.motor = box(m + 2, H - 20.5, W * 0.36, H - 8);

  if (ph.layout === 'side') {
    const bx = W * 0.585;
    const top = Math.max(cam.y1 + 4, H * 0.3);
    o.boards = [box(bx, m + 1, W - m, H * 0.6), box(cam.x1 + 1, m + 1, bx + 2, Math.min(cam.y1, 26))];
    if (cam.x1 > bx - 2) o.boards = [box(bx, cam.y1 + 1.5, W - m, H * 0.62), box(cam.x1 + 1.5, m + 1, W - m, cam.y1 + 3)];
    const y = Math.max(H * 0.34, cam.y1 + 10);
    const cx = (bx + W - m) / 2;
    o.soc = { x: cx, y, w: 14, h: 14 };
    o.memory = { x: cx, y: y + 17.5, w: 13, h: 12 };
    o.modem = { x: cx, y: Math.min(y + 32, H * 0.6 - 6), w: 10, h: 9 };
    o.battery = box(m + 0.5, top, bx - 1.6, sub - 1);
    o.battery2 = box(bx - 4, H * 0.645, W - m - 0.5, sub - 1);
  } else if (ph.layout === 'bar') {
    const y0 = cam.y1 + 2.5, y1 = y0 + 24;
    o.boards = [box(m, y0, W - m, y1), box(W * 0.3, m, W - m, Math.max(cam.y0 - 2, m + 5))];
    o.soc = { x: W * 0.62, y: y0 + 12, w: 15, h: 15 };
    o.memory = { x: W * 0.37, y: y0 + 11.4, w: 13, h: 13 };
    o.modem = { x: W * 0.86, y: y0 + 11, w: 10, h: 11 };
    o.battery = box(m + 2, y1 + 2, W - m - 2, sub - 1);
  } else {
    const x0 = cam.x1 + 1.6, room = W - m - x0;
    const y1 = Math.max(H * 0.335, cam.y1 + 1.5);
    o.boards = [box(x0, m + 1, W - m, y1)];
    if (room > 34) {
      o.soc = { x: x0 + room * 0.58, y: y1 - 10.4, w: 15, h: 15 };
      o.memory = { x: x0 + room * 0.58, y: y1 - 26.8, w: 14, h: 12 };
      o.modem = { x: W - m - 7.4, y: m + 7.6, w: 11, h: 9 };
    } else {
      // Smalle printplaat naast een groot camera-eiland: alles onder elkaar
      const cx = x0 + room / 2;
      o.boards.push(box(m, y1 - 0.5, W - m, y1 + 13));
      o.modem = { x: cx, y: m + 8, w: Math.min(11, room - 4), h: 8 };
      o.memory = { x: cx, y: m + 21, w: Math.min(13, room - 3), h: 12 };
      o.soc = { x: cx, y: m + 37, w: Math.min(15, room - 2), h: 15 };
    }
    o.battery = box(m + 2, (room > 34 ? y1 : y1 + 13) + 2, W - m - 2, sub - 1);
  }
  o.subboard = box(m, sub + 0.5, W - m, H - m);
  o.display = { x: W / 2, y: H * 0.5, w: W - 5, h: H - 6 };
  return o;
}

/* ---------- Warmte in de materialen ---------- */

/** Mengt het warmtebeeld door een materiaal heen, op basis van de plek in de telefoon. */
export function heatable(mat, shared, amount = 1) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shared);
    sh.uniforms.uAmount = { value: amount };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform mat4 uToPhone; uniform vec2 uSize; varying vec2 vHeat;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 hp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          hp = instanceMatrix * hp;
        #endif
        vHeat = (uToPhone * modelMatrix * hp).xy / uSize + 0.5;`);
    if (mat.isMeshBasicMaterial) {
      // Het scherm geeft zelf licht, dus daar mengen we de kleur direct
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D uHeat; uniform float uOutside; varying vec2 vHeat;')
        .replace('#include <map_fragment>', `#include <map_fragment>
          vec3 heat = texture2D(uHeat, clamp(vHeat, 0.01, 0.99)).rgb;
          diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.62 + 0.4 * dot(diffuseColor.rgb, vec3(0.33))), uOutside * 0.86);`);
      return;
    }
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uHeat; uniform float uInside; uniform float uOutside; uniform float uAmount; varying vec2 vHeat;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float hk = ${mat.userData.outside ? 'uOutside' : 'uInside'} * uAmount;
        vec3 heat = texture2D(uHeat, clamp(vHeat, 0.01, 0.99)).rgb;
        float shade = dot(diffuseColor.rgb, vec3(0.33));
        ${mat.userData.outside ? `
        diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.62 + 0.5 * shade), hk * 0.9);
        metalnessFactor *= 1.0 - hk * 0.9;
        roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.4), hk);
        totalEmissiveRadiance = mix(totalEmissiveRadiance, heat * 0.34, hk);` : `
        // Binnenin gloeit de warmte door de onderdelen; donker blijft donker, opdruk blijft leesbaar
        float lit = smoothstep(0.0, 0.5, shade);
        diffuseColor.rgb = mix(diffuseColor.rgb, heat * (0.2 + 1.1 * lit), hk * (0.5 + 0.35 * lit));
        metalnessFactor *= 1.0 - hk * 0.55;
        totalEmissiveRadiance += heat * (0.1 + 0.36 * lit) * hk;`}`);
  };
  mat.customProgramCacheKey = () => `heat-${mat.type}-${mat.userData.outside ? 'o' : 'i'}`;
  return mat;
}

/* ---------- Texturen die elk toestel deelt ---------- */

let sharedTex;
function textures() {
  if (sharedTex) return sharedTex;
  const lensTex = canvasTexture(256, 256, (g, s) => {
    const c = s / 2;
    const circle = (r, fill) => { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.fillStyle = fill; g.fill(); };
    circle(1, '#050608');
    circle(0.86, '#0d0f13'); circle(0.82, '#060709');
    for (let r = 0.8; r > 0.56; r -= 0.035) { g.beginPath(); g.arc(c, c, r * c, 0, 7); g.lineWidth = 0.8; g.strokeStyle = 'rgba(120,130,145,.22)'; g.stroke(); }
    circle(0.55, '#101318');
    const glass = g.createRadialGradient(c * 0.86, c * 0.8, 2, c, c, c * 0.52);
    glass.addColorStop(0, '#31558f'); glass.addColorStop(0.35, '#1b2b5c'); glass.addColorStop(0.7, '#251741'); glass.addColorStop(1, '#07070c');
    circle(0.5, glass);
    circle(0.2, '#020203');
    const spot = (x, y, r, col) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, 'transparent'); g.fillStyle = q; g.fillRect(0, 0, s, s); };
    spot(c * 0.78, c * 0.72, 17, 'rgba(190,225,255,.95)');
    spot(c * 1.26, c * 1.3, 24, 'rgba(90,220,190,.42)');
    spot(c * 1.1, c * 0.72, 30, 'rgba(180,90,255,.32)');
  });
  const pcb = canvasTexture(512, 512, (g, s) => {
    g.fillStyle = '#123a37'; g.fillRect(0, 0, s, s);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    g.lineWidth = 2; g.lineCap = 'round';
    for (let i = 0; i < 150; i++) {
      let x = Math.round(rnd() * 32) * 16, y = Math.round(rnd() * 32) * 16;
      g.strokeStyle = rnd() > 0.5 ? 'rgba(66,140,124,.55)' : 'rgba(8,30,28,.6)';
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 4; k++) { const L = 16 + rnd() * 60, d = Math.floor(rnd() * 8) * Math.PI / 4; x += Math.cos(d) * L; y += Math.sin(d) * L; g.lineTo(x, y); }
      g.stroke();
      g.fillStyle = 'rgba(214,176,98,.85)'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill();
    }
  });
  pcb.wrapS = pcb.wrapT = THREE.RepeatWrapping;
  // Zacht verloop van licht over het achterglas
  const sheen = canvasTexture(64, 128, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, w, h);
    q.addColorStop(0, '#ffffff'); q.addColorStop(0.42, '#f1f1f1'); q.addColorStop(0.62, '#dcdcdc'); q.addColorStop(1, '#c4c4c4');
    g.fillStyle = q; g.fillRect(0, 0, w, h);
  });
  const chip = (title, sub) => canvasTexture(256, 256, (g, s) => {
    g.fillStyle = '#17191d'; g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 3; g.strokeRect(14, 14, s - 28, s - 28);
    g.fillStyle = 'rgba(255,255,255,.72)'; g.textAlign = 'center';
    g.font = '600 50px "Geist Variable", sans-serif'; g.fillText(title, s / 2, s / 2 + 8);
    g.font = '500 24px "Geist Variable", sans-serif'; g.fillStyle = 'rgba(255,255,255,.42)'; g.fillText(sub, s / 2, s / 2 + 46);
    g.beginPath(); g.arc(38, 38, 8, 0, 7); g.fill();
  });
  const holes = canvasTexture(128, 64, (g, w, h) => {
    g.fillStyle = '#24262a'; g.fillRect(0, 0, w, h); g.fillStyle = '#08090a';
    for (let y = 6; y < h; y += 9) for (let x = 6 + ((y / 9) % 2 | 0) * 4; x < w; x += 9) { g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
  });
  const lamp = canvasTexture(64, 64, (g, s) => {
    const q = g.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
    q.addColorStop(0, '#fff6d8'); q.addColorStop(0.45, '#f7e3a4'); q.addColorStop(0.75, '#efeae0'); q.addColorStop(1, '#cfcac0');
    g.fillStyle = q; g.fillRect(0, 0, s, s);
    g.strokeStyle = 'rgba(160,140,90,.35)'; for (let r = 6; r < 32; r += 5) { g.beginPath(); g.arc(s / 2, s / 2, r, 0, 7); g.stroke(); }
  });
  return (sharedTex = { lensTex, pcb, sheen, soc: chip('SoC', 'processor'), ram: chip('RAM', 'opslag'), rf: chip('5G', 'modem'), holes, lamp });
}

function batteryTexture(w, h) {
  const k = 9;
  return canvasTexture(Math.round(w * k), Math.round(h * k), (g, W, H) => {
    g.fillStyle = '#1d1f23'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#26292e'; g.fillRect(0, 0, W, 5 * k);
    g.strokeStyle = 'rgba(255,255,255,.13)'; g.lineWidth = 2; g.strokeRect(12, 5 * k + 10, W - 24, H - 5 * k - 22);
    g.save(); g.translate(W / 2, H / 2);
    if (W < H * 0.62) g.rotate(-Math.PI / 2);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,255,255,.8)';
    g.font = `600 ${Math.min(W, H) * 0.155}px "Geist Variable", sans-serif`; g.fillText('Li-ion', 0, 0);
    g.restore();
  });
}

function screenTexture(ph, color) {
  const [W, H] = ph.size;
  const k = 9;
  return canvasTexture(Math.round((W - 3) * k), Math.round((H - 3) * k), (g, w, h) => {
    const tint = new THREE.Color(color.back), hsl = {}; tint.getHSL(hsl);
    const hue = hsl.s < 0.06 ? 0.55 : hsl.h, s = hsl.s < 0.06 ? 0.3 : Math.max(0.35, Math.min(0.7, hsl.s + 0.15));
    const col = (dh, sat, l) => `hsl(${((hue + dh + 1) % 1) * 360} ${sat * 100}% ${l * 100}%)`;
    const bg = g.createLinearGradient(0, 0, w * 0.4, h);
    bg.addColorStop(0, col(0.03, s, 0.2)); bg.addColorStop(1, col(-0.05, s, 0.42));
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    // Grote gelaagde bogen als achtergrond
    [[0.62, 0.52], [0.74, 0.62], [0.86, 0.73], [1, 0.84]].forEach(([y, l], i) => {
      const q = g.createLinearGradient(0, h * (y - 0.2), w, h * y);
      q.addColorStop(0, col(i * 0.022, s, l)); q.addColorStop(1, col(-0.05 + i * 0.02, s, l - 0.16));
      g.fillStyle = q; g.beginPath(); g.moveTo(0, h * (y - 0.05));
      g.bezierCurveTo(w * 0.3, h * (y - 0.24), w * 0.62, h * (y + 0.05), w, h * (y - 0.15));
      g.lineTo(w, h); g.lineTo(0, h); g.fill();
    });
    const now = new Date();
    g.fillStyle = 'rgba(255,255,255,.95)'; g.textAlign = 'center';
    g.font = `500 ${w * 0.052}px "Geist Variable", sans-serif`;
    g.fillText(now.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' }), w / 2, h * 0.135);
    g.font = `600 ${w * 0.25}px "Geist Variable", sans-serif`;
    g.fillText(now.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' }), w / 2, h * 0.235);
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.roundRect(w * 0.32, h - 24, w * 0.36, 9, 5); g.fill();
  });
}

/* ---------- Logo's ---------- */

const iconCache = {};
function logoMesh(logo, mat) {
  if (logo.text) {
    const tex = canvasTexture(512, 96, (g, w, h) => { g.fillStyle = '#fff'; g.font = '600 74px "Geist Variable", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(logo.text, w / 2, h / 2, w - 10); });
    const m = mat.clone(); m.alphaMap = null; m.map = tex; m.transparent = true; m.userData = { ...mat.userData, seeThrough: true }; m.onBeforeCompile = mat.onBeforeCompile; m.customProgramCacheKey = mat.customProgramCacheKey;
    return new THREE.Mesh(new THREE.PlaneGeometry(logo.w, (logo.w * 96) / 512), m);
  }
  if (!iconCache[logo.icon]) {
    const { path } = ICONS[logo.icon];
    const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${path}"/></svg>`);
    const geo = new THREE.ShapeGeometry(data.paths.flatMap((q) => SVGLoader.createShapes(q)), 16);
    geo.computeBoundingBox();
    const b = geo.boundingBox;
    geo.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0);
    const k = 1 / (b.max.x - b.min.x);
    geo.scale(k, -k, 1); // SVG telt naar beneden; spiegelen keert de vlakken om
    const ix = geo.index.array;
    for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]];
    geo.computeVertexNormals();
    iconCache[logo.icon] = geo;
  }
  const mesh = new THREE.Mesh(iconCache[logo.icon], mat);
  mesh.scale.set(logo.w, logo.w, 1);
  mesh.userData.keepGeo = true;
  return mesh;
}

/* ---------- De telefoon ---------- */

export function buildPhone(ph, color, shared) {
  const [W, H, T] = ph.size;
  const T2 = T / 2, B = T2; // B = vlak van de achterkant
  const tex = textures();
  const root = new THREE.Group(), shell = new THREE.Group(), exterior = new THREE.Group(), internals = new THREE.Group();
  root.add(shell, exterior, internals);
  const X = (x) => x - W / 2, Y = (y) => H / 2 - y;

  const outside = (params, amount = 1, physical = false) => {
    const m = new (physical ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)(params);
    m.userData.outside = true;
    return heatable(m, shared, amount);
  };
  const inside = (params, amount = 1) => heatable(new THREE.MeshStandardMaterial(params), shared, amount);
  const add = (group, geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); group.add(m); return m; };

  const dark = lum(color.back) < 0.12;
  const gloss = ph.finish === 'gloss';
  const M = {
    frame: outside({ color: color.frame, metalness: 0.92, roughness: ph.polish ? 0.13 : 0.34 }),
    back: outside({ color: color.back, map: tex.sheen, metalness: ph.unibody ? 0.75 : 0.05, roughness: gloss ? 0.24 : ph.unibody ? 0.42 : 0.46, clearcoat: gloss ? 1 : 0.25, clearcoatRoughness: gloss ? 0.04 : 0.45 }, 1, true),
    island: outside({ color: color.back, metalness: ph.unibody ? 0.75 : 0.05, roughness: gloss ? 0.24 : 0.42, clearcoat: gloss ? 1 : 0.25, clearcoatRoughness: 0.3 }, 1, true),
    islandGloss: outside({ color: color.back, metalness: 0.05, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.03 }, 1, true),
    glass: outside({ color: '#07080a', metalness: 0.1, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.02 }, 0.85, true),
    antenna: outside({ color: V(color.frame).multiplyScalar(dark ? 1.7 : 0.72), metalness: 0.1, roughness: 0.55 }),
    logo: outside({ color: dark ? V(color.back).lerp(V('#ffffff'), 0.42) : V(color.back).multiplyScalar(0.42), metalness: 0.65, roughness: 0.25 }, 0.8),
    black: outside({ color: '#0b0c0e', metalness: 0.2, roughness: 0.45 }, 0.7),
    lensRing: new THREE.MeshStandardMaterial({ color: color.frame, metalness: 1, roughness: 0.2 }),
    lensBlack: new THREE.MeshStandardMaterial({ color: '#4a4c52', metalness: 1, roughness: 0.22 }),
    lens: new THREE.MeshPhysicalMaterial({ map: tex.lensTex, roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.01 }),
    lamp: new THREE.MeshStandardMaterial({ map: tex.lamp, roughness: 0.4, emissive: '#fff1c8', emissiveIntensity: 0.12 }),
  };

  /* Frame */
  const pts = outline(W, H, ph.r, ph.n, 22);
  const e = Math.min(ph.edge, T2 - 0.6), lip = 0.35;
  shell.add(new THREE.Mesh(sweep(pts, [
    arc(e, -T2, 0, -T2 + e, 7).map((_, i, a) => { const t = (i / (a.length - 1)) * (Math.PI / 2); return [e * (1 - Math.sin(t)), -T2 + e * (1 - Math.cos(t))]; }),
    [[0, -T2 + e], [0, T2 - e]],
    arc(0, T2 - e, e, T2, 7),
    [[e, T2], [e + 0.5, T2 - lip]],
    [[e + 0.5, T2 - lip], [1.9, T2 - lip]],
    [[1.9, T2 - lip], [1.9, -T2 + 1.6]],
  ]), M.frame));

  // Antennelijnen: smalle stroken in het frame
  const lineAt = (x, y, vertical) => {
    const g = new THREE.BoxGeometry(vertical ? 1.1 : 0.12, vertical ? 0.12 : 1.1, T - e * 2 - 0.1);
    add(shell, g, M.antenna, x, y, 0);
  };
  for (const s of [-1, 1]) {
    lineAt(s * (W / 2 - 0.02), H / 2 - ph.r - 9, false); lineAt(s * (W / 2 - 0.02), -H / 2 + ph.r + 9, false);
    lineAt(s * (W / 2 - ph.r - 5), H / 2 - 0.02, true); lineAt(s * (W / 2 - ph.r - 5), -H / 2 + 0.02, true);
  }

  // Knoppen. In phones.js gezien vanaf de voorkant, dus hier gespiegeld.
  for (const b of ph.buttons) {
    const s = b.side === 'right' ? -1 : 1;
    const up = b.flush ? 0.12 : 0.55;
    const g = slab(Math.min(2.7, T - 2.6), b.len, 1.3, up + 0.3, { soft: 0.35, seg: 8 });
    g.rotateY((s * Math.PI) / 2);
    add(shell, g, M.frame, s * (W / 2 - 0.3), Y(b.y * H), 0);
    if (ph.keyIsland && b === ph.buttons[0]) {
      const k = slab(T - 2.2, 42, 2.6, 0.75, { soft: 0.7, seg: 8 }); k.rotateY((s * Math.PI) / 2);
      add(shell, k, M.frame, s * (W / 2 - 0.35), Y(H * 0.31), 0);
    }
  }

  // Onderkant: usb-c, luidspreker, microfoon, schroeven
  const bottom = (geo, mat, x) => { geo.rotateX(Math.PI / 2); add(shell, geo, mat, x, -H / 2 - 0.02, 0); };
  bottom(slab(9.2, 3.1, 1.55, 0.06), M.black, 0);
  bottom(slab(6.6, 0.8, 0.4, 0.1), M.frame, 0);
  for (let i = 0; i < 6; i++) bottom(slab(1.3, 1.3, 0.65, 0.05), M.black, -W * 0.17 - i * 2.4);
  for (let i = 0; i < (ph.brand === 'Apple' ? 4 : 1); i++) bottom(slab(1.3, 1.3, 0.65, 0.05), M.black, W * 0.17 + i * 2.4);

  /* Voorkant: glas, scherm, camera in het scherm */
  const front = new THREE.Group(); front.rotation.y = Math.PI; shell.add(front);
  const fi = e + 0.02;
  const fpts = outline(W, H, ph.r, ph.n, 22);
  front.add(new THREE.Mesh(sweep(fpts, [arc(fi, T2 - 0.25, fi + 0.55, T2 + 0.12, 5)], { cap: [fi + 0.55, T2 + 0.12] }), M.glass));
  const bz = Math.max(ph.bezel, fi + 0.6);
  const screenTex = screenTexture(ph, color);
  const screenMat = heatable(new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }), shared);
  const screen = new THREE.Mesh(sweep(fpts, [], { cap: [bz, T2 + 0.15], w: W - 3, h: H - 3 }), screenMat);
  front.add(screen);
  const hole = ph.hole, zf = T2 + 0.17;
  const pit = new THREE.MeshPhysicalMaterial({ color: '#020203', roughness: 0.15, clearcoat: 1 });
  if (hole.kind === 'island') add(front, slab(hole.w, hole.h, hole.h / 2, 0.03, { soft: 0.02, seg: 14 }), pit, 0, Y(bz + hole.y - 1.4), zf);
  else if (hole.kind === 'notch') {
    const top = fi + 0.6, end = bz + hole.h;
    add(front, slab(hole.w, end - top, 2.4, 0.03, { soft: 0.02 }), pit, 0, Y((top + end) / 2), zf);
  }
  else if (hole.kind === 'drop') { add(front, disc(hole.r + 0.7), pit, 0, Y(bz + 1.9), zf); add(front, slab(6.4, 2, 0.4, 0.02), pit, 0, Y(bz + 0.2), zf); }
  else add(front, disc(hole.r), pit, 0, Y(hole.y), zf);
  add(front, disc(hole.kind === 'island' ? 1.5 : 1.05), M.lens, hole.kind === 'island' ? 6.2 : 0, hole.kind === 'island' ? Y(bz + hole.y - 1.4) : Y(hole.kind === 'notch' ? bz + 2 : hole.kind === 'drop' ? bz + 1.9 : hole.y), zf + 0.05);
  add(front, slab(11, 0.5, 0.25, 0.03), M.black, 0, H / 2 - fi - 0.75, T2 + 0.12);

  /* Achterkant */
  const bi = e + 0.04;
  const backGeo = ph.unibody
    ? sweep(pts, [arc(bi - 0.05, B - 0.3, bi + 0.2, B, 5)], { cap: [bi + 0.2, B], w: W, h: H })
    : sweep(pts, [arc(bi, B - 0.3, bi + 0.6, B + 0.12, 6)], { cap: [bi + 0.6, B + 0.12], w: W, h: H });
  exterior.add(new THREE.Mesh(backGeo, M.back));
  if (color.window && ph.window) {
    const w = ph.window;
    const mat = outside({ color: color.window, metalness: 0.05, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 }, 1, true);
    add(exterior, slab(w.w, w.h, w.r, 0.16, { n: 2.6, soft: 0.14, seg: 16 }), mat, 0, Y(w.y * H), B - 0.02);
  }
  const face = B + (ph.unibody ? 0.16 : 0.12);

  for (const i of ph.islands) {
    const mat = i.mat === 'glass' ? M.glass : i.mat === 'frame' ? M.frame : i.gloss ? M.islandGloss : M.island;
    add(exterior, slab(i.w, i.h, i.r, i.up, { n: i.r * 2 >= Math.min(i.w, i.h) - 0.1 ? 2 : ph.n, soft: i.soft ?? Math.min(0.55, i.up * 0.6), seg: 22 }), mat, i.center ? 0 : X(i.x), Y(i.y), B + 0.06);
  }

  if (ph.glyph) {
    // Lichtstrips en zichtbare schroeven van Nothing
    const glow = outside({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.35, roughness: 0.5 });
    for (const [a, len] of [[0.35, 1.15], [2.45, 0.9], [4.35, 0.55]]) add(exterior, new THREE.RingGeometry(ph.glyph.r - 0.75, ph.glyph.r + 0.75, 40, 1, a, len), glow, X(ph.glyph.x), Y(ph.glyph.y), face + 0.03);
    const deco = outside({ color: V(color.back).multiplyScalar(dark ? 1.35 : 0.93), roughness: 0.4, metalness: 0.2 });
    add(exterior, slab(W * 0.4, H * 0.26, 3, 0.05, { seg: 6 }), deco, -W * 0.22, -H * 0.17, face);
    add(exterior, slab(W * 0.34, H * 0.4, 3, 0.05, { seg: 6 }), deco, W * 0.24, -H * 0.16, face);
    add(exterior, slab(W * 0.8, 9, 3, 0.05, { seg: 6 }), deco, 0, -H * 0.42, face);
    for (const [x, y] of [[-0.4, 0.12], [0.4, 0.12], [-0.4, -0.36], [0.4, -0.36]]) add(exterior, disc(1.1), M.frame, x * W, y * H, face + 0.06);
  }
  if (ph.screws) for (const x of [-1, 1]) add(exterior, disc(1.3), M.logo, x * (W / 2 - 6), -H / 2 + 6, face + 0.02);
  if (ph.logo) {
    const l = logoMesh(ph.logo, M.logo);
    l.position.set((ph.logo.x ? ph.logo.x - 0.5 : 0) * W, Y(ph.logo.y * H), face + (ph.glyph ? 0.12 : 0.03));
    exterior.add(l);
  }

  /* Lenzen horen bij de camera's zelf en blijven dus staan als het glas eraf gaat */
  const optics = new THREE.Group(); shell.add(optics);
  for (const l of ph.lenses) {
    const z = B + l.up + 0.05, rise = l.up > 1.4 ? 0.9 : 1.35, x = X(l.x), y = Y(l.y);
    add(optics, ring(l.r, l.r - (l.ring === 'black' ? 0.55 : 0.8), rise, 0.3), l.ring === 'black' ? M.lensBlack : M.lensRing, x, y, z);
    add(optics, disc(l.r - 0.5), M.lens, x, y, z + rise - 0.3);
    add(internals, slab(l.r * 2.05, l.r * 2.05, 1.6, 1, { soft: 0.3 }), inside({ color: '#2b2e34', metalness: 0.7, roughness: 0.4 }), x, y, -T2 + 2.4).scale.z = T - 2.6;
    add(internals, new THREE.CylinderGeometry(l.r * 0.96, l.r * 0.96, l.up + 0.6, 40).rotateX(Math.PI / 2), M.lensBlack, x, y, B - 0.3 + l.up / 2);
  }
  for (const d of ph.dots) {
    const z = B + (d.up || 0) + 0.2;
    const mat = d.kind === 'flash' ? M.lamp : d.kind === 'lidar' ? M.lens : M.black;
    add(exterior, disc(d.r), mat, X(d.x), Y(d.y), z);
    if (d.r > 1) add(exterior, ring(d.r + 0.22, d.r - 0.05, 0.12, 0.05), M.frame, X(d.x), Y(d.y), z - 0.05);
  }

  /* ---------- Binnenwerk ---------- */
  const lay = layoutOf(ph);
  const z0 = -T2 + 1.9;                // bodem van de bak
  const depth = B - 0.5 - z0;          // ruimte tot het achterglas
  const I = {
    tray: inside({ color: '#3b3f46', metalness: 0.75, roughness: 0.46 }),
    pcb: inside({ map: tex.pcb, metalness: 0.15, roughness: 0.55 }),
    can: inside({ color: '#b9bdc4', metalness: 0.9, roughness: 0.32 }),
    plastic: inside({ color: '#202226', roughness: 0.6 }),
    copper: inside({ color: '#d98d55', metalness: 0.95, roughness: 0.3 }, 0.55),
    gold: inside({ color: '#e2b765', metalness: 1, roughness: 0.3 }, 0.5),
    flex: inside({ color: '#c4722f', roughness: 0.45, metalness: 0.2 }, 0.8),
    smd: inside({ color: '#8a8175', metalness: 0.4, roughness: 0.5 }),
  };
  internals.add(new THREE.Mesh(sweep(pts, [], { cap: [1.8, z0] }), I.tray));

  const put = (r, t, mat, { z = z0, rad = 1, soft = 0.25, n = 2 } = {}) => add(internals, slab(r.w, r.h, rad, t, { soft, n }), mat, X(r.x), Y(r.y), z);

  // Printplaten met onderdeeltjes
  const pcbT = depth * 0.42, zp = z0 + pcbT;
  lay.boards.forEach((b) => {
    if (b.w < 3 || b.h < 3) return;
    const m = put(b, pcbT, I.pcb, { rad: 1.6 });
    const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * b.w) / 34, (uv.getY(i) * b.h) / 34);
  });
  const chips = [lay.soc, lay.memory, lay.modem];
  const hits = (x, y, pad) => chips.some((k) => Math.abs(x - k.x) < k.w / 2 + pad && Math.abs(y - k.y) < k.h / 2 + pad);
  const bits = []; let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const b of lay.boards) {
    const count = Math.min(160, Math.round((b.w * b.h) / 5));
    for (let i = 0; i < count; i++) {
      const x = b.x - b.w / 2 + 1.6 + Math.round(rnd() * (b.w - 3.2) / 1.5) * 1.5, y = b.y - b.h / 2 + 1.6 + Math.round(rnd() * (b.h - 3.2) / 1.5) * 1.5;
      if (!hits(x, y, 1.5)) bits.push([x, y, 0.5 + rnd() * 0.7, rnd() > 0.5]);
    }
  }
  const smd = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), I.smd, bits.length);
  const mt = new THREE.Matrix4(), tint = new THREE.Color();
  bits.forEach(([x, y, s, rot], i) => {
    mt.makeScale(rot ? s : s * 1.8, rot ? s * 1.8 : s, 0.5 + s * 0.4).setPosition(X(x), Y(y), zp + 0.25);
    smd.setMatrixAt(i, mt); smd.setColorAt(i, tint.set(['#b0a390', '#3a3c40', '#d8d2c6', '#6d5a45'][i % 4]));
  });
  internals.add(smd);

  // Chips op een metalen voet
  const chipT = Math.min(1.5, depth - pcbT - 0.3);
  const chip = (r, map) => {
    put({ ...r, w: r.w + 2.2, h: r.h + 2.2 }, chipT * 0.45, I.can, { z: zp, rad: 0.8 });
    put(r, chipT, inside({ map, roughness: 0.38, metalness: 0.25 }), { z: zp, rad: 0.7, soft: 0.15 });
  };
  chip(lay.soc, tex.soc); chip(lay.memory, tex.ram); chip(lay.modem, tex.rf);

  // Batterij, met spoel voor draadloos laden
  const batT = depth * 0.84;
  for (const b of [lay.battery, lay.battery2]) {
    if (!b) continue;
    const isMain = b === lay.battery;
    put(b, batT, inside({ map: isMain ? batteryTexture(b.w, b.h) : null, color: isMain ? '#ffffff' : '#1d1f23', roughness: 0.5, metalness: 0.15 }), { rad: 1.8, soft: 0.5 });
    if (isMain) put({ x: b.x, y: b.y - b.h / 2 + 2.6, w: b.w - 3, h: 3.6 }, 0.12, I.gold, { z: z0 + batT, rad: 0.5, soft: 0.05 });
  }
  // Bij een printplaat naast de batterij zit de spoel aan het achterglas en gaat dus mee omhoog
  if (ph.wireless && ph.layout !== 'side') {
    const cy = Y(lay.battery.y), zc = z0 + batT + 0.16;
    const rMax = Math.min(21.5, lay.battery.w / 2 - 6, lay.battery.h / 2 - 7);
    for (let r = rMax - 7.6; r <= rMax; r += 0.95) add(internals, new THREE.RingGeometry(r, r + 0.68, 72), I.copper, 0, cy, zc);
    if (ph.magsafe) {
      const mag = I.can; const R = rMax + 4.2;
      for (let i = 0; i < 18; i++) add(internals, new THREE.RingGeometry(R - 1.5, R + 1.3, 6, 1, (i / 18) * Math.PI * 2, 0.31), mag, 0, cy, zc);
    }
  }

  // Onderkant: hulpprintplaat, laadpoort, luidspreker, trilmotor
  { const m = put(lay.subboard, pcbT, I.pcb, { rad: ph.r - 3 }); const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * 0.6 + 0.3); }
  put(lay.port, depth * 0.72, I.can, { rad: 1.4, soft: 0.6 });
  put({ ...lay.port, y: lay.port.y - 5.6, w: 9, h: 1.8 }, depth * 0.6, I.gold, { rad: 0.3 });
  put(lay.speaker, depth * 0.8, I.plastic, { rad: 1.6, soft: 0.5 });
  add(internals, slab(lay.speaker.w - 5, lay.speaker.h - 6, 1, 0.12), inside({ map: tex.holes, roughness: 0.6 }), X(lay.speaker.x), Y(lay.speaker.y), z0 + depth * 0.8);
  put(lay.motor, depth * 0.78, I.can, { rad: 1.6, soft: 0.5 });

  // Lintkabels van boven naar beneden, met connectoren
  const cable = (x, y0, y1, w, z, mat) => { put({ x, y: (y0 + y1) / 2, w, h: y1 - y0 }, 0.14, mat, { z, rad: 0.4, soft: 0.05 }); for (const y of [y0 + 1, y1 - 1]) put({ x, y, w: w + 2.4, h: 2.8 }, 0.5, I.plastic, { z: z - 0.05, rad: 0.4, soft: 0.1 }); };
  const bat = lay.battery;
  if (ph.layout === 'side') cable(W * 0.61, H * 0.585, H - 21, 2.6, z0 + batT + 0.05, I.flex);
  else { cable(W * 0.14, bat.y - bat.h / 2 - 4, H - 21, 3, z0 + batT + 0.05, I.flex); cable(W * 0.86, bat.y - bat.h / 2 - 4, H - 21, 1.8, z0 + batT + 0.05, I.plastic); }

  // Schroeven
  for (const b of [...lay.boards, lay.subboard]) for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const x = b.x + sx * (b.w / 2 - 2), y = b.y + sy * (b.h / 2 - 2);
    if (!hits(x, y, 1.2)) add(internals, disc(0.95), I.can, X(x), Y(y), zp + 0.75);
  }

  /* Ankerpunten voor de labels en vlakken om op te tikken */
  const anchors = {}, targets = [];
  const tapMat = new THREE.MeshBasicMaterial({ visible: false });
  for (const id of ['battery', 'soc', 'memory', 'modem', 'camera', 'port', 'speaker']) {
    const r = lay[id];
    anchors[id] = { x: X(r.x), y: Y(r.y), z: B - 0.3, w: r.w, h: r.h };
    const t = add(internals, new THREE.PlaneGeometry(Math.max(r.w, 11), Math.max(r.h, 11)), tapMat, X(r.x), Y(r.y), id === 'battery' ? B : B + 0.6);
    t.userData.part = id; targets.push(t);
  }
  { // Wijs één lens aan in plaats van het gat ertussen
    const l = [...ph.lenses].sort((p, q) => p.x - q.x || q.y - p.y)[0];
    anchors.camera.tip = { x: X(l.x), y: Y(l.y), w: l.r * 2 };
  }
  anchors.display = { x: 0, y: H * 0.18, z: -T2 - 0.2, w: W - 4, h: H - 4 };
  screen.userData.part = 'display'; targets.push(screen);

  return {
    root, shell, exterior, internals, lay, anchors, targets, screen, size: { W, H, T },
    dispose() {
      const keep = new Set(Object.values(sharedTex));
      root.traverse((o) => {
        if (!o.isMesh) return;
        if (!o.userData.keepGeo) o.geometry.dispose();
        if (o.material.map && !keep.has(o.material.map)) o.material.map.dispose();
        o.material.dispose();
        if (o.isInstancedMesh) o.dispose();
      });
    },
  };
}
