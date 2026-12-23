/*
 * Het podium: camera, licht, draaien en de drie weergaven.
 * Er wordt alleen getekend als er iets verandert. Een app over warmte mag de
 * telefoon niet zelf opwarmen.
 */
import * as THREE from 'three';
import { buildPhone } from './phone3d.js';
import { outline, sweep } from './shapes.js';
import { rampRgb, clamp } from './heat.js';

const HOME = { yaw: -0.34, pitch: 0.1 };
const GX = 48, GY = 96;

export class Stage {
  constructor(canvas, { onFrame, onPick, reducedMotion = false } = {}) {
    this.canvas = canvas;
    this.onFrame = onFrame; this.onPick = onPick; this.calm = reducedMotion;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.02;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(20, 1, 50, 2000);
    this.scene.environment = this.studio();
    const key = new THREE.DirectionalLight('#fffaf2', 1.5); key.position.set(-120, 160, 260);
    const rim = new THREE.DirectionalLight('#e4efff', 0.7); rim.position.set(180, 40, 120);
    this.scene.add(key, rim);
    this.pivot = new THREE.Group(); this.scene.add(this.pivot);

    const data = new Uint8Array(GX * GY * 4).fill(255);
    this.heatTex = new THREE.DataTexture(data, GX, GY, THREE.RGBAFormat);
    this.heatTex.colorSpace = THREE.SRGBColorSpace;
    this.heatTex.magFilter = this.heatTex.minFilter = THREE.LinearFilter;
    this.shared = {
      uHeat: { value: this.heatTex }, uInside: { value: 1 }, uOutside: { value: 0 },
      uToPhone: { value: new THREE.Matrix4() }, uSize: { value: new THREE.Vector2(72, 150) },
    };

    this.now = { yaw: HOME.yaw, pitch: HOME.pitch, open: 0, heat: 0, zoom: 1 };
    this.to = { ...this.now };
    this.levels = {}; this.shown = {};
    this.selected = null;
    this.marker = null;
    this.controls();
    new ResizeObserver(() => this.resize()).observe(canvas.parentElement);
    this.resize();
  }

