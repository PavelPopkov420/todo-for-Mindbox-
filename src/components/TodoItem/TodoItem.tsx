import React from 'react';
import { type Todo } from '../../types/Todo';
import styles from './TodoItem.module.scss';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle }) => {
    return (
      <div className={styles.todoItem}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className={styles.checkbox}
          id={`checkbox-${todo.id}`}
        />
        <label 
          htmlFor={`checkbox-${todo.id}`}
          className={styles.customCheckbox}
        />
        <span className={`${styles.text} ${todo.completed ? styles.completed : ''}`}>
          {todo.text}
        </span>
      </div>
    );
  };