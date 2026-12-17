// No verificado por humano
export const DENOMINATIONS = [20000, 10000, 2000, 1000, 500, 200, 100] as const;

export type Denomination = (typeof DENOMINATIONS)[number];

export type BillCounts = Partial<Record<Denomination, number>>;

export const countTotal = (counts: BillCounts) =>
    DENOMINATIONS.reduce((sum, value) => sum + value * (counts[value] ?? 0), 0);

export const countBills = (counts: BillCounts) => DENOMINATIONS.reduce((sum, value) => sum + (counts[value] ?? 0), 0);
