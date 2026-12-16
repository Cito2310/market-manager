// No verificado por humano
import { KeyboardEvent, useState } from "react";

export const useBarcodeInput = (value: string[], onChange: (codes: string[]) => void) => {
    const [draft, setDraft] = useState("");

    const commit = () => {
        const codes = draft
            .split(/[\s,;]+/)
            .map((code) => code.trim())
            .filter(Boolean);
        if (codes.length === 0) return;
        onChange([...new Set([...value, ...codes])]);
        setDraft("");
    };

    const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter" || event.key === "," || event.key === "Tab") {
            if (!draft.trim()) return;
            event.preventDefault();
            commit();
        }
        if (event.key === "Backspace" && !draft && value.length > 0) onChange(value.slice(0, -1));
    };

    return {
        draft,
        setDraft,
        onKeyDown,
        commit,
        remove: (code: string) => onChange(value.filter((item) => item !== code))
    };
};
