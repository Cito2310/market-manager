// No verificado por humano
import { CREATABLE_TYPES, CreatableType, MOVEMENT_TYPE_META } from "../domain/movementTypes";
import { cn } from "@/shared/lib/cn";

const TONE_RING: Record<CreatableType, string> = {
    purchase: "border-ok/60 bg-ok/10 text-ok",
    return: "border-accent/60 bg-accent-soft text-accent",
    shrinkage: "border-danger/60 bg-danger/10 text-danger",
    adjustment: "border-caution/60 bg-caution/10 text-caution"
};

export const MovementTypePicker = ({
    value,
    onChange
}: {
    value: CreatableType;
    onChange: (type: CreatableType) => void;
}) => (
    <div className="flex flex-col gap-2">
        <div className="grid grid-cols-4 gap-1.5">
            {CREATABLE_TYPES.map((type) => {
                const { label, icon: Icon } = MOVEMENT_TYPE_META[type];
                return (
                    <button
                        key={type}
                        type="button"
                        onClick={() => onChange(type)}
                        className={cn(
                            "flex h-14 flex-col items-center justify-center gap-1 rounded-md border text-xs font-medium transition-colors",
                            value === type
                                ? TONE_RING[type]
                                : "border-line text-muted hover:border-line-focus hover:bg-hover hover:text-normal"
                        )}
                    >
                        <Icon size={16} />
                        {label}
                    </button>
                );
            })}
        </div>
        <p className="text-[11px] text-faint">{MOVEMENT_TYPE_META[value].description}</p>
    </div>
);
