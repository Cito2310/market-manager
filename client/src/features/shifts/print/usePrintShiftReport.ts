// No verificado por humano
import { useCallback } from "react";
import type { ShiftSession, ShiftSummary } from "@shared/sales/shiftSession.schema";
import { printShiftReport } from "@/features/pos/tickets/printSlice";
import { useUserNames } from "@/features/inventory/hooks/useUserNames";
import { useAppDispatch } from "@/shared/store/hooks";
import { EMPTY_SUMMARY } from "../domain/shiftSummary";

export const usePrintShiftReport = () => {
    const dispatch = useAppDispatch();
    const userName = useUserNames();

    return useCallback(
        (session: ShiftSession, summary: ShiftSummary = session.summary ?? EMPTY_SUMMARY) =>
            dispatch(
                printShiftReport({
                    session,
                    summary,
                    cashier: userName(session.createdBy),
                    closedBy: session.closedBy ? userName(session.closedBy) : undefined,
                    printedAt: new Date().toISOString()
                })
            ),
        [dispatch, userName]
    );
};
