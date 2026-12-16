// No verificado por humano
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ProductApi } from "@shared/catalog/product.schema";
import { roundMoney } from "@/shared/lib/format";

export type CartLine = {
    productId: string;
    name: string;
    unitPrice: number;
    listPrice: number;
    quantity: number;
    weighable: boolean;
};

export type EditingField = "quantity" | "price";

export type CartState = {
    lines: CartLine[];
    selectedId: string | null;
    editing: EditingField | null;
    flashKey: number;
    history: CartLine[][];
};

export const cartInitialState: CartState = { lines: [], selectedId: null, editing: null, flashKey: 0, history: [] };

const HISTORY_LIMIT = 20;

const roundQuantity = (value: number): number => Math.round(value * 1000) / 1000;

const snapshot = (state: CartState) => {
    state.history = [...state.history.slice(-(HISTORY_LIMIT - 1)), state.lines.map((line) => ({ ...line }))];
};

const removeLine = (state: CartState, productId: string) => {
    const index = state.lines.findIndex((line) => line.productId === productId);
    if (index === -1) return;
    snapshot(state);
    state.lines.splice(index, 1);
    state.selectedId = state.lines[Math.min(index, state.lines.length - 1)]?.productId ?? null;
    state.editing = null;
};

const updateQuantity = (state: CartState, productId: string, quantity: number) => {
    if (quantity <= 0) return removeLine(state, productId);
    const line = state.lines.find((item) => item.productId === productId);
    if (!line) return;
    snapshot(state);
    line.quantity = roundQuantity(quantity);
};

export const cartSlice = createSlice({
    name: "cart",
    initialState: cartInitialState,
    reducers: {
        productAdded: (state, action: PayloadAction<{ product: ProductApi; quantity: number }>) => {
            const { product, quantity } = action.payload;
            snapshot(state);
            const existing = state.lines.find((line) => line.productId === product._id);
            if (existing) existing.quantity = roundQuantity(existing.quantity + quantity);
            else
                state.lines.push({
                    productId: product._id,
                    name: product.details.name,
                    unitPrice: product.sell.salePrice,
                    listPrice: product.sell.salePrice,
                    quantity: roundQuantity(quantity),
                    weighable: product.sell.weighable
                });
            state.selectedId = product._id;
            state.flashKey += 1;
        },
        quantitySet: (state, action: PayloadAction<{ productId: string; quantity: number }>) =>
            updateQuantity(state, action.payload.productId, action.payload.quantity),
        quantityIncremented: (state, action: PayloadAction<{ productId: string; delta: number }>) => {
            const line = state.lines.find((item) => item.productId === action.payload.productId);
            if (line) updateQuantity(state, line.productId, line.quantity + action.payload.delta);
        },
        unitPriceSet: (state, action: PayloadAction<{ productId: string; unitPrice: number }>) => {
            const line = state.lines.find((item) => item.productId === action.payload.productId);
            if (!line) return;
            snapshot(state);
            line.unitPrice = roundMoney(Math.max(0, action.payload.unitPrice));
        },
        lineRemoved: (state, action: PayloadAction<string>) => removeLine(state, action.payload),
        cartCleared: (state) => {
            snapshot(state);
            state.lines = [];
            state.selectedId = null;
            state.editing = null;
        },
        lineSelected: (state, action: PayloadAction<string | null>) => {
            state.selectedId = action.payload;
        },
        selectionMoved: (state, action: PayloadAction<number>) => {
            if (state.lines.length === 0) return;
            const index = state.lines.findIndex((line) => line.productId === state.selectedId);
            const last = state.lines.length - 1;
            const next = index === -1 ? last : Math.max(0, Math.min(last, index + action.payload));
            state.selectedId = state.lines[next].productId;
        },
        editingStarted: (state, action: PayloadAction<EditingField>) => {
            if (state.selectedId) state.editing = action.payload;
        },
        editingStopped: (state) => {
            state.editing = null;
        },
        undone: (state) => {
            const previous = state.history.pop();
            if (!previous) return;
            state.lines = previous;
            state.editing = null;
        }
    }
});

export const {
    productAdded,
    quantitySet,
    quantityIncremented,
    unitPriceSet,
    lineRemoved,
    cartCleared,
    lineSelected,
    selectionMoved,
    editingStarted,
    editingStopped,
    undone
} = cartSlice.actions;
