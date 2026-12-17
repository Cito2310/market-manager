// No verificado por humano
import { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export const FieldGroup = ({
    label,
    aside,
    className,
    children
}: {
    label: string;
    aside?: ReactNode;
    className?: string;
    children: ReactNode;
}) => (
    <div className={cn("flex flex-col gap-1.5", className)}>
        <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted">{label}</span>
            {aside}
        </div>
        {children}
    </div>
);
