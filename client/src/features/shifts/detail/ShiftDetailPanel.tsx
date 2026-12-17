// No verificado por humano
import { Lock, Printer, X } from "lucide-react";
import type { ShiftSession } from "@shared/sales/shiftSession.schema";
import { useShiftDetail } from "./useShiftDetail";
import { ShiftTicketList } from "./ShiftTicketList";
import { ShiftNotes } from "./ShiftNotes";
import { ShiftStatusBadge } from "../components/ShiftStatusBadge";
import { PaymentBreakdown } from "../components/PaymentBreakdown";
import { MetricRow } from "../components/MetricRow";
import { CashReconciliation } from "../close/CashReconciliation";
import { formatDuration } from "../domain/duration";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { formatDateTime, formatMoney } from "@/shared/lib/format";

type ShiftDetailPanelProps = { shift: ShiftSession; onClose: () => void };

const SectionTitle = ({ children }: { children: string }) => (
    <h3 className="text-[11px] font-semibold tracking-wide text-faint uppercase">{children}</h3>
);

export const ShiftDetailPanel = ({ shift, onClose }: ShiftDetailPanelProps) => {
    const detail = useShiftDetail(shift);

    return (
        <aside className="flex w-[400px] shrink-0 flex-col border-l border-line bg-secondary">
            <header className="flex items-center gap-2 border-b border-line px-4 py-3">
                <ShiftStatusBadge status={shift.status} />
                <span className="flex-1 truncate text-[13px] font-semibold">{detail.cashier}</span>
                <span className="font-mono text-[11px] text-faint">#{shift._id.slice(-8).toUpperCase()}</span>
                <IconButton onClick={onClose} title="Cerrar panel">
                    <X size={15} />
                </IconButton>
            </header>
            <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-4">
                <section className="flex flex-col gap-1.5">
                    <MetricRow label="Apertura" value={formatDateTime(shift.createdAt)} />
                    {shift.closedAt && <MetricRow label="Cierre" value={formatDateTime(shift.closedAt)} />}
                    {detail.closedBy && detail.closedBy !== detail.cashier && (
                        <MetricRow label="Cerrada por" value={detail.closedBy} />
                    )}
                    <MetricRow label="Duración" value={formatDuration(detail.duration)} />
                </section>
                <section className="flex flex-col gap-2">
                    <SectionTitle>Ventas</SectionTitle>
                    <div className="flex flex-col gap-1.5 rounded-lg border border-line bg-primary-alt p-3">
                        <MetricRow label="Tickets" value={detail.summary.ticketCount} />
                        <MetricRow label="Ticket promedio" value={formatMoney(detail.average)} />
                        <MetricRow label="Total vendido" value={formatMoney(detail.summary.salesTotal)} strong />
                    </div>
                    <PaymentBreakdown payments={detail.summary.payments} total={detail.summary.salesTotal} />
                </section>
                <section className="flex flex-col gap-2">
                    <SectionTitle>Efectivo</SectionTitle>
                    <CashReconciliation
                        openingCash={shift.openingCash}
                        cashSales={detail.cashSales}
                        expectedCash={detail.expectedCash}
                        counted={shift.closingCash}
                        difference={detail.difference}
                    />
                </section>
                <ShiftNotes opening={shift.openingNotes} closing={shift.closingNotes} />
                <section className="flex flex-col gap-2">
                    <SectionTitle>{`Tickets (${detail.tickets.length})`}</SectionTitle>
                    <ShiftTicketList
                        tickets={detail.tickets}
                        loading={detail.ticketsLoading}
                        onReprint={detail.reprint}
                    />
                </section>
            </div>
            <footer className="flex gap-2 border-t border-line p-3">
                <Button className="flex-1" onClick={detail.printReport}>
                    <Printer size={14} /> {shift.status === "open" ? "Corte X" : "Reimprimir Z"}
                </Button>
                {detail.canClose && (
                    <Button variant="primary" className="flex-1" onClick={detail.requestClose}>
                        <Lock size={14} /> Cerrar caja
                    </Button>
                )}
            </footer>
        </aside>
    );
};
