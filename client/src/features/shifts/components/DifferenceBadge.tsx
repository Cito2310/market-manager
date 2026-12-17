// No verificado por humano
import { Badge } from "@/shared/ui/Badge";
import { formatMoney } from "@/shared/lib/format";

export const differenceLabel = (difference: number) =>
    difference === 0 ? "Cuadra" : difference > 0 ? "Sobrante" : "Faltante";

export const differenceTone = (difference: number) => (difference === 0 ? "ok" : difference > 0 ? "info" : "danger");

export const DifferenceBadge = ({ difference }: { difference?: number }) =>
    difference === undefined ? (
        <span className="text-xs text-faint">—</span>
    ) : (
        <Badge tone={differenceTone(difference)} className="tabular">
            {difference === 0 ? "Cuadra" : `${difference > 0 ? "+" : "−"}${formatMoney(Math.abs(difference))}`}
        </Badge>
    );
