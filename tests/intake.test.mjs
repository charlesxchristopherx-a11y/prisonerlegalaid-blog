// Client Intake Line on .blog (2026-12-15). Run after `npm run build`.
// Checks the line shows where it was placed, the structured data still parses,
// and no texting language or retired number reached .blog.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import phones from '../src/_data/phones.js';

const site = new URL('../_site/', import.meta.url);
const read = (p) => readFileSync(new URL(p, site), 'utf8');
const built = existsSync(new URL('index.html', site));

test('intake line placements follow the switch', { skip: !built && 'no _site build' }, () => {
  const home = read('index.html');
  const pricing = read('pricing/index.html');
  const post = read('blog/' + readdirSync(new URL('blog/', site)).find((d) => !d.includes('.') && existsSync(new URL('blog/' + d + '/index.html', site))) + '/index.html');
  for (const html of [home, pricing, post]) {
    const has = html.includes('tel:+16452313957,101');
    assert.equal(has, phones.customerServiceLine);
    assert.doesNotMatch(html, /7276350600|727-635-0600/);
    assert.doesNotMatch(html, /Text us at/i);
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      assert.doesNotThrow(() => JSON.parse(m[1]));
    }
  }
});
