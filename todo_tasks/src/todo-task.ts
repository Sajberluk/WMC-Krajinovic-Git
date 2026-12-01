import { isNullableString, isRecord } from "./type-guards.js";

/**
 * Subtask fields of a TodoTask returned inside GET /api/TodoItems/{guid}.
 */
export interface TodoTask {
    guid: string;
    title: string;
    isCompleted: boolean;
    dueDate: string | null;
}

/**
 * Type guard validating whether an unknown value matches the TodoTask interface.
 * @param obj - Parsed JSON task entry from the todoTasks array.
 */
export function isTodoTask(obj: unknown): obj is TodoTask {
    if (!isRecord(obj)) {
        return false;
    }

    return (
        typeof obj.guid === "string" &&
        typeof obj.title === "string" &&
        typeof obj.isCompleted === "boolean" &&
        isNullableString(obj.dueDate)
    );
}
