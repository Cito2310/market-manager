// No verificado por humano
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

export type CartDraft = {
    lines: CartLine[];
    selectedId: string | null;
    editing: EditingField | null;
    history: CartLine[][];
};

const HISTORY_LIMIT = 20;

const roundQuantity = (value: number): number => Math.round(value * 1000) / 1000;

const findLine = (cart: CartDraft, productId: string) => cart.lines.find((line) => line.productId === productId);

const snapshot = (cart: CartDraft) => {
    cart.history = [...cart.history.slice(-(HISTORY_LIMIT - 1)), cart.lines.map((line) => ({ ...line }))];
};

export const removeLine = (cart: CartDraft, productId: string) => {
    const index = cart.lines.findIndex((line) => line.productId === productId);
    if (index === -1) return;
    snapshot(cart);
    cart.lines.splice(index, 1);
    cart.selectedId = cart.lines[Math.min(index, cart.lines.length - 1)]?.productId ?? null;
    cart.editing = null;
};

export const setQuantity = (cart: CartDraft, productId: string, quantity: number) => {
    if (quantity <= 0) return removeLine(cart, productId);
    const line = findLine(cart, productId);
    if (!line) return;
    snapshot(cart);
    line.quantity = roundQuantity(quantity);
};

export const incrementQuantity = (cart: CartDraft, productId: string, delta: number) => {
    const line = findLine(cart, productId);
    if (line) setQuantity(cart, productId, line.quantity + delta);
};

export const addProduct = (cart: CartDraft, product: ProductApi, quantity: number) => {
    snapshot(cart);
    const existing = findLine(cart, product._id);
    if (existing) existing.quantity = roundQuantity(existing.quantity + quantity);
    else
        cart.lines.push({
            productId: product._id,
            name: product.details.name,
            unitPrice: roundMoney(product.sell.salePrice),
            listPrice: roundMoney(product.sell.salePrice),
            quantity: roundQuantity(quantity),
            weighable: product.sell.weighable
        });
    cart.selectedId = product._id;
};

export const setUnitPrice = (cart: CartDraft, productId: string, unitPrice: number) => {
    const line = findLine(cart, productId);
    if (!line) return;
    snapshot(cart);
    line.unitPrice = roundMoney(Math.max(0, unitPrice));
};

export const clearLines = (cart: CartDraft) => {
    snapshot(cart);
    cart.lines = [];
    cart.selectedId = null;
    cart.editing = null;
};

export const moveSelection = (cart: CartDraft, offset: number) => {
    if (cart.lines.length === 0) return;
    const index = cart.lines.findIndex((line) => line.productId === cart.selectedId);
    const last = cart.lines.length - 1;
    const next = index === -1 ? last : Math.max(0, Math.min(last, index + offset));
    cart.selectedId = cart.lines[next].productId;
};

export const undo = (cart: CartDraft) => {
    const previous = cart.history.pop();
    if (!previous) return;
    cart.lines = previous;
    cart.editing = null;
};
