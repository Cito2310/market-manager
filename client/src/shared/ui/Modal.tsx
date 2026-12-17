// No verificado por humano
import { ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/shared/lib/cn";
import { IconButton } from "./IconButton";

type ModalProps = {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    width?: string;
    align?: "center" | "top";
};

export const Modal = ({ open, onClose, title, children, footer, width = "max-w-md", align = "center" }: ModalProps) => {
    useEffect(() => {
        if (!open) return;
        const listener = (event: KeyboardEvent) => {
            const inPopover = event.target instanceof Element && event.target.closest("[data-popover]");
            if (event.key === "Escape" && !inPopover) {
                event.stopPropagation();
                onClose();
            }
        };
        window.addEventListener("keydown", listener, true);
        return () => window.removeEventListener("keydown", listener, true);
    }, [open, onClose]);

    if (!open) return null;

    return createPortal(
        <div
            className={cn(
                "fixed inset-0 z-50 flex justify-center bg-black/50 p-4 backdrop-blur-[2px]",
                align === "center" ? "items-center" : "items-start pt-[12vh]"
            )}
            onMouseDown={(event) => event.target === event.currentTarget && onClose()}
        >
            <div
                className={cn(
                    "animate-pop flex max-h-[85vh] w-full flex-col overflow-hidden rounded-lg border border-line bg-primary shadow-float",
                    width
                )}
            >
                {title && (
                    <header className="flex items-center justify-between border-b border-line px-4 py-3">
                        <h2 className="text-sm font-semibold">{title}</h2>
                        <IconButton onClick={onClose}>
                            <X size={16} />
                        </IconButton>
                    </header>
                )}
                <div className="flex-1 overflow-y-auto">{children}</div>
                {footer && (
                    <footer className="flex items-center justify-end gap-2 border-t border-line bg-secondary px-4 py-3">
                        {footer}
                    </footer>
                )}
            </div>
        </div>,
        document.body
    );
};
