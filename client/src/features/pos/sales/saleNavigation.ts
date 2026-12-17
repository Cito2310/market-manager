// No verificado por humano
import { createSale, freeNumber, isIdle, MAX_SALES, Sale, SalesState } from "./saleModel";

const byNumber = (a: Sale, b: Sale) => a.number - b.number;

export const activeSale = (state: SalesState): Sale =>
    state.sales.find((sale) => sale.number === state.activeNumber) ?? state.sales[0];

const pushSale = (state: SalesState): Sale => {
    const sale = createSale(freeNumber(state.sales));
    state.sales.push(sale);
    state.sales.sort(byNumber);
    return sale;
};

export const activate = (state: SalesState, number: number) => {
    const previous = activeSale(state);
    if (previous.number === number || !state.sales.some((sale) => sale.number === number)) return;
    previous.editing = null;
    state.activeNumber = number;
    if (isIdle(previous)) state.sales = state.sales.filter((sale) => sale.number !== previous.number);
};

export const openIdleSale = (state: SalesState) => {
    const idle = state.sales.find(isIdle);
    if (idle) return activate(state, idle.number);
    if (state.sales.length >= MAX_SALES) return;
    activate(state, pushSale(state).number);
};

export const cycleSale = (state: SalesState, offset: number) => {
    const index = state.sales.findIndex((sale) => sale.number === state.activeNumber);
    const next = state.sales[(index + offset + state.sales.length) % state.sales.length];
    activate(state, next.number);
};

export const removeSale = (state: SalesState, number: number) => {
    const wasActive = state.activeNumber === number;
    state.sales = state.sales.filter((sale) => sale.number !== number);
    if (!wasActive && state.sales.length > 0) return;
    const next = state.sales.find(isIdle) ?? pushSale(state);
    state.activeNumber = next.number;
};
