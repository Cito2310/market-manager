// No verificado por humano
import { z } from "zod";
import { auditableSchema } from "../auditable.schema.js";
import { objectIdSchema } from "../common.schema.js";

// CONSTANT
export const PAYMENT_METHODS = ["cash", "transfer", "debit", "credit", "qr", "customerAccount"] as const;
export const PAYMENT_ACCOUNTS = ["juan", "ale", "raul"] as const;

export const METHOD_ACCOUNTS: Record<PaymentMethod, readonly PaymentAccount[]> = {
    cash: [],
    transfer: ["juan", "ale", "raul"],
    debit: ["raul", "ale"],
    credit: ["raul", "ale"],
    qr: ["ale", "raul"],
    customerAccount: []
};

// SCHEMA
const paymentMethodSchema = z.enum(PAYMENT_METHODS);
const paymentAccountSchema = z.enum(PAYMENT_ACCOUNTS);

const isPaymentOption = ({ method, account }: { method: PaymentMethod; account?: PaymentAccount }) =>
    account === undefined ? METHOD_ACCOUNTS[method].length === 0 : METHOD_ACCOUNTS[method].includes(account);

export const itemSchema = z.object({
    productId: objectIdSchema,
    quantity: z.number().positive(),
    unitPrice: z.number().int().nonnegative()
});

export const paymentSchema = z
    .object({
        method: paymentMethodSchema,
        account: paymentAccountSchema.optional(),
        customerId: objectIdSchema.optional(),
        amount: z.number().int().positive()
    })
    .refine(isPaymentOption, { error: "Invalid payment method", path: ["account"] })
    .refine(({ method, customerId }) => (method === "customerAccount") === (customerId !== undefined), {
        error: "Customer is required only for customer account",
        path: ["customerId"]
    });

// MAIN-SCHEMA
export const ticketSchema = z
    .object({
        _id: objectIdSchema,
        items: z.array(itemSchema).min(1),
        payments: z.array(paymentSchema).min(1),
        total: z.number().int().nonnegative(),
        occurredAt: z.coerce.date(),
        shiftSessionId: objectIdSchema
    })
    .extend(auditableSchema.pick({ createdAt: true, createdBy: true }).shape);

// INPUT-SCHEMA
export const ticketCreateSchema = ticketSchema.omit({ createdAt: true, createdBy: true, shiftSessionId: true });

export const ticketQuerySchema = z
    .object({
        from: z.coerce.date().optional(),
        to: z.coerce.date().optional()
    })
    .refine(({ from, to }) => !from || !to || from <= to, { error: "Invalid date range", path: ["to"] });

// TYPES
export type PaymentMethod = z.infer<typeof paymentMethodSchema>;
export type PaymentAccount = z.infer<typeof paymentAccountSchema>;
export type Item = z.infer<typeof itemSchema>;
export type Payment = z.infer<typeof paymentSchema>;
export type Ticket = z.infer<typeof ticketSchema>;
export type TicketCreate = z.infer<typeof ticketCreateSchema>;
export type TicketQuery = z.infer<typeof ticketQuerySchema>;
