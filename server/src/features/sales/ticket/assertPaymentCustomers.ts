// No verificado por humano
import { Payment } from "../../../../../shared/sales/ticket.schema.js";
import { CustomerModel } from "../../accounts/customer/customer.model.js";
import { HttpError } from "../../../middlewares/errors.js";

export const assertPaymentCustomers = async (payments: Payment[]) => {
    const customerIds = [...new Set(payments.flatMap(({ customerId }) => (customerId ? [customerId] : [])))];
    if (customerIds.length === 0) return;

    const found = await CustomerModel.countDocuments({ _id: { $in: customerIds }, active: true });
    if (found !== customerIds.length) throw new HttpError(400, "Customer not found");
};
