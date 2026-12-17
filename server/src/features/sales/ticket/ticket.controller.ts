// No verificado por humano
import { Request, Response } from "express";
import { TicketCreate, TicketQuery } from "../../../../../shared/sales/ticket.schema.js";
import { TicketModel } from "./ticket.model.js";
import { assertItemsRefs } from "./assertItemsRefs.js";
import { assertOpenShift } from "../shiftSession/findOpenShift.js";
import { buildTicketFilter } from "./buildTicketFilter.js";
import { assertPaymentCustomers } from "./assertPaymentCustomers.js";
import { chargeCustomerAccounts } from "./chargeCustomerAccounts.js";
import { discountStock } from "./discountStock.js";

export const getTickets = async (req: Request, res: Response) => {
    const tickets = await TicketModel.find(buildTicketFilter(req.query as TicketQuery)).sort({ occurredAt: -1 });
    res.status(200).json(tickets);
};

export const createTicket = async (req: Request, res: Response) => {
    const bodyTicket = req.body as TicketCreate;
    const { _id } = req.user;

    const existingTicket = await TicketModel.findById(bodyTicket._id);
    if (existingTicket) {
        res.status(200).json(existingTicket);
        return;
    }

    const shiftSession = await assertOpenShift(_id);
    await assertItemsRefs(bodyTicket.items);
    await assertPaymentCustomers(bodyTicket.payments);

    const newTicket = await TicketModel.create({ ...bodyTicket, shiftSessionId: shiftSession._id, createdBy: _id });
    await discountStock(bodyTicket.items, bodyTicket._id, _id);
    await chargeCustomerAccounts(bodyTicket.payments, bodyTicket._id, _id);

    res.status(201).json(newTicket);
};
