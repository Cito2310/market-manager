// No verificado por humano
import { Request, Response } from "express";
import { CustomerAccountCreate, CustomerAccountQuery } from "../../../../../shared/accounts/customerAccount.schema.js";
import { CustomerAccountModel } from "./customerAccount.model.js";
import { CustomerModel } from "../customer/customer.model.js";
import { HttpError } from "../../../middlewares/errors.js";

export const getCustomerAccounts = async (req: Request, res: Response) => {
    const { customerId } = req.query as CustomerAccountQuery;

    const customerAccounts = await CustomerAccountModel.find(customerId ? { customerId } : {}).sort({ createdAt: -1 });
    res.status(200).json(customerAccounts);
};

export const createCustomerAccount = async (req: Request, res: Response) => {
    const bodyCustomerAccount = req.body as CustomerAccountCreate;
    const { _id } = req.user;

    const customer = await CustomerModel.findById(bodyCustomerAccount.customerId);
    if (!customer) throw new HttpError(400, "Customer not found");
    if (!customer.active) throw new HttpError(409, "Customer is inactive");

    const newCustomerAccount = await CustomerAccountModel.create({ ...bodyCustomerAccount, createdBy: _id });

    res.status(201).json(newCustomerAccount);
};
