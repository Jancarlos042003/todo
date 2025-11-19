import { z } from "zod";
import * as todoService from "../services/todoService";
import { TABLE_NAME } from "../config/dynamo";
import { CreateTodoSchema } from "../models/todo";
import { AppError } from "../utils/errors";
import { createResponse } from "../utils/response";

export const lambdaHandler = async (event: any) => {
  try {
    if (!TABLE_NAME) throw new AppError(500, "Configuración de tabla no encontrada");

    // El ruteo principal
    switch (event.httpMethod) {
      case "GET":
        const todos = await todoService.getTodos();
        return createResponse(200, todos);

      case "POST":
        // El handler es responsable de validar el body
        if (!event.body) {
          throw new AppError(400, "El cuerpo de la solicitud es requerido");
        }
        
        let body: any;

        try {
          body = JSON.parse(event.body);
        } catch {
          throw new AppError(400, "JSON inválido en el cuerpo de la solicitud");
        }

        // Validar con Zod
        const validatedData = CreateTodoSchema.parse(body);
        
        const newTodo = await todoService.createTodo(validatedData);
        return createResponse(201, newTodo);

      default:
        return createResponse(405, { error: "Método no permitido" });
    }
  } catch (err) {
    console.error("Error:", err);

    // Manejo de errores centralizado
    if (err instanceof AppError) return createResponse(err.statusCode, { error: err.message });
    if (err instanceof z.ZodError) return createResponse(400, { error: "Validación fallida", details: err.message });
    
    return createResponse(500, { error: "Error interno del servidor" });
  }
};