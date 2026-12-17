// No verificado por humano
import { Navigate, Route, Routes } from "react-router";
import { AppLayout } from "./shared/layout/AppLayout";
import { LoginPage } from "./features/auth/LoginPage";
import { RequireAuth } from "./features/auth/RequireAuth";
import { useAppSelector } from "./shared/store/hooks";
import { selectUser } from "./features/auth/authSlice";
import { PosPage } from "./features/pos/PosPage";
import { CatalogPage } from "./features/catalog/CatalogPage";
import { ProductsView } from "./features/catalog/products/ProductsView";
import { CategoriesView } from "./features/catalog/categories/CategoriesView";
import { BrandsView } from "./features/catalog/brands/BrandsView";
import { UsersPage } from "./features/users/UsersPage";
import { InventoryPage } from "./features/inventory/InventoryPage";
import { StockView } from "./features/inventory/stock/StockView";
import { MovementsView } from "./features/inventory/movements/MovementsView";
import { ExpirationsView } from "./features/inventory/expirations/ExpirationsView";
import { ShiftsPage } from "./features/shifts/history/ShiftsPage";
import { AccountsPage } from "./features/accounts/AccountsPage";
import { RecentActivity } from "./features/accounts/activity/RecentActivity";
import { CustomerDetail } from "./features/accounts/detail/CustomerDetail";
import { Toaster } from "./shared/feedback/toast/Toaster";
import { ConfirmDialog } from "./shared/feedback/confirm/ConfirmDialog";

export const App = () => {
    const loggedIn = Boolean(useAppSelector(selectUser));

    return (
        <>
            <Routes>
                <Route path="/login" element={loggedIn ? <Navigate to="/pos" replace /> : <LoginPage />} />
                <Route
                    element={
                        <RequireAuth>
                            <AppLayout />
                        </RequireAuth>
                    }
                >
                    <Route path="/pos" element={<PosPage />} />
                    <Route path="/catalog" element={<CatalogPage />}>
                        <Route index element={<Navigate to="products" replace />} />
                        <Route path="products" element={<ProductsView />} />
                        <Route path="categories" element={<CategoriesView />} />
                        <Route path="brands" element={<BrandsView />} />
                    </Route>
                    <Route path="/inventory" element={<InventoryPage />}>
                        <Route index element={<Navigate to="stock" replace />} />
                        <Route path="stock" element={<StockView />} />
                        <Route path="movements" element={<MovementsView />} />
                        <Route path="expirations" element={<ExpirationsView />} />
                    </Route>
                    <Route path="/shifts" element={<ShiftsPage />} />
                    <Route path="/accounts" element={<AccountsPage />}>
                        <Route index element={<RecentActivity />} />
                        <Route path=":customerId" element={<CustomerDetail />} />
                    </Route>
                    <Route
                        path="/users"
                        element={
                            <RequireAuth admin>
                                <UsersPage />
                            </RequireAuth>
                        }
                    />
                </Route>
                <Route path="*" element={<Navigate to={loggedIn ? "/pos" : "/login"} replace />} />
            </Routes>
            <Toaster />
            <ConfirmDialog />
        </>
    );
};
