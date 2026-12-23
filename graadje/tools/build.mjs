// Bundelt de app naar web/ en kopieert die naar de Android-app.
import { build } from 'esbuild';
import { cp, mkdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
await mkdir(`${root}/web/fonts`, { recursive: true });
await cp(`${root}/node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2`, `${root}/web/fonts/geist.woff2`);
await build({
  entryPoints: [`${root}/src/main.js`], outfile: `${root}/web/app.js`,
  bundle: true, minify: true, format: 'iife', target: ['chrome80', 'safari15'], charset: 'utf8', legalComments: 'eof',
});
const assets = `${root}/android/app/src/main/assets`;
await rm(assets, { recursive: true, force: true });
await cp(`${root}/web`, assets, { recursive: true });
console.log('Klaar: web/ en android/app/src/main/assets/');
