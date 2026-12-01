/**
 * Checks whether an unknown value is a non-null plain object record.
 * @param value - Value to inspect at runtime.
 */
export function isRecord(value) {
    return typeof value === "object" && value !== null;
}
/**
 * Checks whether an unknown value is either a string or null.
 * @param value - Value to inspect at runtime.
 */
export function isNullableString(value) {
    return value === null || typeof value === "string";
}
//# sourceMappingURL=type-guards.js.map