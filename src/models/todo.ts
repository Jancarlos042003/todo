import { z } from "zod";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export const CreateTodoSchema = z.object({
  title: z.string().min(1, "El título no puede estar vacío").max(200, "El título es muy largo"),
  completed: z.boolean().optional(),
});

// Creamos un tipo inferido para el DTO (Data Transfer Object)
export type CreateTodoDTO = z.infer<typeof CreateTodoSchema>;