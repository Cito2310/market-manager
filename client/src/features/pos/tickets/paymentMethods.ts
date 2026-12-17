// No verificado por humano
import { Banknote, BookUser, CreditCard, Landmark, LucideIcon, QrCode, WalletCards } from "lucide-react";
import type { PaymentAccount, PaymentMethod } from "@shared/sales/ticket.schema";

const METHOD_META: Record<PaymentMethod, { label: string; short?: string; icon: LucideIcon; color: string }> = {
    cash: { label: "Efectivo", icon: Banknote, color: "var(--color-green-raw)" },
    transfer: { label: "Transferencia", icon: Landmark, color: "var(--color-blue-raw)" },
    debit: { label: "Débito", icon: WalletCards, color: "var(--color-cyan-raw)" },
    credit: { label: "Crédito", icon: CreditCard, color: "var(--interactive-accent)" },
    qr: { label: "QR", icon: QrCode, color: "var(--color-orange-raw)" },
    customerAccount: { label: "Cuenta corriente", short: "Cta. cte.", icon: BookUser, color: "var(--color-yellow-raw)" }
};

const ACCOUNT_LABEL: Record<PaymentAccount, string> = {
    juan: "Juan",
    ale: "Ale",
    raul: "Raúl"
};

export const accountLabel = (account: PaymentAccount) => ACCOUNT_LABEL[account];

export const paymentMeta = (payment: { method: PaymentMethod; account?: PaymentAccount }) => {
    const meta = METHOD_META[payment.method];
    return { ...meta, label: payment.account ? `${meta.label} ${ACCOUNT_LABEL[payment.account]}` : meta.label };
};
