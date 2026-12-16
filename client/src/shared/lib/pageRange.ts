export type PageItem = number | "gap";

export const pageRange = (current: number, count: number): PageItem[] => {
    if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1);
    const start = Math.max(2, Math.min(current - 1, count - 4));
    const end = Math.min(count - 1, Math.max(current + 1, 5));
    const middle = Array.from({ length: end - start + 1 }, (_, index) => start + index);
    return [1, ...(start > 2 ? ["gap" as const] : []), ...middle, ...(end < count - 1 ? ["gap" as const] : []), count];
};
