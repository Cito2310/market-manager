// No verificado por humano
import type { Batch } from "@shared/catalog/product.schema";
import { daysUntil, describeDays, EXPIRATION_META, statusOf } from "../domain/expirations";
import { cn } from "@/shared/lib/cn";
import { formatDate, formatNumber } from "@/shared/lib/format";

const BatchRow = ({ batch, unit }: { batch: Batch; unit: string }) => {
    const days = batch.expirationDate ? daysUntil(batch.expirationDate) : null;
    return (
        <li className="flex items-center gap-3 px-3 py-2 text-xs">
            <span className="tabular w-20 font-semibold">
                {formatNumber(batch.quantity)}
                <span className="ml-1 font-normal text-faint">{unit}</span>
            </span>
            <span className="flex flex-1 flex-col leading-tight">
                {days === null ? (
                    <span className="text-faint">Sin vencimiento</span>
                ) : (
                    <>
                        <span className="tabular">Vence {formatDate(batch.expirationDate as Date)}</span>
                        <span className={cn("text-[11px]", EXPIRATION_META[statusOf(days)].text)}>
                            {describeDays(days)}
                        </span>
                    </>
                )}
            </span>
            <span className="text-[11px] text-faint">Recibido {formatDate(batch.receivedAt)}</span>
        </li>
    );
};

export const BatchList = ({ batches, unit }: { batches: Batch[]; unit: string }) =>
    batches.length === 0 ? (
        <p className="rounded-md border border-dashed border-line px-3 py-3 text-center text-xs text-faint">
            Sin lotes cargados. Ingresá una compra para sumar stock.
        </p>
    ) : (
        <ul className="divide-y divide-line/60 rounded-md border border-line">
            {batches.map((batch) => (
                <BatchRow key={batch._id} batch={batch} unit={unit} />
            ))}
        </ul>
    );
