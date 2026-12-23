/*
 * Alles over warmte: grenzen per onderdeel, kleuren, uitlezen van sensoren en
 * het schatten van onderdelen waar Android geen temperatuur van geeft.
 */

/** warm = begint op te vallen, hot = te heet voor dit onderdeel (°C) */
export const PARTS = [
  { id: 'battery', name: 'Batterij', cool: 18, warm: 38, hot: 44,
    what: 'Slijt het snelst van warmte. Onder de 38° blijft hij het langst goed.' },
  { id: 'soc', name: 'Processor', cool: 22, warm: 58, hot: 75,
    what: 'Rekent alles uit en maakt de meeste warmte. Bij te veel hitte gaat hij vanzelf langzamer werken.' },
  { id: 'memory', name: 'Geheugen', cool: 22, warm: 52, hot: 68,
    what: 'Zit tegen de processor aan en warmt daardoor mee op.' },
  { id: 'modem', name: 'Modem', cool: 22, warm: 50, hot: 65,
    what: 'Regelt 4G, 5G en wifi. Wordt warm bij slecht bereik of als je een hotspot deelt.' },
  { id: 'camera', name: 'Camera’s', cool: 20, warm: 44, hot: 55,
    what: 'Worden warm bij lang filmen, vooral in 4K.' },
  { id: 'display', name: 'Scherm', cool: 20, warm: 40, hot: 47,
    what: 'Geeft warmte af als de helderheid hoog staat. Dit is de kant die je voelt.' },
  { id: 'port', name: 'Laadpoort', cool: 20, warm: 42, hot: 52,
    what: 'Warmt op tijdens snelladen. Haal de kabel los als hij echt heet wordt.' },
  { id: 'speaker', name: 'Luidspreker', cool: 20, warm: 42, hot: 52,
    what: 'Blijft meestal koel en volgt de temperatuur van de behuizing.' },
];
export const partById = (id) => PARTS.find((x) => x.id === id);

/* ---------- Van graden naar niveau en kleur ---------- */

export const STATES = [
  { id: 'cool', name: 'Koel' },
  { id: 'fine', name: 'Prettig' },
  { id: 'warm', name: 'Warm' },
  { id: 'hot', name: 'Te heet' },
];

const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));

/**
 * 0..1, gerekend vanuit wat voor dít onderdeel normaal is. Een processor van
 * 50° is prima, een batterij van 50° niet; die krijgen dus niet dezelfde kleur.
 * 0,2 = koel, 0,6 = begint warm te worden, 0,85 = te heet.
 */
export function levelOf(part, temp) {
  const { cool, warm, hot } = part;
  if (temp <= cool) return clamp(lerp(0.2, 0, (cool - temp) / 15));
  if (temp <= warm) return lerp(0.2, 0.6, (temp - cool) / (warm - cool));
  if (temp <= hot) return lerp(0.6, 0.85, (temp - warm) / (hot - warm));
  return clamp(lerp(0.85, 1, (temp - hot) / 12));
}

export function stateOf(level) {
  if (level < 0.2) return STATES[0];
  if (level < 0.6) return STATES[1];
  if (level < 0.85) return STATES[2];
  return STATES[3];
}

const RAMP = [
  [0, 0x2b, 0x56, 0xf5], [0.2, 0x1f, 0x9b, 0xf2], [0.38, 0x18, 0xc4, 0xc0], [0.5, 0x6f, 0xd6, 0x9c],
  [0.6, 0xff, 0xc2, 0x3d], [0.72, 0xff, 0x86, 0x22], [0.85, 0xf7, 0x38, 0x24], [1, 0xc9, 0x0f, 0x3a],
];
export function rampRgb(level) {
  const l = clamp(level);
  let i = 1;
  while (i < RAMP.length - 1 && l > RAMP[i][0]) i++;
  const a = RAMP[i - 1], b = RAMP[i];
  const t = clamp((l - a[0]) / (b[0] - a[0]));
  return [1, 2, 3].map((k) => Math.round(lerp(a[k], b[k], t)));
}
export const rampCss = (level) => `rgb(${rampRgb(level).join(' ')})`;

/* ---------- Sensoren uitlezen ---------- */

/** Fabrikanten gebruiken graden, tienden en duizendsten door elkaar. */
export function toCelsius(raw) {
  let v = Number(raw);
  if (!Number.isFinite(v)) return null;
  if (Math.abs(v) >= 1000) v /= 1000;
  else if (Math.abs(v) >= 200) v /= 10;
  return v > 5 && v < 130 ? v : null; // 0 en -273 betekenen 'sensor staat uit'
}

// Nummering uit android.os.Temperature
const HAL_TYPE = { 0: 'soc', 1: 'soc', 2: 'battery', 4: 'port', 5: 'modem', 9: 'soc', 10: 'soc', 11: 'display', 12: 'modem', 13: 'soc', 14: 'modem', 15: 'camera', 17: 'speaker' };

