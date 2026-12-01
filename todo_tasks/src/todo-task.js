import { isNullableString, isRecord } from "./type-guards.js";
/**
 * Type guard validating whether an unknown value matches the TodoTask interface.
 * @param obj - Parsed JSON task entry from the todoTasks array.
 */
export function isTodoTask(obj) {
    if (!isRecord(obj)) {
        return false;
    }
    return (typeof obj.guid === "string" &&
        typeof obj.title === "string" &&
        typeof obj.isCompleted === "boolean" &&
        isNullableString(obj.dueDate));
}
//# sourceMappingURL=todo-task.js.map