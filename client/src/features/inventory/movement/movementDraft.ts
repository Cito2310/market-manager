// No verificado por humano
import { stockMovementCreateSchema } from "@shared/inventory/stockMovement.schema";
import type { StockMovementCreate } from "@shared/inventory/stockMovement.schema";
import type { ProductApi } from "@shared/catalog/product.schema";
import type { CreatableType } from "../domain/movementTypes";
import type { MovementRequest } from "./movementSlice";
import { roundQuantity } from "../domain/stockLevels";
import { fromDateInput } from "../domain/expirations";
import { formatNumber, parseDecimal } from "@/shared/lib/format";

export type AdjustMode = "add" | "remove" | "set";

export type MovementDraft = {
    productId: string;
    type: CreatableType;
    mode: AdjustMode;
    quantity: string;
    expirationDate: string;
};

export type DraftCheck = { delta: number; error: string | null; input: StockMovementCreate | null };

export const draftFromRequest = (request: MovementRequest, previous?: MovementDraft): MovementDraft => ({
    productId: request.productId ?? "",
    type: request.type ?? previous?.type ?? "purchase",
    mode: "add",
    quantity: request.quantity !== undefined ? String(request.quantity).replace(".", ",") : "",
    expirationDate: ""
});

const parsedQuantity = (draft: MovementDraft): number =>
    draft.quantity.trim() === "" ? NaN : parseDecimal(draft.quantity);

export const deltaOf = (draft: MovementDraft, stock: number): number => {
    const quantity = parsedQuantity(draft);
    if (!Number.isFinite(quantity)) return NaN;
    if (draft.type === "shrinkage") return roundQuantity(-quantity);
    if (draft.type !== "adjustment") return roundQuantity(quantity);
    if (draft.mode === "remove") return roundQuantity(-quantity);
    if (draft.mode === "set") return roundQuantity(quantity - stock);
    return roundQuantity(quantity);
};

const toInput = (draft: MovementDraft, delta: number): unknown => {
    const base = { productId: draft.productId, type: draft.type, quantity: delta };
    if (draft.type !== "purchase") return base;
    return { ...base, expirationDate: fromDateInput(draft.expirationDate) ?? undefined };
};

const quantityError = (draft: MovementDraft, product: ProductApi, delta: number, available: number) => {
    const quantity = parsedQuantity(draft);
    if (!Number.isFinite(quantity)) return "Ingresá una cantidad";
    if (draft.mode === "set" && draft.type === "adjustment") {
        if (quantity < 0) return "El stock no puede ser negativo";
        if (delta === 0) return "El stock ya tiene ese valor";
    } else if (quantity <= 0) return "La cantidad debe ser mayor a 0";
    if (!product.sell.weighable && !Number.isInteger(quantity)) return "Las unidades deben ser enteras";
    if (delta < 0 && available < -delta) return `Stock insuficiente: hay ${formatNumber(available)} disponibles`;
    return null;
};

export const checkDraft = (
    draft: MovementDraft,
    product: ProductApi | undefined,
    stock: number,
    available: number
): DraftCheck => {
    const delta = deltaOf(draft, stock);
    if (!product) return { delta, error: "Elegí un producto", input: null };
    const error = quantityError(draft, product, delta, available);
    if (error) return { delta, error, input: null };
    const result = stockMovementCreateSchema.safeParse(toInput(draft, delta));
    if (!result.success) return { delta, error: "Revisá los datos del movimiento", input: null };
    return { delta, error: null, input: result.data };
};
