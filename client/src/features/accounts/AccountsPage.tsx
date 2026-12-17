// No verificado por humano
import { BookUser, HandCoins } from "lucide-react";
import { Outlet } from "react-router";
import { useAccountsPage } from "./useAccountsPage";
import { AccountsSummary } from "./AccountsSummary";
import { CustomerList } from "./customers/CustomerList";
import { ViewHeader } from "@/shared/ui/ViewHeader";
import { Button } from "@/shared/ui/Button";
import { Kbd } from "@/shared/ui/Kbd";

export const AccountsPage = () => {
    const page = useAccountsPage();

    return (
        <div className="flex h-full min-w-0 flex-1 flex-col">
            <ViewHeader
                icon={BookUser}
                title="Cuentas corrientes"
                subtitle={`${page.summary.activeCount} ${page.summary.activeCount === 1 ? "cliente activo" : "clientes activos"}`}
                actions={
                    <Button variant="primary" size="sm" onClick={page.registerPayment}>
                        <HandCoins size={14} /> Registrar cobro <Kbd>Ctrl M</Kbd>
                    </Button>
                }
            />
            <AccountsSummary summary={page.summary} filter={page.filter} onFilter={page.toggleFilter} />
            <div className="flex min-h-0 flex-1">
                <CustomerList
                    rows={page.visible}
                    total={page.total}
                    isLoading={page.isLoading}
                    search={page.search}
                    setSearch={page.setSearch}
                    filter={page.filter}
                    setFilter={page.setFilter}
                    sort={page.sort}
                    setSort={page.setSort}
                    creating={page.creating}
                    startCreating={page.startCreating}
                    cancelCreating={page.cancelCreating}
                    create={page.create}
                    hasFilters={page.hasFilters}
                    clearFilters={page.clearFilters}
                />
                <Outlet />
            </div>
        </div>
    );
};
