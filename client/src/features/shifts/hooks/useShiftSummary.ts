// No verificado por humano
import { useMemo } from "react";
import type { ShiftSession } from "@shared/sales/shiftSession.schema";
import { useShiftTickets } from "./useShiftTickets";
import { averageTicket, cashSales, EMPTY_SUMMARY, expectedCash, summarizeTickets } from "../domain/shiftSummary";

export const useShiftSummary = (shift?: ShiftSession) => {
    const tickets = useShiftTickets(shift);

    const summary = useMemo(() => {
        if (!shift) return EMPTY_SUMMARY;
        if (shift.status === "closed") return shift.summary ?? EMPTY_SUMMARY;
        return summarizeTickets([...tickets.synced, ...tickets.queued]);
    }, [shift, tickets.synced, tickets.queued]);

    return {
        summary,
        tickets,
        pendingCount: tickets.queued.length,
        cashSales: cashSales(summary),
        expectedCash: shift ? expectedCash(shift, summary) : 0,
        average: averageTicket(summary)
    };
};
