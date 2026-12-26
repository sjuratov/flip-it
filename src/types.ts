export type Difficulty = 'family' | 'brain-burn' | 'genius';

export type DifficultySelection = Difficulty | 'chaos';

export interface Phrase {
  text: string;
  difficulty: Difficulty;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  phrases: Phrase[];
}

export interface GameConfig {
  timerDuration: number; // seconds
  teams: Team[];
  roundsPerTeam: number;
}

export interface RoundConfig {
  categoryIds: string[];
  difficulty: DifficultySelection;
}

export interface RoundPhrase {
  phrase: string;
  category: string;
  difficulty: Difficulty;
}

export interface AnswerResult extends RoundPhrase {
  correct: boolean;
}

export interface Team {
  id: string;
  name: string;
}

export interface RoundResult {
  teamId: string;
  teamName: string;
  answers: AnswerResult[];
  score: number;
  exhausted?: boolean;
}

export type ControlMode = 'tilt' | 'buttons';

export type ControlNotice = 'permission' | 'unavailable' | 'no-samples';

export interface ControlChoice {
  controlMode: ControlMode;
  controlNotice?: ControlNotice;
}

export interface ReadyRound {
  phase: 'ready';
  pool: RoundPhrase[];
  countdown: (ControlChoice & { startsAt: number }) | null;
}

export interface PlayingRound extends ControlChoice {
  phase: 'playing';
  pool: RoundPhrase[];
  deadline: number;
  answers: AnswerResult[];
  feedbackUntil: number | null;
  tiltBaseline?: number;
}

export interface MatchState {
  config: GameConfig;
  activeTeamIndex: number;
  roundConfig: RoundConfig | null;
  rounds: RoundResult[];
  seenPhraseKeys: string[];
  betweenRounds: 'round-setup' | 'results';
  pendingRound: ReadyRound | PlayingRound | null;
}

export type Screen = 'home' | 'setup' | 'round-setup' | 'ready' | 'gameplay' | 'results';

export type TiltDirection = 'down' | 'up';
