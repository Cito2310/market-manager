import { KeyboardEvent, useEffect, useRef, useState } from "react";

type InlineNameInputProps = {
    initial?: string;
    placeholder?: string;
    onCommit: (value: string) => void;
    onCancel: () => void;
};

export const InlineNameInput = ({ initial = "", placeholder, onCommit, onCancel }: InlineNameInputProps) => {
    const [value, setValue] = useState(initial);
    const ref = useRef<HTMLInputElement>(null);
    const done = useRef(false);

    useEffect(() => {
        ref.current?.select();
    }, []);

    const finish = (commit: boolean) => {
        if (done.current) return;
        done.current = true;
        const trimmed = value.trim();
        if (commit && trimmed.length >= 2 && trimmed !== initial) onCommit(trimmed);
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
            autoFocus
            value={value}
            placeholder={placeholder}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={onKeyDown}
            onBlur={() => finish(true)}
            onClick={(event) => event.stopPropagation()}
            className="h-6 min-w-0 flex-1 rounded border border-accent bg-primary px-1.5 text-[13px] outline-none ring-2 ring-accent/20"
        />
    );
};