  /** Fotostudio met lichtbakken, voor strakke reflecties in glas en metaal. */
  studio() {
    const s = new THREE.Scene();
    const box = (w, h, x, y, z, i, col = '#ffffff') => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color('#8b9298').multiplyScalar(0.62), side: THREE.BackSide })));
    box(12, 34, -26, 6, 12, 5.5); box(5, 36, 27, 0, 8, 6.5); box(34, 12, 0, 30, 8, 4.5);
    box(12, 26, 26, 6, -20, 4); box(12, 26, -24, 0, -24, 4); box(40, 10, 0, -30, 4, 0.9, '#cfd6dc');
    box(3, 26, -9, 8, 34, 2.4);
    const pm = new THREE.PMREMGenerator(this.renderer);
    const t = pm.fromScene(s, 0.012).texture; pm.dispose();
    return t;
  }

  setPhone(ph, color, { keepPose = true } = {}) {
    if (this.phone) { this.pivot.remove(this.phone.root); this.phone.dispose(); this.marker = null; }
    this.phone = buildPhone(ph, color, this.shared);
    this.pivot.add(this.phone.root);
    const { W, H } = this.phone.size;
    this.shared.uSize.value.set(W, H);
    if (!keepPose) Object.assign(this.now, HOME), Object.assign(this.to, HOME);
    this.fade = []; const seen = new Set();
    this.phone.exterior.traverse((o) => { if (o.isMesh && !seen.has(o.material)) { seen.add(o.material); this.fade.push(o); } });
    // Materialen die ook in het frame zitten krijgen een eigen kopie om te vervagen
    const used = new Set(); this.phone.shell.traverse((o) => o.isMesh && used.add(o.material));
    const swap = new Map();
    this.phone.exterior.traverse((o) => {
      if (!o.isMesh || !used.has(o.material)) return;
      if (!swap.has(o.material)) {
        const src = o.material, m = src.clone();
        m.onBeforeCompile = src.onBeforeCompile; m.customProgramCacheKey = src.customProgramCacheKey;
        swap.set(src, m);
      }
      o.material = swap.get(o.material);
    });
    this.fadeMats = new Set(); this.phone.exterior.traverse((o) => o.isMesh && this.fadeMats.add(o.material));
    this.resize(); this.paintHeat(); this.mark();
  }

  /** 'outside' | 'inside' | 'heat' */
  setView(view, instant = false) {
    this.view = view;
    this.to.open = view === 'inside' ? 1 : 0;
    this.to.heat = view === 'heat' ? 1 : 0;
    if (view === 'inside' && !this.facingBack()) this.face('back');
    if (instant || this.calm) Object.assign(this.now, { open: this.to.open, heat: this.to.heat });
    this.kick();
  }

  facingBack() { return Math.cos(this.to.yaw) > 0; }
  face(side) {
    const turn = Math.round(this.to.yaw / (Math.PI * 2)) * Math.PI * 2;
    this.to.yaw = turn + (side === 'front' ? Math.PI + 0.34 : HOME.yaw);
    this.to.pitch = HOME.pitch;
    if (this.calm) Object.assign(this.now, { yaw: this.to.yaw, pitch: this.to.pitch });
    this.kick();
  }
  flip() { this.face(this.facingBack() ? 'front' : 'back'); return this.facingBack(); }

  setHeat(parts) {
    for (const p of parts) this.levels[p.id] = p.level;
    if (this.calm || !Object.keys(this.shown).length) { Object.assign(this.shown, this.levels); this.paintHeat(); }
    this.kick();
  }

  /** Verdeelt de warmte van de onderdelen vloeiend over de hele telefoon. */
  paintHeat() {
    if (!this.phone || !Object.keys(this.shown).length) return;
    const { W, H } = this.phone.size, lay = this.phone.lay, d = this.heatTex.image.data;
    const src = [];
    const push = (r, level, reach, weight = 1) => r && level !== undefined && src.push([r.x, r.y, r.w / 2, r.h / 2, level, 2 * reach * reach, weight]);
    const s = this.shown;
    push(lay.battery, s.battery, 9); push(lay.battery2, s.battery, 6);
    push(lay.soc, s.soc, 7.5, 1.7); push(lay.memory, s.memory, 6, 1.2); push(lay.modem, s.modem, 6, 1.1);
    push(lay.camera, s.camera, 6); push(lay.port, s.port, 3.4, 1.1); push(lay.speaker, s.speaker, 5); push(lay.motor, s.speaker, 5);
    const rest = Math.max(0, (s.battery ?? 0.3) - 0.09);
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
      const x = ((i + 0.5) / GX) * W, y = (1 - (j + 0.5) / GY) * H; // rij 0 = onderkant
      let sum = rest * 0.09, tot = 0.09;
      for (const [cx, cy, hw, hh, level, f, weight] of src) {
        const dx = Math.max(0, Math.abs(x - cx) - hw), dy = Math.max(0, Math.abs(y - cy) - hh);
        const w = Math.exp(-(dx * dx + dy * dy) / f) * weight;
        sum += level * w; tot += w;
      }
      const c = rampRgb(sum / tot), k = (j * GX + i) * 4;
      d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2];
    }
    this.heatTex.needsUpdate = true;
  }

  select(id) { this.selected = id; this.mark(); this.kick(); }

  /** Witte rand om het gekozen onderdeel. */
  mark() {
    if (!this.phone) return;
    if (this.marker) { this.marker.removeFromParent(); this.marker.geometry.dispose(); this.marker.material.dispose(); this.marker = null; }
    const a = this.phone.anchors[this.selected];
    if (!a || this.selected === 'display') return;
    const o = outline(a.w + 3.4, a.h + 3.4, 2.6, 2, 8);
    const g = sweep(o, [[[0, 0], [0.75, 0]]]);
    this.marker = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide, transparent: true, depthTest: false, toneMapped: false }));
    this.marker.position.set(a.x, a.y, a.z + 1.2); this.marker.renderOrder = 10;
    this.phone.root.add(this.marker);
  }

  controls() {
    const el = this.canvas; let last = null, moved = 0;
    el.addEventListener('pointerdown', (e) => { last = [e.clientX, e.clientY]; moved = 0; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => {
      if (!last) return;
      const dx = e.clientX - last[0], dy = e.clientY - last[1]; last = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy);
      this.to.yaw += dx * 0.0095;
      this.to.pitch = clamp(this.to.pitch + dy * 0.005, -0.6, 0.6);
      this.kick();
    });
    const up = (e) => { if (last && moved < 7 && e.type === 'pointerup') this.pick(e); last = null; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', (e) => {
      const k = { ArrowLeft: [-0.25, 0], ArrowRight: [0.25, 0], ArrowUp: [0, -0.12], ArrowDown: [0, 0.12] }[e.key];
      if (!k) return;
      e.preventDefault(); this.to.yaw += k[0]; this.to.pitch = clamp(this.to.pitch + k[1], -0.6, 0.6); this.kick();
    });
  }

  pick(e) {
    if (!this.phone || this.view === 'outside') return;
    const r = this.canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.camera);
    const back = Math.cos(this.now.yaw) > 0;
    const hit = ray.intersectObjects(this.phone.targets.filter((t) => (t.userData.part === 'display') !== back), false)[0];
    this.onPick?.(hit ? hit.object.userData.part : null);
  }

  resize() {
    const box = this.canvas.parentElement; const w = box.clientWidth, h = box.clientHeight;
    if (!w || !h) return;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    const { W, H } = this.phone?.size || { W: 74, H: 158 };
    const half = Math.tan((this.camera.fov * Math.PI) / 360);
    const room = this.labelRoom ?? 0; // ruimte links en rechts voor de labels, in pixels
    const wide = Math.max(0.3, (w - room * 2) / w);
    this.dist = Math.max((H * 1.09) / 2 / half, (W * 1.12) / 2 / half / this.camera.aspect / wide) + 8;
    this.camera.position.set(0, 0, this.dist); this.camera.updateProjectionMatrix();
    this.kick(true);
  }

  kick(now = false) {
    if (now) { this.draw(); }
    if (this.raf) return;
    let t0 = performance.now();
    const step = (t) => {
      const dt = Math.min(0.05, (t - t0) / 1000); t0 = t;
      const busy = this.tick(dt); this.draw();
      this.raf = busy ? requestAnimationFrame(step) : 0;
    };
    this.raf = requestAnimationFrame(step);
  }

  tick(dt) {
    let busy = false;
    const ease = (k, speed) => {
      const d = this.to[k] - this.now[k];
      if (Math.abs(d) < 0.0006) { this.now[k] = this.to[k]; return; }
      this.now[k] += d * (1 - Math.exp(-dt * speed)); busy = true;
    };
    ease('yaw', 9); ease('pitch', 9); ease('open', 4.2); ease('heat', 5);
    let repaint = false;
    for (const id in this.levels) {
      const d = this.levels[id] - (this.shown[id] ?? 0);
      if (Math.abs(d) < 0.003) continue;
      this.shown[id] += d * (1 - Math.exp(-dt * 3)); repaint = busy = true;
    }
    if (repaint) this.paintHeat();
    return busy;
  }

  draw() {
    const p = this.phone; if (!p) return;
    const { yaw, pitch, open, heat } = this.now;
    this.pivot.rotation.set(pitch, yaw, 0);
    // Het achterglas komt los, tilt op en verdwijnt
    p.exterior.position.z = open * open * 46;
    const alpha = clamp(1 - open * 1.25);
    p.exterior.visible = alpha > 0.01;
    for (const m of this.fadeMats) {
      const clear = alpha < 0.995 || !!m.userData.seeThrough;
      if (m.transparent !== clear) { m.transparent = clear; m.needsUpdate = true; }
      m.opacity = alpha; m.depthWrite = !clear || alpha > 0.5;
    }
    p.internals.visible = open > 0.002;
    this.shared.uInside.value = clamp(open * 1.6 - 0.6);
    this.shared.uOutside.value = Math.max(heat, 0);
    if (this.marker) { this.marker.visible = Math.max(open, heat) > 0.6 && Math.cos(yaw) > 0.15; }
    this.scene.updateMatrixWorld(true);
    this.shared.uToPhone.value.copy(p.root.matrixWorld).invert();
    this.renderer.render(this.scene, this.camera);
    this.onFrame?.();
  }

  /** Schermpositie van een onderdeel, voor de labels. */
  where(id, side = 0) {
    const part = this.phone?.anchors[id]; if (!part) return null;
    const a = { ...part, ...part.tip };
    // Wijs de rand van het onderdeel aan, zodat de stip de opdruk niet bedekt
    const v = new THREE.Vector3(a.x + side * Math.max(0, a.w / 2 - 0.6), a.y, a.z);
    if (id === 'display') { const back = Math.cos(this.now.yaw) > 0; v.set(back ? this.phone.size.W / 2 - 1 : -side * (this.phone.size.W / 2 - 3), -this.phone.size.H * 0.04, -this.phone.size.T / 2); }
    v.applyMatrix4(this.phone.root.matrixWorld).project(this.camera);
    const box = this.canvas.parentElement;
    return { x: (v.x * 0.5 + 0.5) * box.clientWidth, y: (0.5 - v.y * 0.5) * box.clientHeight };
  }
  get backness() { return Math.cos(this.now.yaw); }

  /** Foto voor de modelkiezer. */
  snapshot(type = 'image/webp', q = 0.9) { this.draw(); return this.canvas.toDataURL(type, q); }
}
