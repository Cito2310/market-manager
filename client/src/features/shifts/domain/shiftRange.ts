// No verificado por humano
import type { ShiftSession } from "@shared/sales/shiftSession.schema";
import type { TicketRange } from "@/features/pos/tickets/ticketsApi";

const toIso = (date: Date | string) => new Date(date).toISOString();

export const shiftRange = (shift: ShiftSession): TicketRange => ({
    from: toIso(shift.createdAt),
    to: shift.closedAt ? toIso(shift.closedAt) : undefined
});

export const openShiftsRange = (shifts: ShiftSession[]): TicketRange => {
    const starts = shifts.filter((shift) => shift.status === "open").map((shift) => new Date(shift.createdAt).getTime());
    return starts.length ? { from: toIso(new Date(Math.min(...starts))) } : {};
};
