import { z } from "zod";
import { nameSchema, objectIdSchema } from "../common.schema.js";

// MAIN-SCHEMA
export const brandSchema = z.object({
    _id: objectIdSchema,
    name: nameSchema
});

// INPUT-SCHEMA
export const brandCreateSchema = brandSchema.pick({ name: true });

export const brandUpdateSchema = brandCreateSchema;

// TYPES
export type Brand = z.infer<typeof brandSchema>;
export type BrandCreate = z.infer<typeof brandCreateSchema>;
export type BrandUpdate = z.infer<typeof brandUpdateSchema>;
