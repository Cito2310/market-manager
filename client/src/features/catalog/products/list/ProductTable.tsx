// No verificado por humano
import { ArrowDown, ArrowUp, Scale } from "lucide-react";
import type { ProductApi } from "@shared/catalog/product.schema";
import { Sort, SortKey } from "./productFilterRules";
import { useBrands } from "../../brands/useBrands";
import { useCategories } from "../../categories/useCategories";
import { cn } from "@/shared/lib/cn";
import { formatMoney, formatNumber, titleCase } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/Badge";
import { useScrollReset } from "./useScrollReset";
import { StockCell } from "./StockCell";

type ProductTableProps = {
    products: ProductApi[];
    scrollKey: number;
    sort: Sort;
    onSort: (key: SortKey) => void;
    selectedId: string | null;
    onSelect: (id: string) => void;
};

const COLUMNS = "grid-cols-[minmax(14rem,2fr)_minmax(10rem,1.2fr)_6.5rem_7rem]";

const SortHeader = ({
    label,
    sortKey,
    sort,
    onSort,
    align
}: {
    label: string;
    sortKey: SortKey;
    sort: Sort;
    onSort: (key: SortKey) => void;
    align?: "right";
}) => (
    <button
        onClick={() => onSort(sortKey)}
        className={cn(
            "flex items-center gap-1 hover:text-normal",
            align === "right" && "justify-end",
            sort.key === sortKey && "text-normal"
        )}
    >
        {label}
        {sort.key === sortKey && (sort.direction === 1 ? <ArrowUp size={11} /> : <ArrowDown size={11} />)}
    </button>
);

export const ProductTable = ({ products, scrollKey, sort, onSort, selectedId, onSelect }: ProductTableProps) => {
    const { byId: brandsById } = useBrands();
    const { pathOf } = useCategories();
    const scrollRef = useScrollReset<HTMLDivElement>(scrollKey);

    return (
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-auto">
            <div className="min-w-[640px]">
                <div
                    className={cn(
                        "sticky top-0 z-10 grid h-8 items-center gap-3 border-b border-line bg-primary px-4 text-[11px] font-medium tracking-wide text-faint uppercase",
                        COLUMNS
                    )}
                >
                    <SortHeader label="Producto" sortKey="name" sort={sort} onSort={onSort} />
                    <span>Categoría</span>
                    <SortHeader label="Stock" sortKey="stock" sort={sort} onSort={onSort} align="right" />
                    <SortHeader label="Precio" sortKey="price" sort={sort} onSort={onSort} align="right" />
                </div>
                {products.map((product) => (
                    <div
                        key={product._id}
                        onClick={() => onSelect(product._id)}
                        className={cn(
                            "grid h-11 cursor-pointer items-center gap-3 border-b border-line/50 px-4 text-[13px]",
                            COLUMNS,
                            selectedId === product._id ? "bg-accent-soft" : "hover:bg-hover",
                            !product.active && "opacity-50"
                        )}
                    >
                        <div className="flex min-w-0 flex-col leading-tight">
                            <span className="flex items-center gap-1.5 truncate capitalize">
                                {product.sell.weighable && <Scale size={12} className="shrink-0 text-info" />}
                                {product.details.name}
                                {!product.active && <Badge>Inactivo</Badge>}
                            </span>
                            <span className="truncate text-[11px] text-faint">
                                {titleCase(brandsById.get(product.details.brandId)?.name ?? "—")} ·{" "}
                                {formatNumber(product.details.size)} {product.details.sizeUnit}
                            </span>
                        </div>
                        <span className="truncate text-xs text-muted">{pathOf(product.details.categoryId)}</span>
                        <StockCell product={product} />
                        <span className="tabular text-right font-medium">{formatMoney(product.sell.salePrice)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
