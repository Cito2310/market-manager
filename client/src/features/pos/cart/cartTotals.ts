// No verificado por humano
import type { CartLine } from "./cartLines";
import { roundMoney } from "@/shared/lib/format";

export const lineTotal = (line: CartLine): number => roundMoney(line.unitPrice * line.quantity);

export const cartTotal = (lines: CartLine[]): number =>
    roundMoney(lines.reduce((sum, line) => sum + lineTotal(line), 0));

export const cartSavings = (lines: CartLine[]): number =>
    roundMoney(lines.reduce((sum, line) => sum + Math.max(0, line.listPrice - line.unitPrice) * line.quantity, 0));

export const cartUnits = (lines: CartLine[]): number =>
    lines.reduce((sum, line) => sum + (line.weighable ? 1 : line.quantity), 0);
