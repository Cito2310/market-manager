// No verificado por humano
import { Receipt } from "lucide-react";
import type { StockMovement } from "@shared/inventory/stockMovement.schema";
import { MovementTypeBadge } from "../components/MovementTypeBadge";
import { QuantityDelta } from "../components/QuantityDelta";
import { unitOf } from "../domain/stockLevels";
import { useUserNames } from "../hooks/useUserNames";
import { useProducts } from "@/features/catalog/products/useProducts";
import { useScrollReset } from "@/features/catalog/products/list/useScrollReset";
import { cn } from "@/shared/lib/cn";
import { formatDate, formatTime } from "@/shared/lib/format";

type MovementTableProps = {
    movements: StockMovement[];
    scrollKey: number;
    onProduct: (productId: string) => void;
};

const COLUMNS = "grid-cols-[7rem_minmax(14rem,2fr)_8rem_7rem_minmax(8rem,1fr)]";

export const MovementTable = ({ movements, scrollKey, onProduct }: MovementTableProps) => {
    const { byId } = useProducts();
    const userName = useUserNames();
    const scrollRef = useScrollReset<HTMLDivElement>(scrollKey);

    return (
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-auto">
            <div className="min-w-[720px]">
                <div
                    className={cn(
                        "sticky top-0 z-10 grid h-8 items-center gap-3 border-b border-line bg-primary px-4 text-[11px] font-medium tracking-wide text-faint uppercase",
                        COLUMNS
                    )}
                >
                    <span>Fecha</span>
                    <span>Producto</span>
                    <span>Tipo</span>
                    <span className="text-right">Cantidad</span>
                    <span>Usuario</span>
                </div>
                {movements.map((movement) => {
                    const product = byId.get(movement.productId);
                    return (
                        <div
                            key={movement._id}
                            className={cn(
                                "grid h-11 items-center gap-3 border-b border-line/50 px-4 text-[13px] hover:bg-hover",
                                COLUMNS
                            )}
                        >
                            <span className="flex flex-col leading-tight">
                                <span className="tabular text-xs">{formatDate(movement.createdAt)}</span>
                                <span className="tabular text-[11px] text-faint">{formatTime(movement.createdAt)}</span>
                            </span>
                            <button
                                onClick={() => onProduct(movement.productId)}
                                title="Ver solo este producto"
                                className="truncate text-left capitalize hover:text-accent hover:underline"
                            >
                                {product?.details.name ?? "Producto eliminado"}
                            </button>
                            <span className="flex items-center gap-1.5">
                                <MovementTypeBadge type={movement.type} />
                                {movement.ticketId && (
                                    <span title={`Ticket ${movement.ticketId}`}>
                                        <Receipt size={12} className="text-faint" />
                                    </span>
                                )}
                            </span>
                            <QuantityDelta
                                value={movement.quantity}
                                unit={product ? unitOf(product) : undefined}
                                className="text-right"
                            />
                            <span className="truncate text-xs text-muted">{userName(movement.createdBy)}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
