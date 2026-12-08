# Todo Manager

Sixième exercice React du cours IF3 : un gestionnaire de tâches pour pratiquer **la communication entre composants** (props descendantes, callbacks remontantes, état immuable).

**[▶ Essayer la démo](https://blacg13.github.io/IF3_exo_react_06_todoManager/)**

![Aperçu sur ordinateur](docs/apercu-ordinateur.png)

## Fonctionnalités

- Ajouter une tâche avec un nom, une description facultative et une priorité (basse, normale, urgente).
- Marquer une tâche comme terminée, ou la rouvrir.
- Supprimer une tâche.
- Les tâches urgentes sont en rouge, les tâches terminées sont grisées et barrées.
- Compteur des tâches restantes.
- Les tâches sont sauvegardées dans le navigateur (`localStorage`) : elles restent après un rechargement.
- Mise en page adaptée au mobile et formulaire accessible (étiquettes reliées, navigation au clavier).

<img src="docs/apercu-mobile.png" alt="Aperçu sur mobile" width="260">

## Ce que l'exercice met en pratique

| Notion | Où |
| --- | --- |
| Composant parent qui garde l'état | `App.jsx` (`useState`, `useEffect`) |
| Données transmises par les props | `App` → `ToDoList` → `ToDoItem` |
| Événements remontés par des callbacks | `onSubmit`, `onTodoComplete`, `onTodoDelete` |
| Mise à jour immuable de l'état | `map` et `filter` dans `App.jsx` |
| Formulaire contrôlé | `Formulaire.jsx` |
| Identifiants uniques | `nanoid` pour les tâches, `useId` pour les champs |
| Validation des props | `prop-types` |

## Lancer le projet

```bash
npm install
npm run dev      # serveur de développement
npm run lint     # vérification du code
npm run build    # version de production dans dist/
```

## Déploiement

À chaque mise à jour de la branche `main`, l'action GitHub `.github/workflows/deploy.yml` compile l'appli et la publie sur GitHub Pages.

## Technologies

React 18, Vite 5, CSS Modules, nanoid.
