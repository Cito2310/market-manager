import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

export const EditorSection = ({
    icon: Icon,
    title,
    children,
    aside
}: {
    icon: LucideIcon;
    title: string;
    children: ReactNode;
    aside?: ReactNode;
}) => (
    <section className="flex flex-col gap-3 border-b border-line px-5 py-4">
        <header className="flex items-center gap-2">
            <Icon size={14} className="text-accent" />
            <h3 className="flex-1 text-xs font-semibold tracking-wide text-muted uppercase">{title}</h3>
            {aside}
        </header>
        {children}
    </section>
);
