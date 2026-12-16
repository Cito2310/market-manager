// No verificado por humano
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { useProducts } from "../useProducts";
import { matchesStatus, Sort, SortKey, sortProducts, StatusFilter } from "./productFilterRules";
import { useBrands } from "../../brands/useBrands";
import { useCategories } from "../../categories/useCategories";
import { getDescendantIds } from "../../categories/categoryTree";
import { fuzzyFilter } from "@/shared/lib/search";

export const useProductList = () => {
    const [params, setParams] = useSearchParams();
    const { products, isLoading } = useProducts();
    const { byId: brandsById } = useBrands();
    const { categories } = useCategories();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<StatusFilter>("active");
    const [sort, setSort] = useState<Sort>({ key: "name", direction: 1 });

    const brandId = params.get("brand") ?? "";
    const categoryId = params.get("category") ?? "";

    const setParam = (key: string, value: string) =>
        setParams(
            (current) => {
                const next = new URLSearchParams(current);
                if (value) next.set(key, value);
                else next.delete(key);
                return next;
            },
            { replace: true }
        );

    const visible = useMemo(() => {
        const categoryIds = categoryId ? getDescendantIds(categoryId, categories) : null;
        const filtered = products.filter(
            (product) =>
                matchesStatus(product, status) &&
                (!brandId || product.details.brandId === brandId) &&
                (!categoryIds || categoryIds.has(product.details.categoryId))
        );
        const searched = search.trim()
            ? fuzzyFilter(
                  filtered,
                  search,
                  (product) =>
                      `${product.details.name} ${brandsById.get(product.details.brandId)?.name ?? ""} ${product.details.barcodes.join(" ")}`,
                  1000
              )
            : filtered;
        return sortProducts(searched, sort);
    }, [products, status, brandId, categoryId, categories, search, brandsById, sort]);

    const toggleSort = (key: SortKey) =>
        setSort((current) => ({ key, direction: current.key === key ? (current.direction === 1 ? -1 : 1) : 1 }));

    const clearFilters = () => {
        setSearch("");
        setStatus("active");
        setParams(new URLSearchParams(), { replace: true });
    };

    return {
        isLoading,
        total: products.length,
        visible,
        search,
        setSearch,
        status,
        setStatus,
        brandId,
        setBrandId: (value: string) => setParam("brand", value),
        categoryId,
        setCategoryId: (value: string) => setParam("category", value),
        sort,
        toggleSort,
        clearFilters,
        filterKey: JSON.stringify([search, status, brandId, categoryId, sort]),
        hasFilters: Boolean(search || brandId || categoryId || status !== "active"),
        openEditor: (id: string) => setParam("edit", id),
        editingId: params.get("edit")
    };
};
