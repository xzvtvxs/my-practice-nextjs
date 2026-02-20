import { CreateTodoBody, GetTodosParams, GetTodosResponse, Todo } from "@/types/todos";
import { serverApi } from "./serverConfig";

export async function getTodos(userParams:GetTodosParams) {
    const params = {
        ...userParams
    }

    const result = await serverApi.get<GetTodosResponse>('/todos', { params });

    return result.data;
}

export async function createTodo(body:CreateTodoBody) {
    const result = await serverApi.post<Todo>('/todos', body);

    return result.data;
}