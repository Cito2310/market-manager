// No verificado por humano
import { FilterX, Search } from "lucide-react";
import { LEVEL_FILTER_OPTIONS, LevelFilter } from "./stockRows";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { Button } from "@/shared/ui/Button";

type StockFiltersProps = {
    search: string;
    setSearch: (value: string) => void;
    level: LevelFilter;
    setLevel: (value: LevelFilter) => void;
    hasFilters: boolean;
    clearFilters: () => void;
};

export const StockFilters = (props: StockFiltersProps) => (
    <header className="flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-line px-5 py-3">
        <Input
            icon={<Search size={14} />}
            value={props.search}
            onChange={(event) => props.setSearch(event.target.value)}
            placeholder="Buscar por nombre, marca o código…"
            className="w-72"
        />
        <Select
            className="w-48"
            value={props.level}
            onChange={(event) => props.setLevel(event.target.value as LevelFilter)}
            options={LEVEL_FILTER_OPTIONS}
        />
        {props.hasFilters && (
            <Button variant="ghost" onClick={props.clearFilters}>
                <FilterX size={14} /> Limpiar
            </Button>
        )}
    </header>
);
