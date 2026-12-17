// No verificado por humano
import type { StockMovement } from "@shared/inventory/stockMovement.schema";
import { MovementTypeBadge } from "../components/MovementTypeBadge";
import { QuantityDelta } from "../components/QuantityDelta";
import { formatDateTime } from "@/shared/lib/format";

type RecentMovementsProps = {
    movements: StockMovement[];
    total: number;
    unit: string;
    onShowAll: () => void;
};

export const RecentMovements = ({ movements, total, unit, onShowAll }: RecentMovementsProps) => {
    if (movements.length === 0) return <p className="text-xs text-faint">Sin movimientos registrados.</p>;

    return (
        <div className="flex flex-col gap-1.5">
            <ul className="flex flex-col">
                {movements.map((movement) => (
                    <li key={movement._id} className="flex items-center gap-2 py-1 text-xs">
                        <MovementTypeBadge type={movement.type} />
                        <span className="tabular flex-1 text-[11px] text-faint">
                            {formatDateTime(movement.createdAt)}
                        </span>
                        <QuantityDelta value={movement.quantity} unit={unit} />
                    </li>
                ))}
            </ul>
            <button type="button" onClick={onShowAll} className="self-start text-xs text-accent hover:underline">
                {total > movements.length ? `Ver los ${total} movimientos` : "Ver en el historial"}
            </button>
        </div>
    );
};
