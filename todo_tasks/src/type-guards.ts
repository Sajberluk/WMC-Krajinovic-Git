/**
 * Checks whether an unknown value is a non-null plain object record.
 * @param value - Value to inspect at runtime.
 */
export function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

/**
 * Checks whether an unknown value is either a string or null.
 * @param value - Value to inspect at runtime.
 */
export function isNullableString(value: unknown): value is string | null {
    return value === null || typeof value === "string";
}
