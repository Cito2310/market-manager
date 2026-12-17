// No verificado por humano
import { cn } from "@/shared/lib/cn";
import { formatNumber } from "@/shared/lib/format";

export const QuantityDelta = ({ value, unit, className }: { value: number; unit?: string; className?: string }) => (
    <span className={cn("tabular font-medium", value > 0 ? "text-ok" : "text-danger", className)}>
        {value > 0 ? "+" : "−"}
        {formatNumber(Math.abs(value))}
        {unit && <span className="ml-0.5 text-[11px] font-normal text-faint">{unit}</span>}
    </span>
);
