// No verificado por humano
import type { AccountEntry } from "./accountEntry";

export type Standing = {
    balance: number;
    pending: number;
    charged: number;
    paid: number;
    entryCount: number;
    lastEntryAt?: number;
    lastPaymentAt?: number;
    debtSince?: number;
};

export const EMPTY_STANDING: Standing = { balance: 0, pending: 0, charged: 0, paid: 0, entryCount: 0 };

export const computeStanding = (entries: AccountEntry[]): Standing => {
    const standing: Standing = { ...EMPTY_STANDING };
    for (const entry of entries) {
        const before = standing.balance;
        standing.balance += entry.amount;
        standing.entryCount += 1;
        standing.lastEntryAt = entry.createdAt;
        if (entry.pending) standing.pending += entry.amount;
        if (entry.amount > 0) standing.charged += entry.amount;
        else standing.paid -= entry.amount;
        if (entry.type === "payment") standing.lastPaymentAt = entry.createdAt;
        if (before <= 0 && standing.balance > 0) standing.debtSince = entry.createdAt;
        if (standing.balance <= 0) standing.debtSince = undefined;
    }
    return standing;
};

export type BalanceStatus = "debt" | "credit" | "clear";

export const balanceStatus = (balance: number): BalanceStatus =>
    balance > 0 ? "debt" : balance < 0 ? "credit" : "clear";

export const BALANCE_META: Record<BalanceStatus, { label: string; text: string; tone: "danger" | "ok" | "neutral" }> = {
    debt: { label: "Debe", text: "text-danger", tone: "danger" },
    credit: { label: "A favor", text: "text-ok", tone: "ok" },
    clear: { label: "Al día", text: "text-muted", tone: "neutral" }
};

const DAY_MS = 86_400_000;

export const daysSince = (time: number, now = Date.now()) => Math.max(0, Math.floor((now - time) / DAY_MS));

export const describeAge = (time?: number) => {
    if (time === undefined) return "—";
    const days = daysSince(time);
    if (days === 0) return "hoy";
    if (days === 1) return "ayer";
    return `hace ${days} días`;
};

export const OVERDUE_DAYS = 30;

export const isOverdue = (standing: Standing) =>
    standing.debtSince !== undefined && daysSince(standing.debtSince) >= OVERDUE_DAYS;
