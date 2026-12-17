// No verificado por humano
import { ArrowRight } from "lucide-react";
import type { StockLevel } from "../domain/stockLevels";
import { StockLevelBadge } from "../components/StockLevelBadge";
import { QuantityDelta } from "../components/QuantityDelta";
import { formatNumber } from "@/shared/lib/format";

type StockPreviewProps = {
    stock: number;
    delta: number;
    result: number;
    resultLevel: StockLevel;
    unit: string;
};

const Amount = ({ label, value, unit }: { label: string; value: number; unit: string }) => (
    <div className="flex flex-col">
        <span className="text-[11px] text-faint">{label}</span>
        <span className="tabular text-lg font-semibold">
            {formatNumber(value)}
            <span className="ml-1 text-xs font-normal text-faint">{unit}</span>
        </span>
    </div>
);

export const StockPreview = ({ stock, delta, result, resultLevel, unit }: StockPreviewProps) => (
    <div className="flex items-center gap-4 rounded-md bg-secondary px-4 py-3">
        <Amount label="Stock actual" value={stock} unit={unit} />
        <div className="flex flex-1 flex-col items-center gap-0.5">
            {Number.isFinite(delta) && delta !== 0 ? (
                <QuantityDelta value={delta} unit={unit} className="text-xs" />
            ) : (
                <span className="text-xs text-faint">—</span>
            )}
            <ArrowRight size={14} className="text-faint" />
        </div>
        <Amount label="Stock resultante" value={result} unit={unit} />
        <StockLevelBadge level={resultLevel} />
    </div>
);
