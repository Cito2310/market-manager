// No verificado por humano
import { z } from "zod";
import { auditableSchema } from "../auditable.schema.js";
import { nameSchema, objectIdSchema } from "../common.schema.js";

// CONSTANT
export const APPLIES_TO_TYPES = ["all_from", "from_nth", "every_nth", "bundle", "ticket"] as const;
export const DISCOUNT_TYPES = ["percentage", "amount_off", "fixed_price"] as const;

const QUANTITY_APPLIES_TO = ["all_from", "from_nth", "every_nth"] as const;
const TICKET_DISCOUNT_TYPES = ["percentage", "amount_off"] as const;

// SCHEMA
export const appliesToSchema = z.enum(APPLIES_TO_TYPES);

const discountTypeSchema = z.enum(DISCOUNT_TYPES);

const valueSchema = z.number().positive();

export const promotionItemSchema = z.object({
    productId: objectIdSchema,
    quantity: z.number().int().positive()
});

export const bundleConditionSchema = z
    .object({
        products: z
            .array(promotionItemSchema)
            .min(1)
            .refine((items) => new Set(items.map((item) => item.productId)).size === items.length, {
                error: "Products must be unique inside the bundle"
            }),
        value: valueSchema
    })
    .refine(({ products }) => products.reduce((total, item) => total + item.quantity, 0) >= 2, {
        error: "Bundle must contain at least 2 units",
        path: ["products"]
    });

const bundleShape = {
    appliesTo: z.literal("bundle"),
    bundleCondition: bundleConditionSchema
};

const quantityShape = {
    appliesTo: z.enum(QUANTITY_APPLIES_TO),
    discountType: discountTypeSchema,
    value: valueSchema,
    condition: promotionItemSchema
};

const ticketShape = {
    appliesTo: z.literal("ticket"),
    discountType: z.enum(TICKET_DISCOUNT_TYPES),
    value: valueSchema
};

type PromotionRules = {
    appliesTo: (typeof APPLIES_TO_TYPES)[number];
    discountType?: (typeof DISCOUNT_TYPES)[number];
    value?: number;
    condition?: { quantity: number };
};

const checkPromotionRules = (promotion: PromotionRules, ctx: z.RefinementCtx) => {
    if (promotion.discountType === "percentage" && promotion.value !== undefined && promotion.value > 100) {
        ctx.addIssue({ code: "custom", message: "Percentage cannot be greater than 100", path: ["value"] });
    }
    if (promotion.condition && promotion.appliesTo !== "all_from" && promotion.condition.quantity < 2) {
        ctx.addIssue({
            code: "custom",
            message: "Condition quantity must be at least 2",
            path: ["condition", "quantity"]
        });
    }
};

const buildPromotionSchema = <T extends z.ZodRawShape>(baseShape: T) =>
    z.discriminatedUnion("appliesTo", [
        z.object({ ...baseShape, ...bundleShape }),
        z.object({ ...baseShape, ...quantityShape }),
        z.object({ ...baseShape, ...ticketShape })
    ]);

// MAIN-SCHEMA
export const promotionSchema = buildPromotionSchema({
    _id: objectIdSchema,
    name: nameSchema,
    active: z.boolean(),
    ...auditableSchema.shape
}).superRefine(checkPromotionRules);

// INPUT-SCHEMA
export const promotionInputSchema = buildPromotionSchema({
    name: nameSchema,
    active: z.boolean().optional()
}).superRefine(checkPromotionRules);

export const promotionUpdateSchema = buildPromotionSchema({
    name: nameSchema,
    active: z.boolean(),
    __v: z.number().int().nonnegative()
}).superRefine(checkPromotionRules);

// TYPES
export type AppliesToType = z.infer<typeof appliesToSchema>;
export type DiscountType = z.infer<typeof discountTypeSchema>;
export type PromotionItem = z.infer<typeof promotionItemSchema>;
export type BundleCondition = z.infer<typeof bundleConditionSchema>;
export type Promotion = z.infer<typeof promotionSchema>;
export type BundlePromotion = Extract<Promotion, { appliesTo: "bundle" }>;
export type QuantityPromotion = Extract<Promotion, { appliesTo: (typeof QUANTITY_APPLIES_TO)[number] }>;
export type TicketPromotion = Extract<Promotion, { appliesTo: "ticket" }>;
export type PromotionApi = Promotion & { __v: number };
export type PromotionInput = z.input<typeof promotionInputSchema>;
export type PromotionUpdate = z.input<typeof promotionUpdateSchema>;
