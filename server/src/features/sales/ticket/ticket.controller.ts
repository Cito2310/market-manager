import { Request, Response } from "express";
import { TicketCreate } from "../../../../../shared/sales/ticket.schema.js";
import { TicketModel } from "./ticket.model.js";
import { assertItemsRefs } from "./assertItemsRefs.js";

export const getTickets = async (req: Request, res: Response) => {
    const tickets = await TicketModel.find().sort({ occurredAt: -1 });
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

    await assertItemsRefs(bodyTicket.items);

    const newTicket = await TicketModel.create({ ...bodyTicket, createdBy: _id });

    res.status(201).json(newTicket);
};
