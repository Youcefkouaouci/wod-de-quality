import { BaseWorkoutEngine } from './BaseWorkoutEngine';
import { WorkoutConfig, TabataConfig, Cycle, CyclePhaseType } from '../types';

/**
 * Engine spécialisé pour les entraînements Tabata
 * Gère l'alternance travail/repos avec un nombre fixe de rounds
 */
export class TabataWorkoutEngine extends BaseWorkoutEngine {
    protected generateCycles(config: WorkoutConfig): Cycle[] {
        const tabataConfig = config as TabataConfig;
        const cycles: Cycle[] = [];

        // Générer les cycles pour chaque round
        for (let round = 0; round < tabataConfig.rounds; round++) {
            // Phase de travail
            cycles.push({
                duration: tabataConfig.workDuration,
                phaseType: CyclePhaseType.WORK,
                round: round
            });

            // Phase de repos (sauf après le dernier round)
            if (round < tabataConfig.rounds - 1) {
                cycles.push({
                    duration: tabataConfig.restDuration,
                    phaseType: CyclePhaseType.REST,
                    round: round
                });
            }
        }

        return cycles;
    }
}

