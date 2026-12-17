// No verificado por humano
import { ArrowRight, TriangleAlert } from "lucide-react";
import { useCheckoutCustomer } from "./useCheckoutCustomer";
import { CUSTOMER_PICKER_ID } from "./checkoutMethods";
import { CustomerPicker } from "@/features/accounts/picker/CustomerPicker";
import { BalanceAmount } from "@/features/accounts/components/BalanceAmount";
import { Kbd } from "@/shared/ui/Kbd";

type CustomerAccountFieldProps = {
    customerId: string;
    onChange: (customerId: string) => void;
    charge: number;
    hotkey: string;
    invalid: boolean;
};

export const CustomerAccountField = ({ customerId, onChange, charge, hotkey, invalid }: CustomerAccountFieldProps) => {
    const customer = useCheckoutCustomer(customerId, charge);

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
                <span className="text-[11px] tracking-wide text-faint uppercase">Cliente</span>
                <CustomerPicker
                    id={CUSTOMER_PICKER_ID}
                    value={customerId}
                    onChange={onChange}
                    invalid={invalid}
                    className="flex-1"
                />
                <span className="flex items-center gap-1 text-[11px] text-faint">
                    <Kbd>Alt+{hotkey}</Kbd> buscar
                </span>
            </div>
            {customer.selected && (
                <div className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2 text-xs">
                    <span className="text-faint">Saldo</span>
                    <BalanceAmount balance={customer.balance} showLabel />
                    <ArrowRight size={13} className="text-faint" />
                    <BalanceAmount balance={customer.nextBalance} showLabel />
                    <span className="flex-1" />
                    {customer.overdue && (
                        <span className="flex items-center gap-1 text-warn">
                            <TriangleAlert size={12} /> Debe desde {customer.debtAge}
                        </span>
                    )}
                    {customer.balance > 0 && (
                        <button type="button" onClick={customer.collectDebt} className="text-accent hover:underline">
                            Cobrar deuda
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};
