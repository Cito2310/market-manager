import { CheckCircle2, Info, TriangleAlert, X, XCircle } from "lucide-react";
import { ToastTone, toastDismissed } from "./toastSlice";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { cn } from "@/shared/lib/cn";

const ICONS: Record<ToastTone, typeof Info> = {
    info: Info,
    success: CheckCircle2,
    error: XCircle,
    warning: TriangleAlert
};

const TONES: Record<ToastTone, string> = {
    info: "text-info",
    success: "text-ok",
    error: "text-danger",
    warning: "text-warn"
};

export const Toaster = () => {
    const toasts = useAppSelector((state) => state.toast.toasts);
    const dispatch = useAppDispatch();

    return (
        <div className="pointer-events-none fixed right-4 bottom-10 z-[100] flex w-80 flex-col gap-2">
            {toasts.map((item) => {
                const Icon = ICONS[item.tone];
                return (
                    <div
                        key={item.id}
                        className="animate-slide pointer-events-auto flex items-start gap-2.5 rounded-md border border-line bg-secondary px-3 py-2.5 text-[13px] shadow-float"
                    >
                        <Icon size={16} className={cn("mt-px shrink-0", TONES[item.tone])} />
                        <p className="flex-1 leading-snug">{item.message}</p>
                        <button
                            onClick={() => dispatch(toastDismissed(item.id))}
                            className="text-faint hover:text-normal"
                        >
                            <X size={14} />
                        </button>
                    </div>
                );
            })}
        </div>
    );
};
