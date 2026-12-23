// Alleen voor tools/thumbs.mjs: bestuurt het podium vanuit Playwright.
import { Stage } from '../src/stage.js';
import { PHONES, phoneById } from '../src/phones.js';
import { readParts } from '../src/heat.js';
const st = new Stage(document.querySelector('canvas'), { reducedMotion: true });
window.lab = {
  ids: PHONES.map((x) => x.id),
  shot(id, { view = 'outside', color = 0, yaw = -0.34, pitch = 0.1, sample = { battery: { temp: 36 }, load: 0.7 } } = {}) {
    const ph = phoneById(id);
    st.setPhone(ph, ph.colors[color]); st.setHeat(readParts(sample)); st.setView(view, true);
    Object.assign(st.now, { yaw, pitch }); Object.assign(st.to, { yaw, pitch });
    return st.snapshot();
  },
};
