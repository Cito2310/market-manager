// No verificado por humano
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/shared/lib/cn";

type SortHeaderProps<K extends string> = {
    label: string;
    sortKey: K;
    sort: { key: K; direction: 1 | -1 };
    onSort: (key: K) => void;
    align?: "right";
};

export const SortHeader = <K extends string>({ label, sortKey, sort, onSort, align }: SortHeaderProps<K>) => (
    <button
        onClick={() => onSort(sortKey)}
        className={cn(
            "flex items-center gap-1 hover:text-normal",
            align === "right" && "justify-end",
            sort.key === sortKey && "text-normal"
        )}
    >
        {label}
        {sort.key === sortKey && (sort.direction === 1 ? <ArrowUp size={11} /> : <ArrowDown size={11} />)}
    </button>
);
