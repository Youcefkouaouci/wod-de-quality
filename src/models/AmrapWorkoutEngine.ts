import { BaseWorkoutEngine } from './BaseWorkoutEngine';
import { WorkoutConfig, AmrapConfig, Cycle, CyclePhaseType } from '../types';

/**
 * Engine spécialisé pour les entraînements AMRAP (As Many Rounds As Possible)
 * Gère des rounds répétés avec repos entre chaque round
 * Note: AMRAP n'a pas de limite de rounds, on génère un nombre arbitraire de cycles
 * ou on peut laisser l'utilisateur arrêter manuellement
 */
export class AmrapWorkoutEngine extends BaseWorkoutEngine {
    private static readonly MAX_ROUNDS = 100; // Limite arbitraire pour éviter une boucle infinie

    protected generateCycles(config: WorkoutConfig): Cycle[] {
        const amrapConfig = config as AmrapConfig;
        const cycles: Cycle[] = [];

        // Générer un grand nombre de cycles (AMRAP = autant de rounds que possible)
        // On limite à MAX_ROUNDS pour éviter une boucle infinie
        for (let round = 0; round < AmrapWorkoutEngine.MAX_ROUNDS; round++) {
            // Phase de travail
            cycles.push({
                duration: amrapConfig.duration,
                phaseType: CyclePhaseType.WORK,
                round: round
            });

            // Phase de repos entre les rounds
            cycles.push({
                duration: amrapConfig.restDuration,
                phaseType: CyclePhaseType.REST,
                round: round
            });
        }

        return cycles;
    }
}

