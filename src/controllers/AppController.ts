import { WorkoutMode, WorkoutConfig, TabataConfig, PyramideConfig, AmrapConfig } from '../types';
import { AppView } from '../views/AppView';
import { WorkoutEngine } from '../models/WorkoutEngine';
import { WorkoutRepository } from '../data/WorkoutRepository';

export class AppController {
  private view: AppView;
  private engine: WorkoutEngine;
  private repository: WorkoutRepository;
  private currentMode: WorkoutMode | null = null;

  constructor(view: AppView) {
    this.view = view;
    this.engine = new WorkoutEngine();
    this.repository = new WorkoutRepository();

    // Configuration des callbacks de l'engine
    this.engine.onStateChange((state) => {
      this.view.renderWorkout(state);
    });

    this.engine.onComplete(() => {
      this.saveWorkoutSession();
      alert('Entraînement terminé !');
      this.reset();
    });
  }

  /**
   * Initialise l'application
   */
  init(): void {
    this.view.renderModeSelection();
    this.attachModeSelection();
  }

  /**
   * Attache les listeners pour la sélection de mode
   */
  private attachModeSelection(): void {
    this.view.onModeSelected((mode) => {
      this.currentMode = mode;
      this.renderConfigScreen(mode);
    });
  }

  /**
   * Affiche l'écran de configuration selon le mode
   */
  private renderConfigScreen(mode: WorkoutMode): void {
    switch (mode) {
      case WorkoutMode.TABATA:
        this.view.renderTabataConfig();
        break;
      case WorkoutMode.PYRAMIDE:
        this.view.renderPyramideConfig();
        break;
      case WorkoutMode.AMRAP:
        this.view.renderAmrapConfig();
        break;
    }

    this.attachConfigHandlers();
  }

  /**
   * Attache les handlers pour la configuration
   */
  private attachConfigHandlers(): void {
    this.view.onConfigSubmitted((formData) => {
      const config = this.parseConfig(this.currentMode!, formData);
      this.startWorkout(this.currentMode!, config);
    });

    this.view.onBackClicked(() => {
      this.reset();
    });
  }

  /**
   * Parse les données du formulaire selon le mode
   */
  private parseConfig(mode: WorkoutMode, formData: FormData): WorkoutConfig {
    switch (mode) {
      case WorkoutMode.TABATA:
        return {
          workDuration: parseInt(formData.get('workDuration') as string, 10),
          restDuration: parseInt(formData.get('restDuration') as string, 10),
          rounds: parseInt(formData.get('rounds') as string, 10)
        } as TabataConfig;

      case WorkoutMode.PYRAMIDE:
        return {
          initialDuration: parseInt(formData.get('initialDuration') as string, 10),
          increment: parseInt(formData.get('increment') as string, 10),
          rounds: parseInt(formData.get('rounds') as string, 10),
          restDuration: parseInt(formData.get('restDuration') as string, 10)
        } as PyramideConfig;

      case WorkoutMode.AMRAP:
        return {
          duration: parseInt(formData.get('duration') as string, 10),
          restDuration: parseInt(formData.get('restDuration') as string, 10)
        } as AmrapConfig;

      default:
        throw new Error('Unknown workout mode');
    }
  }

  /**
   * Démarre un entraînement
   */
  private startWorkout(mode: WorkoutMode, config: WorkoutConfig): void {
    this.engine.initialize(mode, config);
    // Rendre la vue initiale avant de démarrer
    this.view.renderWorkout(this.engine.getState());
    this.attachWorkoutControls();
    this.engine.start();
  }

  /**
   * Attache les contrôles de l'entraînement
   */
  private attachWorkoutControls(): void {
    this.view.onWorkoutControl({
      onPause: () => {
        this.engine.pause();
      },
      onResume: () => {
        this.engine.resume();
      },
      onStop: () => {
        if (confirm('Êtes-vous sûr de vouloir arrêter l\'entraînement ?')) {
          this.saveWorkoutSession();
          this.reset();
        }
      }
    });
  }

  /**
   * Sauvegarde la session d'entraînement
   */
  private saveWorkoutSession(): void {
    const state = this.engine.getState();
    if (state.mode && state.config) {
      const session = {
        id: `session_${Date.now()}`,
        mode: state.mode,
        config: state.config,
        startTime: Date.now(),
        endTime: Date.now(),
        completedRounds: state.currentRound
      };
      this.repository.saveSession(session);
    }
  }

  /**
   * Réinitialise l'application
   */
  private reset(): void {
    this.engine.stop();
    this.currentMode = null;
    this.init();
  }
}

