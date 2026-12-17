// No verificado por humano
import { FileText, UserRoundX } from "lucide-react";
import { useCustomerDetail } from "./useCustomerDetail";
import { CustomerHeader } from "./CustomerHeader";
import { StandingTiles } from "./StandingTiles";
import { StatementFilters } from "./StatementFilters";
import { StatementTable } from "./StatementTable";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Spinner } from "@/shared/ui/Spinner";
import { Button } from "@/shared/ui/Button";

export const CustomerDetail = () => {
    const detail = useCustomerDetail();

    if (!detail.row)
        return (
            <div className="flex flex-1 items-center justify-center">
                {detail.isLoading ? (
                    <Spinner size={20} />
                ) : (
                    <EmptyState
                        icon={UserRoundX}
                        title="Cliente no encontrado"
                        description="Puede que haya sido eliminado."
                    />
                )}
            </div>
        );

    return (
        <section className="flex min-w-0 flex-1 flex-col">
            <CustomerHeader
                row={detail.row}
                renaming={detail.renaming}
                onStartRename={detail.startRename}
                onCancelRename={detail.cancelRename}
                onRename={detail.rename}
                onEntry={detail.openEntry}
                onPrint={detail.print}
                onToggleActive={detail.toggleActive}
                onDelete={detail.remove}
                canDelete={detail.canDelete}
            />
            <StandingTiles standing={detail.row.standing} />
            <StatementFilters value={detail.filter} counts={detail.counts} onChange={detail.setFilter} />
            {detail.visible.length === 0 ? (
                <div className="flex-1">
                    <EmptyState
                        icon={FileText}
                        title={
                            detail.statement.length === 0 ? "Cuenta sin movimientos" : "Sin movimientos de este tipo"
                        }
                        description={
                            detail.statement.length === 0
                                ? "Las ventas cobradas a cuenta corriente desde la caja aparecen acá automáticamente."
                                : undefined
                        }
                        action={
                            detail.statement.length === 0 &&
                            detail.row.customer.active && (
                                <Button onClick={() => detail.openEntry("charge")}>Cargar saldo inicial</Button>
                            )
                        }
                    />
                </div>
            ) : (
                <StatementTable rows={detail.visible} userName={detail.userName} />
            )}
        </section>
    );
};
