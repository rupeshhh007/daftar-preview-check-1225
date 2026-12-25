import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html = readFileSync('index.html', 'utf8');
test('the notebook has a single title', () => {
  assert.equal(html.match(/<h1>/g)?.length, 1);
  assert.match(html, /<h1>Field Notes<\/h1>/);
});
test('the notebook has the pocket journal subtitle', () => {
  assert.match(html, /<p>A pocket journal for weekend walks\.<\/p>/);
});
