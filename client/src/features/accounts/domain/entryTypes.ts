// No verificado por humano
import { HandCoins, LucideIcon, ReceiptText, SlidersHorizontal, ShoppingBasket } from "lucide-react";
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import type { BadgeTone } from "@/shared/ui/Badge";
import type { AccountEntry } from "./accountEntry";

type EntryMeta = { label: string; icon: LucideIcon; tone: BadgeTone; description: string };

export const ENTRY_META: Record<CustomerAccountType, EntryMeta> = {
    charge: {
        label: "Cargo",
        icon: ReceiptText,
        tone: "danger",
        description: "Suma deuda: fiado sin ticket, consumo, etc."
    },
    payment: {
        label: "Cobro",
        icon: HandCoins,
        tone: "ok",
        description: "El cliente paga y baja su deuda"
    },
    adjustment: {
        label: "Ajuste",
        icon: SlidersHorizontal,
        tone: "info",
        description: "Corrige el saldo en cualquier sentido"
    }
};

export const ENTRY_ORDER: CustomerAccountType[] = ["payment", "charge", "adjustment"];

const SALE_META: EntryMeta = {
    label: "Venta fiada",
    icon: ShoppingBasket,
    tone: "warn",
    description: "Venta cobrada a cuenta corriente"
};

export const entryMeta = (entry: Pick<AccountEntry, "type" | "ticketId">) =>
    entry.type === "charge" && entry.ticketId ? SALE_META : ENTRY_META[entry.type];

export const ticketCode = (ticketId: string) => `#${ticketId.slice(-8).toUpperCase()}`;
