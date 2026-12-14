// No verificado por humano
import { Router } from "express";
import { validate } from "../../../middlewares/validate.js";
import { validateJWT } from "../../../middlewares/validateJWT.js";
import { promotionInputSchema, promotionUpdateSchema } from "../../../../../shared/sales/promotion.schema.js";
import { idParamsSchema } from "../../../../../shared/common.schema.js";
import { createPromotion, deletePromotion, getPromotions, updatePromotion } from "./promotion.controller.js";

export const promotionRoutes = Router();

promotionRoutes.get("/", validateJWT, getPromotions);

promotionRoutes.post("/", validateJWT, validate({ body: promotionInputSchema }), createPromotion);

promotionRoutes.put(
    "/:id",
    validateJWT,
    validate({ params: idParamsSchema, body: promotionUpdateSchema }),
    updatePromotion
);

promotionRoutes.delete("/:id", validateJWT, validate({ params: idParamsSchema }), deletePromotion);
