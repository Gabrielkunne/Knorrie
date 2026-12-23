// Maakt de foto's voor de modelkiezer met hetzelfde 3D-model als in de app.
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
let pw; try { pw = await import('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); }
const { chromium } = pw.default ?? pw;

const { outputFiles: [js] } = await build({ entryPoints: [`${root}/tools/lab.js`], bundle: true, write: false, format: 'iife' });
const font = (await readFile(`${root}/node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2`)).toString('base64');
const [out, only, optJson, size = '176x340'] = process.argv.slice(2);
const dir = out || `${root}/web/thumbs`;
const [w, h] = size.split('x').map(Number);
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: w, height: h } });
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall|ReadPixels/.test(m.text()) && console.log(m.text().slice(0, 600)));
page.on('pageerror', (e) => console.log('FOUT', e.message));
await page.setContent(`<style>@font-face{font-family:"Geist Variable";src:url(data:font/woff2;base64,${font});font-weight:100 900}body{margin:0;font-family:"Geist Variable"}div{width:${w}px;height:${h}px}canvas{width:100%;height:100%}</style>a<div><canvas></canvas></div>`);
await page.evaluate(() => document.fonts.load('600 20px "Geist Variable"'));
await page.addScriptTag({ content: js.text });
const ids = only && only !== 'alle' ? only.split(',') : await page.evaluate(() => window.lab.ids);
for (const id of ids) {
  const url = await page.evaluate(([i, o]) => window.lab.shot(i, o), [id, optJson ? JSON.parse(optJson) : {}]);
  await writeFile(`${dir}/${id}.webp`, Buffer.from(url.split(',')[1], 'base64'));
}
await browser.close();
console.log(`${ids.length} foto's in ${dir}`);
