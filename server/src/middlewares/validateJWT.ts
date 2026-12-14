import jwt from "jsonwebtoken";
import { NextFunction, Request, Response } from "express";
import { env } from "../config/env.js";
import { HttpError } from "./errors.js";
import { UserModel } from "../features/auth/auth.model.js";

type TokenPayload = {
    id: string;
};

export const validateJWT = async (req: Request, _res: Response, next: NextFunction) => {
    const token = req.header("token");
    if (!token) throw new HttpError(401, "Token needed");

    let payload: TokenPayload;
    try {
        payload = jwt.verify(token, env.secretOrPrivateKey) as TokenPayload;
    } catch {
        throw new HttpError(401, "Invalid token");
    }

    const user = await UserModel.findById(payload.id);
    if (!user) throw new HttpError(401, "Invalid token");

    if (!user.active) throw new HttpError(403, "User is inactive");

    req.user = user;
    next();
};
