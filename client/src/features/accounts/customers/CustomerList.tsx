// No verificado por humano
import { Search, UserPlus, Users } from "lucide-react";
import type { CustomerFilter, CustomerRow, CustomerSortKey } from "../domain/customerRows";
import { CUSTOMER_FILTERS, CUSTOMER_SORTS } from "../domain/customerRows";
import { SEARCH_ID } from "../useAccountsPage";
import { CustomerListItem } from "./CustomerListItem";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { IconButton } from "@/shared/ui/IconButton";
import { InlineNameInput } from "@/shared/ui/InlineNameInput";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Button } from "@/shared/ui/Button";
import { Spinner } from "@/shared/ui/Spinner";
import { Kbd } from "@/shared/ui/Kbd";
import { cn } from "@/shared/lib/cn";

type CustomerListProps = {
    rows: CustomerRow[];
    total: number;
    isLoading: boolean;
    search: string;
    setSearch: (value: string) => void;
    filter: CustomerFilter;
    setFilter: (filter: CustomerFilter) => void;
    sort: CustomerSortKey;
    setSort: (sort: CustomerSortKey) => void;
    creating: boolean;
    startCreating: () => void;
    cancelCreating: () => void;
    create: (name: string) => void;
    hasFilters: boolean;
    clearFilters: () => void;
};

export const CustomerList = (list: CustomerListProps) => (
    <aside className="flex w-[22rem] shrink-0 flex-col border-r border-line bg-secondary">
        <div className="flex flex-col gap-2 border-b border-line p-3">
            <div className="flex items-center gap-2">
                <Input
                    id={SEARCH_ID}
                    className="flex-1"
                    icon={<Search size={14} />}
                    placeholder="Buscar cliente…"
                    value={list.search}
                    onChange={(event) => list.setSearch(event.target.value)}
                    suffix={<Kbd>Ctrl K</Kbd>}
                />
                <IconButton title="Nuevo cliente (Alt+N)" onClick={list.startCreating} className="size-8">
                    <UserPlus size={16} />
                </IconButton>
            </div>
            <div className="flex flex-wrap gap-1">
                {CUSTOMER_FILTERS.map((option) => (
                    <button
                        key={option.value}
                        onClick={() => list.setFilter(option.value)}
                        className={cn(
                            "h-6 rounded-md px-2 text-[11px] transition-colors",
                            list.filter === option.value
                                ? "bg-accent-soft font-medium text-accent"
                                : "text-muted hover:bg-hover hover:text-normal"
                        )}
                    >
                        {option.label}
                    </button>
                ))}
            </div>
            <div className="flex items-center justify-between gap-2 text-[11px] text-faint">
                <span>
                    {list.rows.length} de {list.total}
                </span>
                <Select
                    className="w-40"
                    value={list.sort}
                    onChange={(event) => list.setSort(event.target.value as CustomerSortKey)}
                    options={CUSTOMER_SORTS}
                    disabled={Boolean(list.search.trim())}
                />
            </div>
        </div>
        {list.creating && (
            <div className="flex items-center gap-2 border-b border-line bg-primary px-3 py-2.5">
                <UserPlus size={14} className="shrink-0 text-accent" />
                <InlineNameInput
                    placeholder="Nombre del cliente"
                    onCommit={list.create}
                    onCancel={list.cancelCreating}
                />
            </div>
        )}
        <div className="min-h-0 flex-1 overflow-y-auto">
            {list.isLoading ? (
                <div className="flex justify-center py-6">
                    <Spinner />
                </div>
            ) : list.rows.length === 0 ? (
                <EmptyState
                    icon={Users}
                    title={list.total === 0 ? "Todavía no hay clientes" : "Sin resultados"}
                    description={
                        list.total === 0
                            ? "Creá un cliente para empezar a fiar y llevar su cuenta corriente."
                            : "Ningún cliente coincide con la búsqueda o el filtro."
                    }
                    action={
                        list.total === 0 ? (
                            <Button variant="primary" onClick={list.startCreating}>
                                <UserPlus size={14} /> Nuevo cliente
                            </Button>
                        ) : (
                            list.hasFilters && <Button onClick={list.clearFilters}>Limpiar filtros</Button>
                        )
                    }
                />
            ) : (
                list.rows.map((row) => <CustomerListItem key={row.customer._id} row={row} />)
            )}
        </div>
    </aside>
);
