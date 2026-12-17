import { Router } from "express";
import { validate } from "../../../middlewares/validate.js";
import { validateJWT } from "../../../middlewares/validateJWT.js";
import { ticketCreateSchema, ticketQuerySchema } from "../../../../../shared/sales/ticket.schema.js";
import { createTicket, getTickets } from "./ticket.controller.js";

export const ticketRoutes = Router();

ticketRoutes.get("/", validateJWT, validate({ query: ticketQuerySchema }), getTickets);

ticketRoutes.post("/", validateJWT, validate({ body: ticketCreateSchema }), createTicket);
