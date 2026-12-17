import { Schema, Types, model } from "mongoose";
import { STOCK_MOVEMENT_TYPES, StockMovement } from "../../../../../shared/inventory/stockMovement.schema.js";

type StockMovementMongo = Omit<StockMovement, "_id" | "productId" | "ticketId" | "createdBy"> & {
    productId: Types.ObjectId;
    ticketId?: Types.ObjectId;
    createdBy: Types.ObjectId;
};

const stockMovementSchema = new Schema<StockMovementMongo>(
    {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        type: { type: String, enum: STOCK_MOVEMENT_TYPES, required: true },
        quantity: { type: Number, required: true },
        ticketId: { type: Schema.Types.ObjectId, ref: "Ticket" },
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
    },
    { timestamps: { createdAt: true, updatedAt: false }, versionKey: false }
);

stockMovementSchema.index({ createdAt: -1 });
stockMovementSchema.index({ productId: 1, createdAt: -1 });

export const StockMovementModel = model<StockMovementMongo>("StockMovement", stockMovementSchema);
