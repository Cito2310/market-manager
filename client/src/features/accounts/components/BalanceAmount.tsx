// No verificado por humano
import { BALANCE_META, balanceStatus } from "../domain/standing";
import { cn } from "@/shared/lib/cn";
import { formatMoney } from "@/shared/lib/format";

type BalanceAmountProps = { balance: number; className?: string; showLabel?: boolean };

export const BalanceAmount = ({ balance, className, showLabel }: BalanceAmountProps) => {
    const meta = BALANCE_META[balanceStatus(balance)];
    return (
        <span className={cn("tabular inline-flex items-baseline gap-1.5 font-semibold", meta.text, className)}>
            {showLabel && <span className="text-[11px] font-medium">{meta.label}</span>}
            {formatMoney(Math.abs(balance))}
        </span>
    );
};
