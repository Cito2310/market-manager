import { forwardRef, SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/lib/cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
    invalid?: boolean;
    options: { value: string; label: string }[];
    placeholder?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ invalid, options, placeholder, className, ...props }, ref) => (
        <div className={cn("relative", className)}>
            <select
                ref={ref}
                className={cn(
                    "h-8 w-full appearance-none rounded-md border bg-primary-alt pr-8 pl-2.5 text-[13px] text-normal outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20",
                    invalid ? "border-danger/70" : "border-line hover:border-line-focus"
                )}
                {...props}
            >
                {placeholder !== undefined && <option value="">{placeholder}</option>}
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <ChevronDown
                size={14}
                className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-faint"
            />
        </div>
    )
);
