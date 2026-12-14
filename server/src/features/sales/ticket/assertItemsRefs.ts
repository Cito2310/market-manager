import { Item } from "../../../../../shared/sales/ticket.schema.js";
import { ProductModel } from "../../catalog/product/product.model.js";
import { HttpError } from "../../../middlewares/errors.js";

export const assertItemsRefs = async (items: Item[]) => {
    const productIds = [...new Set(items.map((item) => item.productId))];

    const found = await ProductModel.countDocuments({ _id: { $in: productIds } });
    if (found !== productIds.length) throw new HttpError(400, "Product not found");
};
