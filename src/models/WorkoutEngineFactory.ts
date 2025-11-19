import { WorkoutMode } from '../types';
import { BaseWorkoutEngine } from './BaseWorkoutEngine';
import { TabataWorkoutEngine } from './TabataWorkoutEngine';
import { PyramideWorkoutEngine } from './PyramideWorkoutEngine';
import { AmrapWorkoutEngine } from './AmrapWorkoutEngine';

/**
 * Factory pour créer le bon type d'engine selon le mode d'entraînement
 * Applique le pattern Factory pour respecter le principe Open/Closed
 */
export class WorkoutEngineFactory {
    /**
     * Crée une instance du bon engine selon le mode
     */
    static create(mode: WorkoutMode): BaseWorkoutEngine {
        switch (mode) {
            case WorkoutMode.TABATA:
                return new TabataWorkoutEngine();
            case WorkoutMode.PYRAMIDE:
                return new PyramideWorkoutEngine();
            case WorkoutMode.AMRAP:
                return new AmrapWorkoutEngine();
            default:
                throw new Error(`Unknown workout mode: ${mode}`);
        }
    }
}

