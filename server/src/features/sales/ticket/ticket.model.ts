// No verificado por humano
import { Schema, Types, model } from "mongoose";
import { PAYMENT_ACCOUNTS, PAYMENT_METHODS, Ticket } from "../../../../../shared/sales/ticket.schema.js";

type TicketMongo = Omit<Ticket, "_id" | "createdBy"> & { createdBy: Types.ObjectId };

const itemSchema = new Schema(
    {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        quantity: { type: Number, required: true },
        unitPrice: { type: Number, required: true }
    },
    { _id: false }
);

const paymentSchema = new Schema(
    {
        method: { type: String, enum: PAYMENT_METHODS, required: true },
        account: { type: String, enum: PAYMENT_ACCOUNTS },
        amount: { type: Number, required: true }
    },
    { _id: false }
);

const ticketSchema = new Schema<TicketMongo>(
    {
        items: { type: [itemSchema], required: true },
        payments: { type: [paymentSchema], required: true },
        total: { type: Number, required: true },
        occurredAt: { type: Date, required: true },
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
    },
    { timestamps: { createdAt: true, updatedAt: false }, versionKey: false }
);

export const TicketModel = model<TicketMongo>("Ticket", ticketSchema);
