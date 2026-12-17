// No verificado por humano
import { PackageSearch } from "lucide-react";
import { useStockList } from "./useStockList";
import { StockSummary } from "./StockSummary";
import { StockFilters } from "./StockFilters";
import { StockTable } from "./StockTable";
import { useOpenMovement } from "../movement/useOpenMovement";
import { useProductLinks } from "../hooks/useProductLinks";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Spinner } from "@/shared/ui/Spinner";
import { Button } from "@/shared/ui/Button";
import { Pagination } from "@/shared/ui/Pagination/Pagination";
import { usePagination } from "@/shared/ui/Pagination/usePagination";

export const StockView = () => {
    const list = useStockList();
    const openMovement = useOpenMovement();
    const links = useProductLinks();
    const { pageItems, ...pagination } = usePagination(list.visible, list.filterKey);

    return (
        <div className="flex min-w-0 flex-1 flex-col">
            <StockSummary rows={list.rows} level={list.level} onLevel={list.setLevel} />
            <StockFilters {...list} />
            {list.isLoading ? (
                <div className="flex flex-1 items-center justify-center">
                    <Spinner size={20} />
                </div>
            ) : list.visible.length === 0 ? (
                <EmptyState
                    icon={PackageSearch}
                    title={list.rows.length === 0 ? "No hay productos activos" : "Sin resultados"}
                    description={
                        list.rows.length === 0
                            ? "Creá productos en el catálogo para controlar su stock."
                            : "Ningún producto coincide con los filtros."
                    }
                    action={list.hasFilters && <Button onClick={list.clearFilters}>Limpiar filtros</Button>}
                />
            ) : (
                <>
                    <StockTable
                        rows={pageItems}
                        scrollKey={pagination.page}
                        sort={list.sort}
                        onSort={list.toggleSort}
                        handlers={{
                            onMovement: (productId, type) => openMovement({ productId, type }),
                            onHistory: links.openHistory,
                            onEdit: links.openProduct
                        }}
                    />
                    <Pagination {...pagination} />
                </>
            )}
        </div>
    );
};
