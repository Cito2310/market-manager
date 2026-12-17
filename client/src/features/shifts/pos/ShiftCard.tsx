// No verificado por humano
import { Lock, Printer, Wallet } from "lucide-react";
import { useShiftCard } from "./useShiftCard";
import { MetricRow } from "../components/MetricRow";
import { formatDuration } from "../domain/duration";
import { methodTotals } from "../domain/shiftSummary";
import { paymentMeta } from "@/features/pos/tickets/paymentMethods";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { Kbd } from "@/shared/ui/Kbd";
import { formatMoney, formatTime } from "@/shared/lib/format";

export const ShiftCard = () => {
    const card = useShiftCard();
    if (!card.shift) return null;

    return (
        <section className="flex flex-col gap-3 p-4">
            <div className="flex items-center gap-2">
                <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-ok" />
                </span>
                <span className="flex-1 text-xs font-medium">Caja abierta</span>
                <span className="tabular text-[11px] text-faint">
                    {formatTime(card.shift.createdAt)} · {formatDuration(card.duration)}
                </span>
                <IconButton title="Imprimir corte parcial (X)" onClick={card.printPartial}>
                    <Printer size={14} />
                </IconButton>
            </div>
            <div className="flex flex-col gap-1.5 rounded-lg border border-line bg-primary-alt p-3">
                <MetricRow label="Ventas" value={`${card.summary.ticketCount}`} />
                <MetricRow label="Total vendido" value={formatMoney(card.summary.salesTotal)} strong />
                {methodTotals(card.summary).map(({ method, amount }) => {
                    const meta = paymentMeta({ method });
                    const Icon = meta.icon;
                    return (
                        <MetricRow
                            key={method}
                            className="text-xs"
                            label={
                                <span className="flex items-center gap-1.5">
                                    <Icon size={12} style={{ color: meta.color }} /> {meta.label}
                                </span>
                            }
                            value={formatMoney(amount)}
                        />
                    );
                })}
                <MetricRow
                    className="border-t border-line pt-1.5"
                    label={
                        <span className="flex items-center gap-1.5">
                            <Wallet size={12} /> Efectivo en cajón
                        </span>
                    }
                    value={formatMoney(card.expectedCash)}
                />
                {card.pendingCount > 0 && (
                    <span className="text-[11px] text-caution">Incluye {card.pendingCount} ventas sin sincronizar</span>
                )}
            </div>
            <Button variant="secondary" onClick={card.requestClose}>
                <Lock size={14} /> Cerrar caja <Kbd>F9</Kbd>
            </Button>
        </section>
    );
};
