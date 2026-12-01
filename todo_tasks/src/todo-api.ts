import https from "node:https";
import fetch from "node-fetch";
import { TodoItem, isTodoItem } from "./todo-item.js";
import { TodoTask, isTodoTask } from "./todo-task.js";
import { isRecord } from "./type-guards.js";

const API_BASE_URL = "https://localhost:5443/api";

// Ignore the self-signed ASP.NET Core development certificate used by TodoBackend.
const httpsAgent = new https.Agent({
    rejectUnauthorized: false
});

/**
 * Executes an HTTPS GET request against the TodoBackend API and returns parsed JSON.
 * @param endpointPath - Relative API path appended to API_BASE_URL.
 */
async function fetchJson(endpointPath: string): Promise<unknown> {
    const response = await fetch(`${API_BASE_URL}${endpointPath}`, { agent: httpsAgent });
    if (!response.ok) {
        throw new Error(`API request failed (${response.status} ${response.statusText}) for ${endpointPath}`);
    }
    return response.json();
}

/**
 * Fetches all TodoItems from GET /api/TodoItems and validates every entry.
 */
export async function fetchTodoItems(): Promise<TodoItem[]> {
    const data = await fetchJson("/TodoItems");
    if (!Array.isArray(data) || !data.every(isTodoItem)) {
        throw new Error("Invalid TodoItem list received from server.");
    }
    return data;
}

/**
 * Fetches the detail record for one TodoItem and returns its validated todoTasks array.
 * @param guid - Unique identifier of the parent TodoItem.
 */
export async function fetchTodoTasks(guid: string): Promise<TodoTask[]> {
    const data = await fetchJson(`/TodoItems/${encodeURIComponent(guid)}`);
    if (!isRecord(data) || !Array.isArray(data.todoTasks) || !data.todoTasks.every(isTodoTask)) {
        throw new Error(`Invalid TodoTask payload received for item ${guid}.`);
    }
    return data.todoTasks;
}
