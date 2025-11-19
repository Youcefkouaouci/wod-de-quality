import { WorkoutMode, WorkoutState } from '../types';

export class AppView {
  private appContainer: HTMLElement;
  private modeSelectedCallback?: (mode: WorkoutMode) => void;
  private configSubmittedCallback?: (data: FormData) => void;
  private backClickedCallback?: () => void;
  private workoutControlCallbacks?: {
    onPause?: () => void;
    onResume?: () => void;
    onStop?: () => void;
  };

  constructor() {
    const container = document.getElementById('app');
    if (!container) {
      throw new Error('App container not found');
    }
    this.appContainer = container;
    this.setupEventDelegation();
  }

  /**
   * Configure la délégation d'événements pour éviter l'accumulation de listeners
   */
  private setupEventDelegation(): void {
    // Un seul listener pour les clics
    this.appContainer.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;

      // Gestion des boutons de mode
      const modeBtn = target.closest('.mode-btn') as HTMLElement;
      if (modeBtn && this.modeSelectedCallback) {
        const mode = modeBtn.dataset.mode as WorkoutMode;
        if (mode) {
          this.modeSelectedCallback(mode);
        }
        return;
      }

      // Gestion du bouton retour
      if (target.id === 'back-btn' && this.backClickedCallback) {
        this.backClickedCallback();
        return;
      }

      // Gestion des contrôles d'entraînement
      if (this.workoutControlCallbacks) {
        if (target.id === 'pause-btn' && this.workoutControlCallbacks.onPause) {
          this.workoutControlCallbacks.onPause();
        } else if (target.id === 'resume-btn' && this.workoutControlCallbacks.onResume) {
          this.workoutControlCallbacks.onResume();
        } else if (target.id === 'stop-btn' && this.workoutControlCallbacks.onStop) {
          this.workoutControlCallbacks.onStop();
        }
      }
    });

    // Un seul listener pour les soumissions de formulaire
    this.appContainer.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target as HTMLFormElement;
      if (form.id === 'config-form' && this.configSubmittedCallback) {
        const formData = new FormData(form);
        this.configSubmittedCallback(formData);
      }
    });
  }

  /**
   * Affiche l'écran de sélection du mode
   */
  renderModeSelection(): void {
    this.appContainer.innerHTML = `
      <div class="screen mode-selection">
        <h1>WOD Timer</h1>
        <p class="subtitle">Choisissez votre mode d'entraînement</p>
        <div class="mode-buttons">
          <button class="mode-btn" data-mode="${WorkoutMode.TABATA}">
            <h2>TABATA</h2>
            <p>Intervalles de travail/repos fixes</p>
          </button>
          <button class="mode-btn" data-mode="${WorkoutMode.PYRAMIDE}">
            <h2>PYRAMIDE</h2>
            <p>Durée croissante puis décroissante</p>
          </button>
          <button class="mode-btn" data-mode="${WorkoutMode.AMRAP}">
            <h2>AMRAP</h2>
            <p>Autant de rounds que possible</p>
          </button>
        </div>
      </div>
    `;
  }

  /**
   * Affiche l'écran de configuration pour TABATA
   */
  renderTabataConfig(): void {
    this.appContainer.innerHTML = `
      <div class="screen config-screen">
        <h1>Configuration TABATA</h1>
        <form id="config-form">
          <div class="form-group">
            <label for="work-duration">Durée de travail (secondes)</label>
            <input type="number" id="work-duration" name="workDuration" min="1" value="20" required>
          </div>
          <div class="form-group">
            <label for="rest-duration">Durée de repos (secondes)</label>
            <input type="number" id="rest-duration" name="restDuration" min="1" value="10" required>
          </div>
          <div class="form-group">
            <label for="rounds">Nombre de rounds</label>
            <input type="number" id="rounds" name="rounds" min="1" value="8" required>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" id="back-btn">Retour</button>
            <button type="submit" class="btn btn-primary">Démarrer</button>
          </div>
        </form>
      </div>
    `;
  }

  /**
   * Affiche l'écran de configuration pour PYRAMIDE
   */
  renderPyramideConfig(): void {
    this.appContainer.innerHTML = `
      <div class="screen config-screen">
        <h1>Configuration PYRAMIDE</h1>
        <form id="config-form">
          <div class="form-group">
            <label for="initial-duration">Durée initiale (secondes)</label>
            <input type="number" id="initial-duration" name="initialDuration" min="1" value="10" required>
          </div>
          <div class="form-group">
            <label for="increment">Incrément par round (secondes)</label>
            <input type="number" id="increment" name="increment" min="1" value="5" required>
          </div>
          <div class="form-group">
            <label for="rounds">Nombre de rounds</label>
            <input type="number" id="rounds" name="rounds" min="1" value="6" required>
          </div>
          <div class="form-group">
            <label for="rest-duration">Durée de repos (secondes)</label>
            <input type="number" id="rest-duration" name="restDuration" min="1" value="10" required>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" id="back-btn">Retour</button>
            <button type="submit" class="btn btn-primary">Démarrer</button>
          </div>
        </form>
      </div>
    `;
  }

  /**
   * Affiche l'écran de configuration pour AMRAP
   */
  renderAmrapConfig(): void {
    this.appContainer.innerHTML = `
      <div class="screen config-screen">
        <h1>Configuration AMRAP</h1>
        <form id="config-form">
          <div class="form-group">
            <label for="duration">Durée par round (secondes)</label>
            <input type="number" id="duration" name="duration" min="1" value="60" required>
          </div>
          <div class="form-group">
            <label for="rest-duration">Durée de repos (secondes)</label>
            <input type="number" id="rest-duration" name="restDuration" min="1" value="10" required>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" id="back-btn">Retour</button>
            <button type="submit" class="btn btn-primary">Démarrer</button>
          </div>
        </form>
      </div>
    `;
  }

  /**
   * Affiche l'écran d'entraînement actif
   */
  renderWorkout(state: WorkoutState): void {
    const timeDisplay = this.formatTime(state.timeRemaining);
    const phaseText = state.isWorkPhase ? 'TRAVAIL' : 'REPOS';
    const phaseClass = state.isWorkPhase ? 'work' : 'rest';

    this.appContainer.innerHTML = `
      <div class="screen workout-screen">
        <div class="workout-header">
          <h2>${state.mode}</h2>
          <p class="round-info">Round ${state.currentRound + 1}</p>
        </div>
        <div class="timer-display ${phaseClass}">
          <div class="phase-indicator">${phaseText}</div>
          <div class="time">${timeDisplay}</div>
        </div>
        <div class="workout-controls">
          ${state.isActive ? (
        `<button class="btn btn-secondary" id="pause-btn">Pause</button>`
      ) : (
        `<button class="btn btn-primary" id="resume-btn">Reprendre</button>`
      )}
          <button class="btn btn-danger" id="stop-btn">Arrêter</button>
        </div>
      </div>
    `;
  }

  /**
   * Formate le temps en MM:SS
   */
  private formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  /**
   * Définit le callback pour la sélection de mode
   */
  onModeSelected(callback: (mode: WorkoutMode) => void): void {
    this.modeSelectedCallback = callback;
  }

  /**
   * Définit le callback pour la soumission du formulaire
   */
  onConfigSubmitted(callback: (data: FormData) => void): void {
    this.configSubmittedCallback = callback;
  }

  /**
   * Définit le callback pour le bouton retour
   */
  onBackClicked(callback: () => void): void {
    this.backClickedCallback = callback;
  }

  /**
   * Définit les callbacks pour les contrôles d'entraînement
   */
  onWorkoutControl(callbacks: {
    onPause?: () => void;
    onResume?: () => void;
    onStop?: () => void;
  }): void {
    this.workoutControlCallbacks = callbacks;
  }
}

