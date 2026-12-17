// No verificado por humano
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { matchesMovement, PeriodFilter, periodStart, TypeFilter } from "./movementFilterRules";
import { useStockMovements } from "../hooks/useStockMovements";
import { useProducts } from "@/features/catalog/products/useProducts";
import { fuzzyFilter } from "@/shared/lib/search";

export const useMovementList = () => {
    const [params, setParams] = useSearchParams();
    const { movements, isLoading } = useStockMovements();
    const { byId } = useProducts();
    const [search, setSearch] = useState("");
    const [type, setType] = useState<TypeFilter>("all");
    const [period, setPeriod] = useState<PeriodFilter>("30d");
    const productId = params.get("product") ?? "";

    const visible = useMemo(() => {
        const since = periodStart(period);
        const filtered = movements.filter((movement) => matchesMovement(movement, { type, since, productId }));
        if (!search.trim()) return filtered;
        const matched = fuzzyFilter(
            filtered,
            search,
            (movement) => byId.get(movement.productId)?.details.name ?? "",
            filtered.length
        );
        const ids = new Set(matched.map((movement) => movement._id));
        return filtered.filter((movement) => ids.has(movement._id));
    }, [movements, type, period, productId, search, byId]);

    const setProductId = (value: string) =>
        setParams(
            (current) => {
                const next = new URLSearchParams(current);
                if (value) next.set("product", value);
                else next.delete("product");
                return next;
            },
            { replace: true }
        );

    const clearFilters = () => {
        setSearch("");
        setType("all");
        setPeriod("30d");
        setProductId("");
    };

    return {
        isLoading,
        total: movements.length,
        visible,
        search,
        setSearch,
        type,
        setType,
        period,
        setPeriod,
        product: productId ? byId.get(productId) : undefined,
        productId,
        setProductId,
        hasFilters: Boolean(search || productId) || type !== "all" || period !== "30d",
        clearFilters,
        filterKey: JSON.stringify([search, type, period, productId])
    };
};
