// No verificado por humano
import { cn } from "@/shared/lib/cn";

const PALETTE = [
    "bg-accent-soft text-accent",
    "bg-info/15 text-info",
    "bg-ok/15 text-ok",
    "bg-warn/15 text-warn",
    "bg-caution/15 text-caution"
];

const initialsOf = (name: string) =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase())
        .join("");

const hueOf = (name: string) => [...name].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % PALETTE.length;

export const CustomerAvatar = ({ name, size = "md" }: { name: string; size?: "md" | "lg" }) => (
    <span
        className={cn(
            "flex shrink-0 items-center justify-center rounded-full font-semibold",
            size === "lg" ? "size-11 text-base" : "size-8 text-xs",
            PALETTE[hueOf(name)]
        )}
    >
        {initialsOf(name)}
    </span>
);
