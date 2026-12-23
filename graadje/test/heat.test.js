import test from 'node:test';
import assert from 'node:assert/strict';
import { readParts, parseDumpsys, parseZones, toCelsius, levelOf, stateOf, partById, loadOf, fmt } from '../src/heat.js';
import { PHONES, detectPhone, phoneById, DEFAULT_ID } from '../src/phones.js';

const get = (parts, id) => parts.find((x) => x.id === id);

test('eenheden van sensoren worden herkend', () => {
  assert.equal(toCelsius(31), 31);
  assert.equal(toCelsius(314), 31.4);
  assert.equal(toCelsius(31400), 31.4);
  assert.equal(toCelsius(0), null);
  assert.equal(toCelsius(-273000), null);
  assert.equal(toCelsius('x'), null);
});

test('zonder batterijtemperatuur geen metingen', () => {
  assert.equal(readParts({ battery: {} }), null);
  assert.equal(readParts(null), null);
  assert.equal(readParts({ battery: { temp: null } }), null);
  assert.equal(readParts({ battery: { temp: -3 } })[0].temp, -3);
});

test('alleen batterij bekend: rest is geschat en processor is warmer', () => {
  const parts = readParts({ battery: { temp: 31 }, load: 0.5 });
  assert.equal(get(parts, 'battery').measured, true);
  assert.equal(get(parts, 'battery').temp, 31);
  assert.equal(parts.filter((x) => x.measured).length, 1);
  assert.ok(get(parts, 'soc').temp > 31);
});

test('meer drukte, meer headroom en laden geven meer warmte', () => {
  const at = (x) => readParts({ battery: { temp: 30 }, load: 0.2, ...x });
  assert.ok(get(at({ load: 0.9 }), 'soc').temp > get(at({}), 'soc').temp);
  assert.ok(get(at({ headroom: 1 }), 'soc').temp > get(at({ headroom: 0.4 }), 'soc').temp);
  assert.ok(get(at({ battery: { temp: 30, charging: true, current: 3000 } }), 'port').temp > get(at({}), 'port').temp);
  assert.ok(Number.isFinite(get(at({ headroom: null }), 'soc').temp));
});

const DUMP = `IsStatusOverride: false
ThermalEventListeners:
	callbacks: 2
Thermal Status: 0
Cached temperatures:
	Temperature{mValue=99.0, mType=0, mName=CPU0, mStatus=0}
	Temperature{mValue=33.1, mType=3, mName=SKIN, mStatus=0}
HAL Ready: true
HAL connection:
	ThermalHAL AIDL 2 connected: yes
Current temperatures from HAL:
	Temperature{mValue=47.2, mType=0, mName=CPU0, mStatus=0}
	Temperature{mValue=51.3, mType=0, mName=CPU7, mStatus=0}
	Temperature{mValue=44.0, mType=1, mName=GPU0, mStatus=0}
	Temperature{mValue=30.9, mType=2, mName=battery, mStatus=0}
	Temperature{mValue=32.5, mType=4, mName=usb, mStatus=0}
	Temperature{mValue=36.0, mType=5, mName=pa, mStatus=0}
Current cooling devices from HAL:
	CoolingDevice{mValue=0, mType=2, mName=cpu}
Temperature static thresholds from HAL:
	TemperatureThreshold{type=0, name=CPU0, hotThrottlingThresholds=[NaN, NaN]}
`;
test('dumpsys: actuele waarden winnen van de cache, heetste kern telt', () => {
  const m = parseDumpsys(DUMP);
  assert.deepEqual(m, { soc: 51.3, battery: 30.9, port: 32.5, modem: 36 });
  const parts = readParts({ battery: { temp: 31.2 }, thermal: DUMP });
  assert.equal(get(parts, 'battery').temp, 31.2);
  assert.equal(get(parts, 'soc').measured, true);
  assert.equal(get(parts, 'memory').measured, false);
  assert.deepEqual(parseDumpsys('Permission Denial: can\'t dump thermalservice'), {});
});

test('zones op naam', () => {
  assert.deepEqual(
    parseZones([{ type: 'cpu-0-0-usr', temp: '45200' }, { type: 'battery', temp: '305' }, { type: 'usb-therm', temp: '33000' }, { type: 'xyz', temp: '90000' }, { type: 'gpuss-0', temp: '-273000' }]),
    { soc: 45.2, battery: 30.5, port: 33 },
  );
});

test('niveau loopt altijd op en grenzen kloppen', () => {
  const b = partById('battery');
  for (let t = 0; t < 70; t++) assert.ok(levelOf(b, t + 1) >= levelOf(b, t));
  assert.equal(stateOf(levelOf(b, 30)).id, 'fine');
  assert.equal(stateOf(levelOf(b, 40)).id, 'warm');
  assert.equal(stateOf(levelOf(b, 46)).id, 'hot');
  assert.equal(stateOf(levelOf(partById('soc'), 50)).id, 'fine');
});

test('drukte uit kloksnelheden', () => {
  assert.equal(loadOf([]), null);
  assert.equal(loadOf([{ cur: 500, min: 500, max: 1500 }, { cur: 1500, min: 500, max: 1500 }]), 0.5);
});

test('schattingen tonen geen schijnprecisie', () => {
  assert.equal(fmt(36.44), '36,4');
  assert.equal(fmt(36.44, false), '36');
});

test('toestellen herkennen', () => {
  const id = (d) => detectPhone(d)?.phone.id;
  assert.equal(id({ model: 'SM-S938B' }), 's25-ultra');
  assert.equal(id({ model: 'SM-S931U1' }), 's25');
  assert.equal(id({ model: 'Pixel 10' }), 'pixel-10');
  assert.equal(id({ model: 'Pixel 10 Pro' }), 'pixel-10-pro');
  assert.equal(id({ model: 'Pixel 10 Pro XL' }), 'pixel-10-pro-xl');
  assert.equal(id({ model: 'XX-123', marketName: 'Samsung Galaxy S26' }), 's26');
  assert.equal(detectPhone({ model: 'SM-A366B' }).name, 'Galaxy A36');
  assert.equal(detectPhone({ model: 'SM-A366B' }).exact, false);
  assert.equal(detectPhone({ model: 'moto g54' }), null);
  assert.equal(detectPhone({ model: 'Pixel 10 Pro Fold' }), null);
  assert.equal(detectPhone(null), null);
});

test('alle toestellen zijn compleet en camera’s vallen binnen de behuizing', () => {
  assert.equal(new Set(PHONES.map((x) => x.id)).size, PHONES.length);
  assert.equal(phoneById('bestaat-niet').id, DEFAULT_ID);
  for (const ph of PHONES) {
    const [w, h, t] = ph.size;
    assert.ok(w > 60 && w < 85 && h > 135 && h < 175 && t > 5 && t < 11, ph.id);
    assert.ok(ph.colors.length && ph.lenses.length, ph.id);
    for (const l of ph.lenses) assert.ok(l.x - l.r > 1 && l.x + l.r < w - 1 && l.y - l.r > 1, `${ph.id} lens`);
    for (const i of ph.islands) if (!i.center) assert.ok(i.x - i.w / 2 > 0 && i.x + i.w / 2 < w, `${ph.id} eiland`);
    for (const [k, a] of ph.lenses.entries()) for (const b of ph.lenses.slice(k + 1)) assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= a.r + b.r, `${ph.id} lenzen overlappen`);
  }
});
