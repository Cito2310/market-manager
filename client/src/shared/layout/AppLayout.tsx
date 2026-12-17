// No verificado por humano
import { Outlet } from "react-router";
import { Ribbon } from "./Ribbon";
import { StatusBar } from "./StatusBar";
import { Receipt } from "@/features/pos/tickets/Receipt";
import { useTicketSync } from "@/features/pos/tickets/useTicketSync";
import { MovementModal } from "@/features/inventory/movement/MovementModal";

export const AppLayout = () => {
    useTicketSync();

    return (
        <div className="flex h-full flex-col">
            <div className="flex min-h-0 flex-1">
                <Ribbon />
                <main className="flex min-w-0 flex-1">
                    <Outlet />
                </main>
            </div>
            <StatusBar />
            <Receipt />
            <MovementModal />
        </div>
    );
};
