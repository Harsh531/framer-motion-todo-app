

import { AnimatePresence } from 'framer-motion';
import TodoEmpty from './TodoEmpty';
import TodoItem from './TodoItem';
import { useFilteredTodos } from '../hooks/useFilteredTodos';

export default function TodoList() {
    const todos = useFilteredTodos();

    if (!todos.length) {
        return <TodoEmpty />;
    }

    return (
        <AnimatePresence mode="popLayout">

            <div className="mx-auto w-full max-w-xs overflow-hidden rounded-2xl border">
                <div className="h-96 w-full scroll-fade scrollbar-none overflow-y-auto">
                    <div className="flex flex-col gap-1.5 p-1.5">
                        {todos.map((todo) => (
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                            />
                        ))}
                    </div>
                </div>
            </div>

        </AnimatePresence>
    )
}
