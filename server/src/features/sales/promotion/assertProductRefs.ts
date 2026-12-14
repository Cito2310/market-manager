// No verificado por humano
import { PromotionInput } from "../../../../../shared/sales/promotion.schema.js";
import { ProductModel } from "../../catalog/product/product.model.js";
import { HttpError } from "../../../middlewares/errors/HttpError.js";

const getProductIds = (promotion: PromotionInput): string[] => {
    if (promotion.appliesTo === "bundle") return promotion.bundleCondition.products.map((item) => item.productId);
    if (promotion.appliesTo === "ticket") return [];
    return [promotion.condition.productId];
};

export const assertProductRefs = async (promotion: PromotionInput) => {
    const productIds = [...new Set(getProductIds(promotion))];
    if (productIds.length === 0) return;

    const found = await ProductModel.countDocuments({ _id: { $in: productIds } });
    if (found !== productIds.length) throw new HttpError(400, "Product not found");
};
