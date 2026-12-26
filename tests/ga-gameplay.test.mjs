import assert from 'node:assert/strict';
import { test } from 'node:test';
import { advanceRound, answerClue, beginRound, matchScreen, secondsLeft } from '../src/gameplay/round.ts';
import { parseSavedMatch, readLocalItem, writeLocalItem } from '../src/gameplay/storage.ts';
import { createTiltGate } from '../src/gameplay/tilt.ts';

function readyMatch() {
  return {
    config: {
      timerDuration: 30,
      teams: [{ id: 'one', name: 'Team 1' }, { id: 'two', name: 'Team 2' }],
      roundsPerTeam: 2,
    },
    activeTeamIndex: 0,
    roundConfig: { categoryIds: ['animals'], difficulty: 'family' },
    rounds: [],
    seenPhraseKeys: [],
    betweenRounds: 'round-setup',
    pendingRound: {
      phase: 'ready',
      pool: ['Sea Otter', 'Tiger', 'Zebra'].map((phrase) => ({
        phrase, category: 'Animals', difficulty: 'family',
      })),
      countdown: { controlMode: 'buttons', startsAt: 3000 },
    },
  };
}

test('reload during feedback preserves the answered clue and the next unseen clue', () => {
  const ready = readyMatch();
  assert.equal(beginRound(ready, 2999), ready);
  const playing = beginRound(ready, 3000);
  assert.equal(playing.pendingRound.deadline, 33000);
  assert.deepEqual(playing.seenPhraseKeys, ['seaotter']);
  const answered = answerClue(playing, 0, true, 3500);
  assert.equal(answerClue(answered, 0, false, 3501), answered);

  const resumed = parseSavedMatch(JSON.stringify(answered));
  assert.equal(resumed.pendingRound.controlMode, 'buttons');
  assert.equal(advanceRound(resumed, 4299, true), resumed);
  assert.equal(advanceRound(resumed, 4300, false), resumed);
  const next = advanceRound(resumed, 4300, true);
  assert.deepEqual(next.seenPhraseKeys, ['seaotter', 'tiger']);
  assert.equal(next.pendingRound.pool[next.pendingRound.answers.length].phrase, 'Tiger');
  assert.deepEqual(next.pendingRound.answers.map(({ phrase }) => phrase), ['Sea Otter']);
  assert.equal(answerClue(next, 0, true, 4300), next);
  assert.equal(answerClue(next, 1, false, 4300).pendingRound.answers[1].phrase, 'Tiger');
});

test('deadline is authoritative at the exact boundary and when recovering an expired round', () => {
  const match = beginRound(readyMatch(), 3000);
  assert.equal(secondsLeft(33000, 32999), 1);
  assert.equal(secondsLeft(33000, 33000), 0);
  const late = answerClue(match, 0, true, 33000);
  assert.deepEqual(late.rounds[0].answers, []);

  const answered = answerClue(match, 0, true, 32999);
  const resumed = parseSavedMatch(JSON.stringify(answered));
  const expired = advanceRound(resumed, 58000, true);
  assert.equal(matchScreen(expired), 'results');
  assert.equal(expired.activeTeamIndex, 1);
  assert.equal(expired.rounds[0].score, 1);
  assert.deepEqual(expired.seenPhraseKeys, ['seaotter']);
  assert.equal(advanceRound(expired, 58001, true), expired);
});

test('last answer remains recoverable but does not duplicate the exhausted result', () => {
  const ready = readyMatch();
  ready.pendingRound.pool = ready.pendingRound.pool.slice(0, 1);
  const playing = beginRound(ready, 3000);
  const answer = answerClue(playing, 0, false, 4000);
  const resumed = parseSavedMatch(JSON.stringify(answer));
  assert.equal(advanceRound(resumed, 4799, true), resumed);
  const finished = advanceRound(resumed, 4800, true);
  assert.equal(finished.rounds[0].exhausted, true);
  assert.equal(finished.rounds[0].answers.length, 1);
  assert.equal(answerClue(finished, 0, true, 4801), finished);
});

