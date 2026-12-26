import type { Difficulty, Phrase } from '../types';

const DIFFICULTIES: Difficulty[] = ['family', 'brain-burn', 'genius'];

export function withDifficulties(groups: Record<Difficulty, string[]>): Phrase[] {
  return DIFFICULTIES.flatMap((difficulty) =>
    groups[difficulty].map((text) => ({ text, difficulty })),
  );
}

