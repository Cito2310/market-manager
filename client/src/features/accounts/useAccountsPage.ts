// No verificado por humano
import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useCustomerDirectory } from "./hooks/useCustomerDirectory";
import { useAccountsSummary } from "./hooks/useAccountsSummary";
import { useOpenEntry } from "./entry/useOpenEntry";
import { useCreateCustomerMutation } from "./api/customersApi";
import { CustomerFilter, CustomerSortKey, matchesFilter, sortCustomers } from "./domain/customerRows";
import { useHotkey } from "@/shared/hooks/useHotkey";
import { useAppSelector } from "@/shared/store/hooks";
import { onSuccess } from "@/shared/api/mutations";
import { fuzzyFilter } from "@/shared/lib/search";

export const SEARCH_ID = "accounts-search";

export const useAccountsPage = () => {
    const directory = useCustomerDirectory();
    const summary = useAccountsSummary(directory.rows, directory.entries);
    const { customerId } = useParams();
    const navigate = useNavigate();
    const openEntry = useOpenEntry();
    const entryOpen = useAppSelector((state) => state.accountEntry.open);
    const [createCustomer] = useCreateCustomerMutation();

    const [filter, setFilter] = useState<CustomerFilter>("active");
    const [sort, setSort] = useState<CustomerSortKey>("balance");
    const [search, setSearch] = useState("");
    const [creating, setCreating] = useState(false);

    const visible = useMemo(() => {
        const filtered = directory.rows.filter((row) => matchesFilter(row, filter));
        const searched = search.trim() ? fuzzyFilter(filtered, search, (row) => row.customer.name, 1000) : filtered;
        return search.trim() ? searched : sortCustomers(searched, sort);
    }, [directory.rows, filter, search, sort]);

    const selected = customerId ? directory.byId.get(customerId) : undefined;

    const registerPayment = () =>
        openEntry({ customerId: selected?.customer.active ? selected.customer._id : undefined, type: "payment" });

    useHotkey("mod+m", registerPayment, { enabled: !entryOpen });
    useHotkey("alt+n", () => setCreating(true), { enabled: !entryOpen });
    useHotkey("mod+k", () => document.getElementById(SEARCH_ID)?.focus(), { enabled: !entryOpen });

    const create = (name: string) => {
        setCreating(false);
        onSuccess(createCustomer({ name }), (customer) => {
            setFilter("active");
            setSearch("");
            navigate(`/accounts/${customer._id}`);
        });
    };

    const toggleFilter = (next: CustomerFilter) => setFilter((current) => (current === next ? "active" : next));

    return {
        isLoading: directory.isLoading,
        total: directory.rows.length,
        visible,
        summary,
        filter,
        setFilter,
        toggleFilter,
        sort,
        setSort,
        search,
        setSearch,
        creating,
        startCreating: () => setCreating(true),
        cancelCreating: () => setCreating(false),
        create,
        selectedId: customerId,
        registerPayment,
        hasFilters: Boolean(search) || filter !== "active",
        clearFilters: () => {
            setSearch("");
            setFilter("active");
        }
    };
};
