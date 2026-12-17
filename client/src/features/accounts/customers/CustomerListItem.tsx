// No verificado por humano
import { CloudOff } from "lucide-react";
import { NavLink } from "react-router";
import type { CustomerRow } from "../domain/customerRows";
import { describeAge, isOverdue } from "../domain/standing";
import { CustomerAvatar } from "../components/CustomerAvatar";
import { BalanceAmount } from "../components/BalanceAmount";
import { Badge } from "@/shared/ui/Badge";
import { cn } from "@/shared/lib/cn";
import { titleCase } from "@/shared/lib/format";

const activityOf = ({ standing }: CustomerRow) =>
    standing.entryCount === 0 ? "Sin movimientos" : `Últ. movimiento ${describeAge(standing.lastEntryAt)}`;

export const CustomerListItem = ({ row }: { row: CustomerRow }) => {
    const { customer, standing } = row;
    return (
        <NavLink
            to={`/accounts/${customer._id}`}
            className={({ isActive }) =>
                cn(
                    "flex items-center gap-3 border-b border-line/50 px-3 py-2.5 transition-colors",
                    isActive ? "bg-active" : "hover:bg-hover",
                    !customer.active && "opacity-60"
                )
            }
        >
            <CustomerAvatar name={customer.name} />
            <div className="flex min-w-0 flex-1 flex-col leading-tight">
                <span className="truncate text-[13px] font-medium">{titleCase(customer.name)}</span>
                <span className="flex items-center gap-1 truncate text-[11px] text-faint">
                    {standing.pending !== 0 && <CloudOff size={11} className="shrink-0 text-caution" />}
                    {activityOf(row)}
                </span>
            </div>
            <div className="flex flex-col items-end gap-0.5">
                <BalanceAmount balance={standing.balance} className="text-[13px]" />
                {!customer.active ? <Badge>Inactivo</Badge> : isOverdue(standing) && <Badge tone="warn">Moroso</Badge>}
            </div>
        </NavLink>
    );
};
