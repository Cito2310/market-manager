// No verificado por humano
import { useMemo } from "react";
import type { StockRow } from "./stockRows";

export const useStockSummary = (rows: StockRow[]) =>
    useMemo(() => {
        const withStock = rows.filter((row) => row.stock > 0).length;
        const out = rows.filter((row) => row.level === "out").length;
        const attention = rows.filter((row) => row.level !== "ok" && row.level !== "out").length;
        const value = rows.reduce((total, row) => total + row.value, 0);
        return { total: rows.length, withStock, out, attention, value };
    }, [rows]);
