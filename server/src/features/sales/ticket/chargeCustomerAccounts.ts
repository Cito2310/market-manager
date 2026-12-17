// No verificado por humano
import { Types } from "mongoose";
import { Payment } from "../../../../../shared/sales/ticket.schema.js";
import { CustomerAccountModel } from "../../accounts/customerAccount/customerAccount.model.js";

export const chargeCustomerAccounts = async (payments: Payment[], ticketId: string, userId: Types.ObjectId) => {
    const charges = payments.flatMap(({ customerId, amount }) =>
        customerId && Math.round(amount) > 0
            ? [{ customerId, type: "charge", amount: Math.round(amount), ticketId, createdBy: userId }]
            : []
    );
    if (charges.length === 0) return;

    await CustomerAccountModel.insertMany(charges);
};
