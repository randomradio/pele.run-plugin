import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import * as pele from 'pele';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// 1. Verify pele renders valid Mermaid to SVG
const rendered = pele.render('flowchart LR\n  A[Start] --> B[End]', { responsive: true });
assert.equal(rendered.type, 'flowchart');
assert.ok(rendered.svg.includes('<svg'), 'Expected SVG output from pele.render()');
assert.ok(rendered.svg.includes('--pele-'), 'Expected --pele-* CSS variables in SVG output');

// 2. Verify pele throws on malformed Mermaid (so try/catch fallback activates)
let threw = false;
try {
  pele.render('not-a-valid-diagram-type !!!');
} catch {
  threw = true;
}
assert.ok(threw, 'Expected pele.render() to throw on invalid Mermaid input');

// 3. Verify main.js sandbox handler behavior
const mainCode = fs.readFileSync(path.join(rootDir, 'main.js'), 'utf8');
let handler = null;
const sent = [];
const sandbox = {
  cindy: {
    onHostMessage(fn) {
      handler = fn;
    },
    send(payload) {
      sent.push(payload);
    },
  },
};
vm.runInNewContext(mainCode, sandbox);
assert.equal(typeof handler, 'function', 'main.js must register onHostMessage handler');

// Valid call with accidental fences stripped
handler({
  type: 'tool-call',
  callId: 'call-1',
  tool: 'render_mermaid',
  args: {
    title: 'Pipeline',
    code: '```mermaid\nflowchart TD\n  A --> B\n```',
  },
});
assert.equal(sent.length, 1);
assert.equal(sent[0].type, 'tool-result');
assert.equal(sent[0].callId, 'call-1');
assert.equal(sent[0].ok, true);
assert.equal(sent[0].result._meta.code, 'flowchart TD\n  A --> B');
assert.equal(sent[0].result._meta.title, 'Pipeline');

// Empty code rejected cleanly
handler({
  type: 'tool-call',
  callId: 'call-2',
  tool: 'render_mermaid',
  args: { code: '   ' },
});
assert.equal(sent.length, 2);
assert.equal(sent[1].result.isError, true);

// 4. Verify built ui/viewer.html constraints
const viewerHtml = fs.readFileSync(path.join(rootDir, 'ui', 'viewer.html'), 'utf8');
const bytes = Buffer.byteLength(viewerHtml, 'utf8');
assert.ok(bytes > 500_000 && bytes < 3_500_000, `Unexpected ui/viewer.html size: ${bytes} bytes`);
assert.ok(viewerHtml.includes("import { App } from '@modelcontextprotocol/ext-apps'"), 'Must import Cindy SDK directly');
assert.ok(!viewerHtml.includes('importmap'), 'Must not define an importmap');
assert.ok(!viewerHtml.includes('<!-- PELE_SCRIPT -->'), 'PELE_SCRIPT placeholder must be replaced');

// 5. Verify ghost.json validity
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'ghost.json'), 'utf8'));
assert.equal(manifest.schemaVersion, 3);
assert.equal(manifest.id, 'pele-mermaid');
assert.equal(manifest.entry, 'main.js');

console.log(`All plugin checks passed! (ui/viewer.html = ${(bytes / 1024).toFixed(1)} KiB)`);
