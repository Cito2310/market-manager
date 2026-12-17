// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import { levelOf, LEVEL_META, stockOf, unitOf } from "@/features/inventory/domain/stockLevels";
import { StockLevelDot } from "@/features/inventory/components/StockLevelBadge";
import { cn } from "@/shared/lib/cn";
import { formatNumber } from "@/shared/lib/format";

export const StockCell = ({ product }: { product: ProductApi }) => {
    const stock = stockOf(product);
    const level = levelOf(stock, product);

    return (
        <span
            title={LEVEL_META[level].label}
            className={cn("tabular flex items-center justify-end gap-1.5 text-xs", stock <= 0 && "text-danger")}
        >
            {level !== "ok" && <StockLevelDot level={level} />}
            {formatNumber(stock)}
            <span className="text-[11px] text-faint">{unitOf(product)}</span>
        </span>
    );
};
