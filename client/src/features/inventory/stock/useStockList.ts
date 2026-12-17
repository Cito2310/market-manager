// No verificado por humano
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { LevelFilter, matchesLevel, sortRows, StockSort, StockSortKey, toStockRow } from "./stockRows";
import { useProducts } from "@/features/catalog/products/useProducts";
import { useBrands } from "@/features/catalog/brands/useBrands";
import { fuzzyFilter } from "@/shared/lib/search";

export const useStockList = () => {
    const [params, setParams] = useSearchParams();
    const { products, isLoading } = useProducts();
    const { byId: brandsById } = useBrands();
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState<StockSort>({ key: "level", direction: 1 });
    const level = (params.get("level") as LevelFilter | null) ?? "all";

    const rows = useMemo(() => products.filter((product) => product.active).map(toStockRow), [products]);

    const visible = useMemo(() => {
        const filtered = rows.filter((row) => matchesLevel(row, level));
        const searched = search.trim()
            ? fuzzyFilter(
                  filtered,
                  search,
                  (row) =>
                      `${row.product.details.name} ${brandsById.get(row.product.details.brandId)?.name ?? ""} ${row.product.details.barcodes.join(" ")}`,
                  1000
              )
            : filtered;
        return sortRows(searched, sort);
    }, [rows, level, search, brandsById, sort]);

    const setLevel = (value: LevelFilter) =>
        setParams(
            (current) => {
                const next = new URLSearchParams(current);
                if (value === "all") next.delete("level");
                else next.set("level", value);
                return next;
            },
            { replace: true }
        );

    const toggleSort = (key: StockSortKey) =>
        setSort((current) => ({ key, direction: current.key === key ? (current.direction === 1 ? -1 : 1) : 1 }));

    return {
        isLoading,
        rows,
        visible,
        search,
        setSearch,
        level,
        setLevel,
        sort,
        toggleSort,
        hasFilters: Boolean(search) || level !== "all",
        clearFilters: () => {
            setSearch("");
            setLevel("all");
        },
        filterKey: JSON.stringify([search, level, sort])
    };
};
