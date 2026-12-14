import { Schema, model } from "mongoose";
import { Category } from "../../../../../shared/catalog/category.schema.js";

type CategoryMongo = Omit<Category, "_id">;

const categorySchema = new Schema<CategoryMongo>(
    {
        name: { type: String, required: true, trim: true, lowercase: true },
        parentId: { type: Schema.Types.ObjectId, ref: "Category" }
    },
    { versionKey: false }
);

categorySchema.index({ parentId: 1, name: 1 }, { unique: true });

export const CategoryModel = model<CategoryMongo>("Category", categorySchema);
