// No verificado por humano
import { FilterX, Package, Search, X } from "lucide-react";
import type { ProductApi } from "@shared/catalog/product.schema";
import { PERIOD_OPTIONS, PeriodFilter, TYPE_FILTER_OPTIONS, TypeFilter } from "./movementFilterRules";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { Button } from "@/shared/ui/Button";

type MovementFiltersProps = {
    search: string;
    setSearch: (value: string) => void;
    type: TypeFilter;
    setType: (value: TypeFilter) => void;
    period: PeriodFilter;
    setPeriod: (value: PeriodFilter) => void;
    product?: ProductApi;
    setProductId: (value: string) => void;
    hasFilters: boolean;
    clearFilters: () => void;
};

export const MovementFilters = (props: MovementFiltersProps) => (
    <header className="flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-line px-5 py-3">
        {props.product ? (
            <span className="flex h-8 items-center gap-2 rounded-md border border-accent/50 bg-accent-soft pr-1 pl-2.5 text-[13px] text-accent">
                <Package size={14} />
                <span className="max-w-60 truncate capitalize">{props.product.details.name}</span>
                <button
                    title="Quitar filtro de producto"
                    onClick={() => props.setProductId("")}
                    className="flex size-6 items-center justify-center rounded hover:bg-accent/15"
                >
                    <X size={13} />
                </button>
            </span>
        ) : (
            <Input
                icon={<Search size={14} />}
                value={props.search}
                onChange={(event) => props.setSearch(event.target.value)}
                placeholder="Buscar producto…"
                className="w-64"
            />
        )}
        <Select
            className="w-44"
            value={props.type}
            onChange={(event) => props.setType(event.target.value as TypeFilter)}
            options={TYPE_FILTER_OPTIONS}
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
