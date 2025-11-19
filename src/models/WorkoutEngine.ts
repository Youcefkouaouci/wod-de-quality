import { WorkoutMode, WorkoutConfig, WorkoutState } from '../types';
import { BaseWorkoutEngine } from './BaseWorkoutEngine';
import { WorkoutEngineFactory } from './WorkoutEngineFactory';

/**
 * Wrapper pour WorkoutEngine qui utilise la factory et délègue à l'engine spécialisé
 * Maintient la compatibilité avec le code existant tout en utilisant l'héritage
 */
export class WorkoutEngine {
  private engine: BaseWorkoutEngine | null = null;
  private stateChangeCallback?: (state: WorkoutState) => void;
  private completeCallback?: () => void;

  /**
   * Initialise un entraînement avec un mode et une configuration
   * Crée l'engine spécialisé approprié via la factory
   */
  initialize(mode: WorkoutMode, config: WorkoutConfig): void {
    this.engine = WorkoutEngineFactory.create(mode);

    // Réattacher les callbacks s'ils ont été définis avant l'initialisation
    if (this.stateChangeCallback) {
      this.engine.onStateChange(this.stateChangeCallback);
    }
    if (this.completeCallback) {
      this.engine.onComplete(this.completeCallback);
    }

    this.engine.initialize(mode, config);
  }

  /**
   * Démarre l'entraînement
   */
  start(): void {
    if (!this.engine) {
      throw new Error('Workout not initialized');
    }
    this.engine.start();
  }

  /**
   * Met en pause l'entraînement
   */
  pause(): void {
    if (this.engine) {
      this.engine.pause();
    }
  }

  /**
   * Reprend l'entraînement
   */
  resume(): void {
    if (this.engine) {
      this.engine.resume();
    }
  }

  /**
   * Arrête l'entraînement
   */
  stop(): void {
    if (this.engine) {
      this.engine.stop();
    }
  }

  /**
   * Définit le callback pour les changements d'état
   */
  onStateChange(callback: (state: WorkoutState) => void): void {
    this.stateChangeCallback = callback;
    if (this.engine) {
      this.engine.onStateChange(callback);
    }
  }

  /**
   * Définit le callback pour la fin de l'entraînement
   */
  onComplete(callback: () => void): void {
    this.completeCallback = callback;
    if (this.engine) {
      this.engine.onComplete(callback);
    }
  }

  /**
   * Récupère l'état actuel
   */
  getState(): WorkoutState {
    if (!this.engine) {
      return {
        mode: null,
        config: null,
        isActive: false,
        currentRound: 0,
        timeRemaining: 0,
        isWorkPhase: true
      };
    }
    return this.engine.getState();
  }
}

