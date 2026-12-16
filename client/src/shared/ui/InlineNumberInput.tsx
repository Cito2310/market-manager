import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { parseDecimal } from "../lib/format";

type InlineNumberInputProps = {
    initial: number;
    onCommit: (value: number) => void;
    onCancel: () => void;
};

export const InlineNumberInput = ({ initial, onCommit, onCancel }: InlineNumberInputProps) => {
    const [value, setValue] = useState(() => String(initial).replace(".", ","));
    const ref = useRef<HTMLInputElement>(null);
    const done = useRef(false);

    useEffect(() => {
        ref.current?.focus();
        ref.current?.select();
    }, []);

    const finish = (commit: boolean) => {
        if (done.current) return;
        done.current = true;
        const parsed = parseDecimal(value);
        if (commit && Number.isFinite(parsed)) onCommit(parsed);
        else onCancel();
    };

    const onKeyDown = (event: KeyboardEvent) => {
        event.stopPropagation();
        if (event.key === "Enter") finish(true);
        if (event.key === "Escape") finish(false);
    };

    return (
        <input
            ref={ref}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            onBlur={() => finish(true)}
            inputMode="decimal"
            className="tabular h-7 w-full rounded border border-accent bg-primary px-2 text-right text-[13px] outline-none ring-2 ring-accent/20"
        />
    );
};
