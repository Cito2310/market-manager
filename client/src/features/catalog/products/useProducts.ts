// No verificado por humano
import { useMemo } from "react";
import type { ProductApi } from "@shared/catalog/product.schema";
import { useGetProductsQuery } from "./productsApi";

export const useProducts = () => {
    const query = useGetProductsQuery(undefined, { pollingInterval: 60_000 });
    const products = useMemo(
        () => [...(query.data ?? [])].sort((a, b) => a.details.name.localeCompare(b.details.name)),
        [query.data]
    );
    const byId = useMemo(() => new Map(products.map((product) => [product._id, product])), [products]);
    const byBarcode = useMemo(() => {
        const map = new Map<string, ProductApi>();
        for (const product of products) {
            if (!product.active) continue;
            for (const code of product.details.barcodes) map.set(code, product);
        }
        return map;
    }, [products]);
    return { ...query, products, byId, byBarcode };
};
