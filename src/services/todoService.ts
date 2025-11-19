import { ScanCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { docClient, TABLE_NAME } from "../config/dynamo";
import { AppError } from "../utils/errors";
import { Todo, CreateTodoDTO } from "../models/todo";

/**
 * Obtiene todos los TODOs de la base de datos.
 */
export const getTodos = async (): Promise<Todo[]> => {
  try {
    const command = new ScanCommand({ TableName: TABLE_NAME });
    const response = await docClient.send(command);
    return (response.Items || []) as Todo[];
  } catch (error) {
    console.error("Error al obtener TODOs:", error);
    // Lanza un error que el handler atrapará
    throw new AppError(500, "Error al obtener la lista de TODOs");
  }
};

/**
 * Crea un nuevo TODO en la base de datos.
 * @param data Datos validados para el nuevo TODO
 */
export const createTodo = async (data: CreateTodoDTO): Promise<Todo> => {
  const newTodo: Todo = {
    id: uuidv4(),
    title: data.title.trim(),
    completed: data.completed ?? false,
  };

  try {
    const command = new PutCommand({
      TableName: TABLE_NAME,
      Item: newTodo,
    });
    await docClient.send(command);
    return newTodo;
  } catch (error) {
    console.error("Error al crear TODO:", error);
    throw new AppError(500, "Error al crear el TODO");
  }
};