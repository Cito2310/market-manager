// No verificado por humano
import type { StockMovementType } from "@shared/inventory/stockMovement.schema";
import { MOVEMENT_TYPE_META } from "../domain/movementTypes";
import { Badge } from "@/shared/ui/Badge";

export const MovementTypeBadge = ({ type }: { type: StockMovementType }) => {
    const { label, tone, icon: Icon } = MOVEMENT_TYPE_META[type];
    return (
        <Badge tone={tone}>
            <Icon size={11} /> {label}
        </Badge>
    );
};
