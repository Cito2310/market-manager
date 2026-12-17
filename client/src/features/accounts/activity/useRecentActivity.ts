// No verificado por humano
import { useMemo } from "react";
import { useNavigate } from "react-router";
import { useCustomerDirectory } from "../hooks/useCustomerDirectory";
import { useUserNames } from "@/features/inventory/hooks/useUserNames";
import { titleCase } from "@/shared/lib/format";

const LIMIT = 40;

export const useRecentActivity = () => {
    const { entries, byId, isLoading } = useCustomerDirectory();
    const userName = useUserNames();
    const navigate = useNavigate();

    const items = useMemo(
        () =>
            entries
                .slice(-LIMIT)
                .reverse()
                .map((entry) => ({
                    entry,
                    customerName: titleCase(byId.get(entry.customerId)?.customer.name ?? "Cliente eliminado"),
                    userName: entry.createdBy ? userName(entry.createdBy) : "—"
                })),
        [entries, byId, userName]
    );

    return { items, isLoading, open: (customerId: string) => navigate(`/accounts/${customerId}`) };
};
