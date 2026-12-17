// No verificado por humano
import type { PaymentMethod } from "@shared/sales/ticket.schema";
import { CHECKOUT_METHODS } from "./checkoutMethods";
import { paymentMeta } from "../tickets/paymentMethods";
import { cn } from "@/shared/lib/cn";

type PaymentMethodGridProps = {
    value: PaymentMethod;
    onChange: (method: PaymentMethod) => void;
};

export const PaymentMethodGrid = ({ value, onChange }: PaymentMethodGridProps) => (
    <div className="grid grid-cols-6 gap-2">
        {CHECKOUT_METHODS.map((method, index) => {
            const meta = paymentMeta({ method });
            const Icon = meta.icon;
            const active = method === value;
            return (
                <button
                    key={method}
                    type="button"
                    onClick={() => onChange(method)}
                    className={cn(
                        "relative flex min-w-0 flex-col items-center gap-1.5 rounded-lg border px-1.5 py-3 text-xs transition-colors",
                        active
                            ? "border-accent bg-accent-soft text-normal"
                            : "border-line text-muted hover:border-line-focus hover:bg-hover"
                    )}
                >
                    <Icon size={20} style={{ color: active ? meta.color : undefined }} />
                    <span className="truncate">{meta.short ?? meta.label}</span>
                    <span className="absolute top-1 right-1.5 font-mono text-[9px] text-faint">Alt+{index + 1}</span>
                </button>
            );
        })}
    </div>
);
