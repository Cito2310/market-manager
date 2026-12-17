// No verificado por humano
import { z } from "zod";
import { auditableSchema } from "../auditable.schema.js";
import { objectIdSchema } from "../common.schema.js";
import { expirationDateSchema } from "../catalog/product.schema.js";

// CONSTANT
export const STOCK_MOVEMENT_TYPES = ["purchase", "sale", "shrinkage", "adjustment", "return"] as const;

// SCHEMA
const stockMovementTypeSchema = z.enum(STOCK_MOVEMENT_TYPES);

const nonZeroQuantitySchema = z.number().refine((value) => value !== 0, { error: "Quantity cannot be 0" });

// MAIN-SCHEMA
export const stockMovementSchema = z
    .object({
        _id: objectIdSchema,
        productId: objectIdSchema,
        type: stockMovementTypeSchema,
        quantity: nonZeroQuantitySchema,
        ticketId: objectIdSchema.optional()
    })
    .extend(auditableSchema.pick({ createdAt: true, createdBy: true }).shape);

// INPUT-SCHEMA
const baseCreateSchema = stockMovementSchema.pick({ productId: true });

export const stockMovementCreateSchema = z.discriminatedUnion("type", [
    baseCreateSchema.extend({
        type: stockMovementTypeSchema.extract(["purchase"]),
        quantity: z.number().positive(),
        expirationDate: expirationDateSchema.optional()
    }),
    baseCreateSchema.extend({
        type: stockMovementTypeSchema.extract(["shrinkage"]),
        quantity: z.number().negative()
    }),
    baseCreateSchema.extend({
        type: stockMovementTypeSchema.extract(["adjustment"]),
        quantity: nonZeroQuantitySchema
    }),
    baseCreateSchema.extend({
        type: stockMovementTypeSchema.extract(["return"]),
        quantity: z.number().positive()
    })
]);

export const stockMovementQuerySchema = z
    .object({
        from: z.coerce.date().optional(),
        to: z.coerce.date().optional()
    })
    .refine(({ from, to }) => !from || !to || from <= to, { error: "Invalid date range", path: ["to"] });

// TYPES
export type StockMovementType = z.infer<typeof stockMovementTypeSchema>;
export type StockMovement = z.infer<typeof stockMovementSchema>;
export type StockMovementCreate = z.infer<typeof stockMovementCreateSchema>;
export type StockMovementQuery = z.infer<typeof stockMovementQuerySchema>;
