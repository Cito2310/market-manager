// No verificado por humano
import { useEffect } from "react";
import { saleCycled, saleSwitched } from "./salesSlice";
import { useNewSale } from "./useNewSale";
import { focusScan } from "../focusScan";
import { useAppDispatch } from "@/shared/store/hooks";
import { useHotkey } from "@/shared/hooks/useHotkey";

const saleDigit = (event: KeyboardEvent) =>
    (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey
        ? event.code.match(/^(?:Digit|Numpad)([1-9])$/)?.[1]
        : undefined;

export const useSaleHotkeys = (enabled: boolean) => {
    const dispatch = useAppDispatch();
    const newSale = useNewSale();

    const cycle = (offset: number) => {
        dispatch(saleCycled(offset));
        focusScan();
    };

    useHotkey("f8", newSale, { enabled });
    useHotkey("mod+tab", () => cycle(1), { enabled });
    useHotkey("mod+shift+tab", () => cycle(-1), { enabled });

    useEffect(() => {
        if (!enabled) return;
        const listener = (event: KeyboardEvent) => {
            const digit = saleDigit(event);
            if (!digit) return;
            event.preventDefault();
            dispatch(saleSwitched(Number(digit)));
            focusScan();
        };
        window.addEventListener("keydown", listener);
        return () => window.removeEventListener("keydown", listener);
    }, [enabled, dispatch]);
};
