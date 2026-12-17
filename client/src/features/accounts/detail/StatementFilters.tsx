// No verificado por humano
import type { StatementFilter } from "../domain/statement";
import { ENTRY_META, ENTRY_ORDER } from "../domain/entryTypes";
import { cn } from "@/shared/lib/cn";

type StatementFiltersProps = {
    value: StatementFilter;
    counts: Record<StatementFilter, number>;
    onChange: (filter: StatementFilter) => void;
};

const OPTIONS: { value: StatementFilter; label: string }[] = [
    { value: "all", label: "Todos" },
    ...ENTRY_ORDER.map((type) => ({ value: type, label: ENTRY_META[type].label + "s" }))
];

export const StatementFilters = ({ value, counts, onChange }: StatementFiltersProps) => (
    <div className="flex shrink-0 items-center gap-1 border-y border-line px-5 py-2">
        <span className="mr-2 text-[11px] font-semibold tracking-wide text-faint uppercase">Extracto</span>
        {OPTIONS.map((option) => (
            <button
                key={option.value}
                onClick={() => onChange(option.value)}
                className={cn(
                    "flex h-6 items-center gap-1.5 rounded-md px-2 text-[11px] transition-colors",
                    value === option.value
                        ? "bg-accent-soft font-medium text-accent"
                        : "text-muted hover:bg-hover hover:text-normal"
                )}
            >
                {option.label}
                <span className="tabular text-faint">{counts[option.value]}</span>
            </button>
        ))}
    </div>
);
