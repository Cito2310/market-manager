// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import { stockLevelOf, stockOf, unitOf } from "../domain/stockLevels";
import { expirationOf } from "../domain/expirations";
import type { CreatableType } from "../domain/movementTypes";
import { useStockMovements } from "../hooks/useStockMovements";
import { useOpenMovement } from "../movement/useOpenMovement";
import { useProductLinks } from "../hooks/useProductLinks";

const RECENT_LIMIT = 5;

export const useProductStock = (product: ProductApi) => {
    const { byProduct } = useStockMovements();
    const openMovement = useOpenMovement();
    const { openHistory } = useProductLinks();

    const movements = byProduct.get(product._id) ?? [];

    return {
        stock: stockOf(product),
        level: stockLevelOf(product),
        unit: unitOf(product),
        expiration: expirationOf(product),
        recent: movements.slice(0, RECENT_LIMIT),
        movementCount: movements.length,
        register: (type: CreatableType) => openMovement({ productId: product._id, type }),
        openHistory: () => openHistory(product._id)
    };
};
