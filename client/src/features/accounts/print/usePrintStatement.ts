// No verificado por humano
import { useCallback } from "react";
import type { Customer } from "@shared/accounts/customer.schema";
import type { Standing } from "../domain/standing";
import type { StatementRow } from "../domain/statement";
import { entryMeta, ticketCode } from "../domain/entryTypes";
import { printStatement } from "@/features/pos/tickets/printSlice";
import { useAppDispatch } from "@/shared/store/hooks";
import { titleCase } from "@/shared/lib/format";

const MAX_LINES = 40;

const labelOf = (row: StatementRow) =>
    row.ticketId ? `${entryMeta(row).label} ${ticketCode(row.ticketId)}` : entryMeta(row).label;

export const usePrintStatement = () => {
    const dispatch = useAppDispatch();

    return useCallback(
        (customer: Customer, standing: Standing, rows: StatementRow[]) =>
            dispatch(
                printStatement({
                    customerName: titleCase(customer.name),
                    balance: standing.balance,
                    debtSince: standing.debtSince,
                    lines: rows
                        .slice(0, MAX_LINES)
                        .reverse()
                        .map((row) => ({
                            createdAt: row.createdAt,
                            label: labelOf(row),
                            amount: row.amount,
                            balanceAfter: row.balanceAfter
                        })),
                    omitted: Math.max(0, rows.length - MAX_LINES),
                    printedAt: Date.now()
                })
            ),
        [dispatch]
    );
};
