// No verificado por humano
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import { MAX_AMOUNT } from "@shared/accounts/customerAccount.schema";
import { parseDecimal } from "@/shared/lib/format";

export type AdjustDirection = "up" | "down";

const THOUSANDS = /^\d{1,3}(\.\d{3})+$/;

const normalize = (raw: string) => {
    const clean = raw.replace(/\s|\$/g, "");
    return THOUSANDS.test(clean) ? clean.replace(/\./g, "") : clean;
};

export const parseAmount = (raw: string): { value: number; error?: string } => {
    if (raw.trim() === "") return { value: 0 };
    const value = parseDecimal(normalize(raw));
    if (!Number.isFinite(value)) return { value: 0, error: "Monto inválido" };
    if (!Number.isInteger(value)) return { value: 0, error: "La cuenta corriente se maneja en pesos enteros" };
    if (value <= 0) return { value: 0, error: "Ingresá un monto mayor a 0" };
    if (value > MAX_AMOUNT) return { value: 0, error: "Monto demasiado alto" };
    return { value };
};

export const signedAmount = (type: CustomerAccountType, value: number, direction: AdjustDirection) => {
    if (type === "payment") return -value;
    if (type === "charge") return value;
    return direction === "up" ? value : -value;
};
