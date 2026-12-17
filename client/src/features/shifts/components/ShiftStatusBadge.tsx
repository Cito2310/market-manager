// No verificado por humano
import type { ShiftSessionStatus } from "@shared/sales/shiftSession.schema";
import { Badge } from "@/shared/ui/Badge";

export const ShiftStatusBadge = ({ status }: { status: ShiftSessionStatus }) =>
    status === "open" ? (
        <Badge tone="ok">
            <span className="size-1.5 animate-pulse rounded-full bg-ok" /> Abierta
        </Badge>
    ) : (
        <Badge>Cerrada</Badge>
    );
