// No verificado por humano
import type { ProductApi } from "@shared/catalog/product.schema";
import { useProductStock } from "./useProductStock";
import { ExpirationInfo } from "./ExpirationInfo";
import { RecentMovements } from "./RecentMovements";
import { StockLevelBadge } from "../components/StockLevelBadge";
import { CREATABLE_TYPES, MOVEMENT_TYPE_META } from "../domain/movementTypes";
import { formatNumber } from "@/shared/lib/format";
import { Button } from "@/shared/ui/Button";

export const ProductStockPanel = ({ product }: { product: ProductApi }) => {
    const stock = useProductStock(product);

    return (
        <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 rounded-md bg-secondary px-3 py-2.5">
                <div className="flex flex-1 flex-col">
                    <span className="text-[11px] text-faint">Stock actual</span>
                    <span className="tabular text-xl leading-tight font-semibold">
                        {formatNumber(stock.stock)}
                        <span className="ml-1 text-xs font-normal text-faint">{stock.unit}</span>
                    </span>
                </div>
                <StockLevelBadge level={stock.level} />
            </div>
            <div className="grid grid-cols-4 gap-1.5">
                {CREATABLE_TYPES.map((type) => {
                    const { label, icon: Icon } = MOVEMENT_TYPE_META[type];
                    return (
                        <Button
                            key={type}
                            size="sm"
                            onClick={() => stock.register(type)}
                            title={MOVEMENT_TYPE_META[type].action}
                        >
                            <Icon size={12} /> {label}
                        </Button>
                    );
                })}
            </div>
            <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-muted">Vencimiento</span>
                <ExpirationInfo expiration={stock.expiration} />
            </div>
            <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-muted">Últimos movimientos</span>
                <RecentMovements
                    movements={stock.recent}
                    total={stock.movementCount}
                    unit={stock.unit}
                    onShowAll={stock.openHistory}
                />
            </div>
        </div>
    );
};
