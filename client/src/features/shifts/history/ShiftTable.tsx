// No verificado por humano
import type { ShiftSession, ShiftSummary } from "@shared/sales/shiftSession.schema";
import { ShiftStatusBadge } from "../components/ShiftStatusBadge";
import { DifferenceBadge } from "../components/DifferenceBadge";
import { closedDifference, expectedCash } from "../domain/shiftSummary";
import { durationMs, formatDuration } from "../domain/duration";
import { useScrollReset } from "@/features/catalog/products/list/useScrollReset";
import { cn } from "@/shared/lib/cn";
import { formatDate, formatMoney, formatTime } from "@/shared/lib/format";

type ShiftTableProps = {
    shifts: ShiftSession[];
    summaryOf: (id: string) => ShiftSummary;
    userName: (id: string) => string;
    selectedId?: string;
    onSelect: (id: string) => void;
    scrollKey: number;
};

const COLUMNS =
    "grid-cols-[6.5rem_minmax(8rem,1fr)_7rem_6.5rem_4rem_minmax(7rem,1fr)_minmax(7rem,1fr)_minmax(7rem,1fr)_7.5rem]";

export const ShiftTable = ({ shifts, summaryOf, userName, selectedId, onSelect, scrollKey }: ShiftTableProps) => {
    const scrollRef = useScrollReset<HTMLDivElement>(scrollKey);

    return (
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-auto">
            <div className="min-w-[960px]">
                <div
                    className={cn(
                        "sticky top-0 z-10 grid h-8 items-center gap-3 border-b border-line bg-primary px-4 text-[11px] font-medium tracking-wide text-faint uppercase",
                        COLUMNS
                    )}
                >
                    <span>Estado</span>
                    <span>Cajero</span>
                    <span>Apertura</span>
                    <span>Duración</span>
                    <span className="text-right">Tickets</span>
                    <span className="text-right">Ventas</span>
                    <span className="text-right">Esperado</span>
                    <span className="text-right">Contado</span>
                    <span className="text-right">Diferencia</span>
                </div>
                {shifts.map((shift) => {
                    const summary = summaryOf(shift._id);
                    return (
                        <button
                            key={shift._id}
                            onClick={() => onSelect(shift._id)}
                            className={cn(
                                "grid h-11 w-full items-center gap-3 border-b border-line/50 px-4 text-left text-[13px]",
                                COLUMNS,
                                shift._id === selectedId ? "bg-accent-soft" : "hover:bg-hover"
                            )}
                        >
                            <span>
                                <ShiftStatusBadge status={shift.status} />
                            </span>
                            <span className="truncate">{userName(shift.createdBy)}</span>
                            <span className="flex flex-col leading-tight">
                                <span className="tabular text-xs">{formatDate(shift.createdAt)}</span>
                                <span className="tabular text-[11px] text-faint">{formatTime(shift.createdAt)}</span>
                            </span>
                            <span className="tabular text-xs text-muted">
                                {formatDuration(durationMs(shift.createdAt, shift.closedAt))}
                            </span>
                            <span className="tabular text-right">{summary.ticketCount}</span>
                            <span className="tabular text-right font-medium">{formatMoney(summary.salesTotal)}</span>
                            <span className="tabular text-right text-muted">
                                {formatMoney(expectedCash(shift, summary))}
                            </span>
                            <span className="tabular text-right">
                                {shift.closingCash === undefined ? "—" : formatMoney(shift.closingCash)}
                            </span>
                            <span className="flex justify-end">
                                <DifferenceBadge difference={closedDifference(shift)} />
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
