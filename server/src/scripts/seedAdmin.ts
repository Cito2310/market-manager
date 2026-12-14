import mongoose from "mongoose";
import { genSaltSync, hashSync } from "bcryptjs";
import { connectDB } from "../config/connectDB.js";
import { registerUserSchema } from "../../../shared/auth/auth.schema.js";
import { UserModel } from "../features/auth/auth.model.js";

const [username, password, name] = process.argv.slice(2);

const seedAdmin = async () => {
    const { password: plainPassword, ...admin } = registerUserSchema.parse({
        username,
        password,
        name,
        role: "admin"
    });

    const _id = new mongoose.Types.ObjectId();

    await connectDB();
    await UserModel.create({
        _id,
        ...admin,
        passwordHash: hashSync(plainPassword, genSaltSync()),
        createdBy: _id,
        updatedBy: _id
    });
    console.log(`Admin "${admin.username}" created`);
    await mongoose.disconnect();
};

seedAdmin().catch(async (error) => {
    console.error(error);
    await mongoose.disconnect();
    process.exit(1);
});
