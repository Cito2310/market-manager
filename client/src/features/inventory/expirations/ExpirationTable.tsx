// No verificado por humano
import { Ban, Pencil } from "lucide-react";
import { describeDays, EXPIRATION_META, ExpiringBatch } from "../domain/expirations";
import { unitOf } from "../domain/stockLevels";
import { useScrollReset } from "@/features/catalog/products/list/useScrollReset";
import { cn } from "@/shared/lib/cn";
import { formatDate, formatNumber } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/Badge";
import { Button } from "@/shared/ui/Button";
import { IconButton } from "@/shared/ui/IconButton";

type ExpirationTableProps = {
    items: ExpiringBatch[];
    scrollKey: number;
    onDiscard: (item: ExpiringBatch) => void;
    onEdit: (productId: string) => void;
};

const COLUMNS = "grid-cols-[minmax(14rem,2fr)_7rem_8rem_minmax(9rem,1fr)_9rem]";

export const ExpirationTable = ({ items, scrollKey, onDiscard, onEdit }: ExpirationTableProps) => {
    const scrollRef = useScrollReset<HTMLDivElement>(scrollKey);

    return (
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-auto">
            <div className="min-w-[760px]">
                <div
                    className={cn(
                        "sticky top-0 z-10 grid h-8 items-center gap-3 border-b border-line bg-primary px-4 text-[11px] font-medium tracking-wide text-faint uppercase",
                        COLUMNS
                    )}
                >
                    <span>Producto</span>
                    <span className="text-right">Cantidad</span>
                    <span>Vencimiento</span>
                    <span>Estado</span>
                    <span />
                </div>
                {items.map((item) => {
                    const meta = EXPIRATION_META[item.status];
                    return (
                        <div
                            key={item.batch._id}
                            className={cn(
                                "group grid h-11 items-center gap-3 border-b border-line/50 px-4 text-[13px] hover:bg-hover",
                                COLUMNS
                            )}
                        >
                            <span className="flex min-w-0 flex-col leading-tight">
                                <span className="truncate capitalize">{item.product.details.name}</span>
                                <span className="text-[11px] text-faint">
                                    Recibido {formatDate(item.batch.receivedAt)}
                                </span>
                            </span>
                            <span className="tabular text-right font-medium">
                                {formatNumber(item.batch.quantity)}
                                <span className="ml-1 text-[11px] font-normal text-faint">{unitOf(item.product)}</span>
                            </span>
                            <span className="tabular text-xs">{formatDate(item.expiresAt)}</span>
                            <span className="flex items-center gap-2">
                                <Badge tone={meta.tone}>{meta.label}</Badge>
                                <span className={cn("truncate text-[11px]", meta.text)}>{describeDays(item.days)}</span>
                            </span>
                            <span className="flex justify-end gap-1">
                                <Button size="sm" variant="danger" onClick={() => onDiscard(item)}>
                                    <Ban size={12} /> Dar de baja
                                </Button>
                                <IconButton title="Editar producto" onClick={() => onEdit(item.product._id)}>
                                    <Pencil size={13} />
                                </IconButton>
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
