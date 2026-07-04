
import { CheckCircle2, Circle, Pencil, Trash2 } from 'lucide-react';
import type { Todo } from '../types/todo.types'
import { AnimatePresence, motion } from "framer-motion"
import { formatDate } from '@/lib/date';
import { useTodoActions } from '../hooks/useTodoActions';
import { useState } from 'react';
import TodoEditForm from './TodoEditForm';
import { Button } from '@/components/ui/button';

type TodoItemProps = {
    todo: Todo
}

export default function TodoItem({ todo }: TodoItemProps) {
    const { toggleTodo, deleteTodo, updateTodo } = useTodoActions();
    const [isEditing, setIsEditing] = useState(false);

    const handleSave = (title: string) => {
        updateTodo(todo.id, title);

        setIsEditing(false);

    }

    const handleCancel = () => {
        setIsEditing(false)
    }

    return (
        <AnimatePresence mode="wait">
            {isEditing ? (
                <TodoEditForm
                    todo={todo}
                    onCancel={handleCancel}
                    onSave={handleSave}
                />
            ) : (
                <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2 rounded-xl border bg-white p-4 shadow-sm dark:bg-zinc-900"
                >
                    {/* <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                    /> */}

                    <div className="flex gap-3">

                        <Button
                            onClick={() => toggleTodo(todo.id)}
                        >
                            {
                                todo.completed
                                    ? <CheckCircle2 size={22} />
                                    : <Circle size={22} />
                            }
                        </Button>

                    </div>

                    <motion.p
                        animate={{
                            opacity: todo.completed
                                ? 0.6
                                : 1
                        }}
                        className={
                            `${todo.completed
                                ? "line-through"
                                : ""}
                                flex-1
                                `
                        }
                    >{todo.title}</motion.p>
                    <Button
                        onClick={() => setIsEditing(!isEditing)}
                        className="rounded-md p-2 hover:bg-red-100 dark:hover:bg-red-900/20"
                        aria-label="Edit todo"
                    >
                        <Pencil size={18} />
                    </Button>


                    <Button
                        onClick={() => deleteTodo(todo.id)}
                        className="rounded-md p-2 hover:bg-red-100 dark:hover:bg-red-900/20"
                        aria-label="Delete todo"
                    >
                        <Trash2 size={18} />
                    </Button>



                    <p className="text-xs text-muted-foreground">
                        Created: {formatDate(todo.createdAt)}
                    </p>

                </motion.div>
            )}

        </AnimatePresence>
    )
}
