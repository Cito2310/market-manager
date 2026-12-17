// No verificado por humano
import { z } from "zod";
import { auditableSchema } from "../auditable.schema.js";
import { objectIdSchema } from "../common.schema.js";

// CONSTANT
export const MAX_AMOUNT = 9_999_999_999;

export const CUSTOMER_ACCOUNT_TYPES = ["charge", "payment", "adjustment"] as const;

// SCHEMA
const customerAccountTypeSchema = z.enum(CUSTOMER_ACCOUNT_TYPES);

const amountSchema = z
    .number()
    .int()
    .min(-MAX_AMOUNT)
    .max(MAX_AMOUNT)
    .refine((value) => value !== 0, { error: "Amount cannot be 0" });

// MAIN-SCHEMA
export const customerAccountSchema = z
    .object({
        _id: objectIdSchema,
        customerId: objectIdSchema,
        type: customerAccountTypeSchema,
        amount: amountSchema,
        ticketId: objectIdSchema.optional()
    })
    .extend(auditableSchema.pick({ createdAt: true, createdBy: true }).shape);

// INPUT-SCHEMA
const baseCreateSchema = customerAccountSchema.pick({ customerId: true });

export const customerAccountCreateSchema = z.discriminatedUnion("type", [
    baseCreateSchema.extend({
        type: customerAccountTypeSchema.extract(["charge"]),
        amount: amountSchema.positive()
    }),
    baseCreateSchema.extend({
        type: customerAccountTypeSchema.extract(["payment"]),
        amount: amountSchema.negative()
    }),
    baseCreateSchema.extend({
        type: customerAccountTypeSchema.extract(["adjustment"]),
        amount: amountSchema
    })
]);

export const customerAccountQuerySchema = customerAccountSchema.pick({ customerId: true }).partial();

// TYPES
export type CustomerAccountType = z.infer<typeof customerAccountTypeSchema>;
export type CustomerAccount = z.infer<typeof customerAccountSchema>;
export type CustomerAccountCreate = z.infer<typeof customerAccountCreateSchema>;
export type CustomerAccountQuery = z.infer<typeof customerAccountQuerySchema>;
