import { WorkoutMode, WorkoutConfig, WorkoutState, Cycle, CyclePhaseType } from '../types';

/**
 * Classe abstraite de base pour tous les types d'entraînements
 * Contient la logique commune (gestion du timer, callbacks, état)
 * Utilise un système de cycles pour gérer la succession des phases
 */
export abstract class BaseWorkoutEngine {
    protected state: WorkoutState;
    private cycles: Cycle[] = [];
    private currentCycleIndex: number = 0;
    private intervalId: number | null = null;
    private onStateChangeCallback?: (state: WorkoutState) => void;
    private onCompleteCallback?: () => void;

    constructor() {
        this.state = this.getInitialState();
    }

    protected getInitialState(): WorkoutState {
        return {
            mode: null,
            config: null,
            isActive: false,
            currentRound: 0,
            timeRemaining: 0,
            isWorkPhase: true
        };
    }

    /**
     * Initialise un entraînement avec un mode et une configuration
     */
    initialize(mode: WorkoutMode, config: WorkoutConfig): void {
        // Générer la séquence de cycles selon le type d'entraînement
        this.cycles = this.generateCycles(config);
        this.currentCycleIndex = 0;

        // Initialiser l'état avec le premier cycle
        const firstCycle = this.cycles[0];
        if (!firstCycle) {
            throw new Error('No cycles generated for this workout');
        }

        this.state = {
            mode,
            config,
            isActive: false,
            currentRound: firstCycle.round || 0,
            timeRemaining: firstCycle.duration,
            isWorkPhase: firstCycle.phaseType === CyclePhaseType.WORK
        };
        this.notifyStateChange();
    }

    /**
     * Méthode abstraite pour générer la séquence de cycles
     * Chaque type d'entraînement définit sa propre logique de génération
     */
    protected abstract generateCycles(config: WorkoutConfig): Cycle[];

    /**
     * Démarre l'entraînement
     */
    start(): void {
        if (!this.state.mode || !this.state.config) {
            throw new Error('Workout not initialized');
        }

        this.state.isActive = true;
        this.notifyStateChange();

        this.intervalId = window.setInterval(() => {
            this.tick();
        }, 1000);
    }

    /**
     * Met en pause l'entraînement
     */
    pause(): void {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.state.isActive = false;
        this.notifyStateChange();
    }

    /**
     * Reprend l'entraînement
     */
    resume(): void {
        if (this.state.mode && this.state.config && !this.state.isActive) {
            this.start();
        }
    }

    /**
     * Arrête l'entraînement
     */
    stop(): void {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
        this.state = this.getInitialState();
        this.cycles = [];
        this.currentCycleIndex = 0;
        this.notifyStateChange();
    }

    /**
     * Incrémente le temps chaque seconde
     */
    private tick(): void {
        if (this.state.timeRemaining <= 0) {
            this.handlePhaseComplete();
            return;
        }

        this.state.timeRemaining--;
        this.notifyStateChange();
    }

    /**
     * Gère la fin d'une phase en passant au cycle suivant
     */
    protected handlePhaseComplete(): void {
        // Passer au cycle suivant
        this.currentCycleIndex++;

        // Vérifier si tous les cycles sont terminés
        if (this.currentCycleIndex >= this.cycles.length) {
            this.complete();
            return;
        }

        // Récupérer le prochain cycle
        const nextCycle = this.cycles[this.currentCycleIndex];
        if (!nextCycle) {
            this.complete();
            return;
        }

        // Mettre à jour l'état avec le nouveau cycle
        this.state.timeRemaining = nextCycle.duration;
        this.state.isWorkPhase = nextCycle.phaseType === CyclePhaseType.WORK;

        // Mettre à jour le round si le cycle en a un
        if (nextCycle.round !== undefined) {
            this.state.currentRound = nextCycle.round;
        }

        this.notifyStateChange();
    }

    /**
     * Marque l'entraînement comme terminé
     */
    protected complete(): void {
        this.stop();
        if (this.onCompleteCallback) {
            this.onCompleteCallback();
        }
    }

    /**
     * Définit le callback pour les changements d'état
     */
    onStateChange(callback: (state: WorkoutState) => void): void {
        this.onStateChangeCallback = callback;
    }

    /**
     * Définit le callback pour la fin de l'entraînement
     */
    onComplete(callback: () => void): void {
        this.onCompleteCallback = callback;
    }

    /**
     * Notifie les changements d'état
     */
    protected notifyStateChange(): void {
        if (this.onStateChangeCallback) {
            this.onStateChangeCallback({ ...this.state });
        }
    }

    /**
     * Récupère l'état actuel
     */
    getState(): WorkoutState {
        return { ...this.state };
    }
}

