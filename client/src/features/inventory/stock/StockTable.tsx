// No verificado por humano
import { Scale } from "lucide-react";
import type { StockRow, StockSort, StockSortKey } from "./stockRows";
import { StockRowActions, StockRowHandlers } from "./StockRowActions";
import { StockLevelBadge } from "../components/StockLevelBadge";
import { SortHeader } from "../components/SortHeader";
import { daysUntil, describeDays, EXPIRATION_META, statusOf } from "../domain/expirations";
import { unitOf } from "../domain/stockLevels";
import { useBrands } from "@/features/catalog/brands/useBrands";
import { useScrollReset } from "@/features/catalog/products/list/useScrollReset";
import { cn } from "@/shared/lib/cn";
import { formatDate, formatNumber, titleCase } from "@/shared/lib/format";

type StockTableProps = {
    rows: StockRow[];
    scrollKey: number;
    sort: StockSort;
    onSort: (key: StockSortKey) => void;
    handlers: StockRowHandlers;
};

const COLUMNS = "grid-cols-[minmax(14rem,2fr)_6.5rem_minmax(9rem,1fr)_7rem_10rem]";

const ExpirationCell = ({ date }: { date: Date | null }) => {
    if (!date) return <span className="text-xs text-faint">—</span>;
    const days = daysUntil(date);
    const status = statusOf(days);
    return (
        <span className="flex flex-col leading-tight">
            <span className="tabular text-xs">{formatDate(date)}</span>
            <span className={cn("text-[11px]", EXPIRATION_META[status].text)}>{describeDays(days)}</span>
        </span>
    );
};

export const StockTable = ({ rows, scrollKey, sort, onSort, handlers }: StockTableProps) => {
    const { byId: brandsById } = useBrands();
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
                    <SortHeader label="Producto" sortKey="name" sort={sort} onSort={onSort} />
                    <SortHeader label="Nivel" sortKey="level" sort={sort} onSort={onSort} />
                    <SortHeader label="Próx. vencimiento" sortKey="expiration" sort={sort} onSort={onSort} />
                    <SortHeader label="Stock" sortKey="stock" sort={sort} onSort={onSort} align="right" />
                    <span />
                </div>
                {rows.map(({ product, stock, level, nextExpiration }) => (
                    <div
                        key={product._id}
                        className={cn(
                            "group grid h-12 items-center gap-3 border-b border-line/50 px-4 text-[13px] hover:bg-hover",
                            COLUMNS
                        )}
                    >
                        <div className="flex min-w-0 flex-col leading-tight">
                            <span className="flex items-center gap-1.5 truncate capitalize">
                                {product.sell.weighable && <Scale size={12} className="shrink-0 text-info" />}
                                {product.details.name}
                            </span>
                            <span className="truncate text-[11px] text-faint">
                                {titleCase(brandsById.get(product.details.brandId)?.name ?? "—")} ·{" "}
                                {formatNumber(product.details.size)} {product.details.sizeUnit}
                                {product.inventory.alerts.enabled &&
                                    ` · alerta ≤ ${formatNumber(product.inventory.alerts.warning)}`}
                            </span>
                        </div>
                        <StockLevelBadge level={level} />
                        <ExpirationCell date={nextExpiration} />
                        <span className={cn("tabular text-right font-semibold", stock <= 0 && "text-danger")}>
                            {formatNumber(stock)}
                            <span className="ml-1 text-[11px] font-normal text-faint">{unitOf(product)}</span>
                        </span>
                        <StockRowActions productId={product._id} handlers={handlers} />
                    </div>
                ))}
            </div>
        </div>
    );
};
