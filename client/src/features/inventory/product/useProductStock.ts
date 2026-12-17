// No verificado por humano
import { useMemo } from "react";
import type { ProductApi } from "@shared/catalog/product.schema";
import { stockLevelOf, stockOf, unitOf } from "../domain/stockLevels";
import { sortedBatches } from "../domain/expirations";
import type { CreatableType } from "../domain/movementTypes";
import { useStockMovements } from "../hooks/useStockMovements";
import { useOpenMovement } from "../movement/useOpenMovement";
import { useProductLinks } from "../hooks/useProductLinks";

const RECENT_LIMIT = 5;

export const useProductStock = (product: ProductApi) => {
    const { byProduct } = useStockMovements();
    const openMovement = useOpenMovement();
    const { openHistory } = useProductLinks();

    const batches = useMemo(
        () => sortedBatches(product.inventory.batches).filter((batch) => batch.quantity !== 0),
        [product.inventory.batches]
    );
    const movements = byProduct.get(product._id) ?? [];

    return {
        stock: stockOf(product),
        level: stockLevelOf(product),
        unit: unitOf(product),
        batches,
        recent: movements.slice(0, RECENT_LIMIT),
        movementCount: movements.length,
        register: (type: CreatableType) => openMovement({ productId: product._id, type }),
        openHistory: () => openHistory(product._id)
    };
};
