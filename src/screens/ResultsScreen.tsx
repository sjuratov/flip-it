import type { Difficulty, MatchState } from '../types';
import './ResultsScreen.css';

interface ResultsScreenProps {
  matchState: MatchState;
  isMatchComplete: boolean;
  onNextRound: () => void;
  onResetMatch: () => void;
}

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  family: 'Family Fun',
  'brain-burn': 'Brain Burn',
  genius: 'Genius Mode',
};

export function ResultsScreen({
  matchState,
  isMatchComplete,
  onNextRound,
  onResetMatch,
}: ResultsScreenProps) {
  const latestRound = matchState.rounds.at(-1);
  const results = latestRound?.answers ?? [];
  const correct = latestRound?.score ?? 0;
  const wrong = results.filter((r) => !r.correct).length;
  const nextTeam = matchState.config.teams[matchState.activeTeamIndex];
  const totalRounds =
    matchState.config.teams.length * matchState.config.roundsPerTeam;
  const latestRoundNumber = matchState.rounds.length;

  const teamTotals = matchState.config.teams.map((team) => ({
    ...team,
    score: matchState.rounds
      .filter((round) => round.teamId === team.id)
      .reduce((sum, round) => sum + round.score, 0),
  }));
  const highScore = Math.max(...teamTotals.map((team) => team.score));
  const winners = teamTotals.filter((team) => team.score === highScore);

  return (
    <div className="results-screen">
      <h2 className="results-title">
        {isMatchComplete ? 'Final Results!' : 'Round Over!'}
      </h2>
      {latestRound && (
        <p className="results-subtitle">
          Round {latestRoundNumber} of {totalRounds}: {latestRound.teamName}{' '}
          scored {latestRound.score} point
          {latestRound.score === 1 ? '' : 's'}
        </p>
      )}
      {latestRound?.exhausted && (
        <p className="results-subtitle">No more phrases for this round&apos;s settings.</p>
      )}

      {isMatchComplete && (
        <div className="winner-banner">
          {winners.length === 1
            ? `🏆 Winner: ${winners[0].name}`
            : `🤝 Tie game: ${winners.map((team) => team.name).join(', ')}`}
        </div>
      )}

      <div className="results-summary">
        <div className="results-stat results-stat-correct">
          <span className="results-stat-number">{correct}</span>
          <span className="results-stat-label">Correct</span>
        </div>
        <div className="results-stat results-stat-wrong">
          <span className="results-stat-number">{wrong}</span>
          <span className="results-stat-label">Wrong</span>
        </div>
      </div>

      {!isMatchComplete ? (
        <button className="btn btn-primary btn-large" onClick={onNextRound}>
          Configure Next Round: {nextTeam.name}
        </button>
      ) : (
        <button className="btn btn-primary btn-large" onClick={onResetMatch}>
          New Match
        </button>
      )}

      <section className="match-scoreboard">
        <h3>Match Score</h3>
        <div className="team-score-list">
          {teamTotals.map((team) => (
            <div className="team-score-item" key={team.id}>
              <span>
                {team.name}
                <small>
                  {matchState.rounds.filter((round) => round.teamId === team.id).length}
                  /{matchState.config.roundsPerTeam} rounds played
                </small>
              </span>
              <strong>{team.score}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="round-history">
        <h3>Round History</h3>
        <div className="round-history-list">
          {matchState.rounds.map((round, index) => (
            <div className="round-history-item" key={`${round.teamId}-${index}`}>
              <span>Round {index + 1}: {round.teamName}</span>
              <strong>+{round.score}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="results-list">
        {results.map((r, i) => (
          <div
            key={i}
            className={`results-item ${r.correct ? 'results-item-correct' : 'results-item-wrong'}`}
          >
            <span className="results-item-icon" aria-hidden="true">
              {r.correct ? '✓' : '✗'}
            </span>
            <span className="results-item-phrase">
              <span className="sr-only">{r.correct ? 'Correct: ' : 'Passed: '}</span>
              {r.phrase}
            </span>
            <span className="results-item-category">({r.category})</span>
            <span className="results-item-difficulty">
              {DIFFICULTY_LABELS[r.difficulty]}
            </span>
          </div>
        ))}
      </div>

      {!isMatchComplete && <button className="btn btn-text" onClick={onResetMatch}>Reset Match</button>}
    </div>
  );
}
