import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/shared/lib/cn";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    active?: boolean;
    tone?: "default" | "danger";
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
    ({ active, tone = "default", className, type = "button", ...props }, ref) => (
        <button
            ref={ref}
            type={type}
            className={cn(
                "inline-flex size-7 shrink-0 items-center justify-center rounded-md transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:opacity-40",
                tone === "danger"
                    ? "text-faint hover:bg-danger/15 hover:text-danger"
                    : "text-faint hover:bg-hover hover:text-normal",
                active && "bg-active text-normal",
                className
            )}
            {...props}
        />
    )
);
