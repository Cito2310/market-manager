import { z } from "zod";
import { nameSchema, objectIdSchema } from "../common.schema.js";

// MAIN-SCHEMA
export const categorySchema = z.object({
    _id: objectIdSchema,
    name: nameSchema,
    parentId: objectIdSchema.nullable()
});

// INPUT-SCHEMA
export const categoryCreateSchema = categorySchema.pick({ name: true }).extend({
    parentId: categorySchema.shape.parentId.default(null)
});

export const categoryUpdateSchema = categorySchema.pick({ name: true, parentId: true });

// TYPES
export type Category = z.infer<typeof categorySchema>;
export type CategoryCreate = z.infer<typeof categoryCreateSchema>;
export type CategoryUpdate = z.infer<typeof categoryUpdateSchema>;
