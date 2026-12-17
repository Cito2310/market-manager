// No verificado por humano
import type { ShiftSession } from "@shared/sales/shiftSession.schema";
import { PERIOD_OPTIONS, PeriodFilter } from "@/features/inventory/movements/movementFilterRules";

export type StatusFilter = "all" | "open" | "closed" | "mismatch";

export { PERIOD_OPTIONS };
export type { PeriodFilter };

export const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
    { value: "all", label: "Todos los estados" },
    { value: "open", label: "Abiertas" },
    { value: "closed", label: "Cerradas" },
    { value: "mismatch", label: "Con diferencia" }
];

export const matchesShift = (
    shift: ShiftSession,
    filters: { status: StatusFilter; since: number; userId: string; difference?: number }
) =>
    (filters.status === "all" ||
        (filters.status === "mismatch"
            ? filters.difference !== undefined && filters.difference !== 0
            : shift.status === filters.status)) &&
    (!filters.userId || shift.createdBy === filters.userId) &&
    new Date(shift.createdAt).getTime() >= filters.since;
