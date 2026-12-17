import { TicketQuery } from "../../../../../shared/sales/ticket.schema.js";

export const buildTicketFilter = ({ from, to }: TicketQuery) => {
    if (!from && !to) return {};

    return {
        occurredAt: {
            ...(from && { $gte: from }),
            ...(to && { $lte: to })
        }
    };
};
