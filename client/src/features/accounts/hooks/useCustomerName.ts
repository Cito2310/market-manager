// No verificado por humano
import { useCallback, useMemo } from "react";
import { useGetCustomersQuery } from "../api/customersApi";
import { titleCase } from "@/shared/lib/format";

export const useCustomerName = () => {
    const { data: customers = [] } = useGetCustomersQuery();
    const names = useMemo(
        () => new Map(customers.map((customer) => [customer._id, titleCase(customer.name)])),
        [customers]
    );
    return useCallback((id?: string) => (id ? (names.get(id) ?? "Cliente") : ""), [names]);
};
