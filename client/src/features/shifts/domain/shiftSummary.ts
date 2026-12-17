// No verificado por humano
import type { PaymentTotal, ShiftSession, ShiftSummary } from "@shared/sales/shiftSession.schema";
import type { Payment } from "@shared/sales/ticket.schema";
import { PAYMENT_ACCOUNTS, PAYMENT_METHODS } from "@shared/sales/ticket.schema";
import { roundMoney } from "@/shared/lib/format";

type SummarizableTicket = { total: number; payments: Payment[] };

export const EMPTY_SUMMARY: ShiftSummary = { ticketCount: 0, salesTotal: 0, payments: [] };

const paymentOrder = (payment: PaymentTotal) =>
    PAYMENT_METHODS.indexOf(payment.method) * 10 +
    (payment.account ? PAYMENT_ACCOUNTS.indexOf(payment.account) + 1 : 0);

export const summarizeTickets = (tickets: SummarizableTicket[]): ShiftSummary => {
    let salesTotal = 0;
    const payments: PaymentTotal[] = [];
    for (const ticket of tickets) {
        salesTotal = roundMoney(salesTotal + ticket.total);
        for (const { method, account, amount } of ticket.payments) {
            const existing = payments.find((payment) => payment.method === method && payment.account === account);
            if (existing) existing.amount = roundMoney(existing.amount + amount);
            else payments.push({ method, account, amount });
        }
    }
    return {
        ticketCount: tickets.length,
        salesTotal,
        payments: payments.sort((a, b) => paymentOrder(a) - paymentOrder(b))
    };
};

export const cashSales = (summary: ShiftSummary) =>
    roundMoney(summary.payments.filter((payment) => payment.method === "cash").reduce((sum, p) => sum + p.amount, 0));

export const expectedCash = (shift: Pick<ShiftSession, "openingCash">, summary: ShiftSummary) =>
    roundMoney(shift.openingCash + cashSales(summary));

export const cashDifference = (counted: number, expected: number) => roundMoney(counted - expected);

export const averageTicket = (summary: ShiftSummary) =>
    summary.ticketCount > 0 ? roundMoney(summary.salesTotal / summary.ticketCount) : 0;

export const methodTotals = (summary: ShiftSummary) => {
    const totals = new Map<PaymentTotal["method"], number>();
    for (const payment of summary.payments) {
        totals.set(payment.method, roundMoney((totals.get(payment.method) ?? 0) + payment.amount));
    }
    return PAYMENT_METHODS.filter((method) => totals.has(method)).map((method) => ({
        method,
        amount: totals.get(method)!
    }));
};

export const closedDifference = (shift: ShiftSession) =>
    shift.status === "closed" && shift.closingCash !== undefined
        ? cashDifference(shift.closingCash, expectedCash(shift, shift.summary ?? EMPTY_SUMMARY))
        : undefined;
