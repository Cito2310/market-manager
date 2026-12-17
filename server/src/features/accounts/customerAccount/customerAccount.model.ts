// No verificado por humano
import { Schema, Types, model } from "mongoose";
import { CUSTOMER_ACCOUNT_TYPES, CustomerAccount } from "../../../../../shared/accounts/customerAccount.schema.js";

type CustomerAccountMongo = Omit<CustomerAccount, "_id" | "customerId" | "ticketId" | "createdBy"> & {
    customerId: Types.ObjectId;
    ticketId?: Types.ObjectId;
    createdBy: Types.ObjectId;
};

const customerAccountSchema = new Schema<CustomerAccountMongo>(
    {
        customerId: { type: Schema.Types.ObjectId, ref: "Customer", required: true },
        type: { type: String, enum: CUSTOMER_ACCOUNT_TYPES, required: true },
        amount: { type: Number, required: true },
        ticketId: { type: Schema.Types.ObjectId, ref: "Ticket" },
        createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true }
    },
    { timestamps: { createdAt: true, updatedAt: false }, versionKey: false }
);

customerAccountSchema.index({ customerId: 1, createdAt: -1 });

export const CustomerAccountModel = model<CustomerAccountMongo>("CustomerAccount", customerAccountSchema);
