// No verificado por humano
import { StockMovementQuery } from "../../../../../shared/inventory/stockMovement.schema.js";

export const buildStockMovementFilter = ({ from, to }: StockMovementQuery) => {
    if (!from && !to) return {};

    return {
        createdAt: {
            ...(from && { $gte: from }),
            ...(to && { $lte: to })
        }
    };
};
