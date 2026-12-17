// No verificado por humano
import { useState } from "react";
import { BillCounts, countBills, countTotal, Denomination } from "../domain/denominations";

export const useCashCounter = () => {
    const [counts, setCounts] = useState<BillCounts>({});

    const setCount = (denomination: Denomination, value: string) => {
        const parsed = Math.max(0, Math.floor(Number(value) || 0));
        setCounts((current) => ({ ...current, [denomination]: parsed }));
    };

    const step = (denomination: Denomination, delta: number) =>
        setCounts((current) => ({ ...current, [denomination]: Math.max(0, (current[denomination] ?? 0) + delta) }));

    return {
        counts,
        setCount,
        step,
        total: countTotal(counts),
        bills: countBills(counts),
        reset: () => setCounts({})
    };
};

export type CashCounterState = ReturnType<typeof useCashCounter>;
