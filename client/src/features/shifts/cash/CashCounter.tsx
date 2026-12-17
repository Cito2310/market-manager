// No verificado por humano
import { CashCounterState } from "./useCashCounter";
import { BillRow } from "./BillRow";
import { DENOMINATIONS } from "../domain/denominations";
import { formatMoney } from "@/shared/lib/format";

type CashCounterProps = { counter: CashCounterState; inputId: string; autoFocus?: boolean };

export const CashCounter = ({ counter, inputId, autoFocus }: CashCounterProps) => (
    <div className="flex flex-col gap-1.5 rounded-lg border border-line p-3">
        {DENOMINATIONS.map((denomination, index) => (
            <BillRow
                key={denomination}
                denomination={denomination}
                count={counter.counts[denomination] ?? 0}
                onChange={(value) => counter.setCount(denomination, value)}
                onStep={(delta) => counter.step(denomination, delta)}
                inputId={index === 0 ? inputId : undefined}
                autoFocus={index === 0 && autoFocus}
            />
        ))}
        <div className="mt-1 flex items-baseline justify-between border-t border-line pt-2 text-[13px]">
            <span className="text-muted">{counter.bills} billetes</span>
            <span className="tabular text-base font-semibold">{formatMoney(counter.total)}</span>
        </div>
    </div>
);
