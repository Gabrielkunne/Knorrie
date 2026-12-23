/*
 * Alle toestellen. Maten in millimeters, gezien vanaf de ACHTERKANT:
 * x telt vanaf de linkerrand, y vanaf de bovenrand.
 *
 *  size    breedte, hoogte, dikte
 *  r       hoekstraal van de behuizing
 *  n       vorm van de hoek (2 = cirkel, hoger = vloeiender, zoals bij Apple)
 *  edge    afronding van het frame
 *  islands verhoogde camera-eilanden   { x, y, w, h, r, up, mat }
 *  lenses  [x, y, straal, hoogte van het vlak eronder]
 *  buttons knoppen, gezien vanaf de VOORKANT (zoals je de telefoon vasthoudt)
 *  codes   Build.MODEL begint met een van deze codes
 */

const lens = (x, y, r, up = 0, ring = 'metal') => ({ x, y, r, up, ring });
const dot = (x, y, r, kind = 'flash', up = 0) => ({ x, y, r, kind, up });
const c = (name, back, frame, extra = {}) => ({ name, back, frame, ...extra });

const base = {
  n: 2.3, edge: 0.7, bezel: 1.6, finish: 'matte', layout: 'left', wireless: true,
  hole: { kind: 'punch', r: 1.8, y: 4.6 }, islands: [], lenses: [], dots: [],
  buttons: [{ side: 'right', y: 0.255, len: 20 }, { side: 'right', y: 0.375, len: 11 }],
};

const samsungLogo = { icon: 'samsung', w: 19, y: 0.86 };

/* ---------- Samsung ---------- */
const sTrio = (up, r = 6.4) => [lens(12.6, 13.4, r, up), lens(12.6, 29.2, r, up), lens(12.6, 45, r, up)];
const sUltra = (up) => [
  lens(13.6, 14.6, 7.3, up), lens(13.6, 33, 7.3, up), lens(13.6, 51.4, 7.3, up),
  lens(30.6, 42.4, 4.3, 0),
];
const sUltraDots = [dot(30.6, 17.5, 1.7, 'sensor'), dot(30.6, 27, 2.3)];

const s25 = {
  ...base, brand: 'Samsung', size: [70.5, 146.9, 7.2], r: 9.6, logo: samsungLogo,
  lenses: sTrio(0), dots: [dot(26, 21.3, 2.3)],
};
const s26 = {
  ...s25, size: [71.7, 149.6, 7.2], r: 10.4,
  islands: [{ x: 12.9, y: 29.4, w: 18, h: 50.4, r: 9, up: 1.1, mat: 'body' }],
  lenses: [lens(12.9, 13.4, 6.4, 1.1), lens(12.9, 29.4, 6.4, 1.1), lens(12.9, 45.4, 6.4, 1.1)],
  dots: [dot(27, 21.3, 2.3)],
};
const s25u = {
  ...base, brand: 'Samsung', size: [77.6, 162.8, 8.2], r: 8.4, logo: samsungLogo, bezel: 1.4,
  lenses: sUltra(0), dots: sUltraDots,
};
const a5 = {
  ...base, brand: 'Samsung', logo: samsungLogo, wireless: false, bezel: 2.2, r: 10, finish: 'gloss',
  keyIsland: true,
};

