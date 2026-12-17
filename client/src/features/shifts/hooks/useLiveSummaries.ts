// No verificado por humano
import { useMemo } from "react";
import type { ShiftSession, ShiftSummary } from "@shared/sales/shiftSession.schema";
import { EMPTY_SUMMARY, summarizeTickets } from "../domain/shiftSummary";
import { useGetTicketsQuery } from "@/features/pos/tickets/ticketsApi";
import { openShiftsRange } from "../domain/shiftRange";

export const useLiveSummaries = (shifts: ShiftSession[]) => {
    const openIds = useMemo(
        () => new Set(shifts.filter((shift) => shift.status === "open").map((shift) => shift._id)),
        [shifts]
    );
    const range = useMemo(() => openShiftsRange(shifts), [shifts]);
    const { data: tickets = [] } = useGetTicketsQuery(range, { skip: openIds.size === 0, pollingInterval: 60_000 });

    return useMemo(() => {
        const grouped = new Map<string, typeof tickets>();
        for (const ticket of tickets) {
            if (!openIds.has(ticket.shiftSessionId)) continue;
            grouped.set(ticket.shiftSessionId, [...(grouped.get(ticket.shiftSessionId) ?? []), ticket]);
        }
        const summaries = new Map<string, ShiftSummary>();
        for (const shift of shifts) {
            summaries.set(
                shift._id,
                shift.status === "closed"
                    ? (shift.summary ?? EMPTY_SUMMARY)
                    : summarizeTickets(grouped.get(shift._id) ?? [])
            );
        }
        return (id: string) => summaries.get(id) ?? EMPTY_SUMMARY;
    }, [tickets, openIds, shifts]);
};
