export enum WorkoutMode {
  TABATA = 'TABATA',
  PYRAMIDE = 'PYRAMIDE',
  AMRAP = 'AMRAP'
}

export interface TabataConfig {
  workDuration: number; // en secondes
  restDuration: number; // en secondes
  rounds: number;
}

export interface PyramideConfig {
  initialDuration: number; // en secondes
  increment: number; // en secondes
  rounds: number;
  restDuration: number; // en secondes
}

export interface AmrapConfig {
  duration: number; // en secondes (durée totale)
  restDuration: number; // en secondes entre les rounds
}

export type WorkoutConfig = TabataConfig | PyramideConfig | AmrapConfig;

export interface WorkoutSession {
  id: string;
  mode: WorkoutMode;
  config: WorkoutConfig;
  startTime: number;
  endTime?: number;
  completedRounds?: number;
}

export enum CyclePhaseType {
  WORK = 'work',
  REST = 'rest',
  EXERCISE_CHANGE = 'exercise-change'
}

export interface Cycle {
  duration: number; // en secondes
  phaseType: CyclePhaseType;
  round?: number; // numéro du round associé (optionnel)
}

export interface WorkoutState {
  mode: WorkoutMode | null;
  config: WorkoutConfig | null;
  isActive: boolean;
  currentRound: number;
  timeRemaining: number;
  isWorkPhase: boolean;
}

