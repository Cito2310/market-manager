import { ChevronLeft, ChevronRight } from "lucide-react";
import { PAGE_SIZES, Pagination as PaginationState } from "./usePagination";
import { pageRange } from "@/shared/lib/pageRange";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "@/shared/ui/IconButton";
import { Select } from "@/shared/ui/Select";

export const Pagination = ({ page, pageCount, pageSize, total, from, to, setPage, setPageSize }: PaginationState) => (
    <footer className="flex h-11 shrink-0 items-center gap-3 border-t border-line px-4 text-xs text-muted">
        <span className="tabular">
            {from}–{to} de {total}
        </span>
        <Select
            className="w-36"
            value={String(pageSize)}
            onChange={(event) => setPageSize(Number(event.target.value))}
            options={PAGE_SIZES.map((size) => ({ value: String(size), label: `${size} por página` }))}
        />
        <div className="flex-1" />
        <IconButton title="Página anterior" disabled={page === 1} onClick={() => setPage(page - 1)}>
            <ChevronLeft size={15} />
        </IconButton>
        {pageRange(page, pageCount).map((item, index) =>
            item === "gap" ? (
                <span key={`gap-${index}`} className="w-5 text-center text-faint">
                    …
                </span>
            ) : (
                <button
                    key={item}
                    onClick={() => setPage(item)}
                    className={cn(
                        "tabular h-7 min-w-7 rounded-md px-1.5 transition-colors",
                        item === page ? "bg-accent text-on-accent" : "hover:bg-hover hover:text-normal"
                    )}
                >
                    {item}
                </button>
            )
        )}
        <IconButton title="Página siguiente" disabled={page === pageCount} onClick={() => setPage(page + 1)}>
            <ChevronRight size={15} />
        </IconButton>
    </footer>
);
