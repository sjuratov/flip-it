import type {
  AnswerResult, ControlChoice, Difficulty, GameConfig, MatchState, PlayingRound,
  RoundConfig, RoundPhrase, RoundResult, ReadyRound, Team,
} from '../types';
import { phraseKey } from '../data/roundPhrases.ts';
import { isTiltAngle } from './tilt.ts';

export const MATCH_STORAGE_KEY = 'flip-it-match-state';
const TIMER_DURATIONS = new Set([30, 60, 120, 180]);

export function readLocalItem(key: string): string | null | undefined {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return undefined;
  }
}

export function writeLocalItem(key: string, value: string | null): boolean {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0;
}

function isDifficulty(value: unknown): value is Difficulty {
  return value === 'family' || value === 'brain-burn' || value === 'genius';
}

function isTeam(value: unknown): value is Team {
  return isRecord(value) && isText(value.id) && isText(value.name);
}

function isGameConfig(value: unknown): value is GameConfig {
  return (
    isRecord(value) &&
    typeof value.timerDuration === 'number' && TIMER_DURATIONS.has(value.timerDuration) &&
    isPositiveInteger(value.roundsPerTeam) && value.roundsPerTeam <= 5 &&
    Array.isArray(value.teams) && value.teams.length >= 2 && value.teams.length <= 4 &&
    value.teams.every(isTeam) &&
    new Set(value.teams.map(({ id }) => id)).size === value.teams.length
  );
}

function parseRoundConfig(value: unknown): RoundConfig | null | undefined {
  if (value === null) return null;
  if (!isRecord(value) || (value.difficulty !== 'chaos' && !isDifficulty(value.difficulty))) {
    return undefined;
  }
  let ids = value.categoryIds;
  if (ids === undefined && Array.isArray(value.categories)) {
    ids = value.categories.map((category: unknown) => isRecord(category) ? category.id : undefined);
  }
  if (!Array.isArray(ids) || !ids.every(isText)) return undefined;
  return ids.length ? { categoryIds: [...new Set(ids)], difficulty: value.difficulty } : null;
}

function isPhrase(value: unknown): value is RoundPhrase {
  return isRecord(value) && isText(value.phrase) && isText(value.category) &&
    isDifficulty(value.difficulty) && phraseKey(value.phrase).length > 0;
}

function isAnswer(value: unknown): value is AnswerResult {
  return isRecord(value) && typeof value.correct === 'boolean' && isPhrase(value);
}

function isRoundResult(value: unknown): value is RoundResult {
  return (
    isRecord(value) && isText(value.teamId) && isText(value.teamName) &&
    (value.exhausted === undefined || typeof value.exhausted === 'boolean') &&
    Array.isArray(value.answers) && value.answers.every(isAnswer) &&
    value.score === value.answers.filter(({ correct }) => correct).length
  );
}

function isControlChoice(value: unknown): value is ControlChoice & Record<string, unknown> {
  return isRecord(value) && (value.controlMode === 'tilt' || value.controlMode === 'buttons') &&
    (value.controlNotice === undefined ||
      (value.controlMode === 'buttons' &&
        (value.controlNotice === 'permission' || value.controlNotice === 'unavailable' ||
          value.controlNotice === 'no-samples')));
}

function isPendingRound(value: unknown): value is ReadyRound | PlayingRound {
  if (
    !isRecord(value) || !Array.isArray(value.pool) || !value.pool.length ||
    !value.pool.every(isPhrase) ||
    new Set(value.pool.map(({ phrase }) => phraseKey(phrase))).size !== value.pool.length
  ) return false;
  if (value.phase === 'ready') {
    return value.countdown === null ||
      (isControlChoice(value.countdown) && isPositiveInteger(value.countdown.startsAt));
  }
  const { pool, answers, feedbackUntil, tiltBaseline, deadline } = value;
  return (
    value.phase === 'playing' && isControlChoice(value) && isPositiveInteger(deadline) &&
    (tiltBaseline === undefined || isTiltAngle(tiltBaseline)) &&
    Array.isArray(answers) && answers.length <= pool.length &&
    answers.every(isAnswer) &&
    answers.every(({ phrase, category, difficulty }, index) =>
      phrase === pool[index].phrase && category === pool[index].category &&
      difficulty === pool[index].difficulty) &&
    (feedbackUntil === null
      ? answers.length < pool.length
      : isPositiveInteger(feedbackUntil) && answers.length > 0)
  );
}

export function parseSavedMatch(raw: string): MatchState | null {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(value) || !isGameConfig(value.config)) return null;
  const { config, activeTeamIndex, rounds, seenPhraseKeys = [], pendingRound = null } = value;
  if (
    typeof activeTeamIndex !== 'number' || !Number.isInteger(activeTeamIndex) ||
    activeTeamIndex < 0 || activeTeamIndex >= config.teams.length ||
    !Array.isArray(rounds) || !rounds.every(isRoundResult) ||
    rounds.length > config.teams.length * config.roundsPerTeam ||
    !rounds.every(({ teamId }) => config.teams.some(({ id }) => teamId === id)) ||
    !Array.isArray(seenPhraseKeys) || !seenPhraseKeys.every(isText)
  ) return null;
  const roundConfig = parseRoundConfig(value.roundConfig);
  const betweenRounds = value.betweenRounds === undefined
    ? (rounds.length ? 'results' : 'round-setup')
    : value.betweenRounds;
  const complete = rounds.length === config.teams.length * config.roundsPerTeam;
  if (
    roundConfig === undefined ||
    (betweenRounds !== 'round-setup' && betweenRounds !== 'results') ||
    (betweenRounds === 'results' && rounds.length === 0) ||
    (complete && betweenRounds !== 'results') ||
    (pendingRound !== null && (!roundConfig || complete || !isPendingRound(pendingRound)))
  ) return null;
  const knownKeys = new Set(seenPhraseKeys.map(phraseKey).filter(Boolean));
  for (const { answers } of rounds) {
    for (const { phrase } of answers) knownKeys.add(phraseKey(phrase));
  }
  if (pendingRound?.phase === 'playing') {
    const revealedCount = pendingRound.answers.length + (pendingRound.feedbackUntil === null ? 1 : 0);
    for (const { phrase } of pendingRound.pool.slice(0, revealedCount)) knownKeys.add(phraseKey(phrase));
  }
  return {
    config,
    activeTeamIndex,
    roundConfig,
    rounds,
    seenPhraseKeys: [...knownKeys],
    betweenRounds,
    pendingRound,
  };
}
