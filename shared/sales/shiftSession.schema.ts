// No verificado por humano
import { z } from "zod";
import { auditableSchema } from "../auditable.schema.js";
import { objectIdSchema } from "../common.schema.js";
import { PAYMENT_ACCOUNTS, PAYMENT_METHODS } from "./ticket.schema.js";

// CONSTANT
export const SHIFT_SESSION_STATUSES = ["open", "closed"] as const;

// SCHEMA
const shiftSessionStatusSchema = z.enum(SHIFT_SESSION_STATUSES);

const cashSchema = z.number().int().nonnegative();

const notesSchema = z.string().trim().max(500);

export const paymentTotalSchema = z.object({
    method: z.enum(PAYMENT_METHODS),
    account: z.enum(PAYMENT_ACCOUNTS).optional(),
    amount: z.number().int()
});

export const shiftSummarySchema = z.object({
    ticketCount: z.number().int().nonnegative(),
    salesTotal: z.number().int().nonnegative(),
    payments: z.array(paymentTotalSchema)
});

// MAIN-SCHEMA
export const shiftSessionSchema = z
    .object({
        _id: objectIdSchema,
        status: shiftSessionStatusSchema,
        openingCash: cashSchema,
        openingNotes: notesSchema.optional(),
        closingCash: cashSchema.optional(),
        closingNotes: notesSchema.optional(),
        summary: shiftSummarySchema.optional(),
        closedAt: z.coerce.date().optional(),
        closedBy: objectIdSchema.optional()
    })
    .extend(auditableSchema.pick({ createdAt: true, createdBy: true }).shape);

// INPUT-SCHEMA
export const shiftSessionOpenSchema = shiftSessionSchema.pick({ openingCash: true, openingNotes: true });

export const shiftSessionCloseSchema = z.object({
    closingCash: cashSchema,
    closingNotes: notesSchema.optional()
});

// TYPES
export type ShiftSessionStatus = z.infer<typeof shiftSessionStatusSchema>;
export type PaymentTotal = z.infer<typeof paymentTotalSchema>;
export type ShiftSummary = z.infer<typeof shiftSummarySchema>;
export type ShiftSession = z.infer<typeof shiftSessionSchema>;
export type ShiftSessionOpen = z.infer<typeof shiftSessionOpenSchema>;
export type ShiftSessionClose = z.infer<typeof shiftSessionCloseSchema>;
