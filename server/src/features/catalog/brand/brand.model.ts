import { Schema, model } from "mongoose";
import { Brand } from "../../../../../shared/catalog/brand.schema.js";

type BrandMongo = Omit<Brand, "_id">;

const brandSchema = new Schema<BrandMongo>(
    {
        name: { type: String, required: true, trim: true, lowercase: true, unique: true }
    },
    { versionKey: false }
);

export const BrandModel = model<BrandMongo>("Brand", brandSchema);
