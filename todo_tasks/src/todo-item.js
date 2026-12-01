import { isNullableString, isRecord } from "./type-guards.js";
/**
 * Type guard validating whether an unknown value matches the TodoItem interface.
 * @param obj - Parsed JSON item from /api/TodoItems.
 */
export function isTodoItem(obj) {
    if (!isRecord(obj)) {
        return false;
    }
    return (typeof obj.guid === "string" &&
        typeof obj.title === "string" &&
        typeof obj.description === "string" &&
        typeof obj.categoryName === "string" &&
        typeof obj.isCompleted === "boolean" &&
        isNullableString(obj.dueDate));
}
//# sourceMappingURL=todo-item.js.map