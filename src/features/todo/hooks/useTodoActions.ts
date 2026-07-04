import { useTodoStore } from "../store/todo.store";

export function useTodoActions() {
    const addTodo = useTodoStore((state) => state.addTodo);
    const deleteTodo = useTodoStore((state) => state.deleteTodo);
    const toggleTodo = useTodoStore((state) => state.toggleTodo);
    const updateTodo = useTodoStore((state) => state.updateTodo);

    return {
        addTodo,
        deleteTodo,
        toggleTodo,
        updateTodo
    };
}