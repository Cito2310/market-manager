// No verificado por humano
import { FilterX } from "lucide-react";
import { PERIOD_OPTIONS, PeriodFilter, STATUS_OPTIONS, StatusFilter } from "./shiftFilterRules";
import { Select } from "@/shared/ui/Select";
import { Button } from "@/shared/ui/Button";

type ShiftFiltersProps = {
    status: StatusFilter;
    setStatus: (value: StatusFilter) => void;
    period: PeriodFilter;
    setPeriod: (value: PeriodFilter) => void;
    userId: string;
    setUserId: (value: string) => void;
    userOptions: { value: string; label: string }[];
    hasFilters: boolean;
    clearFilters: () => void;
};

export const ShiftFilters = (props: ShiftFiltersProps) => (
    <header className="flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-line px-5 py-3">
        <Select
            className="w-48"
            value={props.userId}
            onChange={(event) => props.setUserId(event.target.value)}
            options={props.userOptions}
        />
        <Select
            className="w-44"
            value={props.status}
            onChange={(event) => props.setStatus(event.target.value as StatusFilter)}
            options={STATUS_OPTIONS}
        />
        <Select
            className="w-44"
            value={props.period}
            onChange={(event) => props.setPeriod(event.target.value as PeriodFilter)}
            options={PERIOD_OPTIONS}
        />
        {props.hasFilters && (
            <Button variant="ghost" onClick={props.clearFilters}>
                <FilterX size={14} /> Limpiar
            </Button>
        )}
    </header>
);
