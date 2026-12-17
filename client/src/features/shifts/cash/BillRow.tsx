// No verificado por humano
import { Minus, Plus } from "lucide-react";
import type { Denomination } from "../domain/denominations";
import { IconButton } from "@/shared/ui/IconButton";
import { formatMoney } from "@/shared/lib/format";
import { cn } from "@/shared/lib/cn";

type BillRowProps = {
    denomination: Denomination;
    count: number;
    onChange: (value: string) => void;
    onStep: (delta: number) => void;
    inputId?: string;
    autoFocus?: boolean;
};

export const BillRow = ({ denomination, count, onChange, onStep, inputId, autoFocus }: BillRowProps) => (
    <div className="flex items-center gap-2 text-[13px]">
        <span className="tabular w-20 text-right text-muted">{formatMoney(denomination).replace(",00", "")}</span>
        <IconButton tabIndex={-1} onClick={() => onStep(-1)} disabled={count === 0}>
            <Minus size={13} />
        </IconButton>
        <input
            id={inputId}
            autoFocus={autoFocus}
            value={count || ""}
            onChange={(event) => onChange(event.target.value)}
            onFocus={(event) => event.target.select()}
            inputMode="numeric"
            placeholder="0"
            className="tabular h-7 w-12 rounded-md border border-line bg-primary-alt text-center outline-none focus:border-accent"
        />
        <IconButton tabIndex={-1} onClick={() => onStep(1)}>
            <Plus size={13} />
        </IconButton>
        <span className={cn("tabular flex-1 text-right", count > 0 ? "text-normal" : "text-faint")}>
            {formatMoney(denomination * count)}
        </span>
    </div>
);