test('tilt calibrates once and requires neutral dwell after tilt and manual answers', () => {
  const tilt = createTiltGate();
  assert.deepEqual(tilt.sample(170, 0, true), {});
  assert.deepEqual(tilt.sample(174, 200, true), { calibratedBaseline: 170 });
  assert.deepEqual(tilt.sample(-145, 220, true), { direction: 'down' });
  assert.deepEqual(tilt.sample(-145, 420, false), {});
  assert.deepEqual(tilt.sample(170, 620, false), {});
  assert.deepEqual(tilt.sample(133, 680, true), {}); // Neutral was only momentary.

  assert.deepEqual(tilt.sample(170, 700, false), {});
  assert.deepEqual(tilt.sample(170, 900, false), {});
  assert.deepEqual(tilt.sample(130, 920, true), { direction: 'up' });
  tilt.sample(170, 940, true);
  tilt.sample(170, 1140, true);
  tilt.disarm(); // A manual answer enters feedback, even though the sensor was armed.
  assert.deepEqual(tilt.sample(-145, 1160, false), {});
  assert.deepEqual(tilt.sample(-145, 1360, true), {});
  tilt.sample(170, 1400, false);
  tilt.sample(170, 1600, false);
  assert.deepEqual(tilt.sample(-145, 1620, true), { direction: 'down' });
});

test('restored tilt baseline requires fresh continuous neutral samples', () => {
  const tilt = createTiltGate(90);
  assert.deepEqual(tilt.sample(145, 0, true), {});
  tilt.sample(90, 20, true);
  tilt.sample(90, 300, true); // A long gap cannot prove continuous neutral.
  assert.deepEqual(tilt.sample(145, 310, true), {});
  tilt.sample(90, 320, false);
  tilt.sample(90, 520, false);
  assert.deepEqual(tilt.sample(145, 530, false), {});
  assert.deepEqual(tilt.sample(145, 540, true), {});
});

test('legacy match restores category IDs and rebuilds seen keys without allowing bad saved input', () => {
  const { config } = readyMatch();
  const old = {
    config,
    activeTeamIndex: 1,
    roundConfig: { categories: [{ id: 'animals' }], difficulty: 'family' },
    rounds: [{
      teamId: 'one', teamName: 'Team 1', score: 1,
      answers: [{ phrase: 'Sea Otter', category: 'Animals', difficulty: 'family', correct: true }],
    }],
  };
  const saved = parseSavedMatch(JSON.stringify(old));
  assert.deepEqual(saved.roundConfig.categoryIds, ['animals']);
  assert.deepEqual(saved.seenPhraseKeys, ['seaotter']);
  assert.equal(matchScreen(saved), 'results');

  const match = beginRound(readyMatch(), 3000);
  for (const invalid of [
    { ...old, activeTeamIndex: 3 },
    { ...old, rounds: [{ ...old.rounds[0], answers: [] }] },
    { ...match, pendingRound: { ...match.pendingRound, deadline: 'soon' } },
    { ...match, pendingRound: { ...match.pendingRound, controlMode: 'motion' } },
    { ...match, pendingRound: { ...match.pendingRound, answers: old.rounds[0].answers.map(
      (answer) => ({ ...answer, phrase: 'Incorrectly ordered clue' }),
    ) } },
  ]) {
    assert.equal(parseSavedMatch(JSON.stringify(invalid)), null);
  }
  assert.equal(parseSavedMatch('{garbled'), null);
});

test('saved match settings follow the supported legacy limits', () => {
  const match = readyMatch();
  for (const config of [
    { ...match.config, timerDuration: Number.MAX_SAFE_INTEGER },
    { ...match.config, timerDuration: 45 },
    { ...match.config, roundsPerTeam: 6 },
    { ...match.config, teams: match.config.teams.slice(0, 1) },
    {
      ...match.config,
      teams: Array.from({ length: 5 }, (_, index) => ({ id: `t${index}`, name: `Team ${index}` })),
    },
  ]) {
    assert.equal(parseSavedMatch(JSON.stringify({ ...match, config })), null);
  }
  const advanced = {
    ...match.config, timerDuration: 180, roundsPerTeam: 5,
    teams: Array.from({ length: 4 }, (_, index) => ({ id: `t${index}`, name: `Team ${index}` })),
  };
  assert.deepEqual(parseSavedMatch(JSON.stringify({ ...match, config: advanced })).config, advanced);
});

test('storage access errors do not escape into gameplay or the theme provider', () => {
  const previousWindow = globalThis.window;
  try {
    globalThis.window = {
      get localStorage() { throw new Error('Blocked'); },
    };
    assert.equal(readLocalItem('match'), undefined);
    assert.equal(writeLocalItem('match', '{}'), false);
    assert.equal(writeLocalItem('match', null), false);

    globalThis.window = {
      localStorage: {
        getItem: () => '{}',
        setItem: () => { throw new Error('Full'); },
      },
    };
    assert.equal(readLocalItem('match'), '{}');
    assert.equal(writeLocalItem('match', '{}'), false);
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
  }
});
