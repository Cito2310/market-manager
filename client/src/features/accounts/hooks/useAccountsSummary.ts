// No verificado por humano
import { useMemo } from "react";
import type { CustomerRow } from "../domain/customerRows";
import type { AccountEntry } from "../domain/accountEntry";
import { isOverdue } from "../domain/standing";

const isToday = (time: number) => new Date(time).toDateString() === new Date().toDateString();

export const useAccountsSummary = (rows: CustomerRow[], entries: AccountEntry[]) =>
    useMemo(() => {
        const active = rows.filter((row) => row.customer.active);
        const debtors = rows.filter((row) => row.standing.balance > 0);
        const overdue = active.filter((row) => isOverdue(row.standing));
        const creditors = rows.filter((row) => row.standing.balance < 0);
        const today = entries.filter((entry) => isToday(entry.createdAt));
        return {
            activeCount: active.length,
            receivable: debtors.reduce((sum, row) => sum + row.standing.balance, 0),
            debtorCount: debtors.length,
            overdueCount: overdue.length,
            overdueAmount: overdue.reduce((sum, row) => sum + row.standing.balance, 0),
            creditAmount: -creditors.reduce((sum, row) => sum + row.standing.balance, 0),
            creditorCount: creditors.length,
            collectedToday: -today
                .filter((entry) => entry.type === "payment")
                .reduce((sum, entry) => sum + entry.amount, 0),
            chargedToday: today.filter((entry) => entry.amount > 0).reduce((sum, entry) => sum + entry.amount, 0)
        };
    }, [rows, entries]);
