// No verificado por humano
import { useMemo, useState } from "react";
import { ExpirationStatus, expiringBatchesOf } from "../domain/expirations";
import { useProducts } from "@/features/catalog/products/useProducts";
import { fuzzyFilter } from "@/shared/lib/search";

export type WindowFilter = "expired" | "week" | "month" | "all";

const WINDOW_STATUSES: Record<WindowFilter, ExpirationStatus[]> = {
    expired: ["expired"],
    week: ["expired", "soon"],
    month: ["expired", "soon", "upcoming"],
    all: ["expired", "soon", "upcoming", "later"]
};

export const WINDOW_OPTIONS: { value: WindowFilter; label: string }[] = [
    { value: "expired", label: "Solo vencidos" },
    { value: "week", label: "Hasta 7 días" },
    { value: "month", label: "Hasta 30 días" },
    { value: "all", label: "Todos los lotes" }
];

export const useExpirations = () => {
    const { products, isLoading } = useProducts();
    const [range, setRange] = useState<WindowFilter>("month");
    const [search, setSearch] = useState("");

    const all = useMemo(() => expiringBatchesOf(products), [products]);

    const counts = useMemo(
        () => ({
            expired: all.filter((item) => item.status === "expired").length,
            soon: all.filter((item) => item.status === "soon").length,
            upcoming: all.filter((item) => item.status === "upcoming").length
        }),
        [all]
    );

    const visible = useMemo(() => {
        const inWindow = all.filter((item) => WINDOW_STATUSES[range].includes(item.status));
        if (!search.trim()) return inWindow;
        const ids = new Set(
            fuzzyFilter(inWindow, search, (item) => item.product.details.name, inWindow.length).map(
                (item) => item.batch._id
            )
        );
        return inWindow.filter((item) => ids.has(item.batch._id));
    }, [all, range, search]);

    return {
        isLoading,
        total: all.length,
        counts,
        visible,
        range,
        setRange,
        search,
        setSearch,
        filterKey: JSON.stringify([range, search])
    };
};
