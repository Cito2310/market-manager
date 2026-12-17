// No verificado por humano
import { Request, Response } from "express";
import { StockMovementCreate } from "../../../../../shared/inventory/stockMovement.schema.js";
import { StockMovementModel } from "./stockMovement.model.js";
import { registerStockMovement } from "./registerStockMovement.js";

export const getStockMovements = async (req: Request, res: Response) => {
    const stockMovements = await StockMovementModel.find();
    res.status(200).json(stockMovements);
};

export const createStockMovement = async (req: Request, res: Response) => {
    const newStockMovement = await registerStockMovement(req.body as StockMovementCreate, req.user._id);
    res.status(201).json(newStockMovement);
};
