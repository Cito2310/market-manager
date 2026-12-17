// No verificado por humano
import { Request, Response } from "express";
import { CustomerCreate, CustomerUpdate } from "../../../../../shared/accounts/customer.schema.js";
import { CustomerModel } from "./customer.model.js";
import { CustomerAccountModel } from "../customerAccount/customerAccount.model.js";
import { HttpError } from "../../../middlewares/errors.js";

export const getCustomers = async (req: Request, res: Response) => {
    const customers = await CustomerModel.find();
    res.status(200).json(customers);
};

export const createCustomer = async (req: Request, res: Response) => {
    const bodyCustomer = req.body as CustomerCreate;

    const newCustomer = await CustomerModel.create(bodyCustomer);

    res.status(201).json(newCustomer);
};

export const updateCustomer = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const bodyCustomer = req.body as CustomerUpdate;

    const customer = await CustomerModel.findByIdAndUpdate(id, bodyCustomer, { new: true, runValidators: true });
    if (!customer) throw new HttpError(404, "Customer not found");

    res.status(200).json(customer);
};

export const deleteCustomer = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const hasMovements = await CustomerAccountModel.exists({ customerId: id });
    if (hasMovements) throw new HttpError(409, "Customer has movements");

    const customer = await CustomerModel.findByIdAndDelete(id);
    if (!customer) throw new HttpError(404, "Customer not found");

    res.status(204).send();
};
