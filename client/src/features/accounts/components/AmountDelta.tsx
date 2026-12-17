// No verificado por humano
import { cn } from "@/shared/lib/cn";
import { formatMoney } from "@/shared/lib/format";

export const AmountDelta = ({ amount, className }: { amount: number; className?: string }) => (
    <span className={cn("tabular text-right font-semibold", amount > 0 ? "text-danger" : "text-ok", className)}>
        {amount > 0 ? "+" : "−"}
        {formatMoney(Math.abs(amount))}
    </span>
);
