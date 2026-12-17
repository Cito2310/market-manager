// No verificado por humano
import type { CartLine } from "../cart/cartLines";
import { createSale, Sale, salesInitialState, SalesState } from "./saleModel";
import { loadPersisted } from "@/shared/store/persistence";

export const SALES_STORAGE_KEY = "mm-sales";
const LEGACY_CART_KEY = "mm-cart";

const restoreSale = (sale: Sale): Sale => ({
    ...createSale(sale.number),
    lines: sale.lines ?? [],
    selectedId: sale.selectedId ?? null,
    payments: sale.payments ?? []
});

const loadLegacyCart = (): SalesState => {
    const legacy = loadPersisted<{ lines?: CartLine[] }>(LEGACY_CART_KEY, {});
    localStorage.removeItem(LEGACY_CART_KEY);
    if (!legacy.lines?.length) return salesInitialState;
    return { ...salesInitialState, sales: [{ ...createSale(1), lines: legacy.lines }] };
};

export const loadSales = (): SalesState => {
    const stored = loadPersisted<Partial<SalesState>>(SALES_STORAGE_KEY, {});
    if (!stored.sales?.length) return loadLegacyCart();
    const sales = stored.sales.map(restoreSale).sort((a, b) => a.number - b.number);
    const activeNumber = sales.some((sale) => sale.number === stored.activeNumber)
        ? (stored.activeNumber as number)
        : sales[0].number;
    return { sales, activeNumber, flashKey: 0 };
};

export const pickPersistedSales = ({ sales, activeNumber }: SalesState): Partial<SalesState> => ({
    sales: sales.map((sale) => ({ ...sale, editing: null, history: [] })),
    activeNumber
});
