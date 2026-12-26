import { useState, useCallback, useEffect } from 'react';
import type { Screen, GameConfig, AnswerResult, MatchState, RoundConfig, RoundPhrase } from './types';
import { categories } from './data/categories';
import { getRoundPhrases, phraseKey, shufflePhrases } from './data/roundPhrases';
import { ThemeProvider } from './hooks/ThemeProvider';
import { ThemeToggle } from './screens/ThemeToggle';
import { HomeScreen } from './screens/HomeScreen';
import { SetupScreen } from './screens/SetupScreen';
import { RoundSetupScreen } from './screens/RoundSetupScreen';
import { ReadyScreen } from './screens/ReadyScreen';
import { GameplayScreen } from './screens/GameplayScreen';
import { ResultsScreen } from './screens/ResultsScreen';

const MATCH_STORAGE_KEY = 'flip-it-match-state';

function loadSavedMatch(): MatchState | null {
  const saved = localStorage.getItem(MATCH_STORAGE_KEY);
  if (!saved) return null;
  try {
    const match = JSON.parse(saved) as Omit<MatchState, 'roundConfig' | 'seenPhraseKeys'> & {
      roundConfig: (Pick<RoundConfig, 'difficulty'> & {
        categoryIds?: string[];
        categories?: { id: string }[];
      }) | null;
      seenPhraseKeys?: string[];
    };
    const hasMatchConfig = Boolean(
      match.config?.teams?.length &&
        match.config?.timerDuration &&
        match.config?.roundsPerTeam,
    );
    if (!hasMatchConfig || !Array.isArray(match.rounds)) {
      localStorage.removeItem(MATCH_STORAGE_KEY);
      return null;
    }
    const categoryIds = match.roundConfig?.categoryIds ??
      match.roundConfig?.categories?.map(({ id }) => id) ?? [];
    return {
      ...match,
      roundConfig: match.roundConfig && categoryIds.length
        ? { categoryIds, difficulty: match.roundConfig.difficulty }
        : null,
      seenPhraseKeys: [...new Set([
        ...(match.seenPhraseKeys ?? []),
        ...match.rounds.flatMap(({ answers }) => answers.map(({ phrase }) => phraseKey(phrase))),
      ])],
    };
  } catch {
    localStorage.removeItem(MATCH_STORAGE_KEY);
    return null;
  }
}

function saveMatch(match: MatchState | null) {
  if (match) {
    localStorage.setItem(MATCH_STORAGE_KEY, JSON.stringify(match));
  } else {
    localStorage.removeItem(MATCH_STORAGE_KEY);
  }
}

function App() {
  const [matchState, setMatchState] = useState(loadSavedMatch);
  const [screen, setScreen] = useState<Screen>(
    () => !matchState ? 'home' : matchState.rounds.length ? 'results' : 'round-setup',
  );
  const [roundPhrases, setRoundPhrases] = useState<RoundPhrase[]>([]);

  useEffect(() => saveMatch(matchState), [matchState]);

  const handlePlay = () => setScreen('setup');

  const handleStart = (config: GameConfig) => {
    const nextMatch: MatchState = {
      config,
      activeTeamIndex: 0,
      roundConfig: null,
      rounds: [],
      seenPhraseKeys: [],
    };
    setMatchState(nextMatch);
    setScreen('round-setup');
  };

  const handleStartRound = (roundConfig: RoundConfig) => {
    if (!matchState) return;
    const pool = getRoundPhrases(categories, roundConfig, matchState.seenPhraseKeys);
    if (!pool.length) return;
    setRoundPhrases(shufflePhrases(pool));
    setMatchState({ ...matchState, roundConfig });
    setScreen('ready');
  };

  const handleReady = useCallback(() => setScreen('gameplay'), []);

  const handlePhraseShown = useCallback((key: string) => {
    setMatchState((current) => {
      if (!current || current.seenPhraseKeys.includes(key)) return current;
      return { ...current, seenPhraseKeys: [...current.seenPhraseKeys, key] };
    });
  }, []);

  const handleFinish = useCallback((r: AnswerResult[], exhausted: boolean) => {
    setMatchState((current) => {
      if (!current) return current;
      const activeTeam = current.config.teams[current.activeTeamIndex];
      return {
        ...current,
        activeTeamIndex:
          (current.activeTeamIndex + 1) % current.config.teams.length,
        rounds: [
          ...current.rounds,
          {
            teamId: activeTeam.id,
            teamName: activeTeam.name,
            answers: r,
            score: r.filter((answer) => answer.correct).length,
            exhausted,
          },
        ],
      };
    });
    setScreen('results');
  }, []);

  const handleNextRound = () => {
    setScreen('round-setup');
  };

  const handleResetMatch = () => {
    if (
      !window.confirm('Reset the whole match? Scores and round history will be lost.')
    ) {
      return;
    }
    setMatchState(null);
    setScreen('setup');
  };

  const handleBackToHome = () => {
    setMatchState(null);
    setScreen('home');
  };

  const activeTeam = matchState?.config.teams[matchState.activeTeamIndex];
  const totalRounds = matchState
    ? matchState.config.teams.length * matchState.config.roundsPerTeam
    : 0;
  const currentRoundNumber = matchState ? matchState.rounds.length + 1 : 1;
  const isMatchComplete = matchState
    ? matchState.rounds.length >= totalRounds
    : false;

  return (
    <ThemeProvider>
      <ThemeToggle />
      {screen === 'home' && <HomeScreen onPlay={handlePlay} />}
      {screen === 'setup' && (
        <SetupScreen onStart={handleStart} onBack={handleBackToHome} />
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
      {screen === 'ready' && activeTeam && (
        <ReadyScreen
          teamName={activeTeam.name}
          roundNumber={currentRoundNumber}
          totalRounds={totalRounds}
          onReady={handleReady}
          onResetMatch={handleResetMatch}
        />
      )}
      {screen === 'gameplay' && matchState && matchState.roundConfig && activeTeam && (
        <GameplayScreen
          phrasePool={roundPhrases}
          timerDuration={matchState.config.timerDuration}
          teamName={activeTeam.name}
          roundNumber={currentRoundNumber}
          totalRounds={totalRounds}
          onFinish={handleFinish}
          onPhraseShown={handlePhraseShown}
          onResetMatch={handleResetMatch}
        />
      )}
      {screen === 'results' && matchState && (
        <ResultsScreen
          matchState={matchState}
          isMatchComplete={isMatchComplete}
          onNextRound={handleNextRound}
          onResetMatch={handleResetMatch}
        />
      )}
    </ThemeProvider>
  );
}

export default App;
