import { now } from "@/lib/date";
import type { Todo } from "../types/todo.types";
import { nanoid } from "nanoid";

export function createTodo(title: string): Todo {
    const timestamp = now();

    return {
        id: nanoid(),
        title: title.trim(),
        completed: false,
        updatedAt: timestamp,
        createdAt: timestamp,
        completedAt: null
    }
}