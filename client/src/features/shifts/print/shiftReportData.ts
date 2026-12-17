// No verificado por humano
import type { ShiftSession, ShiftSummary } from "@shared/sales/shiftSession.schema";

export type ShiftReportData = {
    session: ShiftSession;
    summary: ShiftSummary;
    cashier: string;
    closedBy?: string;
    printedAt: string;
};
