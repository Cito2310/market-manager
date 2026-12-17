// No verificado por humano
import { useMemo } from "react";
import { needsAttention } from "../domain/stockLevels";
import { expiringProductsOf } from "../domain/expirations";
import { useProducts } from "@/features/catalog/products/useProducts";

export const useInventoryAlerts = () => {
    const { products } = useProducts();

    return useMemo(() => {
        const lowStock = products.filter(needsAttention).length;
        const expiring = expiringProductsOf(products);
        const expired = expiring.filter((item) => item.status === "expired").length;
        const expiringSoon = expiring.filter((item) => item.status === "soon").length;
        return { lowStock, expired, expiringSoon, total: lowStock + expired + expiringSoon };
    }, [products]);
};
