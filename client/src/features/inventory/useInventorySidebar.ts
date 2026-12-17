// No verificado por humano
import { useMemo } from "react";
import { useInventoryAlerts } from "./hooks/useInventoryAlerts";
import { useStockMovements } from "./hooks/useStockMovements";
import { useOpenMovement } from "./movement/useOpenMovement";

export const useInventorySidebar = () => {
    const alerts = useInventoryAlerts();
    const { movements } = useStockMovements();
    const openMovement = useOpenMovement();

    const todayCount = useMemo(() => {
        const today = new Date().toDateString();
        return movements.filter((movement) => new Date(movement.createdAt).toDateString() === today).length;
    }, [movements]);

    return { alerts, todayCount, openMovement };
};
