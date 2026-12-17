// No verificado por humano
import { LEVEL_META, StockLevel } from "../domain/stockLevels";
import { Badge } from "@/shared/ui/Badge";
import { cn } from "@/shared/lib/cn";

export const StockLevelBadge = ({ level }: { level: StockLevel }) => (
    <Badge tone={LEVEL_META[level].tone}>{LEVEL_META[level].label}</Badge>
);

export const StockLevelDot = ({ level, className }: { level: StockLevel; className?: string }) => (
    <span
        title={LEVEL_META[level].label}
        className={cn("inline-block size-1.5 shrink-0 rounded-full", LEVEL_META[level].dot, className)}
    />
);
