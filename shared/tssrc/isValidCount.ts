export type ValidCount = 100 | 1000 | 10000;

export function isValidCount(
    value: unknown
): value is ValidCount {
    return (
        value === 100 ||
        value === 1000 ||
        value === 10000 
    );
}