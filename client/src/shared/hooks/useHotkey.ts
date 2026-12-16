import { useEffect, useRef } from "react";

type HotkeyOptions = {
    enabled?: boolean;
    allowInInputs?: boolean;
};

const matches = (event: KeyboardEvent, combo: string): boolean => {
    const parts = combo.toLowerCase().split("+");
    const key = parts.pop();
    const wantsMod = parts.includes("mod");
    const wantsShift = parts.includes("shift");
    const wantsAlt = parts.includes("alt");
    return (
        event.key.toLowerCase() === key &&
        (event.ctrlKey || event.metaKey) === wantsMod &&
        event.shiftKey === wantsShift &&
        event.altKey === wantsAlt
    );
};

const isTyping = (target: EventTarget | null): boolean =>
    target instanceof HTMLElement &&
    (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable);

export const useHotkey = (combo: string, handler: (event: KeyboardEvent) => void, options: HotkeyOptions = {}) => {
    const { enabled = true, allowInInputs = true } = options;
    const handlerRef = useRef(handler);
    handlerRef.current = handler;

    useEffect(() => {
        if (!enabled) return;
        const listener = (event: KeyboardEvent) => {
            if (!matches(event, combo)) return;
            if (!allowInInputs && isTyping(event.target)) return;
            event.preventDefault();
            handlerRef.current(event);
        };
        window.addEventListener("keydown", listener);
        return () => window.removeEventListener("keydown", listener);
    }, [combo, enabled, allowInInputs]);
};
