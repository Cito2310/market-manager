// No verificado por humano
import { CloudOff } from "lucide-react";
import type { StatementRow } from "../domain/statement";
import { ticketCode } from "../domain/entryTypes";
import { EntryTypeBadge } from "../components/EntryTypeBadge";
import { AmountDelta } from "../components/AmountDelta";
import { BalanceAmount } from "../components/BalanceAmount";
import { cn } from "@/shared/lib/cn";
import { formatDateTime } from "@/shared/lib/format";

type StatementTableProps = { rows: StatementRow[]; userName: (id: string) => string };

const COLUMNS = "grid-cols-[8.5rem_minmax(10rem,1fr)_8rem_8.5rem_8.5rem]";

export const StatementTable = ({ rows, userName }: StatementTableProps) => (
    <div className="min-h-0 flex-1 overflow-auto">
        <div className="min-w-[640px]">
            <div
                className={cn(
                    "sticky top-0 z-10 grid h-8 items-center gap-3 border-b border-line bg-primary px-5 text-[11px] font-medium tracking-wide text-faint uppercase",
                    COLUMNS
                )}
            >
                <span>Fecha</span>
                <span>Movimiento</span>
                <span>Usuario</span>
                <span className="text-right">Importe</span>
                <span className="text-right">Saldo</span>
            </div>
            {rows.map((row) => (
                <div
                    key={row._id}
                    className={cn(
                        "grid h-11 items-center gap-3 border-b border-line/50 px-5 text-[13px] hover:bg-hover",
                        COLUMNS,
                        row.pending && "bg-caution/5"
                    )}
                >
                    <span className="tabular text-xs text-muted">{formatDateTime(row.createdAt)}</span>
                    <span className="flex min-w-0 items-center gap-2">
                        <EntryTypeBadge entry={row} />
                        {row.ticketId && (
                            <span className="truncate font-mono text-[11px] text-faint">
                                {ticketCode(row.ticketId)}
                            </span>
                        )}
                        {row.pending && (
                            <span title="Venta sin sincronizar" className="flex">
                                <CloudOff size={12} className="text-caution" />
                            </span>
                        )}
                    </span>
                    <span className="truncate text-xs text-muted">{row.createdBy ? userName(row.createdBy) : "—"}</span>
                    <AmountDelta amount={row.amount} />
                    <span className="text-right">
                        <BalanceAmount balance={row.balanceAfter} />
                    </span>
                </div>
            ))}
        </div>
    </div>
);
