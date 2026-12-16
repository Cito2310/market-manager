// No verificado por humano
import type { PaymentAccount } from "@shared/sales/ticket.schema";
import { accountLabel } from "../tickets/paymentMethods";
import { Kbd } from "@/shared/ui/Kbd";
import { cn } from "@/shared/lib/cn";

type AccountPickerProps = {
    accounts: readonly PaymentAccount[];
    value?: PaymentAccount;
    onChange: (account: PaymentAccount) => void;
    hotkey: string;
};

export const AccountPicker = ({ accounts, value, onChange, hotkey }: AccountPickerProps) => (
    <div className="flex items-center gap-3">
        <span className="text-[11px] tracking-wide text-faint uppercase">Cuenta</span>
        <div className="flex flex-1 gap-1 rounded-lg bg-secondary p-1">
            {accounts.map((account) => (
                <button
                    key={account}
                    type="button"
                    onClick={() => onChange(account)}
                    className={cn(
                        "flex-1 rounded-md py-1.5 text-[13px] transition-colors",
                        account === value
                            ? "bg-primary-alt font-medium text-normal shadow-sm"
                            : "text-muted hover:text-normal"
                    )}
                >
                    {accountLabel(account)}
                </button>
            ))}
        </div>
        <span className="flex items-center gap-1 text-[11px] text-faint">
            <Kbd>Alt+{hotkey}</Kbd> siguiente
        </span>
    </div>
);
