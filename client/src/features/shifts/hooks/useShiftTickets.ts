// No verificado por humano
import { useMemo } from "react";
import type { ShiftSession } from "@shared/sales/shiftSession.schema";
import { useGetTicketsQuery } from "@/features/pos/tickets/ticketsApi";
import { selectUserId } from "@/features/auth/authSlice";
import { useAppSelector } from "@/shared/store/hooks";
import { shiftRange } from "../domain/shiftRange";

export const useShiftTickets = (shift?: ShiftSession) => {
    const userId = useAppSelector(selectUserId);
    const query = useGetTicketsQuery(shift ? shiftRange(shift) : {}, { skip: !shift, pollingInterval: 60_000 });
    const queue = useAppSelector((state) => state.ticketQueue.queue);
    const includesQueue = shift?.status === "open" && shift.createdBy === userId;

    const synced = useMemo(
        () => (shift ? (query.data ?? []).filter((ticket) => ticket.shiftSessionId === shift._id) : []),
        [query.data, shift]
    );

    const queued = useMemo(
        () => (includesQueue ? queue.filter((item) => item.status === "pending").map((item) => item.ticket) : []),
        [includesQueue, queue]
    );

    return { synced, queued, isLoading: query.isLoading, isError: query.isError };
};
