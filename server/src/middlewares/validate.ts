import { NextFunction, Request, Response } from "express";
import { z } from "zod";

type Target = "body" | "params" | "query";

type ValidationSchemas = Partial<Record<Target, z.ZodType>>;

export const validate = (schemas: ValidationSchemas) => (req: Request, _res: Response, next: NextFunction) => {
    for (const [target, schema] of Object.entries(schemas) as [Target, z.ZodType][]) {
        Object.defineProperty(req, target, { value: schema.parse(req[target]), writable: true, configurable: true });
    }

    next();
};
