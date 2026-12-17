// No verificado por humano
import { AlarmClock, HandCoins, PiggyBank, Wallet } from "lucide-react";
import type { CustomerFilter } from "./domain/customerRows";
import type { useAccountsSummary } from "./hooks/useAccountsSummary";
import { OVERDUE_DAYS } from "./domain/standing";
import { StatTile } from "@/features/inventory/components/StatTile";
import { formatMoney } from "@/shared/lib/format";

type AccountsSummaryProps = {
    summary: ReturnType<typeof useAccountsSummary>;
    filter: CustomerFilter;
    onFilter: (filter: CustomerFilter) => void;
};

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

export const AccountsSummary = ({ summary, filter, onFilter }: AccountsSummaryProps) => (
    <div className="flex shrink-0 gap-3 border-b border-line px-4 py-3">
        <StatTile
            icon={Wallet}
            label="Por cobrar"
            value={formatMoney(summary.receivable)}
            hint={plural(summary.debtorCount, "cliente con deuda", "clientes con deuda")}
            tone={summary.receivable > 0 ? "danger" : "neutral"}
            onClick={() => onFilter("debt")}
            active={filter === "debt"}
        />
        <StatTile
            icon={AlarmClock}
            label={`Morosos (+${OVERDUE_DAYS} días)`}
            value={formatMoney(summary.overdueAmount)}
            hint={plural(summary.overdueCount, "cliente", "clientes")}
            tone={summary.overdueCount > 0 ? "warn" : "neutral"}
            onClick={() => onFilter("overdue")}
            active={filter === "overdue"}
        />
        <StatTile
            icon={PiggyBank}
            label="Saldo a favor"
            value={formatMoney(summary.creditAmount)}
            hint={plural(summary.creditorCount, "cliente", "clientes")}
            tone={summary.creditorCount > 0 ? "ok" : "neutral"}
            onClick={() => onFilter("credit")}
            active={filter === "credit"}
        />
        <StatTile
            icon={HandCoins}
            label="Hoy"
            value={formatMoney(summary.collectedToday)}
            hint={`cobrado · ${formatMoney(summary.chargedToday)} fiado`}
            tone="ok"
        />
    </div>
);
