import { useState, useCallback } from "react";
import type { Todo, FilterType } from "../src/types/Todo";
import { TodoList } from "../src/components/TodoList/TodoList";
import { TodoFilter } from "../src/components/TodoFilter/TodoFilter";
import styles from "./App.module.scss";
import { TodoInput } from "./components/TodoInput/TodoInput";

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", text: "Тестовое задание", completed: false },
    { id: "2", text: "Прекрасный код", completed: true },
    { id: "3", text: "Покрытие тестами", completed: false },
  ]);
  const [filter, setFilter] = useState<FilterType>("all");

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, []);

  const filteredTodos = todos.filter((todo) => {
    switch (filter) {
      case "active":
        return !todo.completed;
      case "completed":
        return todo.completed;
      default:
        return true;
    }
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const hasCompleted = todos.some((todo) => todo.completed);

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>todos</h1>

      <div className={styles.container}>
        <TodoInput onAdd={addTodo} />
        <TodoList todos={filteredTodos} onToggle={toggleTodo} />
        <TodoFilter
          currentFilter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          onClearCompleted={clearCompleted}
          hasCompleted={hasCompleted}
        />
      </div>
    </div>
  );
}

export default App;
