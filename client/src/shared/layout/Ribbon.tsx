// No verificado por humano
import { BookUser, Boxes, Library, LogOut, ShoppingCart, Users, Vault } from "lucide-react";
import { NavLink } from "react-router";
import { LucideIcon } from "lucide-react";
import { logout, selectIsAdmin } from "@/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { cn } from "../lib/cn";
import { useInventoryAlerts } from "@/features/inventory/hooks/useInventoryAlerts";

const RibbonLink = ({
    to,
    icon: Icon,
    label,
    alert
}: {
    to: string;
    icon: LucideIcon;
    label: string;
    alert?: number;
}) => (
    <NavLink
        to={to}
        title={label}
        className={({ isActive }) =>
            cn(
                "relative flex size-9 items-center justify-center rounded-md transition-colors",
                isActive
                    ? "bg-active text-normal before:absolute before:top-2 before:bottom-2 before:-left-[7px] before:w-[3px] before:rounded-r before:bg-accent"
                    : "text-faint hover:bg-hover hover:text-normal"
            )
        }
    >
        <Icon size={19} strokeWidth={1.75} />
        {Boolean(alert) && (
            <span className="tabular absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 text-[9px] font-semibold text-white">
                {alert! > 99 ? "99+" : alert}
            </span>
        )}
    </NavLink>
);

const RibbonButton = ({ icon: Icon, label, onClick }: { icon: LucideIcon; label: string; onClick: () => void }) => (
    <button
        title={label}
        onClick={onClick}
        className="flex size-9 items-center justify-center rounded-md text-faint transition-colors hover:bg-hover hover:text-normal"
    >
        <Icon size={18} strokeWidth={1.75} />
    </button>
);

export const Ribbon = () => {
    const dispatch = useAppDispatch();
    const isAdmin = useAppSelector(selectIsAdmin);
    const alerts = useInventoryAlerts();

    return (
        <nav className="flex w-[52px] shrink-0 flex-col items-center gap-1 border-r border-line bg-secondary py-2.5">
            <RibbonLink to="/pos" icon={ShoppingCart} label="Caja" />
            <RibbonLink to="/catalog" icon={Library} label="Catálogo" />
            <RibbonLink
                to="/inventory"
                icon={Boxes}
                label={alerts.total > 0 ? `Inventario · ${alerts.total} alertas` : "Inventario"}
                alert={alerts.total}
            />
            <RibbonLink to="/shifts" icon={Vault} label="Cajas y turnos" />
            <RibbonLink to="/accounts" icon={BookUser} label="Cuentas corrientes" />
            {isAdmin && <RibbonLink to="/users" icon={Users} label="Usuarios" />}
            <div className="flex-1" />
            <RibbonButton icon={LogOut} label="Cerrar sesión" onClick={() => dispatch(logout())} />
        </nav>
    );
};
