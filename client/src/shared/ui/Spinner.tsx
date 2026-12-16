import { Loader2 } from "lucide-react";
import { cn } from "@/shared/lib/cn";

export const Spinner = ({ size = 16, className }: { size?: number; className?: string }) => (
    <Loader2 size={size} className={cn("animate-spin text-faint", className)} />
);
