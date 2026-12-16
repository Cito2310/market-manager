// No verificado por humano
import { useEffect } from "react";
import { syncTickets } from "./syncTickets";
import { selectToken } from "@/features/auth/authSlice";
import { useAppSelector } from "@/shared/store/hooks";

export const useTicketSync = () => {
    const token = useAppSelector(selectToken);
    const pendingCount = useAppSelector(
        (state) => state.ticketQueue.queue.filter((item) => item.status === "pending").length
    );

    useEffect(() => {
        if (!token) return;
        syncTickets();
        const id = setInterval(syncTickets, 10_000);
        window.addEventListener("online", syncTickets);
        return () => {
            clearInterval(id);
            window.removeEventListener("online", syncTickets);
        };
    }, [token]);

    useEffect(() => {
        if (token && pendingCount > 0) syncTickets();
    }, [token, pendingCount]);
};
