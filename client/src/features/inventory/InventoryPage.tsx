// No verificado por humano
import { Outlet } from "react-router";
import { InventorySidebar } from "./InventorySidebar";
import { useOpenMovement } from "./movement/useOpenMovement";
import { useHotkey } from "@/shared/hooks/useHotkey";
import { useAppSelector } from "@/shared/store/hooks";

export const InventoryPage = () => {
    const openMovement = useOpenMovement();
    const modalOpen = useAppSelector((state) => state.movement.open);
    useHotkey("mod+m", () => openMovement(), { enabled: !modalOpen });

    return (
        <div className="flex h-full min-w-0 flex-1">
            <InventorySidebar />
            <Outlet />
        </div>
    );
};
