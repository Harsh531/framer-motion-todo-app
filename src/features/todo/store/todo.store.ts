import { create } from "zustand";
import type { Todo } from "../types/todo.types";
import { persist } from "zustand/middleware";
import { createTodo } from "../services/todo.service";
import { now } from "@/lib/date";
import { FILTER, type Filter } from "../constants/filter";
import { SORT, type Sort } from "../constants/sort";

interface TodoStore {
    todos: Todo[];

    search: string;
    filter: Filter;
    sort: Sort;

    addTodo: (title: string) => void;
    updateTodo: (id: string, title: string) => void;
    deleteTodo: (id: string) => void;
    toggleTodo: (id: string) => void;
    clearCompleted: () => void;

    setSearch: (search: string) => void;
    setFilter: (filter: Filter) => void;
    setSort: (sort: Sort) => void;
}



export const useTodoStore = create<TodoStore>()(
    persist(
        (set) => ({
            todos: [],
            search: "",
            filter: FILTER.ALL,
            sort: SORT.NEWEST,


            setSearch: (search) =>
                set({
                    search,
                }),

            setFilter: (filter) =>
                set({
                    filter,
                }),

            setSort: (sort) =>
                set({
                    sort,
                }),


            addTodo: (title) =>
                set((state) => ({
                    todos: [
                        createTodo(title),
                        ...state.todos
                    ]
                })),

            toggleTodo: (id) => set((state) => ({
                todos: state.todos.map((todo) => todo.id === id
                    ? {
                        ...todo,

                        completed: !todo.completed,

                        updatedAt: now(),

                        completedAt: !todo.completed
                            ? now()
                            : null,
                    }
                    : todo)
            })),

            deleteTodo: (id) => set((state) => ({
                todos: state.todos.filter((todo) => todo.id !== id)
            })),


            updateTodo: (id, title) =>
                set((state) => ({
                    todos: state.todos.map((todo) =>
                        todo.id === id
                            ? {
                                ...todo,
                                title: title.trim(),
                                updatedAt: now(),
                            }
                            : todo
                    ),
                })),
            clearCompleted: () =>
                set((state) => ({
                    todos: state.todos.filter(
                        (todo) => !todo.completed
                    ),
                })),
        }),
        {
            name: "motion-todo-storage",
        }
    )
);