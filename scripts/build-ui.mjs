import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templatePath = path.join(rootDir, 'src', 'viewer.html');
const pelePath = path.join(rootDir, 'node_modules', 'pele', 'dist', 'pele.global.js');
const outDir = path.join(rootDir, 'ui');
const outPath = path.join(outDir, 'viewer.html');

const MAX_RESOURCE_BYTES = 3.5 * 1024 * 1024; // well under Cindy's 4 MiB MCP_APPS_MAX_BYTES

const template = fs.readFileSync(templatePath, 'utf8');
const peleBundle = fs.readFileSync(pelePath, 'utf8');

if (!template.includes('<!-- PELE_SCRIPT -->')) {
  throw new Error('Missing <!-- PELE_SCRIPT --> placeholder in src/viewer.html');
}

// Safely escape any closing </script> sequences inside the bundled JS
const safeBundle = peleBundle.replace(/<\/script/gi, '<\\/script');
const output = template.replace('<!-- PELE_SCRIPT -->', () => `<script>\n${safeBundle}\n</script>`);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, output, 'utf8');

const byteLength = Buffer.byteLength(output, 'utf8');
if (byteLength > MAX_RESOURCE_BYTES) {
  throw new Error(`Built ui/viewer.html is too large: ${byteLength} bytes`);
}

console.log(`Built ui/viewer.html (${(byteLength / 1024).toFixed(1)} KiB)`);
