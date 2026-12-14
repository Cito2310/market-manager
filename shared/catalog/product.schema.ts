import { z } from "zod";
import { auditableSchema } from "../auditable.schema.js";
import { nameSchema, objectIdSchema } from "../common.schema.js";

// CONSTANT
export const SIZE_UNITS = ["unit", "kg", "g", "l", "ml", "m", "oz"] as const;

// SCHEMA
const sizeUnitSchema = z.enum(SIZE_UNITS);

const barcodeSchema = z
    .string()
    .trim()
    .regex(/^\d{4,14}$/, { error: "Invalid barcode" });

const priceSchema = z.number().nonnegative();

export const batchSchema = z.object({
    _id: objectIdSchema,
    quantity: z.number(),
    expirationDate: z.coerce.date().optional(),
    receivedAt: z.coerce.date()
});

export const alertsSchema = z
    .object({
        enabled: z.boolean(),
        warning: z.number().nonnegative(),
        low: z.number().nonnegative(),
        critical: z.number().nonnegative()
    })
    .refine((alerts) => alerts.warning >= alerts.low && alerts.low >= alerts.critical, {
        error: "Alerts must follow warning >= low >= critical"
    });

export const detailsSchema = z.object({
    name: nameSchema,
    brandId: objectIdSchema,
    categoryId: objectIdSchema,
    barcodes: z.array(barcodeSchema).refine((codes) => new Set(codes).size === codes.length, {
        error: "Barcodes must be unique"
    }),
    size: z.number().positive(),
    sizeUnit: sizeUnitSchema
});

export const sellSchema = z.object({
    cost: priceSchema,
    salePrice: priceSchema,
    weighable: z.boolean()
});

export const inventorySchema = z.object({
    batches: z.array(batchSchema),
    alerts: alertsSchema
});

// MAIN-SCHEMA
export const productSchema = z
    .object({
        _id: objectIdSchema,
        details: detailsSchema,
        sell: sellSchema,
        inventory: inventorySchema,
        active: z.boolean()
    })
    .extend(auditableSchema.shape);

// INPUT-SCHEMA
const batchCreateSchema = batchSchema.partial({ _id: true }).extend({
    receivedAt: batchSchema.shape.receivedAt.default(() => new Date())
});

const inventoryCreateSchema = inventorySchema
    .extend({
        batches: z.array(batchCreateSchema).default([])
    })
    .default({
        batches: [],
        alerts: { enabled: false, warning: 0, low: 0, critical: 0 }
    });

export const productCreateSchema = z.object({
    details: detailsSchema.extend({ barcodes: detailsSchema.shape.barcodes.default([]) }),
    sell: sellSchema.extend({ weighable: sellSchema.shape.weighable.default(false) }),
    inventory: inventoryCreateSchema,
    active: z.boolean().default(true)
});

export const productUpdateSchema = productSchema.pick({ details: true, sell: true, active: true }).extend({
    inventory: inventorySchema.pick({ alerts: true }),
    __v: z.number().int().nonnegative()
});

// TYPES
export type SizeUnit = z.infer<typeof sizeUnitSchema>;
export type Batch = z.infer<typeof batchSchema>;
export type Alerts = z.infer<typeof alertsSchema>;
export type Details = z.infer<typeof detailsSchema>;
export type Sell = z.infer<typeof sellSchema>;
export type Inventory = z.infer<typeof inventorySchema>;
export type Product = z.infer<typeof productSchema>;
export type ProductApi = Product & { __v: number };
export type ProductCreate = z.infer<typeof productCreateSchema>;
export type ProductUpdate = z.infer<typeof productUpdateSchema>;
