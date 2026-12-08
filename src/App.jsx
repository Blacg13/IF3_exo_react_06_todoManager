import './App.css';
import ToDoList from './components/ToDoList/ToDoList.jsx';
import Formulaire from './components/Formulaire/Formulaire.jsx';
import { useEffect, useState } from 'react';

const STORAGE_KEY = 'todo-manager.tasks';

// Relit les tâches sauvegardées dans le navigateur (ou une liste vide).
const loadTasks = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

function App() {
  // La fonction passée à useState n'est appelée qu'au premier rendu.
  const [tasks, setTasks] = useState(loadTasks);

  // À chaque changement de la liste, on la sauvegarde.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (newTodo) => {
    setTasks((tasks) => [...tasks, newTodo]);
  };

  // On considère toujours les props et les states comme immuables :
  // on crée un nouveau tableau ET un nouvel objet pour la tâche modifiée,
  // sinon React ne voit pas le changement.
  const handleComplete = (id) => {
    setTasks((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, completion: !task.completion } : task
      )
    );
  };

  const handleDelete = (id) => {
    setTasks((tasks) => tasks.filter((task) => task.id !== id));
  };

  const remaining = tasks.filter((task) => !task.completion).length;

  return (
    <main className='app'>
      <header className='appHeader'>
        <h1>Todo Manager</h1>
        <p className='counter' aria-live='polite'>
          {tasks.length === 0
            ? 'Aucune tâche pour le moment'
            : `${remaining} tâche${remaining > 1 ? 's' : ''} à faire sur ${
                tasks.length
              }`}
        </p>
      </header>
      <Formulaire onSubmit={handleSubmit} />
      <ToDoList
        todos={tasks}
        onTodoComplete={handleComplete}
        onTodoDelete={handleDelete}
      />
    </main>
  );
}

export default App;
