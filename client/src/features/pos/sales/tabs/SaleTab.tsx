// No verificado por humano
import { Wallet, X } from "lucide-react";
import type { SaleTabModel } from "./useSaleTabs";
import { IconButton } from "@/shared/ui/IconButton";
import { cn } from "@/shared/lib/cn";
import { formatMoney } from "@/shared/lib/format";

export const SaleTab = ({ tab }: { tab: SaleTabModel }) => {
    return (
        <div
            role="tab"
            aria-selected={tab.active}
            onClick={tab.select}
            title={`Venta ${tab.number} · Ctrl+${tab.number}`}
            className={cn(
                "group flex h-9 shrink-0 cursor-default items-center gap-2 rounded-md border pr-1 pl-2.5 text-[13px] transition-colors select-none",
                tab.active
                    ? "border-accent bg-accent-soft text-normal"
                    : "border-line bg-secondary text-muted hover:bg-hover"
            )}
        >
            <span className={cn("tabular text-[11px] font-semibold", tab.active ? "text-accent" : "text-faint")}>
                {tab.number}
            </span>
            <span className="tabular font-medium">{formatMoney(tab.total)}</span>
            {tab.hasPayments && (
                <span title="Tiene pagos registrados" className="flex text-ok">
                    <Wallet size={13} />
                </span>
            )}
            {tab.canDiscard ? (
                <IconButton
                    tone="danger"
                    title="Descartar venta"
                    className="size-6 opacity-0 group-hover:opacity-100"
                    onClick={tab.discard}
                >
                    <X size={12} />
                </IconButton>
            ) : (
                <span className="w-1" />
            )}
        </div>
    );
};
