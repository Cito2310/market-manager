// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import { LEVEL_ORDER, StockLevel, levelOf, stockOf } from "../domain/stockLevels";
import { sortedBatches } from "../domain/expirations";

export type StockRow = {
    product: ProductApi;
    stock: number;
    level: StockLevel;
    nextExpiration: Date | null;
    value: number;
};

export type LevelFilter = "all" | "attention" | StockLevel;
export type StockSortKey = "name" | "stock" | "level" | "expiration";
export type StockSort = { key: StockSortKey; direction: 1 | -1 };

export const toStockRow = (product: ProductApi): StockRow => {
    const stock = stockOf(product);
    const next = sortedBatches(product.inventory.batches).find((batch) => batch.expirationDate && batch.quantity > 0);
    return {
        product,
        stock,
        level: levelOf(stock, product),
        nextExpiration: next?.expirationDate ? new Date(next.expirationDate) : null,
        value: Math.max(stock, 0) * product.sell.salePrice
    };
};

export const matchesLevel = (row: StockRow, filter: LevelFilter): boolean => {
    if (filter === "all") return true;
    if (filter === "attention") return row.level !== "ok" && row.level !== "out";
    return row.level === filter;
};

const SORT_VALUE: Record<StockSortKey, (row: StockRow) => number | string> = {
    name: (row) => row.product.details.name,
    stock: (row) => row.stock,
    level: (row) => LEVEL_ORDER.indexOf(row.level),
    expiration: (row) => row.nextExpiration?.getTime() ?? Number.MAX_SAFE_INTEGER
};

export const sortRows = (rows: StockRow[], sort: StockSort): StockRow[] =>
    [...rows].sort((a, b) => {
        const valueA = SORT_VALUE[sort.key](a);
        const valueB = SORT_VALUE[sort.key](b);
        const result =
            typeof valueA === "string"
                ? valueA.localeCompare(valueB as string)
                : (valueA as number) - (valueB as number);
        return result * sort.direction || a.product.details.name.localeCompare(b.product.details.name);
    });

export const LEVEL_FILTER_OPTIONS: { value: LevelFilter; label: string }[] = [
    { value: "all", label: "Todos los niveles" },
    { value: "attention", label: "Requieren atención" },
    { value: "out", label: "Sin stock" },
    { value: "critical", label: "Crítico" },
    { value: "low", label: "Bajo" },
    { value: "warning", label: "Atención" },
    { value: "ok", label: "Normal" }
];
