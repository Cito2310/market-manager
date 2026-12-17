// No verificado por humano
import { CloudOff, RefreshCw, UserRound } from "lucide-react";
import { useCloseShift } from "./useCloseShift";
import { CashReconciliation } from "./CashReconciliation";
import { CashCounter } from "../cash/CashCounter";
import { PaymentBreakdown } from "../components/PaymentBreakdown";
import { MetricRow } from "../components/MetricRow";
import { formatDuration } from "../domain/duration";
import { Modal } from "@/shared/ui/Modal";
import { Button } from "@/shared/ui/Button";
import { Toggle } from "@/shared/ui/Toggle";
import { Kbd } from "@/shared/ui/Kbd";
import { Spinner } from "@/shared/ui/Spinner";
import { formatMoney, formatTime } from "@/shared/lib/format";

export const CloseShiftModal = () => {
    const close = useCloseShift();
    const shift = close.shift;

    return (
        <Modal open={close.open && Boolean(shift)} onClose={close.close} title="Cerrar caja · Arqueo" width="max-w-3xl">
            {shift && (
                <form onSubmit={close.submit} className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
                    <section className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-xs text-muted">
                            <UserRound size={14} className="text-faint" />
                            {close.cashier} · desde {formatTime(shift.createdAt)} · {formatDuration(close.duration)}
                        </div>
                        <div className="flex flex-col gap-2 rounded-lg border border-line p-3">
                            <MetricRow label="Tickets" value={close.summary.ticketCount} />
                            <MetricRow label="Ticket promedio" value={formatMoney(close.average)} />
                            <MetricRow label="Total vendido" value={formatMoney(close.summary.salesTotal)} strong />
                        </div>
                        <PaymentBreakdown payments={close.summary.payments} total={close.summary.salesTotal} />
                        {!close.isOwn && (
                            <p className="text-[11px] text-faint">
                                Las ventas que esa caja todavía no sincronizó no están incluidas.
                            </p>
                        )}
                    </section>

                    <section className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <span className="text-xs font-medium text-muted">Efectivo contado en el cajón</span>
                            <CashCounter counter={close.counter} inputId="shift-closing-cash" autoFocus />
                        </div>
                        <CashReconciliation
                            openingCash={shift.openingCash}
                            cashSales={close.cashSales}
                            expectedCash={close.expectedCash}
                            counted={close.counted}
                            difference={close.difference}
                        />
                        <textarea
                            value={close.notes}
                            onChange={(event) => close.setNotes(event.target.value)}
                            maxLength={500}
                            rows={2}
                            placeholder="Notas del cierre (opcional)"
                            className="resize-none rounded-md border border-line bg-primary-alt px-2.5 py-2 text-[13px] outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                        />
                        {close.blocked && (
                            <div className="flex items-center gap-2 rounded-lg bg-caution/15 px-3 py-2 text-xs text-caution">
                                <CloudOff size={14} className="shrink-0" />
                                <span className="flex-1">
                                    {close.pendingCount} ventas sin sincronizar. Sincronizá antes de cerrar.
                                </span>
                                <Button size="sm" variant="ghost" onClick={close.syncNow} disabled={close.syncing}>
                                    <RefreshCw size={12} className={close.syncing ? "animate-spin" : ""} /> Reintentar
                                </Button>
                            </div>
                        )}
                        <Toggle checked={close.print} onChange={close.setPrint} label="Imprimir reporte de cierre" />
                        <Button type="submit" variant="primary" size="lg" disabled={close.blocked || close.isLoading}>
                            {close.isLoading && <Spinner className="text-on-accent" />}
                            Cerrar caja <Kbd>↵</Kbd>
                        </Button>
                    </section>
                </form>
            )}
        </Modal>
    );
};