/* ---------- Google ---------- */
const pixelLogo = { icon: 'google', w: 10.5, y: 0.5 };
const pixelButtons = [{ side: 'right', y: 0.3, len: 10 }, { side: 'right', y: 0.425, len: 20 }];
const pixelBar = (w, cams, dots) => ({
  layout: 'bar',
  islands: [
    { x: 0, y: 27, w, h: 25, r: 12.5, up: 2.2, mat: 'frame', center: true },
    { x: 0, y: 27, w: w - 3.4, h: 21.6, r: 10.8, up: 2.6, mat: 'glass', center: true },
  ],
  lenses: cams.map(([x, r]) => lens(x, 27, r, 2.6, 'black')),
  dots: dots.map(([x, y, r, k]) => dot(x, y, r, k, 2.6)),
});
const pixelPro = {
  ...base, brand: 'Google', size: [72, 152.8, 8.6], r: 11.6, logo: pixelLogo, buttons: pixelButtons, polish: true,
  bezel: 1.4, ...pixelBar(63, [[15.6, 6.6], [30.6, 6.6], [44, 5]], [[55, 23, 2.2, 'flash'], [55, 31, 2, 'sensor']]),
};
const pixelStd = {
  ...pixelPro, polish: false, finish: 'gloss', bezel: 1.7,
  ...pixelBar(63, [[15.6, 6.6], [30.6, 6.2], [43.6, 4.6]], [[54.6, 27, 2.3, 'flash']]),
};
const pixel9 = {
  ...pixelStd, size: [72, 152.8, 8.5],
  ...pixelBar(63, [[17, 6.6], [36, 6.6]], [[53, 27, 2.3, 'flash']]),
};
const pixel8 = {
  ...base, brand: 'Google', size: [70.8, 150.5, 8.9], r: 12.6, edge: 1.9, logo: pixelLogo, buttons: pixelButtons,
  finish: 'gloss', layout: 'bar', bezel: 2,
  islands: [
    { x: 0, y: 27, w: 70.4, h: 24, r: 2.4, up: 1.8, mat: 'frame', center: true },
    { x: 24.5, y: 27, w: 36, h: 17.6, r: 8.8, up: 2.1, mat: 'glass' },
  ],
  lenses: [lens(15.6, 27, 6, 2.1, 'black'), lens(33.4, 27, 6, 2.1, 'black')],
  dots: [dot(52, 27, 2.6, 'flash', 1.8)],
};
const pixelA = {
  ...base, brand: 'Google', size: [73.3, 154.7, 8.9], r: 11.8, logo: pixelLogo, buttons: pixelButtons, bezel: 2.4,
  layout: 'bar',
  islands: [{ x: 22.5, y: 18.6, w: 34, h: 15.4, r: 7.7, up: 0.5, mat: 'glass' }],
  lenses: [lens(14.2, 18.6, 5.6, 0.5, 'black'), lens(30.6, 18.6, 5.2, 0.5, 'black')],
  dots: [dot(46, 18.6, 2.3)],
};

/* ---------- Apple ---------- */
const appleLogo = { icon: 'apple', w: 12.6, y: 0.5 };
const appleButtons = [
  { side: 'left', y: 0.31, len: 9 }, { side: 'left', y: 0.4, len: 9 }, { side: 'left', y: 0.225, len: 5.4 },
  { side: 'right', y: 0.34, len: 17 }, { side: 'right', y: 0.585, len: 15, flush: true },
];
const apple = {
  ...base, brand: 'Apple', n: 2.7, edge: 1.1, logo: appleLogo, buttons: appleButtons, finish: 'matte',
  hole: { kind: 'island', w: 19.6, h: 5.6, y: 6.2 }, bezel: 1.5, layout: 'side', magsafe: true,
};
const appleSquare = (s) => ({
  islands: [{ x: 21.4 * s, y: 21.4 * s, w: 38.6 * s, h: 38.6 * s, r: 10.6 * s, up: 1.6, mat: 'body', gloss: true }],
  lenses: [lens(12.6 * s, 12.6 * s, 7.8 * s, 1.6), lens(12.6 * s, 30.4 * s, 7.8 * s, 1.6), lens(30.8 * s, 21.5 * s, 7.8 * s, 1.6)],
  dots: [dot(31 * s, 8.6 * s, 2.6 * s, 'flash', 1.6), dot(31 * s, 34.6 * s, 2.6 * s, 'lidar', 1.6), dot(21.6 * s, 21.5 * s, 0.6, 'mic', 1.6)],
});
const ip17p = {
  ...apple, size: [71.9, 150, 8.75], r: 13.4, edge: 1.9, layout: 'left', unibody: true, bezel: 1.3,
  logo: { ...appleLogo, y: 0.615 },
  window: { x: 0, y: 0.625, w: 59, h: 97, r: 10, center: true },
  islands: [{ x: 0, y: 22.4, w: 69.6, h: 41, r: 12.6, up: 3, mat: 'body', center: true, soft: 1.9 }],
  lenses: [lens(13.8, 13, 8, 3), lens(13.8, 31.6, 8, 3), lens(31.8, 22.3, 8, 3)],
  dots: [dot(60, 12.4, 2.7, 'flash', 3), dot(60, 32.4, 2.7, 'lidar', 3), dot(60, 22.4, 0.7, 'mic', 3)],
};
const ip16 = {
  ...apple, size: [71.6, 147.6, 7.8], r: 12.6,
  islands: [{ x: 13.4, y: 22.6, w: 18.4, h: 37.6, r: 9.2, up: 1.5, mat: 'body', gloss: true }],
  lenses: [lens(13.4, 13.4, 7.4, 1.5), lens(13.4, 31.8, 7.4, 1.5)],
  dots: [dot(28.6, 22.6, 2.5), dot(13.4, 22.6, 0.5, 'mic', 1.5)],
};
const ip15 = {
  ...apple, size: [71.6, 147.6, 7.8], r: 12.2, buttons: appleButtons.slice(0, 4),
  islands: [{ x: 18.8, y: 18.8, w: 32, h: 32, r: 9.2, up: 1.3, mat: 'body', gloss: true }],
  lenses: [lens(11.8, 11.8, 6.7, 1.3), lens(25.8, 25.8, 6.7, 1.3)],
  dots: [dot(25.8, 11.8, 2.4, 'flash', 1.3), dot(11.8, 25.8, 0.5, 'mic', 1.3)],
};
const notch = { hole: { kind: 'notch', w: 26, h: 5.4, y: 0 }, bezel: 2.1 };
const ip16p = { ...apple, size: [71.5, 149.6, 8.25], r: 13.2, bezel: 1.2, ...appleSquare(1) };
const ip15p = { ...ip16p, size: [70.6, 146.6, 8.25], r: 12.6, bezel: 1.5, buttons: appleButtons.slice(0, 4), ...appleSquare(0.97) };

