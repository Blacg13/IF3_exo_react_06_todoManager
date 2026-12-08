import PropTypes from 'prop-types';
import style from './ToDoList.module.css';

const PRIORITY_LABELS = {
  basse: 'Basse',
  normale: 'Normale',
  urgente: 'Urgente',
};

function ToDoItem({
  id,
  title,
  description = '',
  priority = 'normale',
  completion = false,
  onComplete = () => {},
  onDelete = () => {},
}) {
  // Une tâche terminée est grisée, même si elle était urgente.
  const itemStyle = completion
    ? style.todoCompleted
    : priority === 'urgente'
    ? style.todoUrgent
    : style.todoItem;

  return (
    <li className={`${style.item} ${itemStyle}`}>
      <div className={style.itemInfo}>
        <h3 className={style.itemTitle}>{title}</h3>
        {description && <p className={style.itemDescription}>{description}</p>}
        <p className={style.priority}>
          Priorité : {PRIORITY_LABELS[priority] ?? priority}
          {completion && ' · terminée'}
        </p>
      </div>
      <div className={style.itemButtons}>
        <button
          type='button'
          onClick={() => onComplete(id)}
          aria-pressed={completion}
          aria-label={`${completion ? 'Rouvrir' : 'Terminer'} « ${title} »`}
        >
          {completion ? 'Rouvrir' : 'Terminé'}
        </button>
        <button
          type='button'
          onClick={() => onDelete(id)}
          className={style.deleteButton}
          aria-label={`Supprimer « ${title} »`}
        >
          Supprimer
        </button>
      </div>
    </li>
  );
}

ToDoItem.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  priority: PropTypes.oneOf(['basse', 'normale', 'urgente']),
  completion: PropTypes.bool,
  onComplete: PropTypes.func,
  onDelete: PropTypes.func,
};

function ToDoList({ todos = [], onTodoDelete, onTodoComplete }) {
  if (todos.length === 0) {
    return (
      <p className={style.empty}>
        Ta liste est vide. Ajoute une première tâche avec le formulaire !
      </p>
    );
  }

  return (
    <section aria-labelledby='todo-list-heading'>
      <h2 id='todo-list-heading' className={style.listHeading}>
        Mes tâches
      </h2>
      <ul className={style.ulcontainer}>
        {todos.map((todo) => (
          <ToDoItem
            {...todo}
            key={todo.id}
            onComplete={onTodoComplete}
            onDelete={onTodoDelete}
          />
        ))}
      </ul>
    </section>
  );
}

ToDoList.propTypes = {
  todos: PropTypes.arrayOf(PropTypes.object),
  onTodoDelete: PropTypes.func,
  onTodoComplete: PropTypes.func,
};

export default ToDoList;
