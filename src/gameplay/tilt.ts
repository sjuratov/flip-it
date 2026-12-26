import type { ControlNotice, TiltDirection } from '../types';

const NEUTRAL_WINDOW = 12;
const NEUTRAL_DWELL_MS = 200;
const MAX_SAMPLE_GAP_MS = 250;
const TILT_THRESHOLD = 35;

export const CONTROL_NOTICES: Record<ControlNotice, string> = {
  permission: 'Tilt permission was not granted. Using buttons for this round.',
  unavailable: 'Tilt controls are not available here. Using buttons for this round.',
  'no-samples': 'No tilt data received. Using buttons for this round.',
};

export function isTiltAngle(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= -180 && value <= 180;
}

function angleDelta(beta: number, baseline: number) {
  return ((beta - baseline + 540) % 360) - 180;
}

export function createTiltGate(initialBaseline?: number) {
  let baseline = initialBaseline;
  let candidate: number | undefined;
  let neutralSince: number | undefined;
  let lastSample: number | undefined;
  let armed = false;

  function disarm() {
    armed = false;
    neutralSince = undefined;
    candidate = undefined;
  }

  function sample(beta: number, now: number, enabled: boolean): {
    direction?: TiltDirection;
    calibratedBaseline?: number;
  } {
    if (lastSample !== undefined && now - lastSample > MAX_SAMPLE_GAP_MS) disarm();
    lastSample = now;

    if (baseline === undefined) {
      if (candidate === undefined || Math.abs(angleDelta(beta, candidate)) > NEUTRAL_WINDOW) {
        candidate = beta;
        neutralSince = now;
      } else if (neutralSince !== undefined && now - neutralSince >= NEUTRAL_DWELL_MS) {
        baseline = candidate;
        armed = true;
        return { calibratedBaseline: baseline };
      }
      return {};
    }

    const delta = angleDelta(beta, baseline);
    if (Math.abs(delta) <= NEUTRAL_WINDOW) {
      neutralSince ??= now;
      if (now - neutralSince >= NEUTRAL_DWELL_MS) armed = true;
    } else {
      neutralSince = undefined;
      if (Math.abs(delta) > TILT_THRESHOLD && armed) {
        disarm();
        if (enabled) return { direction: delta > 0 ? 'down' : 'up' };
      }
    }
    return {};
  }

  return { sample, disarm };
}
