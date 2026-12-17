// No verificado por humano
import { Activity, CloudOff } from "lucide-react";
import { useRecentActivity } from "./useRecentActivity";
import { EntryTypeBadge } from "../components/EntryTypeBadge";
import { CustomerAvatar } from "../components/CustomerAvatar";
import { AmountDelta } from "../components/AmountDelta";
import { EmptyState } from "@/shared/ui/EmptyState";
import { Spinner } from "@/shared/ui/Spinner";
import { formatDateTime } from "@/shared/lib/format";

export const RecentActivity = () => {
    const activity = useRecentActivity();

    if (activity.isLoading)
        return (
            <div className="flex flex-1 items-center justify-center">
                <Spinner size={20} />
            </div>
        );

    if (activity.items.length === 0)
        return (
            <div className="flex-1">
                <EmptyState
                    icon={Activity}
                    title="Sin movimientos todavía"
                    description="Las ventas fiadas, cobros y ajustes de todos los clientes aparecen acá."
                />
            </div>
        );

    return (
        <section className="flex min-w-0 flex-1 flex-col">
            <h2 className="flex h-10 shrink-0 items-center gap-2 border-b border-line px-4 text-[11px] font-semibold tracking-wide text-faint uppercase">
                <Activity size={13} /> Actividad reciente
            </h2>
            <div className="min-h-0 flex-1 overflow-y-auto">
                {activity.items.map(({ entry, customerName, userName }) => (
                    <button
                        key={entry._id}
                        onClick={() => activity.open(entry.customerId)}
                        className="flex w-full items-center gap-3 border-b border-line/50 px-4 py-2 text-left text-[13px] hover:bg-hover"
                    >
                        <CustomerAvatar name={customerName} />
                        <div className="flex min-w-0 flex-1 flex-col leading-tight">
                            <span className="truncate font-medium">{customerName}</span>
                            <span className="flex items-center gap-1 truncate text-[11px] text-faint">
                                {entry.pending && <CloudOff size={11} className="text-caution" />}
                                {formatDateTime(entry.createdAt)} · {userName}
                            </span>
                        </div>
                        <EntryTypeBadge entry={entry} />
                        <AmountDelta amount={entry.amount} className="w-32" />
                    </button>
                ))}
            </div>
        </section>
    );
};
