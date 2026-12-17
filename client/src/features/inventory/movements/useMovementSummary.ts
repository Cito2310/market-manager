// No verificado por humano
import { useMemo } from "react";
import type { StockMovement } from "@shared/inventory/stockMovement.schema";
import { roundQuantity } from "../domain/stockLevels";

export const useMovementSummary = (movements: StockMovement[]) =>
    useMemo(() => {
        const inbound = movements.filter((movement) => movement.quantity > 0);
        const outbound = movements.filter((movement) => movement.quantity < 0);
        const shrinkage = movements.filter((movement) => movement.type === "shrinkage");
        const net = roundQuantity(movements.reduce((total, movement) => total + movement.quantity, 0));
        return {
            count: movements.length,
            inbound: inbound.length,
            outbound: outbound.length,
            shrinkage: shrinkage.length,
            net
        };
    }, [movements]);
