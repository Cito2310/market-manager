import { Router } from "express";
import { validate } from "../../../middlewares/validate.js";
import { validateJWT } from "../../../middlewares/validateJWT.js";
import { idParamsSchema } from "../../../../../shared/common.schema.js";
import { shiftSessionCloseSchema, shiftSessionOpenSchema } from "../../../../../shared/sales/shiftSession.schema.js";
import { closeShiftSession, getShiftSessions, openShiftSession } from "./shiftSession.controller.js";

export const shiftSessionRoutes = Router();

shiftSessionRoutes.get("/", validateJWT, getShiftSessions);

shiftSessionRoutes.post("/", validateJWT, validate({ body: shiftSessionOpenSchema }), openShiftSession);

shiftSessionRoutes.post(
    "/:id/close",
    validateJWT,
    validate({ params: idParamsSchema, body: shiftSessionCloseSchema }),
    closeShiftSession
);
