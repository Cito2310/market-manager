// No verificado por humano
import { useMemo } from "react";
import { needsAttention } from "../domain/stockLevels";
import { expiringBatchesOf } from "../domain/expirations";
import { useProducts } from "@/features/catalog/products/useProducts";

export const useInventoryAlerts = () => {
    const { products } = useProducts();

    return useMemo(() => {
        const lowStock = products.filter(needsAttention).length;
        const batches = expiringBatchesOf(products);
        const expired = batches.filter((item) => item.status === "expired").length;
        const expiringSoon = batches.filter((item) => item.status === "soon").length;
        return { lowStock, expired, expiringSoon, total: lowStock + expired + expiringSoon };
    }, [products]);
};
