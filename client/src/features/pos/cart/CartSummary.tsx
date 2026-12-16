// No verificado por humano
import { Trash2 } from "lucide-react";
import { useCartSummary } from "./useCartSummary";
import { Button } from "@/shared/ui/Button";
import { Kbd } from "@/shared/ui/Kbd";
import { formatMoney, formatNumber } from "@/shared/lib/format";

export const CartSummary = () => {
    const summary = useCartSummary();

    return (
        <section className="flex flex-col gap-3 border-b border-line p-4">
            <div className="flex items-baseline justify-between text-xs text-muted">
                <span>
                    {summary.lineCount} productos · {formatNumber(summary.units)} unidades
                </span>
                {summary.savings > 0 && <span className="text-ok">Ahorro {formatMoney(summary.savings)}</span>}
            </div>
            <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted">Total</span>
                <span className="tabular text-3xl font-bold tracking-tight">{formatMoney(summary.total)}</span>
            </div>
            <div className="flex gap-2">
                <Button
                    variant="secondary"
                    size="icon"
                    onClick={summary.cancelSale}
                    disabled={summary.empty}
                    title="Cancelar venta"
                >
                    <Trash2 size={16} />
                </Button>
                <Button
                    variant="primary"
                    size="lg"
                    className="flex-1"
                    onClick={summary.checkout}
                    disabled={summary.empty}
                >
                    Cobrar <Kbd>F4</Kbd>
                </Button>
            </div>
        </section>
    );
};
