import { cn } from "@/shared/lib/cn";

type ToggleProps = {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    description?: string;
};

export const Toggle = ({ checked, onChange, label, description }: ToggleProps) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="group flex w-full items-center justify-between gap-4 rounded-md py-1 text-left outline-none"
    >
        {label && (
            <span className="flex flex-col">
                <span className="text-[13px] text-normal">{label}</span>
                {description && <span className="text-xs text-faint">{description}</span>}
            </span>
        )}
        <span
            className={cn(
                "relative h-[18px] w-8 shrink-0 rounded-full transition-colors group-focus-visible:ring-2 group-focus-visible:ring-accent/50",
                checked ? "bg-accent" : "bg-active"
            )}
        >
            <span
                className={cn(
                    "absolute top-[2px] size-[14px] rounded-full bg-white shadow transition-all",
                    checked ? "left-[16px]" : "left-[2px]"
                )}
            />
        </span>
    </button>
);
