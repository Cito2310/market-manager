// No verificado por humano
import { useMemo } from "react";
import type { ShiftSession } from "@shared/sales/shiftSession.schema";
import type { TicketCreate } from "@shared/sales/ticket.schema";
import { useShiftSummary } from "../hooks/useShiftSummary";
import { closeShiftRequested } from "../close/closeShiftSlice";
import { usePrintShiftReport } from "../print/usePrintShiftReport";
import { closedDifference } from "../domain/shiftSummary";
import { durationMs } from "../domain/duration";
import { printTicket } from "@/features/pos/tickets/printSlice";
import { useUserNames } from "@/features/inventory/hooks/useUserNames";
import { selectIsAdmin, selectUserId } from "@/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { useNow } from "@/shared/hooks/useNow";

const timeOf = (ticket: TicketCreate) => new Date(ticket.occurredAt).getTime();

export const useShiftDetail = (shift: ShiftSession) => {
    const dispatch = useAppDispatch();
    const isAdmin = useAppSelector(selectIsAdmin);
    const userId = useAppSelector(selectUserId);
    const live = useShiftSummary(shift);
    const userName = useUserNames();
    const printReport = usePrintShiftReport();
    const now = useNow();

    const tickets = useMemo(
        () =>
            [
                ...live.tickets.queued.map((ticket) => ({ ticket, pending: true })),
                ...live.tickets.synced.map((ticket) => ({ ticket, pending: false }))
            ].sort((a, b) => timeOf(b.ticket) - timeOf(a.ticket)),
        [live.tickets.queued, live.tickets.synced]
    );

    return {
        ...live,
        tickets,
        ticketsLoading: live.tickets.isLoading,
        cashier: userName(shift.createdBy),
        closedBy: shift.closedBy ? userName(shift.closedBy) : undefined,
        duration: durationMs(shift.createdAt, shift.closedAt ?? now),
        difference: closedDifference(shift),
        canClose: shift.status === "open" && (isAdmin || shift.createdBy === userId),
        requestClose: () => dispatch(closeShiftRequested(shift._id)),
        printReport: () => printReport(shift, live.summary),
        reprint: (ticket: TicketCreate) => dispatch(printTicket(ticket))
    };
};
