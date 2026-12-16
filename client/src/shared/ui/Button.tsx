import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/shared/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg" | "icon";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
    size?: Size;
};

const VARIANTS: Record<Variant, string> = {
    primary: "bg-accent text-on-accent hover:bg-accent-hover",
    secondary: "bg-secondary-alt text-normal border border-line hover:border-line-focus hover:bg-active",
    ghost: "text-muted hover:bg-hover hover:text-normal",
    danger: "bg-danger/15 text-danger hover:bg-danger/25"
};

const SIZES: Record<Size, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-3 text-[13px] gap-2",
    lg: "h-11 px-5 text-sm gap-2",
    icon: "size-11"
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = "secondary", size = "md", className, type = "button", ...props }, ref) => (
        <button
            ref={ref}
            type={type}
            className={cn(
                "inline-flex shrink-0 items-center justify-center rounded-md font-medium transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:pointer-events-none disabled:opacity-40",
                VARIANTS[variant],
                SIZES[size],
                className
            )}
            {...props}
        />
    )
);
