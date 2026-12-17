// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ProductApi } from "@shared/catalog/product.schema";
import type { Payment } from "@shared/sales/ticket.schema";
import {
    addProduct,
    clearLines,
    EditingField,
    incrementQuantity,
    moveSelection,
    removeLine,
    setQuantity,
    setUnitPrice,
    undo
} from "../cart/cartLines";
import { salesInitialState } from "./saleModel";
import { activate, activeSale, cycleSale, openIdleSale, removeSale } from "./saleNavigation";

export const salesSlice = createSlice({
    name: "sales",
    initialState: salesInitialState,
    reducers: {
        productAdded: (state, action: PayloadAction<{ product: ProductApi; quantity: number }>) => {
            addProduct(activeSale(state), action.payload.product, action.payload.quantity);
            state.flashKey += 1;
        },
        quantitySet: (state, action: PayloadAction<{ productId: string; quantity: number }>) =>
            setQuantity(activeSale(state), action.payload.productId, action.payload.quantity),
        quantityIncremented: (state, action: PayloadAction<{ productId: string; delta: number }>) =>
            incrementQuantity(activeSale(state), action.payload.productId, action.payload.delta),
        unitPriceSet: (state, action: PayloadAction<{ productId: string; unitPrice: number }>) =>
            setUnitPrice(activeSale(state), action.payload.productId, action.payload.unitPrice),
        lineRemoved: (state, action: PayloadAction<string>) => removeLine(activeSale(state), action.payload),
        lineSelected: (state, action: PayloadAction<string | null>) => {
            activeSale(state).selectedId = action.payload;
        },
        selectionMoved: (state, action: PayloadAction<number>) => moveSelection(activeSale(state), action.payload),
        editingStarted: (state, action: PayloadAction<EditingField>) => {
            const sale = activeSale(state);
            if (sale.selectedId) sale.editing = action.payload;
        },
        editingStopped: (state) => {
            activeSale(state).editing = null;
        },
        undone: (state) => undo(activeSale(state)),
        cartCleared: (state) => {
            const sale = activeSale(state);
            clearLines(sale);
            sale.payments = [];
        },
        paymentAdded: (state, action: PayloadAction<Payment>) => {
            activeSale(state).payments.push(action.payload);
        },
        paymentRemoved: (state, action: PayloadAction<number>) => {
            activeSale(state).payments.splice(action.payload, 1);
        },
        saleCreated: (state) => openIdleSale(state),
        saleSwitched: (state, action: PayloadAction<number>) => activate(state, action.payload),
        saleCycled: (state, action: PayloadAction<number>) => cycleSale(state, action.payload),
        saleCompleted: (state) => removeSale(state, state.activeNumber),
        saleDiscarded: (state, action: PayloadAction<number>) => removeSale(state, action.payload)
    }
});

export const {
    productAdded,
    quantitySet,
    quantityIncremented,
    unitPriceSet,
    lineRemoved,
    lineSelected,
    selectionMoved,
    editingStarted,
    editingStopped,
    undone,
    cartCleared,
    paymentAdded,
    paymentRemoved,
    saleCreated,
    saleSwitched,
    saleCycled,
    saleCompleted,
    saleDiscarded
} = salesSlice.actions;
