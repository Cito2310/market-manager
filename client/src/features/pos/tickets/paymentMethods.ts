// No verificado por humano
import { Banknote, CreditCard, Landmark, LucideIcon, QrCode, WalletCards } from "lucide-react";
import type { PaymentMethod } from "@shared/sales/ticket.schema";

export const PAYMENT_META: Record<PaymentMethod, { label: string; icon: LucideIcon; color: string; key: string }> = {
    cash: { label: "Efectivo", icon: Banknote, color: "var(--color-green-raw)", key: "1" },
    debit: { label: "Débito", icon: WalletCards, color: "var(--color-cyan-raw)", key: "2" },
    credit: { label: "Crédito", icon: CreditCard, color: "var(--interactive-accent)", key: "3" },
    qr: { label: "QR", icon: QrCode, color: "var(--color-orange-raw)", key: "4" },
    transfer: { label: "Transferencia", icon: Landmark, color: "var(--color-blue-raw)", key: "5" }
};
