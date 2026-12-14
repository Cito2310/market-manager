import { Request, Response } from "express";
import { BrandCreate, BrandUpdate } from "../../../../../shared/catalog/brand.schema.js";
import { BrandModel } from "./brand.model.js";
import { ProductModel } from "../product/product.model.js";
import { HttpError } from "../../../middlewares/errors.js";

export const getBrands = async (req: Request, res: Response) => {
    const brands = await BrandModel.find();
    res.status(200).json(brands);
};

export const createBrand = async (req: Request, res: Response) => {
    const bodyBrand = req.body as BrandCreate;

    const newBrand = await BrandModel.create(bodyBrand);

    res.status(201).json(newBrand);
};

export const updateBrand = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const bodyBrand = req.body as BrandUpdate;

    const brand = await BrandModel.findByIdAndUpdate(id, bodyBrand, { new: true, runValidators: true });
    if (!brand) throw new HttpError(404, "Brand not found");

    res.status(200).json(brand);
};

export const deleteBrand = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const hasProducts = await ProductModel.exists({ "details.brandId": id });
    if (hasProducts) throw new HttpError(409, "Brand has products");

    const brand = await BrandModel.findByIdAndDelete(id);
    if (!brand) throw new HttpError(404, "Brand not found");

    res.status(204).send();
};
