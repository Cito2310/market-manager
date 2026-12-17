// No verificado por humano
import type { StockMovement, StockMovementType } from "@shared/inventory/stockMovement.schema";
import { STOCK_MOVEMENT_TYPES } from "@shared/inventory/stockMovement.schema";
import { MOVEMENT_TYPE_META } from "../domain/movementTypes";
import type { StockMovementRange } from "../stockMovementsApi";

export type TypeFilter = "all" | StockMovementType;
export type PeriodFilter = "today" | "7d" | "30d" | "all";

const DAY = 86_400_000;

export const periodStart = (period: PeriodFilter, now = new Date()): number => {
    if (period === "all") return 0;
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (period === "today") return today;
    return today - (period === "7d" ? 6 : 29) * DAY;
};

export const periodRange = (period: PeriodFilter): StockMovementRange =>
    period === "all" ? {} : { from: new Date(periodStart(period)).toISOString() };

export const matchesMovement = (movement: StockMovement, filters: { type: TypeFilter; productId: string }): boolean =>
    (filters.type === "all" || movement.type === filters.type) &&
    (!filters.productId || movement.productId === filters.productId);

export const TYPE_FILTER_OPTIONS: { value: TypeFilter; label: string }[] = [
    { value: "all", label: "Todos los tipos" },
    ...STOCK_MOVEMENT_TYPES.map((type) => ({ value: type, label: MOVEMENT_TYPE_META[type].label }))
];

export const PERIOD_OPTIONS: { value: PeriodFilter; label: string }[] = [
    { value: "today", label: "Hoy" },
    { value: "7d", label: "Últimos 7 días" },
    { value: "30d", label: "Últimos 30 días" },
    { value: "all", label: "Todo el historial" }
];
