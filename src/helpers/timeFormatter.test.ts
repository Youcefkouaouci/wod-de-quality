import { describe, it, expect } from 'vitest';
import { formatTimeRemaining, } from './timeFormatter';

describe('timeFormatter', () => {
    describe('formatTimeRemaining', () => {
        it('devrait formater 0 secondes en "00:00"', () => {
            expect(formatTimeRemaining(0)).toBe('00:00');
        });

        it('devrait formater 30 secondes en "00:30"', () => {
            expect(formatTimeRemaining(30)).toBe('00:30');
        });

        //     it('devrait formater 65 secondes en "01:05"', () => {
        //         expect(formatTimeRemaining(65)).toBe('01:05');
        //     });

        //     it('devrait formater 125 secondes en "02:05"', () => {
        //         expect(formatTimeRemaining(125)).toBe('02:05');
        //     });

        //     it('devrait formater 3599 secondes en "59:59"', () => {
        //         expect(formatTimeRemaining(3599)).toBe('59:59');
        //     });

        //     it('devrait formater 3600 secondes (1h) en "01:00:00"', () => {
        //         expect(formatTimeRemaining(3600)).toBe('01:00:00');
        //     });

        //     it('devrait formater 3665 secondes (1h 1min 5s) en "01:01:05"', () => {
        //         expect(formatTimeRemaining(3665)).toBe('01:01:05');
        //     });

        //     it('devrait formater 7325 secondes (2h 2min 5s) en "02:02:05"', () => {
        //         expect(formatTimeRemaining(7325)).toBe('02:02:05');
        //     });

        //     it('devrait retourner "00:00" pour les valeurs négatives', () => {
        //         expect(formatTimeRemaining(-10)).toBe('00:00');
        //         expect(formatTimeRemaining(-1)).toBe('00:00');
        //     });

        //     it('devrait gérer correctement les secondes avec zéro devant', () => {
        //         expect(formatTimeRemaining(5)).toBe('00:05');
        //         expect(formatTimeRemaining(305)).toBe('05:05');
        //     });
    });

    // describe('formatTimeWithLabel', () => {
    // it('devrait formater avec le label "Travail" pour la phase de travail', () => {
    //     expect(formatTimeWithLabel(125, true)).toBe('Travail: 02:05');
    //     expect(formatTimeWithLabel(30, true)).toBe('Travail: 00:30');
    // });

    // it('devrait formater avec le label "Repos" pour la phase de repos', () => {
    //     expect(formatTimeWithLabel(60, false)).toBe('Repos: 01:00');
    //     expect(formatTimeWithLabel(15, false)).toBe('Repos: 00:15');
    // });

    // it('devrait gérer les temps longs avec heures', () => {
    //     expect(formatTimeWithLabel(3665, true)).toBe('Travail: 01:01:05');
    //     expect(formatTimeWithLabel(7200, false)).toBe('Repos: 02:00:00');
    // });

    // it('devrait gérer le cas zéro secondes', () => {
    //     expect(formatTimeWithLabel(0, true)).toBe('Travail: 00:00');
    //     expect(formatTimeWithLabel(0, false)).toBe('Repos: 00:00');
    // });
    // });
});

