// No verificado por humano
import { ArrowDownToLine, ArrowUpFromLine, Ban, Sigma } from "lucide-react";
import type { StockMovement } from "@shared/inventory/stockMovement.schema";
import type { ProductApi } from "@shared/catalog/product.schema";
import { useMovementSummary } from "./useMovementSummary";
import { StatTile } from "../components/StatTile";
import { unitOf } from "../domain/stockLevels";
import { formatNumber } from "@/shared/lib/format";

type MovementSummaryProps = { movements: StockMovement[]; product?: ProductApi };

export const MovementSummary = ({ movements, product }: MovementSummaryProps) => {
    const summary = useMovementSummary(movements);

    return (
        <div className="flex shrink-0 gap-3 border-b border-line px-5 py-3">
            <StatTile icon={Sigma} label="Movimientos" value={`${summary.count}`} hint="En el período filtrado" />
            <StatTile
                icon={ArrowDownToLine}
                tone="ok"
                label="Ingresos"
                value={`${summary.inbound}`}
                hint="Compras, devoluciones y ajustes +"
            />
            <StatTile
                icon={ArrowUpFromLine}
                tone="warn"
                label="Egresos"
                value={`${summary.outbound}`}
                hint="Ventas, mermas y ajustes −"
            />
            {product ? (
                <StatTile
                    icon={Sigma}
                    tone={summary.net >= 0 ? "ok" : "danger"}
                    label="Variación neta"
                    value={`${summary.net > 0 ? "+" : ""}${formatNumber(summary.net)} ${unitOf(product)}`}
                    hint="Suma de cantidades del producto"
                />
            ) : (
                <StatTile
                    icon={Ban}
                    tone="danger"
                    label="Mermas"
                    value={`${summary.shrinkage}`}
                    hint="Bajas registradas"
                />
            )}
        </div>
    );
};
