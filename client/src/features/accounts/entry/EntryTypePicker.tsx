// No verificado por humano
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import { ENTRY_META, ENTRY_ORDER } from "../domain/entryTypes";
import { cn } from "@/shared/lib/cn";

type EntryTypePickerProps = { value: CustomerAccountType; onChange: (type: CustomerAccountType) => void };

export const EntryTypePicker = ({ value, onChange }: EntryTypePickerProps) => (
    <div className="grid grid-cols-3 gap-2">
        {ENTRY_ORDER.map((type, index) => {
            const meta = ENTRY_META[type];
            const Icon = meta.icon;
            const active = type === value;
            return (
                <button
                    key={type}
                    type="button"
                    onClick={() => onChange(type)}
                    title={meta.description}
                    className={cn(
                        "relative flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-xs transition-colors",
                        active
                            ? "border-accent bg-accent-soft text-normal"
                            : "border-line text-muted hover:border-line-focus hover:bg-hover"
                    )}
                >
                    <Icon size={18} className={active ? "text-accent" : undefined} />
                    {meta.label}
                    <span className="absolute top-1 right-1.5 font-mono text-[9px] text-faint">Alt+{index + 1}</span>
                </button>
            );
        })}
    </div>
);
