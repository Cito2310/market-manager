// No verificado por humano
import { CalendarCheck, CalendarClock, CalendarX, Search } from "lucide-react";
import { useExpirations, WINDOW_OPTIONS, WindowFilter } from "./useExpirations";
import { ExpirationTable } from "./ExpirationTable";
import { StatTile } from "../components/StatTile";
import { useOpenMovement } from "../movement/useOpenMovement";
import { useProductLinks } from "../hooks/useProductLinks";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Spinner } from "@/shared/ui/Spinner";
import { Input } from "@/shared/ui/Input";
import { Select } from "@/shared/ui/Select";
import { Pagination } from "@/shared/ui/Pagination/Pagination";
import { usePagination } from "@/shared/ui/Pagination/usePagination";

export const ExpirationsView = () => {
    const view = useExpirations();
    const openMovement = useOpenMovement();
    const links = useProductLinks();
    const { pageItems, ...pagination } = usePagination(view.visible, view.filterKey);

    return (
        <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex shrink-0 gap-3 border-b border-line px-5 py-3">
                <StatTile
                    icon={CalendarX}
                    tone="danger"
                    label="Vencidos"
                    value={`${view.counts.expired}`}
                    hint="Productos con stock ya vencido"
                    onClick={() => view.setRange("expired")}
                    active={view.range === "expired"}
                />
                <StatTile
                    icon={CalendarClock}
                    tone="warn"
                    label="Vencen esta semana"
                    value={`${view.counts.soon}`}
                    hint="Próximos 7 días"
                    onClick={() => view.setRange("week")}
                    active={view.range === "week"}
                />
                <StatTile
                    icon={CalendarCheck}
                    label="Vencen este mes"
                    value={`${view.counts.upcoming}`}
                    hint="Entre 8 y 30 días"
                    onClick={() => view.setRange("month")}
                    active={view.range === "month"}
                />
            </div>
            <header className="flex min-h-14 shrink-0 flex-wrap items-center gap-2 border-b border-line px-5 py-3">
                <Input
                    icon={<Search size={14} />}
                    value={view.search}
                    onChange={(event) => view.setSearch(event.target.value)}
                    placeholder="Buscar producto…"
                    className="w-64"
                />
                <Select
                    className="w-44"
                    value={view.range}
                    onChange={(event) => view.setRange(event.target.value as WindowFilter)}
                    options={WINDOW_OPTIONS}
                />
            </header>
            {view.isLoading ? (
                <div className="flex flex-1 items-center justify-center">
                    <Spinner size={20} />
                </div>
            ) : view.visible.length === 0 ? (
                <EmptyState
                    icon={CalendarCheck}
                    title={view.total === 0 ? "No hay productos con vencimiento" : "Nada por vencer en este período"}
                    description={
                        view.total === 0
                            ? "Cargá la fecha de vencimiento al ingresar una compra para controlarla acá."
                            : "Probá con un período más amplio."
                    }
                />
            ) : (
                <>
                    <ExpirationTable
                        items={pageItems}
                        scrollKey={pagination.page}
                        onEdit={links.openProduct}
                        onDiscard={(item) =>
                            openMovement({
                                productId: item.product._id,
                                type: "shrinkage",
                                quantity: item.product.inventory.stock
                            })
                        }
                    />
                    <Pagination {...pagination} />
                </>
            )}
        </div>
    );
};
