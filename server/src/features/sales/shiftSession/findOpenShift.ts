import { Types } from "mongoose";
import { ShiftSessionModel } from "./shiftSession.model.js";
import { HttpError } from "../../../middlewares/errors.js";

export const findOpenShift = (userId: Types.ObjectId) =>
    ShiftSessionModel.findOne({ createdBy: userId, status: "open" });

export const assertOpenShift = async (userId: Types.ObjectId) => {
    const shiftSession = await findOpenShift(userId);
    if (!shiftSession) throw new HttpError(409, "No open shift");
    return shiftSession;
};
