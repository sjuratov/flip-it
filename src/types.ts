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

export interface MatchState {
  config: GameConfig;
  activeTeamIndex: number;
  roundConfig: RoundConfig | null;
  rounds: RoundResult[];
  seenPhraseKeys: string[];
}

export type Screen = 'home' | 'setup' | 'round-setup' | 'ready' | 'gameplay' | 'results';

export type TiltDirection = 'down' | 'up' | 'neutral';
