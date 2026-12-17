// No verificado por humano
import { Outlet } from "react-router";
import { Ribbon } from "./Ribbon";
import { StatusBar } from "./StatusBar";
import { Receipt } from "@/features/pos/tickets/Receipt";
import { useTicketSync } from "@/features/pos/tickets/useTicketSync";
import { MovementModal } from "@/features/inventory/movement/MovementModal";
import { CloseShiftModal } from "@/features/shifts/close/CloseShiftModal";
import { ShiftReport } from "@/features/shifts/print/ShiftReport";
import { AccountEntryModal } from "@/features/accounts/entry/AccountEntryModal";
import { AccountStatement } from "@/features/accounts/print/AccountStatement";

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
            <CloseShiftModal />
            <ShiftReport />
            <AccountEntryModal />
            <AccountStatement />
        </div>
    );
};
