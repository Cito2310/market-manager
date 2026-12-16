// No verificado por humano
import type { PaymentMethod } from "@shared/sales/ticket.schema";
import { PAYMENT_METHODS } from "@shared/sales/ticket.schema";
import { paymentMeta } from "../tickets/paymentMethods";
import { cn } from "@/shared/lib/cn";

type PaymentMethodGridProps = {
    value: PaymentMethod;
    onChange: (method: PaymentMethod) => void;
};

export const PaymentMethodGrid = ({ value, onChange }: PaymentMethodGridProps) => (
    <div className="grid grid-cols-5 gap-2">
        {PAYMENT_METHODS.map((method, index) => {
            const meta = paymentMeta({ method });
            const Icon = meta.icon;
            const active = method === value;
            return (
                <button
                    key={method}
                    type="button"
                    onClick={() => onChange(method)}
                    className={cn(
                        "relative flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-xs transition-colors",
                        active
                            ? "border-accent bg-accent-soft text-normal"
                            : "border-line text-muted hover:border-line-focus hover:bg-hover"
                    )}
                >
                    <Icon size={20} style={{ color: active ? meta.color : undefined }} />
                    {meta.label}
                    <span className="absolute top-1 right-1.5 font-mono text-[9px] text-faint">Alt+{index + 1}</span>
                </button>
            );
        })}
    </div>
);
