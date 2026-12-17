// No verificado por humano
import { Printer, X } from "lucide-react";
import { useCheckout } from "./useCheckout";
import { PaymentMethodGrid } from "./PaymentMethodGrid";
import { AccountPicker } from "./AccountPicker";
import { CustomerAccountField } from "./CustomerAccountField";
import { paymentMeta } from "../tickets/paymentMethods";
import { Modal } from "@/shared/ui/Modal";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";
import { Toggle } from "@/shared/ui/Toggle";
import { Kbd } from "@/shared/ui/Kbd";
import { cn } from "@/shared/lib/cn";
import { formatMoney } from "@/shared/lib/format";

export const CheckoutModal = () => {
    const checkout = useCheckout();

    return (
        <Modal
            open={checkout.open}
            onClose={checkout.close}
            title={`Cobrar · Venta ${checkout.number}`}
            width="max-w-xl"
        >
            <form onSubmit={checkout.submit} className="flex flex-col gap-5 p-5">
                <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg bg-secondary p-3">
                        <p className="text-[11px] tracking-wide text-faint uppercase">Total</p>
                        <p className="tabular text-xl font-semibold">{formatMoney(checkout.total)}</p>
                    </div>
                    <div className="rounded-lg bg-secondary p-3">
                        <p className="text-[11px] tracking-wide text-faint uppercase">Restante</p>
                        <p
                            className={cn(
                                "tabular text-xl font-semibold",
                                checkout.remaining > 0 ? "text-warn" : "text-ok"
                            )}
                        >
                            {formatMoney(checkout.remaining)}
                        </p>
                    </div>
                    <div className={cn("rounded-lg p-3", checkout.change > 0 ? "bg-ok/15" : "bg-secondary")}>
                        <p className="text-[11px] tracking-wide text-faint uppercase">Vuelto</p>
                        <p className={cn("tabular text-xl font-semibold", checkout.change > 0 && "text-ok")}>
                            {formatMoney(checkout.change)}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <PaymentMethodGrid value={checkout.method} onChange={checkout.chooseMethod} />
                    {checkout.accounts.length > 0 && (
                        <AccountPicker
                            accounts={checkout.accounts}
                            value={checkout.account}
                            onChange={checkout.chooseAccount}
                            hotkey={checkout.methodHotkey}
                        />
                    )}
                    {checkout.method === "customerAccount" && (
                        <CustomerAccountField
                            customerId={checkout.customerId}
                            onChange={checkout.chooseCustomer}
                            charge={checkout.customerCharge}
                            hotkey={checkout.methodHotkey}
                            invalid={checkout.customerMissing}
                        />
                    )}
                </div>

                <div className="flex flex-col gap-2">
                    <div className="flex items-stretch gap-2">
                        <div className="flex h-14 flex-1 items-center gap-2 rounded-lg border border-line bg-primary-alt px-4 focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15">
                            <span className="text-lg text-faint">$</span>
                            <input
                                id="checkout-amount"
                                autoFocus
                                value={checkout.amount}
                                onChange={(event) => checkout.setAmount(event.target.value)}
                                onFocus={(event) => event.target.select()}
                                inputMode="decimal"
                                className="tabular h-full w-full bg-transparent text-2xl font-semibold outline-none"
                            />
                            <span className="text-xs whitespace-nowrap text-faint">{paymentMeta(checkout).label}</span>
                        </div>
                        <Button type="submit" variant="primary" className="h-14 px-6 text-sm">
                            {checkout.willConfirm ? "Confirmar" : "Agregar pago"}
                            <Kbd>↵</Kbd>
                        </Button>
                    </div>
                </div>

                {checkout.payments.length > 0 && (
                    <div className="flex flex-col divide-y divide-line rounded-lg border border-line">
                        {checkout.payments.map((payment, index) => {
                            const meta = paymentMeta(payment);
                            const Icon = meta.icon;
                            return (
                                <div key={index} className="flex items-center gap-3 px-3 py-2 text-[13px]">
                                    <Icon size={15} style={{ color: meta.color }} />
                                    <span className="flex-1 truncate">{checkout.paymentLabel(payment)}</span>
                                    <span className="tabular font-medium">{formatMoney(payment.amount)}</span>
                                    <IconButton tone="danger" onClick={() => checkout.removePayment(index)}>
                                        <X size={14} />
                                    </IconButton>
                                </div>
                            );
                        })}
                    </div>
                )}

                <div className="flex items-center justify-between border-t border-line pt-4">
                    <div className="w-56">
                        <Toggle checked={checkout.autoPrint} onChange={checkout.setAutoPrint} label="Imprimir ticket" />
                    </div>
                    <span className="flex items-center gap-1.5 text-[11px] text-faint">
                        <Printer size={12} /> {checkout.lines.length} productos · <Kbd>Esc</Kbd> volver
                    </span>
                </div>
            </form>
        </Modal>
    );
};
