// No verificado por humano
import type { Payment } from "@shared/sales/ticket.schema";
import { roundMoney } from "@/shared/lib/format";

export const sumPayments = (payments: Payment[]): number =>
    roundMoney(payments.reduce((sum, payment) => sum + payment.amount, 0));

export const settlePayments = (payments: Payment[], total: number): { payments: Payment[]; change: number } => {
    const change = Math.max(0, roundMoney(sumPayments(payments) - total));
    let pending = change;
    const settled = [...payments].reverse().map((payment) => {
        if (pending <= 0 || payment.method !== "cash") return payment;
        const reduced = Math.min(payment.amount, pending);
        pending = roundMoney(pending - reduced);
        return { ...payment, amount: roundMoney(payment.amount - reduced) };
    });
    return { payments: settled.reverse().filter((payment) => payment.amount > 0), change };
};

export const quickCashAmounts = (remaining: number): number[] => {
    const steps = [100, 500, 1000, 2000, 5000, 10000, 20000];
    const rounded = steps.map((step) => Math.ceil(remaining / step) * step).filter((value) => value > remaining);
    return [...new Set(rounded)].sort((a, b) => a - b).slice(0, 4);
};
