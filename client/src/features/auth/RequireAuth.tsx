import { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAppSelector } from "@/shared/store/hooks";
import { selectUser } from "./authSlice";

export const RequireAuth = ({ children, admin }: { children: ReactNode; admin?: boolean }) => {
    const user = useAppSelector(selectUser);
    if (!user) return <Navigate to="/login" replace />;
    if (admin && user.role !== "admin") return <Navigate to="/pos" replace />;
    return children;
};
