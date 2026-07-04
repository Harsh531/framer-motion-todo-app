
import { useTodoStore } from '../store/todo.store'
import { useForm, useWatch } from "react-hook-form"
import { todoFormValuesSchema, todoSchema, type TodoFormValues } from '../schemas/todo.schema';
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from 'sonner';
import { motion } from "framer-motion";
import { useTodoActions } from '../hooks/useTodoActions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function TodoForm() {
    const { addTodo } = useTodoActions();

    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors, isSubmitting, isValid },
    } = useForm<TodoFormValues>({
        resolver: zodResolver(todoFormValuesSchema),
        defaultValues: {
            title: "",
        },
        mode: "onChange",
    });
    const title = useWatch({
        control,
        name: "title",
    });


    function onSubmit(data: TodoFormValues) {
        addTodo(data.title);

        toast.success("Todo added")

        reset();
    }

    return (
        <motion.form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            initial={{
                opacity: 0,
                y: -20
            }}
            animate={{
                opacity: 1,
                y: 0
            }}
        >
            <div className="text-sm text-gray-500">
                {title.length}/100
            </div>

            <div className="flex items-center gap-4">
                <div>
                    <Input
                        type="text"
                        {...register("title")}
                        placeholder="Add a new task..."
                    />
                    {errors.title && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.title.message}
                        </p>
                    )}
                </div>

                <Button
                    type='submit'
                    disabled={!isValid || isSubmitting}
                    className="rounded-lg bg-blue-600 px-5 py-3 text-white"
                >
                    Add Todo
                </Button>
            </div>
        </motion.form>
    )
}
