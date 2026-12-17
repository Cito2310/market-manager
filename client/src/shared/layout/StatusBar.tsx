// No verificado por humano
import { Cloud, CloudOff, Lock, LockOpen, RefreshCw, TriangleAlert, Wifi, WifiOff } from "lucide-react";
import { useNavigate } from "react-router";
import { useStatusBar } from "./useStatusBar";
import { cn } from "../lib/cn";
import { formatTime, titleCase } from "../lib/format";

const Item = ({
    children,
    className,
    onClick,
    title
}: {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    title?: string;
}) => (
    <button
        title={title}
        onClick={onClick}
        disabled={!onClick}
        className={cn(
            "flex h-full items-center gap-1.5 rounded px-2 hover:bg-hover disabled:hover:bg-transparent",
            className
        )}
    >
        {children}
    </button>
);

export const StatusBar = () => {
    const status = useStatusBar();
    const navigate = useNavigate();

    return (
        <footer className="flex h-6 shrink-0 items-center justify-end gap-1 border-t border-line bg-secondary px-2 text-[11px] text-faint">
            {status.failed > 0 && (
                <Item className="text-danger" title="Tickets rechazados por el servidor">
                    <TriangleAlert size={12} /> {status.failed} rechazados
                </Item>
            )}
            <Item
                onClick={status.syncNow}
                title="Sincronizar tickets"
                className={status.pending > 0 ? "text-caution" : ""}
            >
                {status.syncing ? (
                    <RefreshCw size={12} className="animate-spin" />
                ) : status.pending > 0 ? (
                    <CloudOff size={12} />
                ) : (
                    <Cloud size={12} />
                )}
                {status.pending > 0 ? `${status.pending} sin sincronizar` : "Sincronizado"}
            </Item>
            <Item className={status.online ? "" : "text-danger"}>
                {status.online ? <Wifi size={12} /> : <WifiOff size={12} />}
                {status.online ? "En línea" : "Sin conexión"}
            </Item>
            <Item onClick={() => navigate("/shifts")} title="Cajas y turnos" className={status.shift ? "text-ok" : ""}>
                {status.shift ? <LockOpen size={12} /> : <Lock size={12} />}
                {status.shift ? `Caja abierta desde ${formatTime(status.shift.createdAt)}` : "Caja cerrada"}
            </Item>
            {status.user && (
                <Item>
                    {titleCase(status.user.name)} · {status.user.role === "admin" ? "Admin" : "Cajero"}
                </Item>
            )}
            <Item className="tabular">{formatTime(status.now)}</Item>
        </footer>
    );
};
