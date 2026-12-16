import { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type FieldProps = {
    label: string;
    error?: string;
    hint?: ReactNode;
    className?: string;
    children: ReactNode;
};

export const Field = ({ label, error, hint, className, children }: FieldProps) => (
    <label className={cn("flex flex-col gap-1.5", className)}>
        <span className="text-xs font-medium text-muted">{label}</span>
        {children}
        {error ? (
            <span className="text-[11px] text-danger">{error}</span>
        ) : (
            hint && <span className="text-[11px] text-faint">{hint}</span>
        )}
    </label>
);
