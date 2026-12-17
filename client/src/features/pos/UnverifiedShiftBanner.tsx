// No verificado por humano
import { CloudOff } from "lucide-react";

export const UnverifiedShiftBanner = () => (
    <div className="flex items-center gap-2 border-b border-caution/30 bg-caution/10 px-4 py-1.5 text-xs text-caution">
        <CloudOff size={13} />
        No se pudo verificar la caja con el servidor. Las ventas se guardan y se sincronizarán al reconectar.
    </div>
);
