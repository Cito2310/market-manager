// No verificado por humano
import { Request, Response } from "express";
import { Types } from "mongoose";
import { StockMovementCreate } from "../../../../../shared/inventory/stockMovement.schema.js";
import { StockMovementModel } from "./stockMovement.model.js";
import { ProductModel } from "../../catalog/product/product.model.js";
import { HttpError } from "../../../middlewares/errors.js";

const round = (value: number) => Math.round(value * 1000) / 1000;

export const getStockMovements = async (req: Request, res: Response) => {
    const stockMovements = await StockMovementModel.find();
    res.status(200).json(stockMovements);
};

// Registra un movimiento de stock (compra, merma, ajuste o devolución) y actualiza los lotes del producto.
// "quantity" viene con signo: positiva suma stock, negativa resta (el schema ya valida el signo según el tipo).
export const createStockMovement = async (req: Request, res: Response) => {
    const bodyStockMovement = req.body as StockMovementCreate;
    const { productId, type, quantity } = bodyStockMovement;
    const { _id } = req.user;

    // El producto tiene que existir para poder modificar su inventario
    const product = await ProductModel.findById(productId);
    if (!product) throw new HttpError(404, "Product not found");

    // Copia de los lotes ordenada por vencimiento (el que vence antes primero; los que no vencen van al final).
    // Es una copia del array, pero cada elemento es el mismo lote: modificar uno de "byExpiration" modifica el producto.
    const { batches } = product.inventory;
    const byExpiration = [...batches].sort(
        (a, b) => (a.expirationDate?.getTime() ?? Infinity) - (b.expirationDate?.getTime() ?? Infinity)
    );
    // Lote más próximo a vencer (undefined si el producto no tiene lotes)
    const [firstBatch] = byExpiration;

    if (type === "purchase" || (quantity > 0 && !firstBatch)) {
        // CASO 1: crear un lote nuevo.
        // - Una compra siempre crea su propio lote (con su fecha de vencimiento, si la tiene).
        // - Cualquier otro ingreso (devolución o ajuste positivo) también crea uno si el producto no tiene lotes.
        const expirationDate = type === "purchase" ? bodyStockMovement.expirationDate : undefined;
        batches.push({ _id: new Types.ObjectId().toString(), quantity, expirationDate, receivedAt: new Date() });
    } else if (quantity > 0) {
        // CASO 2: ingreso que no es compra (devolución o ajuste positivo) y ya hay lotes:
        // se suma al lote más próximo a vencer en vez de crear uno nuevo.
        firstBatch.quantity = round(firstBatch.quantity + quantity);
    } else {
        // CASO 3: egreso (merma o ajuste negativo).
        // Stock disponible = suma de los lotes positivos (un lote negativo no aporta stock).
        const stock = batches.reduce((total, batch) => total + Math.max(batch.quantity, 0), 0);
        // No se permite dejar el stock en negativo: si no alcanza, se rechaza el movimiento
        if (stock < -quantity) throw new HttpError(400, "Not enough stock");

        // Se descuenta en orden de vencimiento (FEFO: lo que vence primero sale primero).
        // "remaining" es lo que falta descontar; cada lote aporta como máximo lo que tiene.
        let remaining = -quantity;
        for (const batch of byExpiration) {
            const taken = Math.min(Math.max(batch.quantity, 0), remaining);
            batch.quantity = round(batch.quantity - taken);
            remaining = round(remaining - taken);
        }
    }

    // Guarda los lotes modificados y quién hizo el cambio (esto incrementa el __v del producto)
    product.updatedBy = _id;
    await product.save();

    // Deja registro del movimiento en el historial (se guarda la cantidad con signo, tal como llegó)
    const newStockMovement = await StockMovementModel.create({ productId, type, quantity, createdBy: _id });

    res.status(201).json(newStockMovement);
};
