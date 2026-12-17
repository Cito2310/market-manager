// No verificado por humano
import { Types } from "mongoose";
import { StockMovementType } from "../../../../../shared/inventory/stockMovement.schema.js";
import { ProductModel } from "../../catalog/product/product.model.js";
import { StockMovementModel } from "./stockMovement.model.js";
import { HttpError } from "../../../middlewares/errors.js";
import { incrementStock } from "../stock/incrementStock.js";

type StockMovementInput = {
    productId: string;
    type: StockMovementType;
    quantity: number;
    expirationDate?: Date | null;
    ticketId?: string;
};

const updateStock = async ({ productId, type, quantity, expirationDate }: StockMovementInput, userId: Types.ObjectId) => {
    const mustHaveStock = quantity < 0 && type !== "sale";
    const filter = mustHaveStock ? { _id: productId, "inventory.stock": { $gte: -quantity } } : { _id: productId };
    const update = [
        ...incrementStock(quantity),
        { $set: { updatedBy: userId, ...(expirationDate && { "inventory.expirationDate": expirationDate }) } }
    ];

    const product = await ProductModel.findOneAndUpdate(filter, update, { updatePipeline: true });
    if (product) return;

    const exists = await ProductModel.exists({ _id: productId });
    if (!exists) throw new HttpError(404, "Product not found");
    throw new HttpError(400, "Not enough stock");
};

export const registerStockMovement = async (movement: StockMovementInput, userId: Types.ObjectId) => {
    await updateStock(movement, userId);

    const { productId, type, quantity, ticketId } = movement;
    return StockMovementModel.create({ productId, type, quantity, ticketId, createdBy: userId });
};
