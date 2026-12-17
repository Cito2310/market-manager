// No verificado por humano
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import type { AccountEntry } from "./accountEntry";

export type StatementRow = AccountEntry & { balanceAfter: number };

export type StatementFilter = "all" | CustomerAccountType;

export const buildStatement = (entries: AccountEntry[]): StatementRow[] => {
    let balance = 0;
    return entries
        .map((entry) => {
            balance += entry.amount;
            return { ...entry, balanceAfter: balance };
        })
        .reverse();
};

export const filterStatement = (rows: StatementRow[], filter: StatementFilter) =>
    filter === "all" ? rows : rows.filter((row) => row.type === filter);

export const countByType = (rows: StatementRow[]) =>
    rows.reduce<Record<StatementFilter, number>>(
        (counts, row) => ({ ...counts, all: counts.all + 1, [row.type]: counts[row.type] + 1 }),
        { all: 0, charge: 0, payment: 0, adjustment: 0 }
    );
