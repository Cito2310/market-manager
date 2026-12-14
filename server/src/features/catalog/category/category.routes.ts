import { Router } from "express";
import { validate } from "../../../middlewares/validate.js";
import { validateJWT } from "../../../middlewares/validateJWT.js";
import { categoryCreateSchema, categoryUpdateSchema } from "../../../../../shared/catalog/category.schema.js";
import { idParamsSchema } from "../../../../../shared/common.schema.js";
import { createCategory, deleteCategory, getCategories, updateCategory } from "./category.controller.js";

export const categoryRoutes = Router();

categoryRoutes.get("/", validateJWT, getCategories);

categoryRoutes.post("/", validateJWT, validate({ body: categoryCreateSchema }), createCategory);

categoryRoutes.put(
    "/:id",
    validateJWT,
    validate({ params: idParamsSchema, body: categoryUpdateSchema }),
    updateCategory
);

categoryRoutes.delete("/:id", validateJWT, validate({ params: idParamsSchema }), deleteCategory);
