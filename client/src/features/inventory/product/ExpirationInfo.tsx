// No verificado por humano
import { daysUntil, describeDays, EXPIRATION_META, statusOf } from "../domain/expirations";
import { cn } from "@/shared/lib/cn";
import { formatDate } from "@/shared/lib/format";

export const ExpirationInfo = ({ expiration }: { expiration: Date | null }) => {
    if (!expiration) {
        return (
            <p className="rounded-md border border-dashed border-line px-3 py-2 text-xs text-faint">
                Sin vencimiento. Cargalo al ingresar una compra o en el campo de abajo.
            </p>
        );
    }

    const days = daysUntil(expiration);
    return (
        <div className="flex items-center justify-between rounded-md border border-line px-3 py-2 text-xs">
            <span className="tabular">Vence {formatDate(expiration)}</span>
            <span className={cn("text-[11px]", EXPIRATION_META[statusOf(days)].text)}>{describeDays(days)}</span>
        </div>
    );
};
