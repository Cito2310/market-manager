import { CategoryModel } from "./category.model.js";
import { HttpError } from "../../../middlewares/errors.js";

export const assertParentRef = async (parentId: string | null, categoryId?: string) => {
    let currentId = parentId;

    while (currentId) {
        if (currentId === categoryId) throw new HttpError(400, "Category cannot be its own ancestor");

        const parent = await CategoryModel.findById(currentId).select("parentId").lean();
        if (!parent) throw new HttpError(400, "Parent category not found");

        currentId = parent.parentId ? String(parent.parentId) : null;
    }
};
