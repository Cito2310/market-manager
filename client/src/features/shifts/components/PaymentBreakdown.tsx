// No verificado por humano
import type { PaymentTotal } from "@shared/sales/shiftSession.schema";
import { paymentMeta } from "@/features/pos/tickets/paymentMethods";
import { formatMoney } from "@/shared/lib/format";

type PaymentBreakdownProps = { payments: PaymentTotal[]; total: number };

const share = (amount: number, total: number) => (total > 0 ? Math.min(100, (amount / total) * 100) : 0);

export const PaymentBreakdown = ({ payments, total }: PaymentBreakdownProps) =>
    payments.length === 0 ? (
        <p className="rounded-lg border border-dashed border-line px-3 py-4 text-center text-xs text-faint">
            Todavía no hay cobros en este turno
        </p>
    ) : (
        <div className="flex flex-col divide-y divide-line rounded-lg border border-line">
            {payments.map((payment) => {
                const meta = paymentMeta(payment);
                const Icon = meta.icon;
                const percent = share(payment.amount, total);
                return (
                    <div key={`${payment.method}-${payment.account ?? ""}`} className="flex flex-col gap-1.5 px-3 py-2">
                        <div className="flex items-center gap-2.5 text-[13px]">
                            <Icon size={15} style={{ color: meta.color }} />
                            <span className="flex-1">{meta.label}</span>
                            <span className="tabular text-[11px] text-faint">{percent.toFixed(0)}%</span>
                            <span className="tabular w-28 text-right font-medium">{formatMoney(payment.amount)}</span>
                        </div>
                        <div className="h-1 overflow-hidden rounded-full bg-active">
                            <div
                                className="h-full rounded-full"
                                style={{ width: `${percent}%`, background: meta.color }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
