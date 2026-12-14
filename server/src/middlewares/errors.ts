import { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { z } from "zod";

export class HttpError extends Error {
    constructor(
        public readonly status: number,
        message: string
    ) {
        super(message);
        this.name = "HttpError";
    }
}

type ErrorMapper = {
    matches: (err: unknown) => boolean;
    status: number;
    message: string;
};

const isJsonParseError = (err: unknown): boolean =>
    typeof err === "object" && err !== null && "type" in err && err.type === "entity.parse.failed";

const isDuplicateKeyError = (err: unknown): boolean =>
    err instanceof mongoose.mongo.MongoServerError && err.code === 11000;

const errorMappers: ErrorMapper[] = [
    { matches: isJsonParseError, status: 400, message: "Malformed JSON body" },
    {
        matches: (err) => err instanceof mongoose.Error.VersionError,
        status: 409,
        message: "Resource was modified by someone else"
    },
    { matches: (err) => err instanceof mongoose.Error.ValidationError, status: 400, message: "Invalid data" },
    { matches: (err) => err instanceof mongoose.Error.CastError, status: 400, message: "Invalid value" },
    { matches: isDuplicateKeyError, status: 409, message: "Resource already exists" }
];

export const notFound = (): never => {
    throw new HttpError(404, "Route not found");
};

export const errorHandler = (err: unknown, _req: Request, res: Response, next: NextFunction): void => {
    if (res.headersSent) {
        next(err);
        return;
    }

    if (err instanceof HttpError) {
        res.status(err.status).json({ message: err.message });
        return;
    }

    if (err instanceof z.ZodError) {
        res.status(400).json({
            message: "Invalid data",
            errors: err.issues.map(({ path, message }) => ({ path: path.join("."), message }))
        });
        return;
    }

    const mapper = errorMappers.find(({ matches }) => matches(err));

    if (mapper) {
        res.status(mapper.status).json({ message: mapper.message });
        return;
    }

    console.error(err);
    res.status(500).json({ message: "Internal server error" });
};
