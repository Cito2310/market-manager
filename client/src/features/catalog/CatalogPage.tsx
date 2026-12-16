import { Outlet } from "react-router";
import { CatalogSidebar } from "./CatalogSidebar";

export const CatalogPage = () => (
    <div className="flex h-full min-w-0 flex-1">
        <CatalogSidebar />
        <Outlet />
    </div>
);
