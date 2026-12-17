// No verificado por humano
import type { TicketCreate } from "@shared/sales/ticket.schema";
import { roundMoney } from "@/shared/lib/format";

export const wholeTicket = (ticket: TicketCreate): TicketCreate => ({
    ...ticket,
    items: ticket.items.map((item) => ({ ...item, unitPrice: roundMoney(item.unitPrice) })),
    payments: ticket.payments
        .map((payment) => ({ ...payment, amount: roundMoney(payment.amount) }))
        .filter((payment) => payment.amount > 0),
    total: roundMoney(ticket.total)
});
