// No verificado por humano
import { ShieldCheck, UserX } from "lucide-react";
import type { User } from "@shared/auth/auth.schema";
import { cn } from "@/shared/lib/cn";
import { formatDate, titleCase } from "@/shared/lib/format";
import { Badge } from "@/shared/ui/Badge";
import { Button } from "@/shared/ui/Button";

type UserRowProps = { user: User; isCurrent: boolean; onDeactivate: () => void };

export const UserRow = ({ user, isCurrent, onDeactivate }: UserRowProps) => (
    <div
        className={cn(
            "flex items-center gap-3 rounded-lg border border-line bg-primary-alt px-4 py-3",
            !user.active && "opacity-50"
        )}
    >
        <span className="flex size-9 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
            {user.name[0]?.toUpperCase()}
        </span>
        <div className="flex flex-1 flex-col">
            <span className="flex items-center gap-2 text-[13px] font-medium">
                {titleCase(user.name)}
                {isCurrent && <Badge tone="accent">Vos</Badge>}
            </span>
            <span className="text-xs text-faint">
                @{user.username} · desde {formatDate(user.createdAt)}
            </span>
        </div>
        {user.role === "admin" ? (
            <Badge tone="accent">
                <ShieldCheck size={11} /> Admin
            </Badge>
        ) : (
            <Badge>Cajero</Badge>
        )}
        {!user.active && <Badge tone="danger">Inactivo</Badge>}
        {user.active && !isCurrent && (
            <Button variant="ghost" size="sm" onClick={onDeactivate} title="Desactivar usuario">
                <UserX size={14} />
            </Button>
        )}
    </div>
);
