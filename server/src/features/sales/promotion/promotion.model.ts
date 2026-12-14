// No verificado por humano
import { Schema, model } from "mongoose";
import {
    APPLIES_TO_TYPES,
    BundlePromotion,
    DISCOUNT_TYPES,
    Promotion,
    QuantityPromotion
} from "../../../../../shared/sales/promotion.schema.js";
import { ToMongo } from "../../../types/toMongo.js";

type PromotionMongo = ToMongo<Promotion> &
    Partial<Pick<QuantityPromotion, "discountType" | "value" | "condition"> & Pick<BundlePromotion, "bundleCondition">>;

const promotionItemSchema = new Schema(
    {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        quantity: { type: Number, required: true }
    },
    { _id: false }
);

const bundleConditionSchema = new Schema(
    {
        products: { type: [promotionItemSchema], required: true },
        value: { type: Number, required: true }
    },
    { _id: false }
);

const promotionSchema = new Schema<PromotionMongo>(
    {
        name: { type: String, required: true, trim: true, lowercase: true },
        appliesTo: { type: String, enum: APPLIES_TO_TYPES, required: true },
        discountType: { type: String, enum: DISCOUNT_TYPES },
        value: { type: Number },
        condition: { type: promotionItemSchema },
        bundleCondition: { type: bundleConditionSchema },
        active: { type: Boolean, default: true },
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
        updatedBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
    },
    { timestamps: true, optimisticConcurrency: true }
);

export const PromotionModel = model<PromotionMongo>("Promotion", promotionSchema);
