# TP pédago démarche qualité
Hello, ce modeste projet vous servira à découvrir le principe de la démarche qualité.
Voici quelques éléments pour comprendre son fonctionnement :

## Structure du projet
- `src/views/` : composants Vue responsables de l’UI (ex. `AppView` orchestre l’application).
- `src/data/` : accès aux données (ex. `WorkoutRepository` centralise la lecture/écriture des workouts).
- `src/types/` : définitions TypeScript partagées.
- `vite.config.ts` et `package.json` : configuration bundler/tests/scripts.

## Outils de métriques
- **Vitest** (`npm run test` ou `npm run test:watch`) pour les tests unitaires/instantanés.
- **Coverage** (`npm run coverage`) pour mesurer la couverture de code après les tests.
- **jscpd** (`npm run lint:duplication`) pour détecter la duplication de code (rapport dans `reports/jscpd` en JSON et HTML).

## Architecture des classes
- **Repositories** (ex. `WorkoutRepository`) : gèrent la persistance des données (localStorage) et exposent des méthodes métiers (`list`, `create`, `update`, `remove`). Ils restent SRP/DRY afin d’être testables.
- **Services/logic** (dans les vues) : orchestrent les repositories et fournissent les données structurées aux composants.
- **Components/Vues** : responsables de l’affichage (composition API). Ils délèguent la logique métier aux repositories/services pour respecter la séparation des responsabilités.

## Fonctionnalités
- Création, édition et suppression de séances de sport.
- Visualisation synthétique des séances disponibles.
- Sauvegarde locale automatique pour conserver les données entre sessions.
- Scripts fournis pour surveiller la qualité (tests, coverage, duplication) tout au long du TP.
