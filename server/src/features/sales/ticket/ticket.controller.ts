import { Request, Response } from "express";
import { Types } from "mongoose";
import { Item, TicketCreate, TicketQuery } from "../../../../../shared/sales/ticket.schema.js";
import { TicketModel } from "./ticket.model.js";
import { assertItemsRefs } from "./assertItemsRefs.js";
import { ProductModel } from "../../catalog/product/product.model.js";
import { StockMovementModel } from "../../inventory/stockMovement/stockMovement.model.js";
import { assertOpenShift } from "../shiftSession/findOpenShift.js";
import { buildTicketFilter } from "./buildTicketFilter.js";

const round = (value: number) => Math.round(value * 1000) / 1000;

const discountStock = async (items: Item[], ticketId: string, userId: Types.ObjectId) => {
    const quantities = new Map<string, number>();
    for (const { productId, quantity } of items) {
        quantities.set(productId, round((quantities.get(productId) ?? 0) + quantity));
    }

    for (const [productId, quantity] of quantities) {
        const product = await ProductModel.findById(productId);
        if (!product) continue;

        const { batches } = product.inventory;
        const byExpiration = [...batches].sort(
            (a, b) => (a.expirationDate?.getTime() ?? Infinity) - (b.expirationDate?.getTime() ?? Infinity)
        );

        let remaining = quantity;
        for (const batch of byExpiration) {
            const taken = Math.min(Math.max(batch.quantity, 0), remaining);
            batch.quantity = round(batch.quantity - taken);
            remaining = round(remaining - taken);
        }
        if (remaining > 0 && byExpiration[0]) byExpiration[0].quantity = round(byExpiration[0].quantity - remaining);
        if (remaining > 0 && !byExpiration[0]) {
            batches.push({ _id: new Types.ObjectId().toString(), quantity: -remaining, receivedAt: new Date() });
        }

        product.updatedBy = userId;
        await product.save();
    }

    await StockMovementModel.insertMany(
        [...quantities].map(([productId, quantity]) => ({
            productId,
            type: "sale",
            quantity: -quantity,
            ticketId,
            createdBy: userId
        }))
    );
};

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

    const newTicket = await TicketModel.create({ ...bodyTicket, shiftSessionId: shiftSession._id, createdBy: _id });
    await discountStock(bodyTicket.items, bodyTicket._id, _id);

    res.status(201).json(newTicket);
};
