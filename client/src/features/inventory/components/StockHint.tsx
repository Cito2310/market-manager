// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import { levelOf, stockOf, unitOf } from "../domain/stockLevels";
import { StockLevelDot } from "./StockLevelBadge";
import { cn } from "@/shared/lib/cn";
import { formatNumber } from "@/shared/lib/format";

export const StockHint = ({ product }: { product: ProductApi }) => {
    const stock = stockOf(product);
    const level = levelOf(stock, product);

    return (
        <span
            className={cn(
                "tabular flex w-20 shrink-0 items-center justify-end gap-1 text-[11px]",
                stock <= 0 ? "text-danger" : "text-faint"
            )}
        >
            <StockLevelDot level={level} />
            {stock <= 0 ? "Sin stock" : `${formatNumber(stock)} ${unitOf(product)}`}
        </span>
    );
};
