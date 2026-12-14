import { Request, Response } from "express";
import { CategoryCreate, CategoryUpdate } from "../../../../../shared/catalog/category.schema.js";
import { CategoryModel } from "./category.model.js";
import { ProductModel } from "../product/product.model.js";
import { assertParentRef } from "./assertParentRef.js";
import { HttpError } from "../../../middlewares/errors.js";

export const getCategories = async (req: Request, res: Response) => {
    const categories = await CategoryModel.find();
    res.status(200).json(categories);
};

export const createCategory = async (req: Request, res: Response) => {
    const bodyCategory = req.body as CategoryCreate;

    await assertParentRef(bodyCategory.parentId);

    const newCategory = await CategoryModel.create(bodyCategory);

    res.status(201).json(newCategory);
};

export const updateCategory = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const bodyCategory = req.body as CategoryUpdate;

    await assertParentRef(bodyCategory.parentId, id);

    const category = await CategoryModel.findByIdAndUpdate(id, bodyCategory, { new: true, runValidators: true });
    if (!category) throw new HttpError(404, "Category not found");

    res.status(200).json(category);
};

export const deleteCategory = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const [hasChildren, hasProducts] = await Promise.all([
        CategoryModel.exists({ parentId: id }),
        ProductModel.exists({ "details.categoryId": id })
    ]);

    if (hasChildren) throw new HttpError(409, "Category has subcategories");
    if (hasProducts) throw new HttpError(409, "Category has products");

    const category = await CategoryModel.findByIdAndDelete(id);
    if (!category) throw new HttpError(404, "Category not found");

    res.status(204).send();
};
