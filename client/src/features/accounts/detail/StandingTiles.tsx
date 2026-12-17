// No verificado por humano
import { CalendarClock, HandCoins, ShoppingBasket, Wallet } from "lucide-react";
import type { Standing } from "../domain/standing";
import { BALANCE_META, balanceStatus, describeAge, isOverdue } from "../domain/standing";
import { StatTile } from "@/features/inventory/components/StatTile";
import { formatDate, formatMoney } from "@/shared/lib/format";

const BALANCE_TONE = { debt: "danger", credit: "ok", clear: "neutral" } as const;

export const StandingTiles = ({ standing }: { standing: Standing }) => {
    const status = balanceStatus(standing.balance);
    return (
        <div className="flex shrink-0 gap-3 px-5 py-4">
            <StatTile
                icon={Wallet}
                label={`Saldo · ${BALANCE_META[status].label}`}
                value={formatMoney(Math.abs(standing.balance))}
                hint={standing.pending !== 0 ? `incluye ${formatMoney(standing.pending)} sin sincronizar` : undefined}
                tone={BALANCE_TONE[status]}
            />
            <StatTile
                icon={CalendarClock}
                label="Deuda desde"
                value={standing.debtSince ? formatDate(standing.debtSince) : "—"}
                hint={standing.debtSince ? describeAge(standing.debtSince) : "sin deuda pendiente"}
                tone={isOverdue(standing) ? "warn" : "neutral"}
            />
            <StatTile
                icon={ShoppingBasket}
                label="Total cargado"
                value={formatMoney(standing.charged)}
                hint="ventas fiadas, cargos y ajustes"
            />
            <StatTile
                icon={HandCoins}
                label="Total cobrado"
                value={formatMoney(standing.paid)}
                hint={standing.lastPaymentAt ? `último cobro ${describeAge(standing.lastPaymentAt)}` : "sin cobros"}
                tone="ok"
            />
        </div>
    );
};
