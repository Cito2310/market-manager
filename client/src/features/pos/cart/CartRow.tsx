// No verificado por humano
import { Minus, Plus, Scale, X } from "lucide-react";
import type { CartLine } from "./cartLines";
import { lineTotal } from "./cartTotals";
import { useCartRow } from "./useCartRow";
import { cn } from "@/shared/lib/cn";
import { formatMoney, formatNumber } from "@/shared/lib/format";
import { IconButton } from "@/shared/ui/IconButton";
import { InlineNumberInput } from "@/shared/ui/InlineNumberInput";

type CartRowProps = { line: CartLine; flash: boolean };

export const CartRow = ({ line, flash }: CartRowProps) => {
    const row = useCartRow(line);

    return (
        <div
            onClick={row.select}
            className={cn(
                "group grid h-12 cursor-default grid-cols-[1fr_8.5rem_7.5rem_7.5rem_2rem] items-center gap-2 border-b border-line/60 px-3 text-[13px]",
                row.selected ? "bg-accent-soft" : "hover:bg-hover",
                flash && "animate-flash"
            )}
        >
            <div className="flex min-w-0 items-center gap-2">
                {line.weighable && <Scale size={13} className="shrink-0 text-info" />}
                <span className="truncate capitalize">{line.name}</span>
            </div>

            <div className="flex items-center justify-center gap-1">
                {row.editing === "quantity" ? (
                    <InlineNumberInput initial={line.quantity} onCommit={row.commit} onCancel={row.cancel} />
                ) : (
                    <>
                        {!line.weighable && (
                            <IconButton
                                className="size-6 opacity-0 group-hover:opacity-100"
                                onClick={() => row.increment(-1)}
                            >
                                <Minus size={12} />
                            </IconButton>
                        )}
                        <button
                            onDoubleClick={() => row.edit("quantity")}
                            className="tabular min-w-12 rounded px-1.5 py-0.5 text-center font-medium hover:bg-active"
                        >
                            {formatNumber(line.quantity)}
                            {line.weighable && <span className="ml-0.5 text-xs text-faint">kg</span>}
                        </button>
                        {!line.weighable && (
                            <IconButton
                                className="size-6 opacity-0 group-hover:opacity-100"
                                onClick={() => row.increment(1)}
                            >
                                <Plus size={12} />
                            </IconButton>
                        )}
                    </>
                )}
            </div>

            <div className="flex flex-col items-end leading-tight">
                {row.editing === "price" ? (
                    <InlineNumberInput initial={line.unitPrice} onCommit={row.commit} onCancel={row.cancel} />
                ) : (
                    <button
                        onDoubleClick={() => row.edit("price")}
                        className={cn(
                            "tabular -mr-1.5 rounded px-1.5 hover:bg-active",
                            row.discounted ? "text-ok" : "text-muted"
                        )}
                    >
                        {formatMoney(line.unitPrice)}
                    </button>
                )}
                {row.discounted && !row.editing && (
                    <span className="tabular text-[10px] text-faint line-through">{formatMoney(line.listPrice)}</span>
                )}
            </div>

            <span className="tabular text-right font-semibold">{formatMoney(lineTotal(line))}</span>

            <IconButton tone="danger" className="opacity-0 group-hover:opacity-100" onClick={row.remove}>
                <X size={14} />
            </IconButton>
        </div>
    );
};
