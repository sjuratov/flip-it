import { useEffect, useState } from 'react';
import { secondsLeft } from '../gameplay/round';

export function useTimer(deadline: number, onWake: () => void, feedbackUntil: number | null = null) {
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    let timeout: number | undefined;
    const tick = () => {
      window.clearTimeout(timeout);
      const current = Date.now();
      setNow(current);
      if (current >= deadline || (feedbackUntil !== null && current >= feedbackUntil)) onWake();
      if (current < deadline) {
        const nextSecond = deadline - (secondsLeft(deadline, current) - 1) * 1000;
        const nextWake = feedbackUntil !== null && feedbackUntil > current
          ? Math.min(nextSecond, feedbackUntil)
          : nextSecond;
        timeout = window.setTimeout(tick, nextWake - current);
      }
    };
    timeout = window.setTimeout(tick, 0);
    document.addEventListener('visibilitychange', tick);
    window.addEventListener('pageshow', tick);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener('visibilitychange', tick);
      window.removeEventListener('pageshow', tick);
    };
  }, [deadline, feedbackUntil, onWake]);

  return secondsLeft(deadline, now);
}
