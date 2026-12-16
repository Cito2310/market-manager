import { forwardRef, InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    icon?: ReactNode;
    suffix?: ReactNode;
    invalid?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(({ icon, suffix, invalid, className, ...props }, ref) => (
    <div
        className={cn(
            "flex h-8 items-center gap-2 rounded-md border bg-primary-alt px-2.5 transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20",
            invalid ? "border-danger/70" : "border-line hover:border-line-focus",
            className
        )}
    >
        {icon && <span className="flex text-faint">{icon}</span>}
        <input
            ref={ref}
            className="tabular h-full w-full min-w-0 bg-transparent text-[13px] text-normal outline-none placeholder:text-faint"
            {...props}
        />
        {suffix && <span className="flex shrink-0 text-xs text-faint">{suffix}</span>}
    </div>
));
