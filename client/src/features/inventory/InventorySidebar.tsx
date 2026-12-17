// No verificado por humano
import { ArrowLeftRight, CalendarClock, History, LucideIcon, PackageSearch } from "lucide-react";
import { NavLink } from "react-router";
import { useInventorySidebar } from "./useInventorySidebar";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/Button";
import { Kbd } from "@/shared/ui/Kbd";

type NavItemProps = { to: string; icon: LucideIcon; label: string; count?: number; alert?: boolean };

const NavItem = ({ to, icon: Icon, label, count, alert }: NavItemProps) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            cn(
                "flex h-7 items-center gap-2 rounded-md px-2 text-[13px]",
                isActive ? "bg-active text-normal" : "text-muted hover:bg-hover hover:text-normal"
            )
        }
    >
        <Icon size={15} className="shrink-0" />
        <span className="flex-1 truncate">{label}</span>
        {count !== undefined && count > 0 && (
            <span
                className={cn(
                    "tabular rounded px-1 text-[11px]",
                    alert ? "bg-danger/15 font-medium text-danger" : "text-faint"
                )}
            >
                {count}
            </span>
        )}
    </NavLink>
);

export const InventorySidebar = () => {
    const sidebar = useInventorySidebar();

    return (
        <nav className="flex w-60 shrink-0 flex-col gap-0.5 border-r border-line bg-secondary p-2 pt-3">
            <Button variant="primary" className="mb-3" onClick={() => sidebar.openMovement()}>
                <ArrowLeftRight size={14} /> Nuevo movimiento <Kbd>Ctrl M</Kbd>
            </Button>
            <p className="px-2 pb-1 text-[11px] font-semibold tracking-wide text-faint uppercase">Inventario</p>
            <NavItem to="/inventory/stock" icon={PackageSearch} label="Stock" count={sidebar.alerts.lowStock} alert />
            <NavItem to="/inventory/movements" icon={History} label="Movimientos" count={sidebar.todayCount} />
            <NavItem
                to="/inventory/expirations"
                icon={CalendarClock}
                label="Vencimientos"
                count={sidebar.alerts.expired + sidebar.alerts.expiringSoon}
                alert
            />
            <div className="flex-1" />
            <div className="flex flex-col gap-1 rounded-md border border-line bg-primary p-3 text-[11px] text-faint">
                <span className="font-medium text-muted">Atajos</span>
                <span>
                    <Kbd>Ctrl M</Kbd> registrar movimiento
                </span>
                <span>Escaneá un código en el modal para elegir el producto al instante.</span>
            </div>
        </nav>
    );
};
