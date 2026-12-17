// No verificado por humano
import { LucideIcon } from "lucide-react";
import { cn } from "@/shared/lib/cn";

type StatTileProps = {
    icon: LucideIcon;
    label: string;
    value: string;
    hint?: string;
    tone?: "neutral" | "danger" | "warn" | "ok";
    onClick?: () => void;
    active?: boolean;
};

const TONES = {
    neutral: "text-muted",
    danger: "text-danger",
    warn: "text-warn",
    ok: "text-ok"
};

export const StatTile = ({ icon: Icon, label, value, hint, tone = "neutral", onClick, active }: StatTileProps) => (
    <button
        type="button"
        onClick={onClick}
        disabled={!onClick}
        className={cn(
            "flex min-w-0 flex-1 flex-col gap-1 rounded-lg border bg-primary-alt px-3.5 py-2.5 text-left transition-colors",
            active ? "border-accent ring-2 ring-accent/20" : "border-line",
            onClick && "hover:border-line-focus"
        )}
    >
        <span className="flex items-center gap-1.5 text-[11px] text-faint">
            <Icon size={12} className={TONES[tone]} /> {label}
        </span>
        <span className="tabular truncate text-lg leading-tight font-semibold">{value}</span>
        {hint && <span className="truncate text-[11px] text-faint">{hint}</span>}
    </button>
);
