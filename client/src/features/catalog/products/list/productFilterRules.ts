// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import { stockOf } from "@/features/inventory/domain/stockLevels";

export type StatusFilter = "active" | "inactive" | "all";
export type SortKey = "name" | "price" | "stock";
export type Sort = { key: SortKey; direction: 1 | -1 };

export const matchesStatus = (product: ProductApi, status: StatusFilter): boolean =>
    status === "all" || (status === "active" ? product.active : !product.active);

const SORT_VALUE: Record<SortKey, (product: ProductApi) => number | string> = {
    name: (product) => product.details.name,
    price: (product) => product.sell.salePrice,
    stock: (product) => stockOf(product)
};

export const sortProducts = (products: ProductApi[], sort: Sort): ProductApi[] =>
    [...products].sort((a, b) => {
        const valueA = SORT_VALUE[sort.key](a);
        const valueB = SORT_VALUE[sort.key](b);
        const result =
            typeof valueA === "string"
                ? valueA.localeCompare(valueB as string)
                : (valueA as number) - (valueB as number);
        return result * sort.direction;
    });
