// No verificado por humano
import { useMemo } from "react";
import type { ShiftSession, ShiftSummary } from "@shared/sales/shiftSession.schema";
import { closedDifference } from "../domain/shiftSummary";
import { roundMoney } from "@/shared/lib/format";

export const useShiftsOverview = (shifts: ShiftSession[], summaryOf: (id: string) => ShiftSummary) =>
    useMemo(() => {
        let sales = 0;
        let tickets = 0;
        let net = 0;
        let shortages = 0;
        for (const shift of shifts) {
            const summary = summaryOf(shift._id);
            sales = roundMoney(sales + summary.salesTotal);
            tickets += summary.ticketCount;
            const difference = closedDifference(shift);
            if (difference === undefined) continue;
            net = roundMoney(net + difference);
            if (difference < 0) shortages++;
        }
        return {
            count: shifts.length,
            open: shifts.filter((shift) => shift.status === "open").length,
            sales,
            tickets,
            net,
            shortages
        };
    }, [shifts, summaryOf]);
