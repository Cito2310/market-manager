import { Request, Response } from "express";
import { Login, RegisterUser } from "../../../../shared/auth/auth.schema.js";
import { genSaltSync, hashSync, compareSync } from "bcryptjs";
import { UserModel } from "./auth.model.js";
import { generateJWT } from "./generateJWT.js";
import { HttpError } from "../../middlewares/errors.js";

export const getUsers = async (req: Request, res: Response) => {
    const users = await UserModel.find();
    res.status(200).json(users);
};

export const login = async (req: Request, res: Response) => {
    const { password, username } = req.body as Login;

    const user = await UserModel.findOne({ username });
    if (!user) throw new HttpError(400, "Login invalid");

    const samePassword = compareSync(password, user.passwordHash);
    if (!samePassword) throw new HttpError(400, "Login invalid");

    if (!user.active) throw new HttpError(403, "User is inactive");

    const token = generateJWT({ id: String(user._id) });

    res.status(200).json({ token, user: user.toJSON() });
};

export const registerUser = async (req: Request, res: Response) => {
    const { password, ...bodyUser } = req.body as RegisterUser;
    const { _id } = req.user;

    const salt = genSaltSync();
    const passwordHash = hashSync(password, salt);

    const newUser = await UserModel.create({ passwordHash, ...bodyUser, createdBy: _id, updatedBy: _id });

    res.status(201).json(newUser);
};

export const deleteUser = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    const { _id, role } = req.user;

    const isSelf = _id.equals(id);
    if (role !== "admin" && !isSelf) throw new HttpError(403, "Insufficient permissions");

    const user = await UserModel.findByIdAndUpdate(
        id,
        { active: false, updatedBy: _id, $inc: { __v: 1 } },
        { new: true }
    );
    if (!user) throw new HttpError(404, "User not found");

    res.status(200).json(user);
};
