import type { MatchState, PlayingRound, Screen } from '../types';
import { phraseKey } from '../data/roundPhrases.ts';

const FEEDBACK_MS = 800;

export function secondsLeft(deadline: number, now: number): number {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function matchScreen(match: MatchState): Screen {
  if (!match.pendingRound) return match.betweenRounds;
  return match.pendingRound.phase === 'playing' ? 'gameplay' : 'ready';
}

function showClue(match: MatchState, round: PlayingRound): MatchState {
  const key = phraseKey(round.pool[round.answers.length].phrase);
  return {
    ...match,
    pendingRound: round,
    seenPhraseKeys: match.seenPhraseKeys.includes(key)
      ? match.seenPhraseKeys
      : [...match.seenPhraseKeys, key],
  };
}

export function beginRound(match: MatchState, now: number): MatchState {
  const pending = match.pendingRound;
  if (pending?.phase !== 'ready' || !pending.countdown || now < pending.countdown.startsAt) {
    return match;
  }
  const { controlMode, controlNotice } = pending.countdown;
  return showClue(match, {
    phase: 'playing',
    pool: pending.pool,
    deadline: now + match.config.timerDuration * 1000,
    controlMode,
    controlNotice,
    answers: [],
    feedbackUntil: null,
  });
}

function finishRound(match: MatchState, round: PlayingRound): MatchState {
  const team = match.config.teams[match.activeTeamIndex];
  return {
    ...match,
    betweenRounds: 'results',
    pendingRound: null,
    activeTeamIndex: (match.activeTeamIndex + 1) % match.config.teams.length,
    rounds: [
      ...match.rounds,
      {
        teamId: team.id,
        teamName: team.name,
        answers: round.answers,
        score: round.answers.filter(({ correct }) => correct).length,
        exhausted: round.answers.length === round.pool.length,
      },
    ],
  };
}

export function advanceRound(match: MatchState, now: number, canReveal: boolean): MatchState {
  const round = match.pendingRound;
  if (round?.phase !== 'playing') return match;
  if (now >= round.deadline) return finishRound(match, round);
  if (round.feedbackUntil === null || now < round.feedbackUntil) return match;
  if (round.answers.length === round.pool.length) return finishRound(match, round);
  return canReveal ? showClue(match, { ...round, feedbackUntil: null }) : match;
}

export function answerClue(
  match: MatchState,
  clueIndex: number,
  correct: boolean,
  now: number,
): MatchState {
  const round = match.pendingRound;
  if (round?.phase !== 'playing') return match;
  if (now >= round.deadline) return finishRound(match, round);
  if (round.feedbackUntil !== null || clueIndex !== round.answers.length) return match;

  return {
    ...match,
    pendingRound: {
      ...round,
      answers: [...round.answers, { ...round.pool[clueIndex], correct }],
      feedbackUntil: now + FEEDBACK_MS,
    },
  };
}
