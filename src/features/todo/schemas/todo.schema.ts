import z from "zod";

export const todoFormValuesSchema = z.object({
    title : z.string().trim().min(1, "Todo title is required").max(100, "Title can be maximum 100 character")
})
export type TodoFormValues = z.infer<typeof todoFormValuesSchema>;



export const todoSchema = z.object({
  id: z.nanoid(),
  title: z.string().min(1).max(100),
  completed: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  completedAt: z.string().nullable(),
});
export type TodoDto = z.infer<typeof todoSchema>;