// No verificado por humano
import { Request, Response } from "express";
import { PromotionInput, PromotionUpdate } from "../../../../../shared/sales/promotion.schema.js";
import { PromotionModel } from "./promotion.model.js";
import { assertProductRefs } from "./assertProductRefs.js";
import { HttpError } from "../../../middlewares/errors/HttpError.js";

export const getPromotions = async (req: Request, res: Response) => {
    const promotions = await PromotionModel.find();
    res.status(200).json(promotions);
};

export const createPromotion = async (req: Request, res: Response) => {
    const bodyPromotion = req.body as PromotionInput;
    const { _id } = req.user;

    await assertProductRefs(bodyPromotion);

    const newPromotion = await PromotionModel.create({ ...bodyPromotion, createdBy: _id, updatedBy: _id });

    res.status(201).json(newPromotion);
};

export const updatePromotion = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const { __v, ...bodyPromotion } = req.body as PromotionUpdate;
    const { _id } = req.user;

    const promotion = await PromotionModel.findById(id);
    if (!promotion) throw new HttpError(404, "Promotion not found");

    if (__v !== promotion.__v) throw new HttpError(409, "Promotion was modified by someone else");

    await assertProductRefs(bodyPromotion);

    promotion.overwrite({ ...bodyPromotion, createdBy: promotion.createdBy, updatedBy: _id });
    await promotion.save();

    res.status(200).json(promotion);
};

export const deletePromotion = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const promotion = await PromotionModel.findByIdAndDelete(id);
    if (!promotion) throw new HttpError(404, "Promotion not found");

    res.status(204).send();
};
