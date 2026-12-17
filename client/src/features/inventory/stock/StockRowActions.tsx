// No verificado por humano
import { ArrowDownToLine, Ban, History, Pencil, Scale } from "lucide-react";
import type { CreatableType } from "../domain/movementTypes";
import { IconButton } from "@/shared/ui/IconButton";

export type StockRowHandlers = {
    onMovement: (productId: string, type: CreatableType) => void;
    onHistory: (productId: string) => void;
    onEdit: (productId: string) => void;
};

export const StockRowActions = ({ productId, handlers }: { productId: string; handlers: StockRowHandlers }) => (
    <div className="flex justify-end gap-0.5 opacity-60 transition-opacity group-hover:opacity-100">
        <IconButton title="Ingresar compra" onClick={() => handlers.onMovement(productId, "purchase")}>
            <ArrowDownToLine size={14} />
        </IconButton>
        <IconButton title="Registrar merma" tone="danger" onClick={() => handlers.onMovement(productId, "shrinkage")}>
            <Ban size={14} />
        </IconButton>
        <IconButton title="Ajustar stock" onClick={() => handlers.onMovement(productId, "adjustment")}>
            <Scale size={14} />
        </IconButton>
        <IconButton title="Ver movimientos" onClick={() => handlers.onHistory(productId)}>
            <History size={14} />
        </IconButton>
        <IconButton title="Editar producto" onClick={() => handlers.onEdit(productId)}>
            <Pencil size={13} />
        </IconButton>
    </div>
);
