import { copyFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const index = fileURLToPath(new URL('../site-dist/index.html', import.meta.url));
const fallback = fileURLToPath(new URL('../site-dist/200.html', import.meta.url));

await copyFile(index, fallback);
console.log('Site built in site-dist/ (including the Surge SPA fallback).');
