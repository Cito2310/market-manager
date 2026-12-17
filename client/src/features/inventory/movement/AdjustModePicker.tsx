// No verificado por humano
import { Equal, Minus, Plus } from "lucide-react";
import type { AdjustMode } from "./movementDraft";
import { cn } from "@/shared/lib/cn";

const MODES: { value: AdjustMode; label: string; icon: typeof Plus }[] = [
    { value: "add", label: "Sumar", icon: Plus },
    { value: "remove", label: "Restar", icon: Minus },
    { value: "set", label: "Fijar stock en", icon: Equal }
];

export const AdjustModePicker = ({ value, onChange }: { value: AdjustMode; onChange: (mode: AdjustMode) => void }) => (
    <div className="flex rounded-md border border-line bg-secondary p-0.5">
        {MODES.map(({ value: mode, label, icon: Icon }) => (
            <button
                key={mode}
                type="button"
                onClick={() => onChange(mode)}
                className={cn(
                    "flex h-7 flex-1 items-center justify-center gap-1.5 rounded text-xs transition-colors",
                    value === mode ? "bg-primary text-normal shadow-sm" : "text-muted hover:text-normal"
                )}
            >
                <Icon size={12} /> {label}
            </button>
        ))}
    </div>
);
