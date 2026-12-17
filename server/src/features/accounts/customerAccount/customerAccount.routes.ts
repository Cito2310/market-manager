// No verificado por humano
import { Router } from "express";
import { validate } from "../../../middlewares/validate.js";
import { validateJWT } from "../../../middlewares/validateJWT.js";
import {
    customerAccountCreateSchema,
    customerAccountQuerySchema
} from "../../../../../shared/accounts/customerAccount.schema.js";
import { createCustomerAccount, getCustomerAccounts } from "./customerAccount.controller.js";

export const customerAccountRoutes = Router();

customerAccountRoutes.get("/", validateJWT, validate({ query: customerAccountQuerySchema }), getCustomerAccounts);

customerAccountRoutes.post("/", validateJWT, validate({ body: customerAccountCreateSchema }), createCustomerAccount);
