import { Request, Response } from "express";
import { ShiftSessionClose, ShiftSessionOpen } from "../../../../../shared/sales/shiftSession.schema.js";
import { ShiftSessionModel } from "./shiftSession.model.js";
import { findOpenShift } from "./findOpenShift.js";
import { summarizeShift } from "./summarizeShift.js";
import { HttpError } from "../../../middlewares/errors.js";

export const getShiftSessions = async (req: Request, res: Response) => {
    const shiftSessions = await ShiftSessionModel.find().sort({ createdAt: -1 });
    res.status(200).json(shiftSessions);
};

export const openShiftSession = async (req: Request, res: Response) => {
    const bodyShiftSession = req.body as ShiftSessionOpen;
    const { _id } = req.user;

    const openShift = await findOpenShift(_id);
    if (openShift) throw new HttpError(409, "Shift already open");

    const newShiftSession = await ShiftSessionModel.create({ ...bodyShiftSession, status: "open", createdBy: _id });

    res.status(201).json(newShiftSession);
};

export const closeShiftSession = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const { closingCash, closingNotes } = req.body as ShiftSessionClose;
    const { _id, role } = req.user;

    const shiftSession = await ShiftSessionModel.findById(id);
    if (!shiftSession) throw new HttpError(404, "Shift session not found");

    const isOwner = shiftSession.createdBy.equals(_id);
    if (role !== "admin" && !isOwner) throw new HttpError(403, "Insufficient permissions");

    if (shiftSession.status === "closed") throw new HttpError(409, "Shift already closed");

    const summary = await summarizeShift(shiftSession._id);

    const closedShiftSession = await ShiftSessionModel.findOneAndUpdate(
        { _id: id, status: "open" },
        {
            status: "closed",
            closingCash,
            closingNotes,
            summary,
            closedAt: new Date(),
            closedBy: _id
        },
        { new: true, runValidators: true }
    );
    if (!closedShiftSession) throw new HttpError(409, "Shift already closed");

    res.status(200).json(closedShiftSession);
};
