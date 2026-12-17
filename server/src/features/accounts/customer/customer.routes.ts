// No verificado por humano
import { Router } from "express";
import { validate } from "../../../middlewares/validate.js";
import { validateJWT } from "../../../middlewares/validateJWT.js";
import { customerCreateSchema, customerUpdateSchema } from "../../../../../shared/accounts/customer.schema.js";
import { idParamsSchema } from "../../../../../shared/common.schema.js";
import { createCustomer, deleteCustomer, getCustomers, updateCustomer } from "./customer.controller.js";

export const customerRoutes = Router();

customerRoutes.get("/", validateJWT, getCustomers);

customerRoutes.post("/", validateJWT, validate({ body: customerCreateSchema }), createCustomer);

customerRoutes.put(
    "/:id",
    validateJWT,
    validate({ params: idParamsSchema, body: customerUpdateSchema }),
    updateCustomer
);

customerRoutes.delete("/:id", validateJWT, validate({ params: idParamsSchema }), deleteCustomer);
