// No verificado por humano
import { useMemo } from "react";
import { useGetCustomerAccountsQuery } from "../api/customerAccountsApi";
import { AccountEntry, byOldest, fromApi, fromPendingTicket } from "../domain/accountEntry";
import { selectUserId } from "@/features/auth/authSlice";
import { useAppSelector } from "@/shared/store/hooks";

export const useAccountEntries = () => {
    const query = useGetCustomerAccountsQuery(undefined, { pollingInterval: 60_000 });
    const queue = useAppSelector((state) => state.ticketQueue.queue);
    const userId = useAppSelector(selectUserId);

    const pending = useMemo(
        () =>
            queue.filter((item) => item.status === "pending").flatMap((item) => fromPendingTicket(item.ticket, userId)),
        [queue, userId]
    );

    const entries = useMemo(
        () => [...(query.data ?? []).map(fromApi), ...pending].sort(byOldest),
        [query.data, pending]
    );

    const byCustomer = useMemo(() => {
        const map = new Map<string, AccountEntry[]>();
        for (const entry of entries) {
            const list = map.get(entry.customerId) ?? [];
            list.push(entry);
            map.set(entry.customerId, list);
        }
        return map;
    }, [entries]);

    return { entries, byCustomer, isLoading: query.isLoading, isError: query.isError };
};
