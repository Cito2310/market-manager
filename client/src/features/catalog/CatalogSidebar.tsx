import { Award, FolderTree, Package } from "lucide-react";
import { NavLink } from "react-router";
import { LucideIcon } from "lucide-react";
import { useCatalogSidebar } from "./useCatalogSidebar";
import { cn } from "@/shared/lib/cn";

const NavItem = ({ to, icon: Icon, label, count }: { to: string; icon: LucideIcon; label: string; count?: number }) => (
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
        {count !== undefined && <span className="tabular text-[11px] text-faint">{count}</span>}
    </NavLink>
);

export const CatalogSidebar = () => {
    const sidebar = useCatalogSidebar();

    return (
        <nav className="flex w-60 shrink-0 flex-col gap-0.5 border-r border-line bg-secondary p-2 pt-3">
            <p className="px-2 pb-1 text-[11px] font-semibold tracking-wide text-faint uppercase">Catálogo</p>
            <NavItem to="/catalog/products" icon={Package} label="Productos" count={sidebar.productCount} />
            <NavItem to="/catalog/categories" icon={FolderTree} label="Categorías" count={sidebar.categoryCount} />
            <NavItem to="/catalog/brands" icon={Award} label="Marcas" count={sidebar.brandCount} />
        </nav>
    );
};
