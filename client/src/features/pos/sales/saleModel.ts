// No verificado por humano
import type { Payment } from "@shared/sales/ticket.schema";
import type { CartDraft } from "../cart/cartLines";

export type Sale = CartDraft & {
    number: number;
    payments: Payment[];
};

export type SalesState = {
    sales: Sale[];
    activeNumber: number;
    flashKey: number;
};

export const MAX_SALES = 9;

export const createSale = (number: number): Sale => ({
    number,
    lines: [],
    selectedId: null,
    editing: null,
    history: [],
    payments: []
});

export const salesInitialState: SalesState = { sales: [createSale(1)], activeNumber: 1, flashKey: 0 };

export const hasContent = (sale: Sale): boolean => sale.lines.length > 0 || sale.payments.length > 0;

export const isIdle = (sale: Sale): boolean => !hasContent(sale);

export const freeNumber = (sales: Sale[]): number =>
    Array.from({ length: MAX_SALES }, (_, index) => index + 1).find(
        (number) => !sales.some((sale) => sale.number === number)
    ) ?? sales.length + 1;

export const canOpenSale = (state: SalesState): boolean =>
    state.sales.length < MAX_SALES || state.sales.some((sale) => sale.number !== state.activeNumber && isIdle(sale));
