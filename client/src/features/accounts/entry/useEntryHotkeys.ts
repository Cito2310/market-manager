// No verificado por humano
import { useEffect, useRef } from "react";
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import { ENTRY_ORDER } from "../domain/entryTypes";

export const useEntryHotkeys = (enabled: boolean, onChoose: (type: CustomerAccountType) => void) => {
    const handlerRef = useRef(onChoose);
    handlerRef.current = onChoose;

    useEffect(() => {
        if (!enabled) return;
        const listener = (event: KeyboardEvent) => {
            if (!event.altKey) return;
            const digit = event.code.match(/^(?:Digit|Numpad)(\d)$/)?.[1];
            const type = digit ? ENTRY_ORDER[Number(digit) - 1] : undefined;
            if (!type) return;
            event.preventDefault();
            handlerRef.current(type);
        };
        window.addEventListener("keydown", listener);
        return () => window.removeEventListener("keydown", listener);
    }, [enabled]);
};
