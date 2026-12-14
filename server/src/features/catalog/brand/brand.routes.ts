import { Router } from "express";
import { validate } from "../../../middlewares/validate.js";
import { validateJWT } from "../../../middlewares/validateJWT.js";
import { brandCreateSchema, brandUpdateSchema } from "../../../../../shared/catalog/brand.schema.js";
import { idParamsSchema } from "../../../../../shared/common.schema.js";
import { createBrand, deleteBrand, getBrands, updateBrand } from "./brand.controller.js";

export const brandRoutes = Router();

brandRoutes.get("/", validateJWT, getBrands);

brandRoutes.post("/", validateJWT, validate({ body: brandCreateSchema }), createBrand);

brandRoutes.put("/:id", validateJWT, validate({ params: idParamsSchema, body: brandUpdateSchema }), updateBrand);

brandRoutes.delete("/:id", validateJWT, validate({ params: idParamsSchema }), deleteBrand);
