// No verificado por humano
import { ArrowRight } from "lucide-react";
import { BalanceAmount } from "../components/BalanceAmount";
import { cn } from "@/shared/lib/cn";
import { formatMoney } from "@/shared/lib/format";

type BalancePreviewProps = { balance: number; delta: number; next: number };

export const BalancePreview = ({ balance, delta, next }: BalancePreviewProps) => (
    <div className="flex flex-col gap-2 rounded-lg bg-secondary p-3">
        <div className="flex items-center gap-3">
            <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-[11px] tracking-wide text-faint uppercase">Saldo actual</span>
                <BalanceAmount balance={balance} showLabel className="text-base" />
            </div>
            <div className="flex flex-col items-center gap-0.5">
                <span
                    className={cn(
                        "tabular text-xs font-medium",
                        delta > 0 ? "text-danger" : delta < 0 ? "text-ok" : "text-faint"
                    )}
                >
                    {delta === 0 ? "—" : `${delta > 0 ? "+" : "−"}${formatMoney(Math.abs(delta))}`}
                </span>
                <ArrowRight size={16} className="text-faint" />
            </div>
            <div className="flex flex-1 flex-col items-end gap-0.5">
                <span className="text-[11px] tracking-wide text-faint uppercase">Saldo resultante</span>
                <BalanceAmount balance={next} showLabel className="text-base" />
            </div>
        </div>
        {balance > 0 && next < 0 && delta < 0 && (
            <p className="text-[11px] text-caution">
                El cobro supera la deuda: quedan {formatMoney(-next)} a favor del cliente.
            </p>
        )}
    </div>
);