/* ---------- Overig ---------- */
const oneplus = {
  ...base, brand: 'OnePlus', size: [76.5, 162.9, 8.5], r: 9.6, logo: { icon: 'oneplus', w: 8.6, y: 0.5 },
  buttons: [{ side: 'right', y: 0.38, len: 11 }, { side: 'right', y: 0.26, len: 20 }, { side: 'left', y: 0.24, len: 7 }],
  islands: [
    { x: 27.4, y: 29, w: 45, h: 45, r: 22.5, up: 1.6, mat: 'frame' },
    { x: 27.4, y: 29, w: 41.4, h: 41.4, r: 20.7, up: 2, mat: 'glass' },
  ],
  lenses: [lens(18.6, 20.4, 6.4, 2, 'black'), lens(36.2, 20.4, 6.4, 2, 'black'), lens(18.6, 37.8, 6.4, 2, 'black')],
  dots: [dot(36.2, 37.8, 2.8, 'flash', 2)],
};
const xiaomi = {
  ...base, brand: 'Xiaomi', size: [71.2, 152.3, 8.1], r: 11.4, logo: { icon: 'xiaomi', w: 7.6, y: 0.88, x: 0.15 },
  finish: 'matte',
  islands: [
    { x: 23.4, y: 23.4, w: 39.6, h: 39.6, r: 10.6, up: 1.9, mat: 'frame' },
    { x: 23.4, y: 23.4, w: 37.4, h: 37.4, r: 9.6, up: 2.2, mat: 'glass' },
  ],
  lenses: [lens(14.4, 14.4, 6.2, 2.2, 'black'), lens(32.4, 14.4, 6.2, 2.2, 'black'), lens(14.4, 32.4, 6.2, 2.2, 'black')],
  dots: [dot(32.4, 32.4, 2.8, 'flash', 2.2)],
};
const nothing3a = {
  ...base, brand: 'Nothing', size: [77.5, 163.5, 8.35], r: 11.6, finish: 'gloss', wireless: false, layout: 'bar', bezel: 1.9,
  logo: { text: 'NOTHING', w: 12, y: 0.93, x: 0.17 }, glyph: { x: 38.75, y: 31, r: 27 }, clear: true,
  buttons: [{ side: 'right', y: 0.31, len: 12 }, { side: 'left', y: 0.27, len: 9 }, { side: 'left', y: 0.345, len: 9 }],
  islands: [
    { x: 0, y: 31, w: 46.5, h: 46.5, r: 23.2, up: 0.7, mat: 'body', center: true },
    { x: 0, y: 31, w: 43, h: 15, r: 7.5, up: 1.7, mat: 'glass', center: true },
  ],
  lenses: [lens(24.6, 31, 5.6, 1.7, 'black'), lens(38.7, 31, 5.6, 1.7, 'black'), lens(52.9, 31, 5.6, 1.7, 'black')],
  dots: [dot(51.5, 18.5, 2.2, 'flash', 0.7)],
};
const fair6 = {
  ...base, brand: 'Fairphone', size: [73.3, 156.5, 9.6], r: 9.6, wireless: false, bezel: 2.6,
  logo: { icon: 'fairphone', w: 24, y: 0.5 }, screws: true,
  lenses: [lens(13.6, 14.4, 7, 0), lens(13.6, 33, 7, 0)], dots: [dot(13.6, 46.4, 2.8)],
};
const fair5 = {
  ...fair6, size: [75.8, 161.6, 9.6], r: 10.6, bezel: 2.4,
  islands: [{ x: 21.6, y: 22.6, w: 36, h: 38, r: 11, up: 1.4, mat: 'body' }],
  lenses: [lens(13.4, 13.6, 6, 1.4), lens(13.4, 31.6, 6, 1.4), lens(29.6, 22.6, 6, 1.4)],
  dots: [dot(30, 9.8, 1.9, 'flash', 1.4)],
};

