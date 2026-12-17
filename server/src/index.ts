// No verificado por humano
import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { connectDB } from "./config/connectDB.js";
import { categoryRoutes } from "./features/catalog/category/category.routes.js";
import { brandRoutes } from "./features/catalog/brand/brand.routes.js";
import { authRoutes } from "./features/auth/auth.routes.js";
import { productRoutes } from "./features/catalog/product/product.routes.js";
import { ticketRoutes } from "./features/sales/ticket/ticket.routes.js";
import { stockMovementRoutes } from "./features/inventory/stockMovement/stockMovement.routes.js";
import { shiftSessionRoutes } from "./features/sales/shiftSession/shiftSession.routes.js";
import { customerRoutes } from "./features/accounts/customer/customer.routes.js";
import { customerAccountRoutes } from "./features/accounts/customerAccount/customerAccount.routes.js";
import { errorHandler, notFound } from "./middlewares/errors.js";

const app = express();

app.use(cors({ origin: env.corsOrigin }));
app.use(express.json({ limit: "5mb" }));

app.get("/", (_req, res) => {
    res.send("OK");
});

app.use("/api/categories", categoryRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/stock-movements", stockMovementRoutes);
app.use("/api/shift-sessions", shiftSessionRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/customer-accounts", customerAccountRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async (): Promise<void> => {
    await connectDB();
    app.listen(env.port, () => {
        console.log(`Server running at http://localhost:${env.port}`);
    });
};

startServer();
