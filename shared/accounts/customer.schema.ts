// No verificado por humano
import { z } from "zod";
import { nameSchema, objectIdSchema } from "../common.schema.js";

// MAIN-SCHEMA
export const customerSchema = z.object({
    _id: objectIdSchema,
    name: nameSchema,
    active: z.boolean()
});

// INPUT-SCHEMA
export const customerCreateSchema = customerSchema.pick({ name: true });

export const customerUpdateSchema = customerSchema.pick({ name: true, active: true });

// TYPES
export type Customer = z.infer<typeof customerSchema>;
export type CustomerCreate = z.infer<typeof customerCreateSchema>;
export type CustomerUpdate = z.infer<typeof customerUpdateSchema>;
