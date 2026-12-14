import { Details } from "../../../../../shared/catalog/product.schema.js";
import { CategoryModel } from "../category/category.model.js";
import { BrandModel } from "../brand/brand.model.js";
import { HttpError } from "../../../middlewares/errors.js";

type DetailsRefs = Pick<Details, "categoryId" | "brandId">;

export const assertDetailsRefs = async ({ categoryId, brandId }: DetailsRefs) => {
    const [categoryExists, brandExists] = await Promise.all([
        CategoryModel.exists({ _id: categoryId }),
        BrandModel.exists({ _id: brandId })
    ]);

    if (!categoryExists) throw new HttpError(400, "Category not found");
    if (!brandExists) throw new HttpError(400, "Brand not found");
};
