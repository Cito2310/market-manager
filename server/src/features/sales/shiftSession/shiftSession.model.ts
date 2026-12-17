import { Schema, Types, model } from "mongoose";
import { PAYMENT_ACCOUNTS, PAYMENT_METHODS } from "../../../../../shared/sales/ticket.schema.js";
import { SHIFT_SESSION_STATUSES, ShiftSession } from "../../../../../shared/sales/shiftSession.schema.js";

export type ShiftSessionMongo = Omit<ShiftSession, "_id" | "createdBy" | "closedBy"> & {
    createdBy: Types.ObjectId;
    closedBy?: Types.ObjectId;
};

const paymentTotalSchema = new Schema(
    {
        method: { type: String, enum: PAYMENT_METHODS, required: true },
        account: { type: String, enum: PAYMENT_ACCOUNTS },
        amount: { type: Number, required: true }
    },
    { _id: false }
);

const summarySchema = new Schema(
    {
        ticketCount: { type: Number, required: true },
        salesTotal: { type: Number, required: true },
        payments: { type: [paymentTotalSchema], required: true }
    },
    { _id: false }
);

const shiftSessionSchema = new Schema<ShiftSessionMongo>(
    {
        status: { type: String, enum: SHIFT_SESSION_STATUSES, required: true, default: "open" },
        openingCash: { type: Number, required: true },
        openingNotes: { type: String, trim: true },
        closingCash: { type: Number },
        closingNotes: { type: String, trim: true },
        summary: { type: summarySchema },
        closedAt: { type: Date },
        closedBy: { type: Schema.Types.ObjectId, ref: "User" },
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
    },
    { timestamps: { createdAt: true, updatedAt: false }, versionKey: false }
);

shiftSessionSchema.index({ createdAt: -1 });
shiftSessionSchema.index({ createdBy: 1 }, { unique: true, partialFilterExpression: { status: "open" } });

export const ShiftSessionModel = model<ShiftSessionMongo>("ShiftSession", shiftSessionSchema);
