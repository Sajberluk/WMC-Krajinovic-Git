import { isNullableString, isRecord } from "./type-guards.js";

/**
 * Summary fields of a TodoItem returned by GET /api/TodoItems.
 */
export interface TodoItem {
    guid: string;
    title: string;
    description: string;
    categoryName: string;
    isCompleted: boolean;
    dueDate: string | null;
}

/**
 * Type guard validating whether an unknown value matches the TodoItem interface.
 * @param obj - Parsed JSON item from /api/TodoItems.
 */
export function isTodoItem(obj: unknown): obj is TodoItem {
    if (!isRecord(obj)) {
        return false;
    }

    return (
        typeof obj.guid === "string" &&
        typeof obj.title === "string" &&
        typeof obj.description === "string" &&
        typeof obj.categoryName === "string" &&
        typeof obj.isCompleted === "boolean" &&
        isNullableString(obj.dueDate)
    );
}
