import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

type ViewHeaderProps = {
    icon: LucideIcon;
    title: string;
    subtitle?: ReactNode;
    actions?: ReactNode;
};

export const ViewHeader = ({ icon: Icon, title, subtitle, actions }: ViewHeaderProps) => (
    <header className="flex h-11 shrink-0 items-center gap-3 border-b border-line px-4">
        <Icon size={16} className="text-faint" />
        <div className="flex min-w-0 flex-1 items-baseline gap-2">
            <h1 className="truncate text-[13px] font-semibold">{title}</h1>
            {subtitle && <span className="truncate text-xs text-faint">{subtitle}</span>}
        </div>
        {actions && <div className="flex items-center gap-1.5">{actions}</div>}
    </header>
);
