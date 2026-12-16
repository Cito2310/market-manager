import { ReactNode } from "react";

export const Kbd = ({ children }: { children: ReactNode }) => (
    <kbd className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-line bg-secondary-alt px-1 font-mono text-[10px] text-muted">
        {children}
    </kbd>
);
