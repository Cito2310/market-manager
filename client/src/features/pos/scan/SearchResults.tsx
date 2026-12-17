// No verificado por humano
import { PackagePlus, Scale } from "lucide-react";
import type { ProductApi } from "@shared/catalog/product.schema";
import { useBrands } from "@/features/catalog/brands/useBrands";
import { cn } from "@/shared/lib/cn";
import { formatMoney, formatNumber, titleCase } from "@/shared/lib/format";
import { Kbd } from "@/shared/ui/Kbd";
import { StockHint } from "@/features/inventory/components/StockHint";

type SearchResultsProps = {
    results: ProductApi[];
    activeIndex: number;
    onHover: (index: number) => void;
    onPick: (product: ProductApi) => void;
    showCreate: boolean;
    onCreate: () => void;
    term: string;
};

export const SearchResults = ({
    results,
    activeIndex,
    onHover,
    onPick,
    showCreate,
    onCreate,
    term
}: SearchResultsProps) => {
    const { byId: brandsById } = useBrands();

    if (results.length === 0 && !showCreate) return null;

    return (
        <div className="animate-pop absolute top-full right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-lg border border-line bg-secondary shadow-float">
            {results.map((product, index) => (
                <button
                    key={product._id}
                    onMouseEnter={() => onHover(index)}
                    onMouseDown={(event) => {
                        event.preventDefault();
                        onPick(product);
                    }}
                    className={cn(
                        "flex w-full items-center gap-3 px-3 py-2 text-left",
                        index === activeIndex ? "bg-accent-soft" : "hover:bg-hover"
                    )}
                >
                    <div className="flex min-w-0 flex-1 flex-col">
                        <span className="flex items-center gap-1.5 truncate text-[13px] capitalize">
                            {product.sell.weighable && <Scale size={12} className="text-info" />}
                            {product.details.name}
                        </span>
                        <span className="truncate text-[11px] text-faint">
                            {titleCase(brandsById.get(product.details.brandId)?.name ?? "")} ·{" "}
                            {formatNumber(product.details.size)} {product.details.sizeUnit}
                            {product.details.barcodes[0] && ` · ${product.details.barcodes[0]}`}
                        </span>
                    </div>
                    <StockHint product={product} />
                    <span className="tabular w-24 text-right text-[13px] font-semibold">
                        {formatMoney(product.sell.salePrice)}
                    </span>
                    {index === activeIndex && <Kbd>↵</Kbd>}
                </button>
            ))}
            {showCreate && (
                <button
                    onMouseDown={(event) => {
                        event.preventDefault();
                        onCreate();
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-[13px] text-accent hover:bg-hover"
                >
                    <PackagePlus size={15} /> Crear producto con el código {term}
                </button>
            )}
        </div>
    );
};
