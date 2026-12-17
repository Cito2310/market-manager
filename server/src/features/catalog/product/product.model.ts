// No verificado por humano
import { Schema, model } from "mongoose";
import { Product, SIZE_UNITS } from "../../../../../shared/catalog/product.schema.js";
import { ToMongo } from "../../../types/toMongo.js";

type ProductMongo = ToMongo<Product>;

const productSchema = new Schema<ProductMongo>(
    {
        details: {
            name: { type: String, required: true, trim: true, lowercase: true },
            brandId: { type: Schema.Types.ObjectId, ref: "Brand", required: true },
            categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
            barcodes: { type: [{ type: String, trim: true }] },
            size: { type: Number, required: true },
            sizeUnit: { type: String, enum: SIZE_UNITS, required: true }
        },
        sell: {
            cost: { type: Number, required: true },
            salePrice: { type: Number, required: true },
            weighable: { type: Boolean, required: true }
        },
        inventory: {
            stock: { type: Number, required: true, default: 0 },
            expirationDate: { type: Date, default: null },
            alerts: {
                enabled: { type: Boolean, required: true },
                warning: { type: Number, required: true },
                low: { type: Number, required: true },
                critical: { type: Number, required: true }
            }
        },
        active: { type: Boolean, required: true },
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
        updatedBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
    },
    { timestamps: true, optimisticConcurrency: true }
);

export const ProductModel = model<ProductMongo>("Product", productSchema);
