import { useEffect, useRef, useState } from 'react';
import type { ControlChoice, ReadyRound } from '../types';
import { CONTROL_NOTICES } from '../gameplay/tilt';
import { useTimer } from '../hooks/useTimer';
import './ReadyScreen.css';

interface ReadyScreenProps {
  teamName: string;
  roundNumber: number;
  totalRounds: number;
  countdown: ReadyRound['countdown'];
  onSelectControl: (choice: ControlChoice) => void;
  onReady: () => void;
  onResetMatch: () => void;
}

type OrientationWindow = Window & {
  DeviceOrientationEvent?: typeof DeviceOrientationEvent & {
    requestPermission?: () => Promise<string>;
  };
};

const PERMISSION_TIMEOUT_MS = 5000;

function requestTiltPermission(signal: AbortSignal): Promise<ControlChoice | null> {
  return new Promise((resolve) => {
    const denied: ControlChoice = { controlMode: 'buttons', controlNotice: 'permission' };
    const timeout = window.setTimeout(() => finish(denied), PERMISSION_TIMEOUT_MS);
    const cancel = () => finish(null);
    function finish(choice: ControlChoice | null) {
      window.clearTimeout(timeout);
      signal.removeEventListener('abort', cancel);
      resolve(choice);
    }
    signal.addEventListener('abort', cancel, { once: true });
    try {
      const orientation = (window as OrientationWindow).DeviceOrientationEvent;
      if (!orientation) {
        finish({ controlMode: 'buttons', controlNotice: 'unavailable' });
      } else if (typeof orientation.requestPermission !== 'function') {
        finish({ controlMode: 'tilt' });
      } else {
        orientation.requestPermission().then(
          (permission) => finish(permission === 'granted' ? { controlMode: 'tilt' } : denied),
          () => finish(denied),
        );
      }
    } catch {
      finish(denied);
    }
  });
}

function ReadyCountdown({ startsAt, onReady }: { startsAt: number; onReady: () => void }) {
  const count = useTimer(startsAt, onReady);
  return (
    <div className="ready-countdown" role="status">
      <span key={count}>{count || 'Go!'}</span>
    </div>
  );
}

export function ReadyScreen({
  teamName, roundNumber, totalRounds, countdown, onSelectControl, onReady, onResetMatch,
}: ReadyScreenProps) {
  const pendingPermission = useRef<AbortController | null>(null);
  const [requestingTilt, setRequestingTilt] = useState(false);

  useEffect(() => () => pendingPermission.current?.abort(), []);

  const playWithTilt = async () => {
    if (pendingPermission.current) return;
    const attempt = new AbortController();
    pendingPermission.current = attempt;
    setRequestingTilt(true);
    const choice = await requestTiltPermission(attempt.signal);
    if (attempt.signal.aborted) return;
    pendingPermission.current = null;
    setRequestingTilt(false);
    if (choice) onSelectControl(choice);
  };

  const playWithButtons = () => {
    pendingPermission.current?.abort();
    pendingPermission.current = null;
    setRequestingTilt(false);
    onSelectControl({ controlMode: 'buttons' });
  };

  return (
    <div className="ready-screen">
      <button className="btn btn-text ready-reset-btn" onClick={onResetMatch}>
        Reset Match
      </button>
      <div className="ready-instruction">
        <span className="ready-phone-icon" aria-hidden="true">📱</span>
        <h2>{teamName} is up!</h2>
        <p className="ready-hint">Round {roundNumber} of {totalRounds}</p>
        {countdown?.controlMode === 'buttons' ? (
          <p>Use Correct or Pass to answer.</p>
        ) : (
          <>
            <p>For tilt, place the phone on your forehead</p>
            <p className="ready-hint">Screen facing outward. Hold still to calibrate.</p>
          </>
        )}
        {(requestingTilt || countdown?.controlNotice) && (
          <p className="ready-hint" role="status">
            {countdown?.controlNotice
              ? CONTROL_NOTICES[countdown.controlNotice]
              : 'Waiting for tilt permission. You can play with buttons instead.'}
          </p>
        )}
      </div>
      {countdown ? (
        <ReadyCountdown startsAt={countdown.startsAt} onReady={onReady} />
      ) : (
        <>
          <button
            className="btn btn-primary btn-large ready-start-btn"
            onClick={playWithTilt}
            disabled={requestingTilt}
          >
            Play with tilt
          </button>
          <button className="btn btn-text" onClick={playWithButtons}>
            Play with buttons
          </button>
        </>
      )}
    </div>
  );
}
