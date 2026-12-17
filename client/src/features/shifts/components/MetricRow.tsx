// No verificado por humano
import { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type MetricRowProps = { label: ReactNode; value: ReactNode; strong?: boolean; className?: string };

export const MetricRow = ({ label, value, strong, className }: MetricRowProps) => (
    <div className={cn("flex items-baseline justify-between gap-3 text-[13px]", className)}>
        <span className={strong ? "font-medium text-normal" : "text-muted"}>{label}</span>
        <span className={cn("tabular", strong ? "text-base font-semibold" : "font-medium")}>{value}</span>
    </div>
);
