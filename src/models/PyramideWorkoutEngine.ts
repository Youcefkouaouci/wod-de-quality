import { BaseWorkoutEngine } from './BaseWorkoutEngine';
import { WorkoutConfig, PyramideConfig, Cycle, CyclePhaseType } from '../types';

/**
 * Engine spécialisé pour les entraînements Pyramide
 * Gère la progression croissante puis décroissante de la durée
 */
export class PyramideWorkoutEngine extends BaseWorkoutEngine {
    protected generateCycles(config: WorkoutConfig): Cycle[] {
        const pyramideConfig = config as PyramideConfig;
        const cycles: Cycle[] = [];
        const totalRounds = pyramideConfig.rounds;
        const midPoint = Math.ceil(totalRounds / 2);

        // Générer les cycles pour chaque round
        for (let round = 0; round < totalRounds; round++) {
            // Calculer la durée du round (pyramide croissante puis décroissante)
            // round + 1 car on calcule avec des indices 1-based pour la logique de pyramide
            const roundNumber = round + 1;
            let workDuration: number;
            if (roundNumber <= midPoint) {
                // Phase croissante
                workDuration = pyramideConfig.initialDuration + (roundNumber - 1) * pyramideConfig.increment;
            } else {
                // Phase décroissante
                const roundsFromMid = roundNumber - midPoint;
                const maxDuration = pyramideConfig.initialDuration + (midPoint - 1) * pyramideConfig.increment;
                workDuration = maxDuration - roundsFromMid * pyramideConfig.increment;
            }

            // Phase de travail
            cycles.push({
                duration: workDuration,
                phaseType: CyclePhaseType.WORK,
                round: round
            });

            // Phase de repos (sauf après le dernier round)
            if (round < totalRounds - 1) {
                cycles.push({
                    duration: pyramideConfig.restDuration,
                    phaseType: CyclePhaseType.REST,
                    round: round
                });
            }
        }

        return cycles;
    }
}

