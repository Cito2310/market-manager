// No verificado por humano
import { Scale } from "lucide-react";
import { MetricRow } from "../components/MetricRow";
import { differenceLabel } from "../components/DifferenceBadge";
import { cn } from "@/shared/lib/cn";
import { formatMoney } from "@/shared/lib/format";

type CashReconciliationProps = {
    openingCash: number;
    cashSales: number;
    expectedCash: number;
    counted?: number;
    difference?: number;
};

const TONE = (difference: number) =>
    difference === 0 ? "bg-ok/12 text-ok" : difference > 0 ? "bg-info/12 text-info" : "bg-danger/12 text-danger";

export const CashReconciliation = (props: CashReconciliationProps) => (
    <div className="flex flex-col gap-2 rounded-lg bg-secondary p-3">
        <MetricRow label="Efectivo inicial" value={formatMoney(props.openingCash)} />
        <MetricRow label="+ Ventas en efectivo" value={formatMoney(props.cashSales)} />
        <MetricRow
            label="Esperado en cajón"
            value={formatMoney(props.expectedCash)}
            strong
            className="border-t border-line pt-2"
        />
        <MetricRow label="Contado" value={props.counted === undefined ? "—" : formatMoney(props.counted)} />
        {props.difference !== undefined && (
            <div
                className={cn(
                    "mt-1 flex items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium",
                    TONE(props.difference)
                )}
            >
                <span className="flex items-center gap-1.5">
                    <Scale size={14} /> {differenceLabel(props.difference)}
                </span>
                <span className="tabular text-base font-semibold">
                    {props.difference > 0 ? "+" : props.difference < 0 ? "−" : ""}
                    {formatMoney(Math.abs(props.difference))}
                </span>
            </div>
        )}
    </div>
);