/* ---------- Kleuren ---------- */
const S26C = [
  c('Cobalt Violet', '#6f6c93', '#8b88ab'), c('Sky Blue', '#b9cfdf', '#c6d7e3'),
  c('Black', '#25262a', '#3a3b40'), c('White', '#eceeed', '#d9dbdb'),
];
const S25C = [
  c('Icyblue', '#c3d3e2', '#c9d6e2'), c('Navy', '#2f3a52', '#46516a'),
  c('Mint', '#cfe3d8', '#d3e2d9'), c('Silver Shadow', '#c7c8c9', '#cfd0d1'),
];
const PIX = {
  obsidian: c('Obsidian', '#2b2d30', '#3a3c40'),
  porcelain: c('Porcelain', '#ece9e1', '#d6d1c6'),
};

const p = (id, name, spec, more) => ({ ...spec, id, name, ...more });

export const PHONES = [
  p('s26-ultra', 'Galaxy S26 Ultra', s25u, {
    codes: ['SM-S948'], size: [78.1, 163.6, 7.9], r: 10.6, colors: S26C,
    islands: [{ x: 13.8, y: 33, w: 20.4, h: 57.2, r: 10.2, up: 1.3, mat: 'body' }],
    lenses: [lens(13.8, 14.6, 7.3, 1.3), lens(13.8, 33, 7.3, 1.3), lens(13.8, 51.4, 7.3, 1.3), lens(31.4, 42.4, 4.3)],
    dots: [dot(31.4, 17.5, 1.7, 'sensor'), dot(31.4, 27, 2.3)],
  }),
  p('s26-plus', 'Galaxy S26+', s26, { codes: ['SM-S947'], size: [75.8, 158.4, 7.3], r: 10.8, colors: S26C }),
  p('s26', 'Galaxy S26', s26, { codes: ['SM-S942'], colors: S26C }),
  p('s25-ultra', 'Galaxy S25 Ultra', s25u, {
    codes: ['SM-S938'],
    colors: [
      c('Titanium Silverblue', '#a9b6c4', '#bcc6d0'), c('Titanium Black', '#2d2e31', '#47484b'),
      c('Titanium Gray', '#a19e99', '#b3afa8'), c('Titanium Whitesilver', '#dfe1e2', '#d3d5d6'),
    ],
  }),
  p('s25-plus', 'Galaxy S25+', s25, { codes: ['SM-S936'], size: [75.8, 158.4, 7.3], colors: S25C }),
  p('s25', 'Galaxy S25', s25, { codes: ['SM-S931'], colors: S25C }),
  p('s24-ultra', 'Galaxy S24 Ultra', s25u, {
    codes: ['SM-S928'], size: [79, 162.3, 8.6], r: 3.6, edge: 1.3,
    colors: [
      c('Titanium Gray', '#98958f', '#aaa59c'), c('Titanium Black', '#36373a', '#4c4d50'),
      c('Titanium Violet', '#5d5870', '#7b768b'), c('Titanium Yellow', '#e4d9b4', '#d3c7a2'),
    ],
  }),
  p('s24-plus', 'Galaxy S24+', s25, {
    codes: ['SM-S926'], size: [75.9, 158.5, 7.7],
    colors: [c('Cobalt Violet', '#57536c', '#6f6b83'), c('Onyx Black', '#2c2d30', '#43444a'), c('Marble Gray', '#c9cacb', '#cfd0d1'), c('Amber Yellow', '#f0dfae', '#e3d3a5')],
  }),
  p('s24', 'Galaxy S24', s25, {
    codes: ['SM-S921'], size: [70.6, 147, 7.6],
    colors: [c('Cobalt Violet', '#57536c', '#6f6b83'), c('Onyx Black', '#2c2d30', '#43444a'), c('Marble Gray', '#c9cacb', '#cfd0d1'), c('Amber Yellow', '#f0dfae', '#e3d3a5')],
  }),
  p('s23-ultra', 'Galaxy S23 Ultra', s25u, {
    codes: ['SM-S918'], size: [78.1, 163.4, 8.9], r: 3.6, edge: 2.4, polish: true,
    colors: [c('Phantom Black', '#2a2b2c', '#3c3d3e'), c('Cream', '#ece4d8', '#d9cdbb'), c('Green', '#4d5a50', '#6b776d'), c('Lavender', '#dcd2dc', '#d9ced9')],
  }),
  p('s23', 'Galaxy S23', s25, {
    codes: ['SM-S911'], kin: { 'SM-S916': 'Galaxy S23+' }, size: [70.9, 146.3, 7.6], edge: 1.9, polish: true,
    colors: [c('Phantom Black', '#2a2b2c', '#3c3d3e'), c('Cream', '#ece4d8', '#d9cdbb'), c('Green', '#4d5a50', '#6b776d'), c('Lavender', '#dcd2dc', '#d9ced9')],
  }),
  p('a56', 'Galaxy A56', a5, {
    codes: ['SM-A566'], kin: { 'SM-A366': 'Galaxy A36' }, size: [77.5, 162.2, 7.4],
    islands: [{ x: 13.4, y: 30, w: 17.6, h: 50, r: 8.8, up: 1, mat: 'glass' }],
    lenses: [lens(13.4, 14, 6, 1, 'black'), lens(13.4, 30, 6, 1, 'black'), lens(13.4, 45.4, 4.6, 1, 'black')],
    dots: [dot(28, 21.6, 2.3)],
    colors: [c('Graphite', '#4a4b4e', '#6a6b6e'), c('Lightgray', '#d9dadb', '#cfd0d1'), c('Olive', '#6d7363', '#82887a'), c('Pink', '#ecd0cd', '#e2c8c5')],
  }),
  p('a55', 'Galaxy A55', a5, {
    codes: ['SM-A556'], kin: { 'SM-A546': 'Galaxy A54' }, size: [77.4, 161.1, 8.2],
    lenses: [lens(13, 14, 6.4), lens(13, 30.4, 6.4), lens(13, 46.4, 5.4)], dots: [dot(27.4, 22, 2.3)],
    colors: [c('Navy', '#2f3547', '#4b5163'), c('Iceblue', '#cfe0ec', '#c8d8e3'), c('Lilac', '#ddd2ea', '#d3c9df'), c('Lemon', '#f1edc0', '#dfdbb2')],
  }),
  p('a16', 'Galaxy A16', a5, {
    codes: ['SM-A165', 'SM-A166'], kin: { 'SM-A155': 'Galaxy A15', 'SM-A156': 'Galaxy A15', 'SM-A256': 'Galaxy A25', 'SM-A266': 'Galaxy A26' }, size: [77.9, 164.4, 7.9], bezel: 2.9,
    hole: { kind: 'drop', r: 2.2, y: 3.4 },
    lenses: [lens(13, 14, 6.2), lens(13, 30, 6.2), lens(13, 45.4, 5)], dots: [dot(27, 22, 2.3)],
    colors: [c('Blue Black', '#2c313b', '#3d434f'), c('Light Green', '#c9dccb', '#bdd0c0'), c('Gray', '#b9bcc0', '#b4b7bb')],
  }),

  p('pixel-10-pro-xl', 'Pixel 10 Pro XL', pixelPro, {
    names: ['Pixel 10 Pro XL'], size: [76.6, 162.8, 8.5], r: 12,
    ...pixelBar(67, [[16.4, 6.8], [32, 6.8], [46.4, 5.2]], [[58.6, 23, 2.2, 'flash'], [58.6, 31, 2, 'sensor']]),
    colors: [c('Moonstone', '#7d8793', '#9aa3ad'), c('Jade', '#ccd0b4', '#d8c8a0'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-10-pro', 'Pixel 10 Pro', pixelPro, {
    names: ['Pixel 10 Pro'],
    colors: [c('Moonstone', '#7d8793', '#9aa3ad'), c('Jade', '#ccd0b4', '#d8c8a0'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-10', 'Pixel 10', pixelStd, {
    names: ['Pixel 10'],
    colors: [c('Indigo', '#5670b8', '#4a63a8'), c('Frost', '#c5cfe6', '#b4bfd8'), c('Lemongrass', '#e6eba4', '#d3d893'), PIX.obsidian],
  }),
  p('pixel-9-pro-xl', 'Pixel 9 Pro XL', pixelPro, {
    names: ['Pixel 9 Pro XL'], size: [76.6, 162.8, 8.5], r: 12,
    ...pixelBar(67, [[16.4, 6.8], [32, 6.8], [46.4, 5.2]], [[58.6, 23, 2.2, 'flash'], [58.6, 31, 2, 'sensor']]),
    colors: [c('Hazel', '#8d938a', '#a3a89e'), c('Rose Quartz', '#e6cfcc', '#dcc0b8'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-9-pro', 'Pixel 9 Pro', pixelPro, {
    names: ['Pixel 9 Pro'], size: [72, 152.8, 8.5],
    colors: [c('Hazel', '#8d938a', '#a3a89e'), c('Rose Quartz', '#e6cfcc', '#dcc0b8'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-9', 'Pixel 9', pixel9, {
    names: ['Pixel 9'],
    colors: [c('Peony', '#f08a9e', '#e27d91'), c('Wintergreen', '#cfe0cd', '#bcd0bb'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-9a', 'Pixel 9a', pixelA, {
    names: ['Pixel 9a'], kin: { 'Pixel 10a': 'Pixel 10a' },
    colors: [c('Iris', '#a9b0ea', '#9aa1dc'), c('Peony', '#f3a0ae', '#e592a0'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-8-pro', 'Pixel 8 Pro', pixel8, {
    names: ['Pixel 8 Pro'], size: [76.5, 162.6, 8.8], finish: 'matte', polish: true,
    islands: [
      { x: 0, y: 28, w: 76, h: 24, r: 2.4, up: 1.8, mat: 'frame', center: true },
      { x: 32.5, y: 28, w: 51, h: 17.6, r: 8.8, up: 2.1, mat: 'glass' },
    ],
    lenses: [lens(15.8, 28, 6.2, 2.1, 'black'), lens(31.4, 28, 6.2, 2.1, 'black'), lens(47.6, 28, 6.2, 2.1, 'black')],
    dots: [dot(65.4, 23.6, 2.2, 'flash', 1.8), dot(65.4, 32.4, 2, 'sensor', 1.8)],
    colors: [c('Bay', '#a5cbe8', '#a8c6dd'), PIX.porcelain, PIX.obsidian],
  }),
  p('pixel-8', 'Pixel 8', pixel8, {
    names: ['Pixel 8'], kin: { 'Pixel 8a': 'Pixel 8a', 'Pixel 7': 'Pixel 7', 'Pixel 7a': 'Pixel 7a' },
    colors: [c('Hazel', '#8b8f88', '#9da197'), c('Rose', '#edccc3', '#dfbcae'), PIX.obsidian],
  }),

  p('iphone-17-pro-max', 'iPhone 17 Pro Max', ip17p, {
    size: [78, 163.4, 8.75], r: 14,
    window: { x: 0, y: 0.625, w: 64.6, h: 109, r: 11, center: true },
    islands: [{ x: 0, y: 22.8, w: 75.6, h: 41.6, r: 12.9, up: 3, mat: 'body', center: true, soft: 1.9 }],
    dots: [dot(66, 12.6, 2.7, 'flash', 3), dot(66, 33, 2.7, 'lidar', 3), dot(66, 22.8, 0.7, 'mic', 3)],
    colors: [c('Cosmic Orange', '#e2793f', '#e07a43', { window: '#dd8656' }), c('Deep Blue', '#35425c', '#3b4966', { window: '#3e4b66' }), c('Silver', '#dfe0e1', '#d9dadb', { window: '#ebecec' })],
  }),
  p('iphone-17-pro', 'iPhone 17 Pro', ip17p, {
    colors: [c('Cosmic Orange', '#e2793f', '#e07a43', { window: '#dd8656' }), c('Deep Blue', '#35425c', '#3b4966', { window: '#3e4b66' }), c('Silver', '#dfe0e1', '#d9dadb', { window: '#ebecec' })],
  }),
  p('iphone-air', 'iPhone Air', apple, {
    size: [74.7, 156.2, 5.64], r: 13.4, edge: 1.3, polish: true, layout: 'left', bezel: 1.3,
    islands: [{ x: 0, y: 16, w: 69.4, h: 24, r: 12, up: 4, mat: 'body', center: true, soft: 2.4, gloss: true }],
    lenses: [lens(15.4, 16, 8.4, 4)], dots: [dot(57.6, 16, 2.7, 'flash', 4), dot(50, 16, 0.6, 'mic', 4)],
    colors: [c('Sky Blue', '#dbe7ef', '#c9dae5'), c('Light Gold', '#f1e8d8', '#e4d2b2'), c('Cloud White', '#f1f1ef', '#dcdcda'), c('Space Black', '#26272a', '#34353a')],
  }),
  p('iphone-17', 'iPhone 17', ip16, {
    size: [71.5, 149.6, 7.95], r: 13.2, bezel: 1.3,
    colors: [c('Lavender', '#ddd3ea', '#cdc2dc'), c('Mist Blue', '#a9bdd6', '#9db1ca'), c('Sage', '#b4c09b', '#a5b18d'), c('White', '#f3f3f1', '#dededc'), c('Black', '#2e3033', '#3b3d41')],
  }),
  p('iphone-16-pro-max', 'iPhone 16 Pro Max', ip16p, {
    size: [77.6, 163, 8.25], r: 13.8,
    colors: [c('Desert Titanium', '#c9b29b', '#bfa58c'), c('Natural Titanium', '#c2bcb2', '#aea79c'), c('White Titanium', '#f0efec', '#d6d5d1'), c('Black Titanium', '#3b3b3d', '#4a4a4c')],
  }),
  p('iphone-16-pro', 'iPhone 16 Pro', ip16p, {
    colors: [c('Desert Titanium', '#c9b29b', '#bfa58c'), c('Natural Titanium', '#c2bcb2', '#aea79c'), c('White Titanium', '#f0efec', '#d6d5d1'), c('Black Titanium', '#3b3b3d', '#4a4a4c')],
  }),
  p('iphone-16', 'iPhone 16', ip16, {
    colors: [c('Ultramarine', '#97a9f0', '#8093e6'), c('Teal', '#a5d0cf', '#8bbcbb'), c('Pink', '#f3b1da', '#e698c8'), c('White', '#f5f5f3', '#dfdfdd'), c('Black', '#3a3d40', '#46494d')],
  }),
  p('iphone-15-pro', 'iPhone 15 Pro', ip15p, {
    colors: [c('Natural Titanium', '#a9a297', '#9c958a'), c('Blue Titanium', '#3c4656', '#4b5463'), c('White Titanium', '#eceae5', '#d3d1cb'), c('Black Titanium', '#343536', '#444546')],
  }),
  p('iphone-15', 'iPhone 15', ip15, {
    colors: [c('Pink', '#f3d9d9', '#e8c8c8'), c('Yellow', '#f0ebc9', '#e4deb6'), c('Green', '#d6e2d0', '#c8d6c2'), c('Blue', '#d3e0e8', '#c3d2dc'), c('Black', '#3a3d40', '#484b4e')],
  }),
  p('iphone-14', 'iPhone 14', ip15, {
    size: [71.5, 146.7, 7.8], edge: 0.6, finish: 'gloss', ...notch,
    colors: [c('Blue', '#a5bccf', '#9ab0c3'), c('Purple', '#e2dbe8', '#d5cddc'), c('Midnight', '#26303a', '#36404b'), c('Starlight', '#f5f0e7', '#e4ddd0'), c('Red', '#c8263a', '#b72237')],
  }),

  p('oneplus-13', 'OnePlus 13', oneplus, {
    codes: ['CPH2649', 'CPH2653', 'CPH2655', 'PJZ110'],
    colors: [c('Midnight Ocean', '#27344f', '#5d6677'), c('Black Eclipse', '#26262a', '#3d3d42'), c('Arctic Dawn', '#e8ecef', '#d2d7db')],
  }),
  p('oneplus-12', 'OnePlus 12', oneplus, {
    codes: ['CPH2573', 'CPH2581', 'CPH2583', 'PJD110'], size: [75.8, 164.3, 9.2], edge: 2.4, polish: true,
    islands: [
      { x: 25.4, y: 29, w: 49, h: 49, r: 24.5, up: 1.8, mat: 'frame' },
      { x: 25.4, y: 29, w: 44, h: 44, r: 22, up: 2.2, mat: 'glass' },
    ],
    lenses: [lens(16.4, 20.2, 6.6, 2.2, 'black'), lens(34.6, 20.2, 6.6, 2.2, 'black'), lens(16.4, 38, 6.6, 2.2, 'black')],
    dots: [dot(34.6, 38, 3, 'flash', 2.2)],
    colors: [c('Flowy Emerald', '#3f6a5b', '#6b8579'), c('Silky Black', '#2b2b2e', '#46464a')],
  }),
  p('xiaomi-15', 'Xiaomi 15', xiaomi, {
    codes: ['24129PN74'],
    colors: [c('Black', '#29292b', '#414144'), c('White', '#ededeb', '#d5d5d3'), c('Green', '#b9c9b5', '#aebda9')],
  }),
  p('xiaomi-14', 'Xiaomi 14', xiaomi, {
    codes: ['23127PN0C'], size: [71.5, 152.8, 8.2],
    colors: [c('Jade Green', '#a9bfb0', '#a0b3a6'), c('Black', '#29292b', '#414144'), c('White', '#ededeb', '#d5d5d3')],
  }),
  p('nothing-3a', 'Nothing Phone (3a)', nothing3a, {
    codes: ['A059'],
    colors: [c('White', '#e4e6e7', '#cfd1d3'), c('Black', '#2a2b2d', '#3b3c3f'), c('Blue', '#8fa6bd', '#8399ae')],
  }),
  p('fairphone-6', 'Fairphone (Gen. 6)', fair6, {
    names: ['Fairphone (Gen. 6)', 'FP6'],
    colors: [c('Forest Green', '#4d5f50', '#5b6c5e'), c('Cloud White', '#e9eae6', '#d5d6d2'), c('Horizon Black', '#2c2e31', '#3f4246')],
  }),
  p('fairphone-5', 'Fairphone 5', fair5, {
    names: ['FP5', 'Fairphone 5'],
    colors: [c('Sky Blue', '#a9c9dc', '#a5b7c2'), c('Matte Black', '#2b2c2e', '#4a4b4d')],
  }),

  /* Als je telefoon er niet tussen zit */
  p('standaard', 'Standaardtelefoon', base, {
    brand: 'Standaard', size: [74, 158, 8], r: 11, finish: 'matte', bezel: 1.8,
    islands: [{ x: 21, y: 23, w: 34, h: 38, r: 10, up: 1.3, mat: 'body', gloss: true }],
    lenses: [lens(13, 14, 6.4, 1.3), lens(13, 32, 6.4, 1.3), lens(29.4, 23, 6.4, 1.3)],
    dots: [dot(30, 9.6, 2, 'flash', 1.3)],
    colors: [c('Leisteen', '#5b6670', '#76818b'), c('Zand', '#dfd6c6', '#cfc5b3'), c('Klei', '#c9785c', '#bd7159'), c('Inkt', '#26292e', '#3a3e45')],
  }),
];

export const DEFAULT_ID = 'standaard';
export const phoneById = (id) => PHONES.find((x) => x.id === id) || PHONES.find((x) => x.id === DEFAULT_ID);

const clean = (s) => String(s || '').toLowerCase().replace(/^(samsung|google|apple|xiaomi|oneplus|nothing|fairphone)\s+/, '').replace(/\s+5g$/, '').trim();

/**
 * Zoekt het toestel bij wat Android meldt.
 *  { phone, name, exact: true }   dit model staat in de lijst
 *  { phone, name, exact: false }  een broertje dat er bijna hetzelfde uitziet
 *  null                           onbekend: de app toont de standaardtelefoon
 */
export function detectPhone(device) {
  if (!device) return null;
  const model = String(device.model || '').trim();
  const upper = model.toUpperCase();
  const known = PHONES.filter((x) => x.id !== DEFAULT_ID);

  const byCode = known.find((x) => x.codes?.some((code) => upper.startsWith(code)));
  if (byCode) return { phone: byCode, name: byCode.name, exact: true };

  // Precies vergelijken: 'Pixel 10' mag niet op 'Pixel 10 Pro' slaan.
  for (const raw of [model, device.marketName, device.deviceName]) {
    const name = clean(raw);
    if (!name) continue;
    const hit = known.find((x) => [x.name, ...(x.names || [])].some((nm) => clean(nm) === name));
    if (hit) return { phone: hit, name: hit.name, exact: true };
  }

  for (const phone of known) {
    for (const [code, name] of Object.entries(phone.kin || {})) {
      if (upper.startsWith('SM-') ? upper.startsWith(code) : clean(model) === clean(code)) return { phone, name, exact: false };
    }
  }
  return null;
}
