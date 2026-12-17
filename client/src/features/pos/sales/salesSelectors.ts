// No verificado por humano
import type { RootState } from "@/shared/store/store";
import { canOpenSale, hasContent } from "./saleModel";
import { activeSale } from "./saleNavigation";

export const selectActiveSale = (state: RootState) => activeSale(state.sales);

export const selectCanOpenSale = (state: RootState) => canOpenSale(state.sales);

export const selectPendingSaleCount = (state: RootState) => state.sales.sales.filter(hasContent).length;

export const selectPosBlocked = (state: RootState) =>
    state.checkout.open ||
    state.closeShift.shiftId !== null ||
    state.weight.product !== null ||
    state.accountEntry.open;
