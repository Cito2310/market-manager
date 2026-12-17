// No verificado por humano
import { Lock, ShoppingCart, Vault } from "lucide-react";
import { useNavigate } from "react-router";
import { useShiftList } from "./useShiftList";
import { ShiftsOverview } from "./ShiftsOverview";
import { ShiftFilters } from "./ShiftFilters";
import { ShiftTable } from "./ShiftTable";
import { ShiftDetailPanel } from "../detail/ShiftDetailPanel";
import { ViewHeader } from "@/shared/ui/ViewHeader";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Spinner } from "@/shared/ui/Spinner";
import { Button } from "@/shared/ui/Button";
import { Pagination } from "@/shared/ui/Pagination/Pagination";
import { usePagination } from "@/shared/ui/Pagination/usePagination";

export const ShiftsPage = () => {
    const list = useShiftList();
    const navigate = useNavigate();
    const { pageItems, ...pagination } = usePagination(list.visible, list.filterKey);

    return (
        <div className="flex min-w-0 flex-1">
            <div className="flex min-w-0 flex-1 flex-col">
                <ViewHeader
                    icon={Vault}
                    title="Cajas y turnos"
                    subtitle="Aperturas, cierres y arqueos"
                    actions={
                        <Button variant={list.myOpenShift ? "secondary" : "primary"} onClick={() => navigate("/pos")}>
                            {list.myOpenShift ? <ShoppingCart size={14} /> : <Lock size={14} />}
                            {list.myOpenShift ? "Ir a la caja" : "Abrir caja"}
                        </Button>
                    }
                />
                <ShiftsOverview
                    shifts={list.visible}
                    summaryOf={list.summaryOf}
                    onMismatch={() => list.setStatus("mismatch")}
                />
                <ShiftFilters {...list} />
                {list.isLoading ? (
                    <div className="flex flex-1 items-center justify-center">
                        <Spinner size={20} />
                    </div>
                ) : list.visible.length === 0 ? (
                    <EmptyState
                        icon={Vault}
                        title={list.total === 0 ? "Todavía no hay turnos" : "Sin turnos en este filtro"}
                        description={
                            list.total === 0
                                ? "Abrí la caja desde el punto de venta para empezar a registrar turnos."
                                : "Probá con un período más amplio u otro cajero."
                        }
                        action={
                            list.hasFilters ? <Button onClick={list.clearFilters}>Limpiar filtros</Button> : undefined
                        }
                    />
                ) : (
                    <>
                        <ShiftTable
                            shifts={pageItems}
                            summaryOf={list.summaryOf}
                            userName={list.userName}
                            selectedId={list.selected?._id}
                            onSelect={list.select}
                            scrollKey={pagination.page}
                        />
                        <Pagination {...pagination} />
                    </>
                )}
            </div>
            {list.selected && <ShiftDetailPanel shift={list.selected} onClose={() => list.select("")} />}
        </div>
    );
};
