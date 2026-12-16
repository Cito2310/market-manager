import { Barcode, X } from "lucide-react";
import { useBarcodeInput } from "./useBarcodeInput";
import { cn } from "@/shared/lib/cn";

type BarcodeInputProps = {
    value: string[];
    onChange: (codes: string[]) => void;
    invalid?: boolean;
};

export const BarcodeInput = ({ value, onChange, invalid }: BarcodeInputProps) => {
    const input = useBarcodeInput(value, onChange);

    return (
        <div
            className={cn(
                "flex min-h-8 flex-wrap items-center gap-1.5 rounded-md border bg-primary-alt px-2 py-1 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20",
                invalid ? "border-danger/70" : "border-line hover:border-line-focus"
            )}
        >
            <Barcode size={14} className="text-faint" />
            {value.map((code) => (
                <span
                    key={code}
                    className="tabular flex h-6 items-center gap-1 rounded bg-active pr-1 pl-2 font-mono text-xs"
                >
                    {code}
                    <button type="button" onClick={() => input.remove(code)} className="text-faint hover:text-danger">
                        <X size={12} />
                    </button>
                </span>
            ))}
            <input
                value={input.draft}
                onChange={(event) => input.setDraft(event.target.value)}
                onKeyDown={input.onKeyDown}
                onBlur={input.commit}
                inputMode="numeric"
                placeholder={value.length === 0 ? "Escaneá o escribí y presioná Enter" : ""}
                className="h-6 min-w-24 flex-1 bg-transparent font-mono text-xs outline-none placeholder:font-sans placeholder:text-faint"
            />
        </div>
    );
};
