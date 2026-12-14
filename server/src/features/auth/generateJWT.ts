import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

export const generateJWT = (payload: { id: string }) => jwt.sign(payload, env.secretOrPrivateKey, { expiresIn: "20h" });
