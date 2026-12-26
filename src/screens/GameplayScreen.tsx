import type { PlayingRound } from '../types';
import { CONTROL_NOTICES } from '../gameplay/tilt';
import { useTimer } from '../hooks/useTimer';
import { useTilt } from '../hooks/useTilt';
import './GameplayScreen.css';

interface GameplayScreenProps {
  round: PlayingRound;
  teamName: string;
  roundNumber: number;
  totalRounds: number;
  onWake: () => void;
  onAnswer: (clueIndex: number, correct: boolean) => boolean;
  onTiltCalibrate: (baseline: number) => void;
  onTiltUnavailable: () => void;
  onResetMatch: () => void;
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
}

export function GameplayScreen({
  round, teamName, roundNumber, totalRounds, onWake, onAnswer, onTiltCalibrate,
  onTiltUnavailable, onResetMatch,
}: GameplayScreenProps) {
  const { answers, controlMode, controlNotice, deadline, feedbackUntil, pool, tiltBaseline } = round;
  const timeLeft = useTimer(deadline, onWake, feedbackUntil);
  const feedback = feedbackUntil === null ? undefined : answers.at(-1);
  const currentIndex = answers.length - (feedback ? 1 : 0);
  const current = pool[currentIndex];
  const canAnswer = timeLeft > 0 && !feedback && Boolean(current);
  const correctCount = answers.filter(({ correct }) => correct).length;
  const disarm = useTilt({
    listening: controlMode === 'tilt',
    enabled: canAnswer,
    savedBaseline: tiltBaseline,
    onTilt: (direction) => onAnswer(currentIndex, direction === 'down'),
    onCalibrate: onTiltCalibrate,
    onUnavailable: onTiltUnavailable,
  });
  const answerManually = (correct: boolean) => {
    if (canAnswer && onAnswer(currentIndex, correct)) disarm();
  };
  const feedbackClass = feedback ? (feedback.correct ? 'gameplay-correct' : 'gameplay-wrong') : '';

  return (
    <div className={`gameplay-screen ${feedbackClass}`}>
      <div className="gameplay-topbar">
        <button className="btn btn-text" onClick={onResetMatch}>
          Reset Match
        </button>
        <div className="gameplay-turn-info">
          <strong>{teamName}</strong>
          <span>Round {roundNumber} of {totalRounds}</span>
        </div>
        <div className="gameplay-timer" role="timer" aria-label="Time left">{formatTime(timeLeft)}</div>
      </div>

      <div className="gameplay-phrase-container" aria-live="polite">
        <div className="gameplay-phrase" key={currentIndex}>
          {timeLeft === 0 ? 'Time is up!' : feedback ? (
            <span role="img" aria-label={feedback.correct ? 'Correct' : 'Passed'}>
              {feedback.correct ? '✅' : '❌'}
            </span>
          ) : current?.phrase}
        </div>
        {controlNotice ? (
          <p className="gameplay-hint">{CONTROL_NOTICES[controlNotice]}</p>
        ) : canAnswer && (
          <p className="gameplay-hint">
            {controlMode === 'tilt'
              ? 'Tilt down = correct · Tilt up = pass'
              : 'Use Correct or Pass to answer'}
          </p>
        )}
      </div>

      <div className="gameplay-score" role="group"
        aria-label={`Round score: ${correctCount} correct, ${answers.length - correctCount} passed`}>
        <span className="score-correct" aria-hidden="true">✓ {correctCount}</span>
        <span className="score-wrong" aria-hidden="true">✗ {answers.length - correctCount}</span>
      </div>

      <div className="gameplay-buttons">
        <button
          className="btn btn-correct"
          onClick={() => answerManually(true)}
          aria-disabled={!canAnswer}
        >
          ✓ Correct
        </button>
        <button
          className="btn btn-wrong"
          onClick={() => answerManually(false)}
          aria-disabled={!canAnswer}
        >
          ✗ Pass
        </button>
      </div>
    </div>
  );
}
