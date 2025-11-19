import { WorkoutSession } from '../types';

const STORAGE_KEY = 'wod_sessions';

export class WorkoutRepository {
  /**
   * Sauvegarde une session d'entraînement
   */
  saveSession(session: WorkoutSession): void {
    const sessions = this.getAllSessions();
    sessions.push(session);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  }

  /**
   * Récupère toutes les sessions sauvegardées
   */
  getAllSessions(): WorkoutSession[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return [];
    }
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  /**
   * Récupère une session par son ID
   */
  getSessionById(id: string): WorkoutSession | null {
    const sessions = this.getAllSessions();
    return sessions.find(s => s.id === id) || null;
  }

  /**
   * Supprime toutes les sessions
   */
  clearAllSessions(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}

