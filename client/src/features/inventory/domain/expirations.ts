// No verificado por humano
import type { Batch, ProductApi } from "@shared/catalog/product.schema";
import type { BadgeTone } from "@/shared/ui/Badge";

export type ExpirationStatus = "expired" | "soon" | "upcoming" | "later";

export type ExpiringBatch = {
    product: ProductApi;
    batch: Batch;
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

export const expiringBatchesOf = (products: ProductApi[], now = new Date()): ExpiringBatch[] =>
    products
        .filter((product) => product.active)
        .flatMap((product) =>
            product.inventory.batches
                .filter((batch) => batch.expirationDate && batch.quantity > 0)
                .map((batch) => {
                    const expiresAt = new Date(batch.expirationDate as Date);
                    const days = daysUntil(expiresAt, now);
                    return { product, batch, expiresAt, days, status: statusOf(days) };
                })
        )
        .sort((a, b) => a.expiresAt.getTime() - b.expiresAt.getTime());

export const sortedBatches = (batches: Batch[]): Batch[] =>
    [...batches].sort(
        (a, b) =>
            (a.expirationDate ? new Date(a.expirationDate).getTime() : Infinity) -
            (b.expirationDate ? new Date(b.expirationDate).getTime() : Infinity)
    );
