import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

// Exercise the same pairing code as the browser, with synthetic luminance grids
// preloaded in its image cache. No browser, client photos or dependencies needed.
const source = readFileSync(new URL('../docs/pairing.js', import.meta.url), 'utf8');
const { cache, previewGrid, visualPairs } = runInNewContext(
  source + '\n({cache, previewGrid, visualPairs})',
  { setTimeout, performance, DOMException }
);

function photo(id, source, name, pattern, lift = 0) {
  const item = { id, name, path: name, source };
  if (pattern === null) {
    cache.set(item, null);
    return item;
  }
  const grid = Float32Array.from({ length: 1024 }, (_, i) => {
    const x = i % 32;
    const y = i >> 5;
    return lift + 110 + 70 * Math.sin((pattern === 'vertical' ? x : y) * 0.5);
  });
  cache.set(item, {
    grid, aspect: 1, pixels: 1024,
    coarse: previewGrid(grid, 1), inner: previewGrid(grid, 0.8)
  });
  return item;
}

const match = items => visualPairs(items, () => {});

test('matches across folders despite reversed names and exposure changes', async () => {
  const a = photo(1, 'original', 'one.jpg', 'vertical');
  const b = photo(2, 'original', 'two.jpg', 'horizontal');
  const c = photo(3, 'edited', 'one.jpg', 'horizontal', 35);
  const d = photo(4, 'edited', 'two.jpg', 'vertical', 20);
  const pairs = await match([d, c, a, b]);
  assert.equal(pairs.length, 2);
  assert.ok(pairs.some(p => p.a === a && p.b === d));
  assert.ok(pairs.some(p => p.a === b && p.b === c));
});

test('marks ambiguous matches for review and never reuses a photo', async () => {
  const a = photo(1, 'original', 'a.jpg', 'vertical');
  const b = photo(2, 'edited', 'b.jpg', 'vertical');
  const c = photo(3, 'edited', 'c.jpg', 'vertical');
  const [pair, single] = await match([a, b, c]);
  assert.equal(pair.a, a);
  assert.equal(pair.review, true);
  assert.equal(single.a, null);
  assert.deepEqual(new Set([pair.b, single.b]), new Set([b, c]));
});

test('does not pair across missing data or within one folder', async () => {
  const a = photo(1, 'original', 'a.jpg', 'vertical');
  const b = photo(2, 'original', 'b.jpg', 'vertical');
  const c = photo(3, 'edited', 'a.jpg', null);
  const pairs = await match([a, b, c]);
  assert.equal(pairs.length, 3);
  assert.ok(pairs.every(p => p.kind === 'single'));
  assert.ok(pairs.some(p => !p.a && p.b === c));
});
