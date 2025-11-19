import { describe, it, expect } from 'vitest';
import { AmrapWorkoutEngine } from './AmrapWorkoutEngine';
import { CyclePhaseType, WorkoutMode } from '../types';

describe('AmrapWorkoutEngine', () => {
    it('devrait générer le bon nombre de cycles et respecter les paramètres', () => {
        const config = {
            duration: 45,         // 45 secondes de travail
            restDuration: 15,     // 15 secondes de repos
            // Les champs supplémentaires ne sont pas utilisés ici mais pourraient exister selon le type WorkoutConfig
            type: 'amrap'
        } as any;

        const engine = new AmrapWorkoutEngine();
        engine.initialize(WorkoutMode.AMRAP, config);
        const cycles = engine['cycles']; // accès à la propriété cycles initialisée par le constructeur de BaseWorkoutEngine

        // Par défaut, AmrapWorkoutEngine doit générer MAX_ROUNDS * 2 cycles (travail + repos par round)
        expect(cycles.length).toBe(100 * 2);

        // Premier cycle : doit être un WORK de 45s
        expect(cycles[0]).toMatchObject({
            duration: 45,
            phaseType: CyclePhaseType.WORK,
            round: 0
        });

        // Second cycle : doit être un REST de 15s
        expect(cycles[1]).toMatchObject({
            duration: 15,
            phaseType: CyclePhaseType.REST,
            round: 0
        });

        // Troisième cycle : à nouveau WORK, round 1
        expect(cycles[2]).toMatchObject({
            duration: 45,
            phaseType: CyclePhaseType.WORK,
            round: 1
        });

        // Quatrième cycle : REST, round 1
        expect(cycles[3]).toMatchObject({
            duration: 15,
            phaseType: CyclePhaseType.REST,
            round: 1
        });

        // Vérifie que tous les cycles sont alternés correctement jusqu'à la fin
        for (let i = 0; i < cycles.length; i += 2) {
            expect(cycles[i].phaseType).toBe(CyclePhaseType.WORK);
            expect(cycles[i + 1].phaseType).toBe(CyclePhaseType.REST);
            expect(cycles[i].round).toBe(i / 2);
            expect(cycles[i + 1].round).toBe(i / 2);
        }
    });

    it('devrait gérer des durées personnalisées', () => {
        const config = {
            duration: 60,
            restDuration: 30,
            type: 'amrap'
        } as any;

        const engine = new AmrapWorkoutEngine();
        engine.initialize(WorkoutMode.AMRAP, config);
        const cycles = engine['cycles'];

        // Premier tour : WORK 60, REST 30
        expect(cycles[0]).toMatchObject({
            duration: 60,
            phaseType: CyclePhaseType.WORK,
            round: 0
        });
        expect(cycles[1]).toMatchObject({
            duration: 30,
            phaseType: CyclePhaseType.REST,
            round: 0
        });
    });
});
