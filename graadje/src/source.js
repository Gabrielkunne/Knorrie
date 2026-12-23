/*
 * Waar komen de metingen vandaan? In de Android-app van de telefoon zelf (via
 * window.GraadjeNative), in een browser van herkenbare voorbeeldsituaties.
 */
const parse = (text, fallback) => { try { return JSON.parse(text) ?? fallback; } catch { return fallback; } };

export function nativeSource(bridge) {
  return {
    live: true,
    device: () => parse(bridge.device(), {}),
    sample: () => parse(bridge.sample(), null),
    /** [[seconden, graden], ...] */
    history: () => parse(bridge.history(), []),
    copy: (text) => { bridge.copy(text); return Promise.resolve(); },
  };
}

export const SCENES = [
  { id: 'rest', name: 'In rust', battery: { temp: 28.6, level: 78, charging: false }, load: 0.12, brightness: 0.35, headroom: 0.42, thermalStatus: 0 },
  { id: 'game', name: 'Gamen', battery: { temp: 39.4, level: 54, charging: false }, load: 0.94, brightness: 0.9, headroom: 0.96, thermalStatus: 1 },
  { id: 'charge', name: 'Snelladen', battery: { temp: 37.2, level: 41, charging: true, current: 5200, volt: 4.2 }, load: 0.22, brightness: 0.3, headroom: 0.66, thermalStatus: 0 },
  { id: 'sun', name: 'In de zon', battery: { temp: 45.3, level: 66, charging: false }, load: 0.6, brightness: 1, headroom: 1.12, thermalStatus: 3 },
];

export function demoSource() {
  let scene = SCENES[0];
  const hist = [];
  const now = Date.now() / 1000;
  // Een gewone week: 's nachts koel aan de lader, overdag pieken
  for (let t = now - 7 * 86400; t <= now; t += t > now - 3600 ? 60 : 900) {
    const d = new Date(t * 1000), h = d.getHours() + d.getMinutes() / 60, day = d.getDate();
    const bump = (at, width, size) => size * Math.exp(-((h - at) ** 2) / width);
    const noise = Math.sin(t / 1700) * 0.5 + Math.sin(t / 610 + day) * 0.35;
    hist.push([Math.round(t), 26.4 + bump(8.3, 0.7, 4.5) + bump(13, 2.5, 3) + bump(20.4, 2.2, 7 + (day % 3) * 2.4) + bump(23.4, 0.5, 5) + noise]);
  }
  return {
    live: false,
    device: () => ({}),
    set scene(id) { scene = SCENES.find((x) => x.id === id) || scene; },
    get scene() { return scene.id; },
    sample() {
      const t = Date.now() / 1000;
      return { ...scene, battery: { ...scene.battery, temp: scene.battery.temp + Math.sin(t / 7) * 0.15 }, load: Math.min(1, Math.max(0.03, scene.load + Math.sin(t / 3) * 0.05)) };
    },
    history: () => hist,
    copy: (text) => navigator.clipboard.writeText(text),
  };
}
