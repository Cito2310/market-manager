// No verificado por humano
export type StatementLine = { createdAt: number; label: string; amount: number; balanceAfter: number };

export type StatementData = {
    customerName: string;
    balance: number;
    debtSince?: number;
    lines: StatementLine[];
    omitted: number;
    printedAt: number;
};
