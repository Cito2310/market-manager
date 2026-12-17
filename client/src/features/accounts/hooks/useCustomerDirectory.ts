// No verificado por humano
import { useMemo } from "react";
import { useGetCustomersQuery } from "../api/customersApi";
import { useAccountEntries } from "./useAccountEntries";
import { computeStanding, EMPTY_STANDING } from "../domain/standing";
import type { CustomerRow } from "../domain/customerRows";

export const useCustomerDirectory = () => {
    const customersQuery = useGetCustomersQuery(undefined, { pollingInterval: 120_000 });
    const { entries, byCustomer, isLoading } = useAccountEntries();

    const rows = useMemo<CustomerRow[]>(
        () =>
            (customersQuery.data ?? []).map((customer) => {
                const list = byCustomer.get(customer._id);
                return { customer, standing: list ? computeStanding(list) : EMPTY_STANDING };
            }),
        [customersQuery.data, byCustomer]
    );

    const byId = useMemo(() => new Map(rows.map((row) => [row.customer._id, row])), [rows]);

    return {
        rows,
        byId,
        entries,
        byCustomer,
        isLoading: customersQuery.isLoading || isLoading,
        isError: customersQuery.isError
    };
};
