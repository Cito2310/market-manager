// No verificado por humano
import type { CustomerAccount, CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import type { TicketCreate } from "@shared/sales/ticket.schema";

export type AccountEntry = {
    _id: string;
    customerId: string;
    type: CustomerAccountType;
    amount: number;
    ticketId?: string;
    createdAt: number;
    createdBy?: string;
    pending: boolean;
};

export const fromApi = (entry: CustomerAccount): AccountEntry => ({
    _id: entry._id,
    customerId: entry.customerId,
    type: entry.type,
    amount: entry.amount,
    ticketId: entry.ticketId,
    createdAt: new Date(entry.createdAt).getTime(),
    createdBy: entry.createdBy,
    pending: false
});

export const fromPendingTicket = (ticket: TicketCreate, createdBy: string): AccountEntry[] =>
    ticket.payments.flatMap(({ customerId, amount }, index) =>
        customerId && Math.round(amount) > 0
            ? [
                  {
                      _id: `pending-${ticket._id}-${index}`,
                      customerId,
                      type: "charge" as const,
                      amount: Math.round(amount),
                      ticketId: ticket._id,
                      createdAt: new Date(ticket.occurredAt).getTime(),
                      createdBy,
                      pending: true
                  }
              ]
            : []
    );

export const byOldest = (a: AccountEntry, b: AccountEntry) => a.createdAt - b.createdAt;
