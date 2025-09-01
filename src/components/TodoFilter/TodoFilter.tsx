import React from 'react';
import type { FilterType } from '../../types/Todo';
import styles from './TodoFilter.module.scss';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  onClearCompleted: () => void;
  hasCompleted: boolean;
}

export const TodoFilter: React.FC<TodoFilterProps> = ({
  currentFilter,
  onFilterChange,
  activeCount,
  onClearCompleted,
  hasCompleted
}) => {
  const filters: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'completed', label: 'Completed' },
  ];

  return (
    <div className={styles.footer}>
      <span className={styles.count}>
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </span>
      
      <div className={styles.filters}>
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`${styles.filterButton} ${
              currentFilter === filter.key ? styles.active : ''
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      
      {hasCompleted && (
        <button
          onClick={onClearCompleted}
          className={styles.clearButton}
        >
          Clear completed
        </button>
      )}
    </div>
  );
};