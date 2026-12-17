// No verificado por humano
import { CircleSlash, PackageCheck, TriangleAlert, Wallet } from "lucide-react";
import type { LevelFilter, StockRow } from "./stockRows";
import { useStockSummary } from "./useStockSummary";
import { StatTile } from "../components/StatTile";
import { formatMoney } from "@/shared/lib/format";

type StockSummaryProps = { rows: StockRow[]; level: LevelFilter; onLevel: (level: LevelFilter) => void };

export const StockSummary = ({ rows, level, onLevel }: StockSummaryProps) => {
    const summary = useStockSummary(rows);
    const toggle = (target: LevelFilter) => onLevel(level === target ? "all" : target);

    return (
        <div className="flex shrink-0 gap-3 border-b border-line px-5 py-3">
            <StatTile
                icon={PackageCheck}
                tone="ok"
                label="Con stock"
                value={`${summary.withStock}`}
                hint={`de ${summary.total} productos activos`}
            />
            <StatTile
                icon={TriangleAlert}
                tone="warn"
                label="En alerta"
                value={`${summary.attention}`}
                hint="Por debajo del umbral configurado"
                onClick={() => toggle("attention")}
                active={level === "attention"}
            />
            <StatTile
                icon={CircleSlash}
                tone="danger"
                label="Sin stock"
                value={`${summary.out}`}
                hint="Productos agotados"
                onClick={() => toggle("out")}
                active={level === "out"}
            />
            <StatTile
                icon={Wallet}
                label="Valor a precio de venta"
                value={formatMoney(summary.value)}
                hint="Stock disponible × precio"
            />
        </div>
    );
};
