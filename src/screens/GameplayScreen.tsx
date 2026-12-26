import { useState, useEffect, useCallback, useRef } from 'react';
import type { RoundPhrase, AnswerResult } from '../types';
import { phraseKey } from '../data/roundPhrases';
import { useTimer } from '../hooks/useTimer';
import { useTilt } from '../hooks/useTilt';
import './GameplayScreen.css';

interface GameplayScreenProps {
  phrasePool: RoundPhrase[];
  timerDuration: number;
  teamName: string;
  roundNumber: number;
  totalRounds: number;
  onFinish: (results: AnswerResult[], exhausted: boolean) => void;
  onPhraseShown: (key: string) => void;
  onResetMatch: () => void;
}

export function GameplayScreen({
  phrasePool,
  timerDuration,
  teamName,
  roundNumber,
  totalRounds,
  onFinish,
  onPhraseShown,
  onResetMatch,
}: GameplayScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<AnswerResult[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const answeredRef = useRef(false);

  const { timeLeft, isExpired, start: startTimer } = useTimer(timerDuration);
  const current = phrasePool[currentIndex];
  const exhausted = !current || (feedback !== null && currentIndex === phrasePool.length - 1);
  const canAnswer = !isExpired && !exhausted && feedback === null;

  useEffect(() => {
    startTimer();
  }, [startTimer]);

  useEffect(() => {
    if (current && !isExpired) onPhraseShown(phraseKey(current.phrase));
  }, [current, isExpired, onPhraseShown]);

  useEffect(() => {
    if (!feedback || isExpired || exhausted) return;
    const timeout = setTimeout(() => {
      answeredRef.current = false;
      setFeedback(null);
      setCurrentIndex((prev) => prev + 1);
    }, 800);
    return () => clearTimeout(timeout);
  }, [feedback, isExpired, exhausted]);

  const handleAnswer = useCallback(
    (correct: boolean) => {
      if (!canAnswer || !current || answeredRef.current) return;
      answeredRef.current = true;
      setResults((prev) => [...prev, { ...current, correct }]);
      setFeedback(correct ? 'correct' : 'wrong');
    },
    [canAnswer, current],
  );

  const handleTilt = useCallback(
    (dir: 'up' | 'down') => {
      handleAnswer(dir === 'down');
    },
    [handleAnswer],
  );

  const { triggerManual } =
    useTilt({
      enabled: canAnswer,
      onTilt: handleTilt,
    });

  useEffect(() => {
    if (isExpired || exhausted) {
      const timeout = setTimeout(() => onFinish(results, exhausted), exhausted ? 800 : 500);
      return () => clearTimeout(timeout);
    }
  }, [isExpired, exhausted, onFinish, results]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const feedbackClass = feedback
    ? feedback === 'correct'
      ? 'gameplay-correct'
      : 'gameplay-wrong'
    : '';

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
        <div className="gameplay-timer">{formatTime(timeLeft)}</div>
      </div>

      <div className="gameplay-phrase-container">
        <div className="gameplay-phrase" key={currentIndex}>
          {feedback === 'correct'
            ? '✅'
            : feedback === 'wrong'
              ? '❌'
              : isExpired
                ? 'Time is up!'
                : current?.phrase}
        </div>
        {canAnswer && (
          <p className="gameplay-hint">
            Tilt down = correct &nbsp;·&nbsp; Tilt up = pass
          </p>
        )}
      </div>

      <div className="gameplay-score">
        <span className="score-correct">
          ✓ {results.filter((r) => r.correct).length}
        </span>
        <span className="score-wrong">
          ✗ {results.filter((r) => !r.correct).length}
        </span>
      </div>

      {/* Manual answer buttons */}
      <div className="gameplay-buttons">
        <button
          className="btn btn-correct"
          onClick={() => triggerManual('down')}
          disabled={!canAnswer}
        >
          ✓ Correct
        </button>
        <button
          className="btn btn-wrong"
          onClick={() => triggerManual('up')}
          disabled={!canAnswer}
        >
          ✗ Pass
        </button>
      </div>
    </div>
  );
}
