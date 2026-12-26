import assert from 'node:assert/strict';
import { test } from 'node:test';
import { categories } from '../src/data/categories.ts';
import { getRoundPhrases, phraseKey } from '../src/data/roundPhrases.ts';

function catalogPhraseKey(text) {
  return phraseKey(text
    .replace(/^the\s+/i, '')
    .replace(/\s+\([^()]+\)$/, '')
    .replaceAll('&', ' and '));
}

test('all categories have 100 unique playable phrases per difficulty', () => {
  const keys = new Map();
  const ids = new Set();
  const names = new Set();
  assert.equal(categories.length, 25);
  for (const { id, name, phrases } of categories) {
    const idKey = phraseKey(id);
    const nameKey = phraseKey(name);
    assert.ok(idKey && !ids.has(idKey), `Missing or duplicate category ID: ${id}`);
    assert.ok(nameKey && !names.has(nameKey), `Missing or duplicate category name: ${name}`);
    ids.add(idKey);
    names.add(nameKey);
    for (const difficulty of ['family', 'brain-burn', 'genius']) {
      assert.equal(phrases.filter((p) => p.difficulty === difficulty).length, 100,
        `${name} / ${difficulty}`);
    }
    for (const { text } of phrases) {
      const key = catalogPhraseKey(text);
      assert.ok(key, `${name} has an empty phrase`);
      assert.ok(!keys.has(key), `${name}: ${text} duplicates ${keys.get(key)}`);
      keys.set(key, `${name}: ${text}`);
    }
  }
  assert.equal(keys.size, 7500);
});

const bank = [
  {
    id: 'one', name: 'One', icon: '',
    phrases: [{ text: 'Café', difficulty: 'family' }, { text: 'Largo', difficulty: 'genius' }],
  },
  {
    id: 'two', name: 'Two', icon: '',
    phrases: [{ text: 'Cafe!', difficulty: 'brain-burn' }, { text: 'Songbird', difficulty: 'family' }],
  },
];

test('changing category and difficulty still excludes a seen phrase with different spelling', () => {
  const first = getRoundPhrases(bank, { categoryIds: ['one'], difficulty: 'family' }, []);
  const seen = first.map(({ phrase }) => phraseKey(phrase));
  const next = getRoundPhrases(bank, { categoryIds: ['two'], difficulty: 'chaos' }, seen);
  assert.deepEqual(next.map(({ phrase }) => phrase), ['Songbird']);
});

test('mixed difficulty removes duplicates and an exhausted selection is empty', () => {
  const config = { categoryIds: ['one', 'two'], difficulty: 'chaos' };
  const pool = getRoundPhrases(bank, config, []);
  assert.equal(pool.length, 3);
  assert.deepEqual(getRoundPhrases(bank, config, pool.map(({ phrase }) => phraseKey(phrase))), []);
});

test('retired clue aliases in saved matches exclude the canonical answer', () => {
  const cartoons = [{
    id: 'cartoons', name: 'Cartoons', icon: '',
    phrases: [
      { text: 'Powerpuff Girls', difficulty: 'family' },
      { text: 'Inspector Gadget', difficulty: 'family' },
    ],
  }];
  const config = { categoryIds: ['cartoons'], difficulty: 'family' };
  const pool = getRoundPhrases(cartoons, config, ['blossombubblesandbuttercup']);
  assert.deepEqual(pool.map(({ phrase }) => phrase), ['Inspector Gadget']);
});
