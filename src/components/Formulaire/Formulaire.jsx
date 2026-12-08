import { useId, useState } from 'react';
import PropTypes from 'prop-types';
import style from './Formulaire.module.css';
import { nanoid } from 'nanoid';

function Formulaire({ btnSubmit = 'Ajouter', onSubmit = () => {} }) {
  const inputId = useId();

  const [todoTitle, setTodoTitle] = useState('');
  const [todoDescription, setTodoDescription] = useState('');
  const [todoPriority, setTodoPriority] = useState('normale');

  const handleSubmit = (event) => {
    event.preventDefault();
    const title = todoTitle.trim();
    if (!title) return;
    const newTodo = {
      id: nanoid(),
      title,
      description: todoDescription.trim(),
      priority: todoPriority,
      completion: false,
    };
    onSubmit(newTodo);
    handleReset();
  };

  const handleReset = () => {
    setTodoTitle('');
    setTodoDescription('');
    setTodoPriority('normale');
  };

  return (
    <section className={style.divForm} aria-labelledby={inputId + '-heading'}>
      <h2 id={inputId + '-heading'}>Ajouter une nouvelle tâche</h2>
      <form className={style.form} onSubmit={handleSubmit}>
        <label htmlFor={inputId + '-todoTitle'}>Nom</label>
        <input
          onChange={(e) => setTodoTitle(e.target.value)}
          type='text'
          id={inputId + '-todoTitle'}
          value={todoTitle}
          placeholder='Ex. : faire les courses'
          maxLength={80}
          required
        />
        <label htmlFor={inputId + '-todoDescription'}>
          Description <span className={style.optional}>(facultatif)</span>
        </label>
        <textarea
          onChange={(e) => setTodoDescription(e.target.value)}
          id={inputId + '-todoDescription'}
          value={todoDescription}
          rows={3}
        ></textarea>
        <label htmlFor={inputId + '-todoPriority'}>Priorité</label>
        <select
          onChange={(e) => setTodoPriority(e.target.value)}
          id={inputId + '-todoPriority'}
          value={todoPriority}
        >
          <option value='basse'>Basse</option>
          <option value='normale'>Normale</option>
          <option value='urgente'>Urgente</option>
        </select>
        <button className={style.btnSubmit} type='submit'>
          {btnSubmit}
        </button>
      </form>
    </section>
  );
}

Formulaire.propTypes = {
  btnSubmit: PropTypes.string,
  onSubmit: PropTypes.func,
};

export default Formulaire;
