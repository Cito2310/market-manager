// No verificado por humano
import { LockOpen, Receipt, Scale, Sigma } from "lucide-react";
import type { ShiftSession, ShiftSummary } from "@shared/sales/shiftSession.schema";
import { useShiftsOverview } from "./useShiftsOverview";
import { StatTile } from "@/features/inventory/components/StatTile";
import { formatMoney } from "@/shared/lib/format";

type ShiftsOverviewProps = {
    shifts: ShiftSession[];
    summaryOf: (id: string) => ShiftSummary;
    onMismatch: () => void;
};

export const ShiftsOverview = ({ shifts, summaryOf, onMismatch }: ShiftsOverviewProps) => {
    const overview = useShiftsOverview(shifts, summaryOf);

    return (
        <div className="flex shrink-0 gap-3 border-b border-line px-5 py-3">
            <StatTile icon={Sigma} label="Turnos" value={`${overview.count}`} hint="En el período filtrado" />
            <StatTile
                icon={LockOpen}
                tone={overview.open > 0 ? "ok" : "neutral"}
                label="Cajas abiertas"
                value={`${overview.open}`}
                hint={overview.open > 0 ? "Turnos en curso" : "Ninguna en curso"}
            />
            <StatTile
                icon={Receipt}
                label="Ventas"
                value={formatMoney(overview.sales)}
                hint={`${overview.tickets} tickets`}
            />
            <StatTile
                icon={Scale}
                tone={overview.net === 0 ? "ok" : overview.net > 0 ? "neutral" : "danger"}
                label="Diferencia neta"
                value={`${overview.net > 0 ? "+" : overview.net < 0 ? "−" : ""}${formatMoney(Math.abs(overview.net))}`}
                hint={overview.shortages > 0 ? `${overview.shortages} cierres con faltante` : "Sin faltantes"}
                onClick={onMismatch}
            />
        </div>
    );
};
