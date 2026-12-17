// No verificado por humano
import { useEffect, useState, useSyncExternalStore } from "react";
import { selectUser } from "@/features/auth/authSlice";
import { useAppSelector } from "@/shared/store/hooks";
import { syncTickets } from "@/features/pos/tickets/syncTickets";
import { useShiftSessions } from "@/features/shifts/hooks/useShiftSessions";

const CLOCK_INTERVAL = 15_000;

const subscribeOnline = (callback: () => void) => {
    window.addEventListener("online", callback);
    window.addEventListener("offline", callback);
    return () => {
        window.removeEventListener("online", callback);
        window.removeEventListener("offline", callback);
    };
};

export const useStatusBar = () => {
    const { queue, syncing } = useAppSelector((state) => state.ticketQueue);
    const user = useAppSelector(selectUser);
    const { myOpenShift } = useShiftSessions();
    const [now, setNow] = useState(() => new Date());
    const online = useSyncExternalStore(subscribeOnline, () => navigator.onLine);

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), CLOCK_INTERVAL);
        return () => clearInterval(id);
    }, []);

    return {
        online,
        now,
        pending: queue.filter((item) => item.status === "pending").length,
        failed: queue.filter((item) => item.status === "failed").length,
        syncing,
        user,
        syncNow: syncTickets,
        shift: myOpenShift
    };
};
