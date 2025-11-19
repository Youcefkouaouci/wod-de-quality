/**
 * Helper pour formater le temps restant en format lisible
 */

/**
 * Formate un nombre de secondes en format MM:SS ou HH:MM:SS
 * @param seconds - Le nombre de secondes à formater
 * @returns Une chaîne formatée (ex: "05:30" ou "01:05:30")
 */
export function formatTimeRemaining(seconds: number): string {
    if (seconds < 0) {
        return '00:00';
    }

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    // Format HH:MM:SS si plus d'une heure
    if (hours > 0) {
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    // Format MM:SS sinon
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Formate le temps restant avec un message contextuel
 * @param seconds - Le nombre de secondes restantes
 * @param isWorkPhase - Indique si c'est une phase de travail ou de repos
 * @returns Un message formaté (ex: "Travail: 05:30" ou "Repos: 02:00")
 */
export function formatTimeWithLabel(seconds: number, isWorkPhase: boolean): string {
    const time = formatTimeRemaining(seconds);
    const label = isWorkPhase ? 'Travail' : 'Repos';
    return `${label}: ${time}`;
}

