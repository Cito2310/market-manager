import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

type EmptyStateProps = {
    icon: LucideIcon;
    title: string;
    description?: string;
    action?: ReactNode;
};

export const EmptyState = ({ icon: Icon, title, description, action }: EmptyStateProps) => (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
        <div className="flex size-12 items-center justify-center rounded-xl bg-secondary-alt text-faint">
            <Icon size={22} strokeWidth={1.5} />
        </div>
        <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-normal">{title}</p>
            {description && <p className="max-w-xs text-xs text-faint">{description}</p>}
        </div>
        {action}
    </div>
);
