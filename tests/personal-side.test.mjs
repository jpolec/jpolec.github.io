import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const page = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');

test('the public profile keeps consulting and omits the personal interests', () => {
  assert.match(page, /id="work-with-me"/);
  assert.doesNotMatch(page, /personal-section|Personal side|Get in touch with Jakub/i);
  for (const interest of ['Padel', 'Diving', 'Action movies', 'Puzzles', 'Foodie', 'Travel', 'My cocker spaniel']) {
    assert.doesNotMatch(page, new RegExp(`>${interest}<`, 'i'));
  }
});

test('the removed photo dialog has no remaining trigger, script or image request', () => {
  for (const source of [page, ...[2, 3, 4].map(version =>
    readFileSync(new URL(`../src/pages/_v${version}.astro`, import.meta.url), 'utf8'))]) {
    assert.doesNotMatch(source, /cocker-|cockerDialog|personal-section|Get in touch with Jakub/);
  }
  assert.ok(existsSync(new URL('../public/cocker-spaniel.webp', import.meta.url)));
});
