// No verificado por humano
import { Schema, model } from "mongoose";
import { Customer } from "../../../../../shared/accounts/customer.schema.js";

type CustomerMongo = Omit<Customer, "_id">;

const customerSchema = new Schema<CustomerMongo>(
    {
        name: { type: String, required: true, trim: true, lowercase: true, unique: true },
        active: { type: Boolean, required: true, default: true }
    },
    { versionKey: false }
);

export const CustomerModel = model<CustomerMongo>("Customer", customerSchema);
