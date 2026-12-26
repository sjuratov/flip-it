import { useState, useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { ControlChoice, GameConfig, MatchState, RoundConfig } from './types';
import { categories } from './data/categories';
import { getRoundPhrases, shufflePhrases } from './data/roundPhrases';
import { advanceRound, answerClue, beginRound, matchScreen } from './gameplay/round';
import { parseSavedMatch, readLocalItem, writeLocalItem } from './gameplay/storage';
import { MATCH_STORAGE_KEY } from './site';
import { ThemeProvider } from './hooks/ThemeProvider';
import { ThemeToggle } from './screens/ThemeToggle';
import { HomeScreen } from './screens/HomeScreen';
import { SetupScreen } from './screens/SetupScreen';
import { RoundSetupScreen } from './screens/RoundSetupScreen';
import { ReadyScreen } from './screens/ReadyScreen';
import { GameplayScreen } from './screens/GameplayScreen';
import { ResultsScreen } from './screens/ResultsScreen';

interface AppState {
  match: MatchState | null;
  emptyScreen: 'home' | 'setup';
  storageAvailable: boolean;
  invalidSavedMatch: boolean;
  needsSave: boolean;
}

function loadApp(): AppState {
  const raw = readLocalItem(MATCH_STORAGE_KEY);
  const saved = typeof raw === 'string' ? parseSavedMatch(raw) : null;
  const match = saved ? advanceRound(saved, Date.now(), !document.hidden) : null;
  const invalidSavedMatch = typeof raw === 'string' && !saved;
  return {
    match,
    emptyScreen: 'home',
    storageAvailable: raw !== undefined,
    invalidSavedMatch,
    needsSave: invalidSavedMatch || match !== saved,
  };
}

function App() {
  const [app, setApp] = useState(loadApp);
  const appRef = useRef(app);
  const mainRef = useRef<HTMLElement>(null);
  const { match: matchState, emptyScreen, storageAvailable, invalidSavedMatch } = app;
  const screen = matchState ? matchScreen(matchState) : emptyScreen;

  const commit = useCallback((match: MatchState | null, nextEmptyScreen?: AppState['emptyScreen']) => {
    const current = appRef.current;
    const saved = writeLocalItem(MATCH_STORAGE_KEY, match ? JSON.stringify(match) : null);
    const next: AppState = {
      match,
      emptyScreen: nextEmptyScreen ?? current.emptyScreen,
      storageAvailable: current.storageAvailable && saved,
      invalidSavedMatch: current.invalidSavedMatch && !match && nextEmptyScreen === undefined,
      needsSave: false,
    };
    appRef.current = next;
    setApp(next);
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const current = appRef.current;
      if (current.needsSave) commit(current.match);
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [commit]);

  useLayoutEffect(() => {
    const main = mainRef.current;
    const heading = main?.querySelector<HTMLElement>('h1, h2');
    heading?.setAttribute('tabindex', '-1');
    window.scrollTo(0, 0);
    (heading ?? main)?.focus({ preventScroll: true });
  }, [screen]);

  const handleStart = (config: GameConfig) => {
    commit({
      config,
      activeTeamIndex: 0,
      roundConfig: null,
      rounds: [],
      seenPhraseKeys: [],
      betweenRounds: 'round-setup',
      pendingRound: null,
    });
  };

  const handleStartRound = (roundConfig: RoundConfig) => {
    const match = appRef.current.match;
    if (!match || matchScreen(match) !== 'round-setup') return;
    const pool = getRoundPhrases(categories, roundConfig, match.seenPhraseKeys);
    if (!pool.length) return;
    commit({
      ...match,
      roundConfig,
      pendingRound: { phase: 'ready', pool: shufflePhrases(pool), countdown: null },
    });
  };

  const handleSelectControl = (choice: ControlChoice) => {
    const match = appRef.current.match;
    if (match?.pendingRound?.phase !== 'ready' || match.pendingRound.countdown) return;
    commit({
      ...match,
      pendingRound: {
        ...match.pendingRound,
        countdown: { ...choice, startsAt: Date.now() + 3000 },
      },
    });
  };

  const handleWake = useCallback(() => {
    const match = appRef.current.match;
    if (!match) return;
    const now = Date.now();
    const next = match.pendingRound?.phase === 'ready' && !document.hidden
      ? beginRound(match, now)
      : advanceRound(match, now, !document.hidden);
    if (next !== match) commit(next);
  }, [commit]);

  const handleAnswer = (index: number, correct: boolean) => {
    const match = appRef.current.match;
    if (!match || document.hidden) return false;
    const next = answerClue(match, index, correct, Date.now());
    if (next === match) return false;
    commit(next);
    return next.pendingRound?.phase === 'playing';
  };

  const handleCalibrate = (baseline: number) => {
    const match = appRef.current.match;
    const pendingRound = match?.pendingRound;
    if (match && pendingRound?.phase === 'playing' && pendingRound.controlMode === 'tilt' &&
      pendingRound.tiltBaseline === undefined) {
      commit({ ...match, pendingRound: { ...pendingRound, tiltBaseline: baseline } });
    }
  };

  const handleTiltUnavailable = () => {
    const match = appRef.current.match;
    const pendingRound = match?.pendingRound;
    if (match && pendingRound?.phase === 'playing' && pendingRound.controlMode === 'tilt') {
      commit({
        ...match,
        pendingRound: { ...pendingRound, controlMode: 'buttons', controlNotice: 'no-samples' },
      });
    }
  };

  const handleNextRound = () => {
    const match = appRef.current.match;
    if (match) commit({ ...match, betweenRounds: 'round-setup' });
  };

  const handleResetMatch = () => {
    if (window.confirm('Reset the whole match? Scores and round history will be lost.')) {
      commit(null, 'setup');
    }
  };

  const activeTeam = matchState?.config.teams[matchState.activeTeamIndex];
  const totalRounds = matchState
    ? matchState.config.teams.length * matchState.config.roundsPerTeam
    : 0;
  const currentRoundNumber = matchState ? matchState.rounds.length + 1 : 1;
  const pendingRound = matchState?.pendingRound;

  return (
    <ThemeProvider>
      {screen !== 'gameplay' && <ThemeToggle />}
      <main id="main-content" className="app-main" tabIndex={-1} ref={mainRef}>
        {!storageAvailable && (
          <p className="storage-warning" role="status">
            Browser storage is unavailable. You can keep playing, but new progress may not survive a reload.
          </p>
        )}
        {invalidSavedMatch && (
          <p className="storage-warning" role="status">
            The saved match was invalid and could not be restored. You can start a new match.
          </p>
        )}
        {screen === 'home' && <HomeScreen onPlay={() => commit(null, 'setup')} />}
        {screen === 'setup' && (
          <SetupScreen onStart={handleStart} onBack={() => commit(null, 'home')} />
        )}
        {screen === 'round-setup' && matchState && activeTeam && (
          <RoundSetupScreen
            teamName={activeTeam.name}
            roundNumber={currentRoundNumber}
            totalRounds={totalRounds}
            initialConfig={matchState.roundConfig}
            seenPhraseKeys={matchState.seenPhraseKeys}
            onStartRound={handleStartRound}
            onResetMatch={handleResetMatch}
          />
        )}
        {pendingRound?.phase === 'ready' && activeTeam && (
          <ReadyScreen
            teamName={activeTeam.name}
            roundNumber={currentRoundNumber}
            totalRounds={totalRounds}
            countdown={pendingRound.countdown}
            onSelectControl={handleSelectControl}
            onReady={handleWake}
            onResetMatch={handleResetMatch}
          />
        )}
        {pendingRound?.phase === 'playing' && activeTeam && (
          <GameplayScreen
            round={pendingRound}
            teamName={activeTeam.name}
            roundNumber={currentRoundNumber}
            totalRounds={totalRounds}
            onWake={handleWake}
            onAnswer={handleAnswer}
            onTiltCalibrate={handleCalibrate}
            onTiltUnavailable={handleTiltUnavailable}
            onResetMatch={handleResetMatch}
          />
        )}
        {screen === 'results' && matchState && (
          <ResultsScreen
            matchState={matchState}
            isMatchComplete={matchState.rounds.length >= totalRounds}
            onNextRound={handleNextRound}
            onResetMatch={handleResetMatch}
          />
        )}
      </main>
    </ThemeProvider>
  );
}

export default App;
