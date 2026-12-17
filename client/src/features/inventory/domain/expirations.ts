// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import type { BadgeTone } from "@/shared/ui/Badge";

export type ExpirationStatus = "expired" | "soon" | "upcoming" | "later";

export type ExpiringProduct = {
    product: ProductApi;
    expiresAt: Date;
    days: number;
    status: ExpirationStatus;
};

const DAY = 86_400_000;

const startOfDay = (value: Date): number => new Date(value.getFullYear(), value.getMonth(), value.getDate()).getTime();

export const daysUntil = (value: Date | string, now = new Date()): number =>
    Math.round((startOfDay(new Date(value)) - startOfDay(now)) / DAY);

export const statusOf = (days: number): ExpirationStatus => {
    if (days < 0) return "expired";
    if (days <= 7) return "soon";
    if (days <= 30) return "upcoming";
    return "later";
};

export const EXPIRATION_META: Record<ExpirationStatus, { label: string; tone: BadgeTone; text: string }> = {
    expired: { label: "Vencido", tone: "danger", text: "text-danger" },
    soon: { label: "Esta semana", tone: "warn", text: "text-warn" },
    upcoming: { label: "Este mes", tone: "caution", text: "text-caution" },
    later: { label: "Más adelante", tone: "neutral", text: "text-faint" }
};

export const describeDays = (days: number): string => {
    if (days < -1) return `Venció hace ${-days} días`;
    if (days === -1) return "Venció ayer";
    if (days === 0) return "Vence hoy";
    if (days === 1) return "Vence mañana";
    return `Vence en ${days} días`;
};

export const expirationOf = (product: ProductApi): Date | null => {
    const { stock, expirationDate } = product.inventory;
    return expirationDate && stock > 0 ? new Date(expirationDate) : null;
};

export const expiringProductsOf = (products: ProductApi[], now = new Date()): ExpiringProduct[] =>
    products
        .filter((product) => product.active)
        .flatMap((product) => {
            const expiresAt = expirationOf(product);
            if (!expiresAt) return [];
            const days = daysUntil(expiresAt, now);
            return [{ product, expiresAt, days, status: statusOf(days) }];
        })
        .sort((a, b) => a.expiresAt.getTime() - b.expiresAt.getTime());

const pad = (value: number) => String(value).padStart(2, "0");

export const toDateInput = (value: Date | string | null): string => {
    if (!value) return "";
    const date = new Date(value);
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export const fromDateInput = (value: string): Date | null => (value ? new Date(`${value}T00:00:00`) : null);
