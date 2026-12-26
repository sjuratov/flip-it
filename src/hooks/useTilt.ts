import { useCallback, useEffect, useEffectEvent, useRef } from 'react';
import type { TiltDirection } from '../types';
import { createTiltGate, isTiltAngle } from '../gameplay/tilt';

interface UseTiltOptions {
  listening: boolean;
  enabled: boolean;
  savedBaseline?: number;
  onTilt: (direction: TiltDirection) => void;
  onCalibrate: (baseline: number) => void;
  onUnavailable: () => void;
}

const SAMPLE_TIMEOUT_MS = 1500;

export function useTilt({
  listening, enabled, savedBaseline, onTilt, onCalibrate, onUnavailable,
}: UseTiltOptions) {
  const gateRef = useRef<ReturnType<typeof createTiltGate> | null>(null);
  const createGate = useEffectEvent(() => createTiltGate(savedBaseline));
  const handleSample = useEffectEvent((beta: number) => {
    if (document.hidden) return;
    const result = gateRef.current?.sample(beta, performance.now(), enabled);
    if (result?.calibratedBaseline !== undefined) onCalibrate(result.calibratedBaseline);
    if (result?.direction) onTilt(result.direction);
  });
  const handleUnavailable = useEffectEvent(onUnavailable);

  const disarm = useCallback(() => gateRef.current?.disarm(), []);

  useEffect(() => {
    if (!listening) return;
    gateRef.current = createGate();
    let hasSample = false;
    let timeout: number | undefined;
    const onVisibility = () => {
      disarm();
      window.clearTimeout(timeout);
      if (!document.hidden && !hasSample) {
        timeout = window.setTimeout(() => handleUnavailable(), SAMPLE_TIMEOUT_MS);
      }
    };
    const handleOrientation = ({ beta }: DeviceOrientationEvent) => {
      if (document.hidden || !isTiltAngle(beta)) return;
      hasSample = true;
      window.clearTimeout(timeout);
      handleSample(beta);
    };
    window.addEventListener('deviceorientation', handleOrientation);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pageshow', onVisibility);
    onVisibility();
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('deviceorientation', handleOrientation);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pageshow', onVisibility);
      gateRef.current = null;
    };
  }, [disarm, listening]);

  return disarm;
}
