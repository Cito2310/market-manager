import { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export type BadgeTone = "neutral" | "accent" | "ok" | "warn" | "danger" | "caution" | "info";

const TONES: Record<BadgeTone, string> = {
    neutral: "bg-active text-muted",
    accent: "bg-accent-soft text-accent",
    ok: "bg-ok/15 text-ok",
    warn: "bg-warn/15 text-warn",
    danger: "bg-danger/15 text-danger",
    caution: "bg-caution/15 text-caution",
    info: "bg-info/15 text-info"
};

export const Badge = ({
    tone = "neutral",
    children,
    className
}: {
    tone?: BadgeTone;
    children: ReactNode;
    className?: string;
}) => (
    <span
        className={cn(
            "inline-flex h-5 shrink-0 items-center gap-1 rounded px-1.5 text-[11px] font-medium whitespace-nowrap",
            TONES[tone],
            className
        )}
    >
        {children}
    </span>
);
