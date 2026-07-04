import { useMemo } from "react";

import { useTodoStore } from "../store/todo.store";

export function useTodoStats() {
  const todos = useTodoStore(
    (state) => state.todos
  );

  return useMemo(() => {
    const total = todos.length;

    const completed = todos.filter(
      (todo) => todo.completed
    ).length;

    const pending = total - completed;

    return {
      total,
      completed,
      pending,
    };
  }, [todos]);
}