// No verificado por humano
import { useEffect, useRef } from "react";
import type { PaymentMethod } from "@shared/sales/ticket.schema";
import { PAYMENT_METHODS } from "@shared/sales/ticket.schema";

export const useMethodHotkeys = (enabled: boolean, onChoose: (method: PaymentMethod) => void) => {
    const handlerRef = useRef(onChoose);
    handlerRef.current = onChoose;

    useEffect(() => {
        if (!enabled) return;
        const listener = (event: KeyboardEvent) => {
            if (!event.altKey) return;
            const digit = event.code.match(/^(?:Digit|Numpad)(\d)$/)?.[1];
            const method = digit ? PAYMENT_METHODS[Number(digit) - 1] : undefined;
            if (!method) return;
            event.preventDefault();
            handlerRef.current(method);
        };
        window.addEventListener("keydown", listener);
        return () => window.removeEventListener("keydown", listener);
    }, [enabled]);
};
