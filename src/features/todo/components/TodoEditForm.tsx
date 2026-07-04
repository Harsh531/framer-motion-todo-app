import { useForm } from "react-hook-form";
import { todoFormValuesSchema, type TodoFormValues } from "../schemas/todo.schema";
import type { Todo } from "../types/todo.types";
import { motion } from "framer-motion"
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface TodoEditFormProps {
    todo: Todo;
    onCancel: () => void;
    onSave: (title: string) => void;
}


export default function TodoEditForm({ todo, onCancel, onSave }: TodoEditFormProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isValid }
    } = useForm<TodoFormValues>({
        resolver: zodResolver(todoFormValuesSchema),
        defaultValues: {
            title: todo.title
        },
        mode: "onChange"
    })

    const submitHandler = (data: TodoFormValues) => {
        onSave(data.title);
    }

    useEffect(() => { inputRef.current?.focus(); inputRef.current?.select(); }, []);

    return (
        <motion.form
            layout
            onSubmit={handleSubmit(submitHandler)}
            className="space-y-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="flex items-center gap-2  p-4 shadow rounded-xl">
                <Input
                    type="text"
                    {...register("title")}
                    ref={(element) => {
                        register("title").ref(element);
                        inputRef.current = element;
                    }}

                    onKeyDown={(event) => {
                        if (event.key === "Escape") {
                            onCancel()
                        }
                    }}

                    className=" flex-1 rounded-lg border border-zinc-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900 "
                />

                <Button
                    type="submit"
                    disabled={!isValid}
                    className=" rounded-lg p-2 hover:bg-green-100 dark:hover:bg-green-900/20 "
                    aria-label="Save"
                >
                    <Check size={18} />
                </Button>

                <button
                    type="button"
                    onClick={onCancel}
                    className=" rounded-lg p-2 hover:bg-red-100 dark:hover:bg-red-900/20 "
                    aria-label="Cancel"
                >
                    <X size={18} />
                </button>
            </div>

            {errors.title && (<p className="text-sm text-red-500"> {errors.title.message} </p>)}

        </motion.form>
    )
}
