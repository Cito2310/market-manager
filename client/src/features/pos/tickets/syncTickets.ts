// No verificado por humano
import { ticketsApi } from "./ticketsApi";
import { syncingSet, ticketFailed, ticketSynced } from "./ticketQueueSlice";
import { store } from "@/shared/store/store";
import { errorMessage, isApiError, isClientError } from "@/shared/api/apiError";
import { baseApi } from "@/shared/api/baseApi";
import { toast } from "@/shared/feedback/toast/toast";

const isWaitingForShift = (error: unknown) =>
    isApiError(error) && error.status === 409 && error.message === "No open shift";

export const syncTickets = async () => {
    const { syncing, queue } = store.getState().ticketQueue;
    if (syncing) return;
    const pending = queue.filter((item) => item.status === "pending");
    if (pending.length === 0) return;

    store.dispatch(syncingSet(true));
    let synced = 0;
    for (const item of pending) {
        try {
            await store.dispatch(ticketsApi.endpoints.createTicket.initiate(item.ticket)).unwrap();
            store.dispatch(ticketSynced(item.ticket._id));
            synced++;
        } catch (error) {
            if (isWaitingForShift(error)) break;
            if (isClientError(error) && error.status !== 401) {
                store.dispatch(ticketFailed({ id: item.ticket._id, error: errorMessage(error) }));
                toast.error(`Un ticket fue rechazado: ${errorMessage(error)}`);
                continue;
            }
            break;
        }
    }
    store.dispatch(syncingSet(false));

    if (synced > 0) {
        store.dispatch(
            baseApi.util.invalidateTags(["Products", "StockMovements", "Tickets", "ShiftSessions", "CustomerAccounts"])
        );
    }
};

export const pendingTicketCount = () =>
    store.getState().ticketQueue.queue.filter((item) => item.status === "pending").length;
