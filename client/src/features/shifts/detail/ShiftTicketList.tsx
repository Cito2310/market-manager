// No verificado por humano
import { CloudOff, Printer } from "lucide-react";
import type { TicketCreate } from "@shared/sales/ticket.schema";
import { paymentMeta } from "@/features/pos/tickets/paymentMethods";
import { useCustomerName } from "@/features/accounts/hooks/useCustomerName";
import { IconButton } from "@/shared/ui/IconButton";
import { Spinner } from "@/shared/ui/Spinner";
import { formatMoney, formatTime } from "@/shared/lib/format";

type ShiftTicketListProps = {
    tickets: { ticket: TicketCreate; pending: boolean }[];
    loading: boolean;
    onReprint: (ticket: TicketCreate) => void;
};

export const ShiftTicketList = ({ tickets, loading, onReprint }: ShiftTicketListProps) => {
    const customerName = useCustomerName();
    if (loading)
        return (
            <div className="flex justify-center py-4">
                <Spinner />
            </div>
        );
    if (tickets.length === 0) return <p className="py-3 text-center text-xs text-faint">Sin ventas en este turno</p>;

    return (
        <div className="flex flex-col divide-y divide-line rounded-lg border border-line">
            {tickets.map(({ ticket, pending }) => (
                <div key={ticket._id} className="group flex h-9 items-center gap-2 px-3 text-[13px]">
                    <span className="tabular w-11 text-xs text-muted">{formatTime(ticket.occurredAt)}</span>
                    <span className="flex-1 truncate font-mono text-[11px] text-faint">
                        #{ticket._id.slice(-8).toUpperCase()} · {ticket.items.length} ítems
                    </span>
                    {pending && (
                        <span title="Sin sincronizar">
                            <CloudOff size={12} className="text-caution" />
                        </span>
                    )}
                    <span className="flex gap-1">
                        {ticket.payments.map((payment, index) => {
                            const meta = paymentMeta(payment);
                            const Icon = meta.icon;
                            return (
                                <span
                                    key={index}
                                    title={`${meta.label} ${customerName(payment.customerId)} ${formatMoney(payment.amount)}`}
                                >
                                    <Icon size={13} style={{ color: meta.color }} />
                                </span>
                            );
                        })}
                    </span>
                    <span className="tabular w-24 text-right font-medium">{formatMoney(ticket.total)}</span>
                    <IconButton
                        title="Reimprimir ticket"
                        onClick={() => onReprint(ticket)}
                        className="opacity-0 group-hover:opacity-100"
                    >
                        <Printer size={13} />
                    </IconButton>
                </div>
            ))}
        </div>
    );
};
