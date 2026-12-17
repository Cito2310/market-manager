// No verificado por humano
import { useMemo } from "react";
import type { StockMovement } from "@shared/inventory/stockMovement.schema";
import { StockMovementRange, useGetStockMovementsQuery } from "../stockMovementsApi";

const timeOf = (movement: StockMovement): number => new Date(movement.createdAt).getTime();

export const useStockMovements = (range: StockMovementRange = {}) => {
    const query = useGetStockMovementsQuery(range, { pollingInterval: 60_000 });
    const movements = useMemo(
        () => [...(query.currentData ?? [])].sort((a, b) => timeOf(b) - timeOf(a)),
        [query.currentData]
    );
    const byProduct = useMemo(() => {
        const map = new Map<string, StockMovement[]>();
        for (const movement of movements) {
            const list = map.get(movement.productId) ?? [];
            list.push(movement);
            map.set(movement.productId, list);
        }
        return map;
    }, [movements]);
    return { ...query, movements, byProduct };
};
