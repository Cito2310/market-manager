// No verificado por humano
import { ArrowDownToLine, ArrowUpFromLine, Ban, LucideIcon, Scale, Undo2 } from "lucide-react";
import type { StockMovementCreate, StockMovementType } from "@shared/inventory/stockMovement.schema";
import type { BadgeTone } from "@/shared/ui/Badge";

export type CreatableType = StockMovementCreate["type"];

type TypeMeta = {
    label: string;
    action: string;
    description: string;
    tone: BadgeTone;
    icon: LucideIcon;
};

export const MOVEMENT_TYPE_META: Record<StockMovementType, TypeMeta> = {
    purchase: {
        label: "Compra",
        action: "Ingresar compra",
        description: "Mercadería recibida de un proveedor. Si cargás vencimiento, reemplaza la fecha del producto.",
        tone: "ok",
        icon: ArrowDownToLine
    },
    sale: {
        label: "Venta",
        action: "Venta",
        description: "Salida por un ticket de venta.",
        tone: "info",
        icon: ArrowUpFromLine
    },
    shrinkage: {
        label: "Merma",
        action: "Registrar merma",
        description: "Producto vencido, roto o perdido. Resta del stock.",
        tone: "danger",
        icon: Ban
    },
    adjustment: {
        label: "Ajuste",
        action: "Ajustar stock",
        description: "Corrección por conteo físico. Puede sumar o restar.",
        tone: "caution",
        icon: Scale
    },
    return: {
        label: "Devolución",
        action: "Registrar devolución",
        description: "Un cliente devolvió el producto en buen estado.",
        tone: "accent",
        icon: Undo2
    }
};

export const CREATABLE_TYPES: CreatableType[] = ["purchase", "return", "shrinkage", "adjustment"];

export const isCreatableType = (value: string | null): value is CreatableType =>
    CREATABLE_TYPES.includes(value as CreatableType);
