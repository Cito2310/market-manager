import { useEffect, useMemo, useState } from "react";

export const PAGE_SIZES = [25, 50, 100];

export const usePagination = <T>(items: T[], resetKey: string, initialPageSize = 50) => {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(initialPageSize);

    useEffect(() => {
        setPage(1);
    }, [resetKey]);

    const total = items.length;
    const pageCount = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(page, pageCount);
    const start = (current - 1) * pageSize;
    const pageItems = useMemo(() => items.slice(start, start + pageSize), [items, start, pageSize]);

    return {
        page: current,
        pageCount,
        pageSize,
        total,
        from: total === 0 ? 0 : start + 1,
        to: Math.min(start + pageSize, total),
        pageItems,
        setPage: (next: number) => setPage(Math.max(1, Math.min(next, pageCount))),
        setPageSize: (size: number) => {
            setPageSize(size);
            setPage(1);
        }
    };
};

export type Pagination = Omit<ReturnType<typeof usePagination>, "pageItems">;