/** Uitvoer van `dumpsys thermalservice`. Verkiest de actuele waarden boven de cache. */
export function parseDumpsys(text) {
  const out = {};
  if (!text) return out;
  const live = text.indexOf('Current temperatures from HAL');
  const read = (chunk) => {
    const found = {};
    for (const m of chunk.matchAll(/\bTemperature\{mValue=(-?[\d.]+),\s*mType=(\d+)/g)) {
      const part = HAL_TYPE[m[2]];
      const temp = toCelsius(m[1]);
      if (part && temp !== null) found[part] = Math.max(found[part] ?? -Infinity, temp);
    }
    return found;
  };
  Object.assign(out, read(live >= 0 ? text.slice(0, live) : text));
  if (live >= 0) Object.assign(out, read(text.slice(live)));
  return out;
}

const ZONES = [
  [/batt|^bms/i, 'battery'],
  [/usb|conn[-_]?therm|charg|chg/i, 'port'],
  [/cam[-_]|camera|flash/i, 'camera'],
  [/modem|mdm|[-_]?pa[-_]?therm|rf[-_]?pa|wifi|wlan|^mtktspa|^mtktswmt/i, 'modem'],
  [/cpu|gpu|soc|^tsens|^big|^little|^mid$|^g3d|apc|npu|tpu/i, 'soc'],
  [/disp|lcd|panel/i, 'display'],
  [/ddr|dram|ufs|nand/i, 'memory'],
  [/spk|speaker/i, 'speaker'],
];

/** Bestanden in /sys/class/thermal; op veel nieuwe toestellen afgeschermd. */
export function parseZones(zones) {
  const out = {};
  for (const { type, temp } of zones || []) {
    const part = ZONES.find(([re]) => re.test(type))?.[1];
    const t = toCelsius(temp);
    if (part && t !== null) out[part] = Math.max(out[part] ?? -Infinity, t);
  }
  return out;
}

/** Hoe hard werkt de processor? 0..1, uit de kloksnelheden. */
export function loadOf(cores) {
  const use = (cores || []).filter((k) => k.max > k.min && k.cur > 0);
  if (!use.length) return null;
  return use.reduce((sum, k) => sum + clamp((k.cur - k.min) / (k.max - k.min)), 0) / use.length;
}

/* ---------- Alles samenvoegen ---------- */

/**
 * Maakt van één meting een temperatuur per onderdeel.
 * measured: true = van een sensor, false = berekend uit batterij en drukte.
 */
export function readParts(sample) {
  const battery = sample?.battery || {};
  const measured = { ...parseZones(sample?.zones), ...parseDumpsys(sample?.thermal) };
  // De officiële waarde wint altijd en mag, anders dan een losse sensor, ook rond het vriespunt liggen
  if (Number.isFinite(battery.temp) && battery.temp > -40 && battery.temp < 110) measured.battery = battery.temp;
  if (measured.battery === undefined) return null;

  const tb = measured.battery;
  const load = sample.load ?? loadOf(sample.cores) ?? 0.25;
  // Headroom: 1,0 = Android gaat ingrijpen omdat de telefoon te warm wordt
  const stress = Number.isFinite(sample.headroom) ? clamp((sample.headroom - 0.6) / 0.4, 0, 1.5) : 0;
  const amps = battery.charging ? clamp(Math.abs(battery.current || 1500) / 1000, 0.3, 6) : 0;
  const light = clamp(sample.brightness ?? 0.4);

  const soc = measured.soc ?? tb + 3 + 14 * load + 9 * stress;
  const above = Math.max(0, soc - tb);
  const guess = {
    battery: tb,
    soc,
    memory: tb + above * 0.68,
    modem: tb + 1.2 + above * 0.34,
    camera: tb - 0.6 + above * 0.2,
    display: tb - 2.2 + light * 3.6 + above * 0.08,
    port: tb - 1.4 + (battery.wireless ? 0.6 : amps * 1.5),
    speaker: tb - 1.8,
  };

  return PARTS.map((part) => {
    const isMeasured = measured[part.id] !== undefined;
    const temp = isMeasured ? measured[part.id] : guess[part.id];
    const level = levelOf(part, temp);
    return { ...part, temp, measured: isMeasured, level, state: stateOf(level) };
  });
}

/** Het onderdeel dat het verst boven zijn eigen normaal zit. */
export const hottest = (parts) => parts.reduce((a, b) => (b.level > a.level ? b : a));

const nf = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
/** Schattingen krijgen geen cijfer achter de komma: die precisie is er niet. */
export const fmt = (temp, measured = true) => (measured ? nf.format(temp) : String(Math.round(temp)));
