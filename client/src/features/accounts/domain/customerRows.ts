// No verificado por humano
import type { Customer } from "@shared/accounts/customer.schema";
import { isOverdue, Standing } from "./standing";

export type CustomerRow = { customer: Customer; standing: Standing };

export type CustomerFilter = "active" | "debt" | "overdue" | "credit" | "inactive";

export type CustomerSortKey = "balance" | "name" | "recent";

export const CUSTOMER_FILTERS: { value: CustomerFilter; label: string }[] = [
    { value: "active", label: "Activos" },
    { value: "debt", label: "Con deuda" },
    { value: "overdue", label: "Morosos" },
    { value: "credit", label: "A favor" },
    { value: "inactive", label: "Inactivos" }
];

export const CUSTOMER_SORTS: { value: CustomerSortKey; label: string }[] = [
    { value: "balance", label: "Mayor saldo" },
    { value: "recent", label: "Último movimiento" },
    { value: "name", label: "Nombre" }
];

export const matchesFilter = ({ customer, standing }: CustomerRow, filter: CustomerFilter) => {
    if (filter === "inactive") return !customer.active;
    if (!customer.active) return false;
    if (filter === "debt") return standing.balance > 0;
    if (filter === "overdue") return isOverdue(standing);
    if (filter === "credit") return standing.balance < 0;
    return true;
};

const COMPARATORS: Record<CustomerSortKey, (a: CustomerRow, b: CustomerRow) => number> = {
    balance: (a, b) => b.standing.balance - a.standing.balance,
    recent: (a, b) => (b.standing.lastEntryAt ?? 0) - (a.standing.lastEntryAt ?? 0),
    name: (a, b) => a.customer.name.localeCompare(b.customer.name)
};

export const sortCustomers = (rows: CustomerRow[], key: CustomerSortKey) =>
    [...rows].sort((a, b) => COMPARATORS[key](a, b) || COMPARATORS.name(a, b));
