// No verificado por humano
import { Types } from "mongoose";
import { PaymentTotal, ShiftSummary } from "../../../../../shared/sales/shiftSession.schema.js";
import { TicketModel } from "../ticket/ticket.model.js";

const roundMoney = (value: number) => Math.round(value) || 0;

export const summarizeShift = async (shiftSessionId: Types.ObjectId): Promise<ShiftSummary> => {
    const tickets = await TicketModel.find({ shiftSessionId }).lean();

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

    return { ticketCount: tickets.length, salesTotal, payments };
};
