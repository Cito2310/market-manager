// No verificado por humano
import { ArrowLeftRight, History } from "lucide-react";
import { useMovementList } from "./useMovementList";
import { MovementSummary } from "./MovementSummary";
import { MovementFilters } from "./MovementFilters";
import { MovementTable } from "./MovementTable";
import { useOpenMovement } from "../movement/useOpenMovement";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Spinner } from "@/shared/ui/Spinner";
import { Button } from "@/shared/ui/Button";
import { Pagination } from "@/shared/ui/Pagination/Pagination";
import { usePagination } from "@/shared/ui/Pagination/usePagination";

export const MovementsView = () => {
    const list = useMovementList();
    const openMovement = useOpenMovement();
    const { pageItems, ...pagination } = usePagination(list.visible, list.filterKey);

    return (
        <div className="flex min-w-0 flex-1 flex-col">
            <MovementSummary movements={list.visible} product={list.product} />
            <MovementFilters {...list} />
            {list.isLoading ? (
                <div className="flex flex-1 items-center justify-center">
                    <Spinner size={20} />
                </div>
            ) : list.visible.length === 0 ? (
                <EmptyState
                    icon={History}
                    title={list.total === 0 ? "Todavía no hay movimientos" : "Sin movimientos en este filtro"}
                    description={
                        list.total === 0
                            ? "Registrá compras, mermas o ajustes para empezar a llevar el historial."
                            : "Probá con un período más amplio u otro tipo."
                    }
                    action={
                        list.total === 0 || !list.hasFilters ? (
                            <Button
                                variant="primary"
                                onClick={() => openMovement(list.productId ? { productId: list.productId } : undefined)}
                            >
                                <ArrowLeftRight size={14} /> Registrar movimiento
                            </Button>
                        ) : (
                            <Button onClick={list.clearFilters}>Limpiar filtros</Button>
                        )
                    }
                />
            ) : (
                <>
                    <MovementTable movements={pageItems} scrollKey={pagination.page} onProduct={list.setProductId} />
                    <Pagination {...pagination} />
                </>
            )}
        </div>
    );
};
