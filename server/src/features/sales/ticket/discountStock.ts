// No verificado por humano
import { Types } from "mongoose";
import { Item } from "../../../../../shared/sales/ticket.schema.js";
import { registerStockMovement } from "../../inventory/stockMovement/registerStockMovement.js";
import { roundQuantity } from "../../inventory/stock/roundQuantity.js";

const sumQuantities = (items: Item[]) => {
    const quantities = new Map<string, number>();
    for (const { productId, quantity } of items) {
        quantities.set(productId, roundQuantity((quantities.get(productId) ?? 0) + quantity));
    }
    return [...quantities];
};

export const discountStock = async (items: Item[], ticketId: string, userId: Types.ObjectId) => {
    await Promise.all(
        sumQuantities(items).map(([productId, quantity]) =>
            registerStockMovement({ productId, type: "sale", quantity: -quantity, ticketId }, userId)
        )
    );
};
