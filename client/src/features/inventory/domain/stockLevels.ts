// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import type { BadgeTone } from "@/shared/ui/Badge";

export type StockLevel = "out" | "critical" | "low" | "warning" | "ok";

export const roundQuantity = (value: number): number => Math.round(value * 1000) / 1000;

export const stockOf = (product: ProductApi): number =>
    roundQuantity(product.inventory.batches.reduce((total, batch) => total + batch.quantity, 0));

export const availableOf = (product: ProductApi): number =>
    roundQuantity(product.inventory.batches.reduce((total, batch) => total + Math.max(batch.quantity, 0), 0));

export const levelOf = (stock: number, product: ProductApi): StockLevel => {
    if (stock <= 0) return "out";
    const { alerts } = product.inventory;
    if (!alerts.enabled) return "ok";
    if (stock <= alerts.critical) return "critical";
    if (stock <= alerts.low) return "low";
    if (stock <= alerts.warning) return "warning";
    return "ok";
};

export const stockLevelOf = (product: ProductApi): StockLevel => levelOf(stockOf(product), product);

export const LEVEL_META: Record<StockLevel, { label: string; tone: BadgeTone; dot: string }> = {
    out: { label: "Sin stock", tone: "danger", dot: "bg-danger" },
    critical: { label: "Crítico", tone: "danger", dot: "bg-danger" },
    low: { label: "Bajo", tone: "warn", dot: "bg-warn" },
    warning: { label: "Atención", tone: "caution", dot: "bg-caution" },
    ok: { label: "Normal", tone: "ok", dot: "bg-ok" }
};

export const LEVEL_ORDER: StockLevel[] = ["out", "critical", "low", "warning", "ok"];

export const needsAttention = (product: ProductApi): boolean =>
    product.active && product.inventory.alerts.enabled && stockLevelOf(product) !== "ok";

export const unitOf = (product: ProductApi): string => (product.sell.weighable ? "kg" : "u");
