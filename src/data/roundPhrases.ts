import type { Category, RoundConfig, RoundPhrase } from '../types';

// Aliases include retired clues that can still appear in saved matches.
const aliases = new Map([
  ['blossombubblesandbuttercup', 'powerpuffgirls'],
  ['thepowerpuffgirls', 'powerpuffgirls'],
]);

export function phraseKey(text: string): string {
  const key = text
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
  return aliases.get(key) ?? key;
}

export function getRoundPhrases(
  categories: Category[],
  config: RoundConfig,
  seenPhraseKeys: readonly string[],
): RoundPhrase[] {
  const excluded = new Set(seenPhraseKeys.map(phraseKey));
  const selected = new Set(config.categoryIds);
  const pool: RoundPhrase[] = [];

  for (const category of categories) {
    if (!selected.has(category.id)) continue;
    for (const { text, difficulty } of category.phrases) {
      if (config.difficulty !== 'chaos' && config.difficulty !== difficulty) continue;
      const key = phraseKey(text);
      if (excluded.has(key)) continue;
      excluded.add(key);
      pool.push({ phrase: text, category: category.name, difficulty });
    }
  }
  return pool;
}

export function shufflePhrases(pool: RoundPhrase[]): RoundPhrase[] {
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
