// No verificado por humano
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import { useCustomerDirectory } from "../hooks/useCustomerDirectory";
import { useDeleteCustomerMutation, useUpdateCustomerMutation } from "../api/customersApi";
import { useOpenEntry } from "../entry/useOpenEntry";
import { usePrintStatement } from "../print/usePrintStatement";
import { buildStatement, countByType, filterStatement, StatementFilter } from "../domain/statement";
import { useUserNames } from "@/features/inventory/hooks/useUserNames";
import { confirm } from "@/shared/feedback/confirm/confirm";
import { toast } from "@/shared/feedback/toast/toast";
import { onSuccess } from "@/shared/api/mutations";
import { formatMoney, titleCase } from "@/shared/lib/format";

export const useCustomerDetail = () => {
    const { customerId = "" } = useParams();
    const navigate = useNavigate();
    const directory = useCustomerDirectory();
    const openEntry = useOpenEntry();
    const print = usePrintStatement();
    const userName = useUserNames();
    const [updateCustomer] = useUpdateCustomerMutation();
    const [deleteCustomer] = useDeleteCustomerMutation();
    const [filter, setFilter] = useState<StatementFilter>("all");
    const [renaming, setRenaming] = useState(false);

    useEffect(() => {
        setFilter("all");
        setRenaming(false);
    }, [customerId]);

    const row = directory.byId.get(customerId);
    const entries = directory.byCustomer.get(customerId);
    const statement = useMemo(() => buildStatement(entries ?? []), [entries]);
    const visible = useMemo(() => filterStatement(statement, filter), [statement, filter]);
    const counts = useMemo(() => countByType(statement), [statement]);

    const rename = (name: string) => {
        setRenaming(false);
        if (!row) return;
        onSuccess(updateCustomer({ id: row.customer._id, body: { name, active: row.customer.active } }), () =>
            toast.success("Nombre actualizado")
        );
    };

    const toggleActive = async () => {
        if (!row) return;
        const { customer, standing } = row;
        const name = titleCase(customer.name);
        if (customer.active) {
            const ok = await confirm({
                title: "Desactivar cliente",
                message:
                    standing.balance > 0
                        ? `${name} todavía debe ${formatMoney(standing.balance)}. Desactivado no podrá comprar fiado ni registrar movimientos.`
                        : `${name} no podrá comprar fiado ni registrar movimientos hasta que lo reactives.`,
                confirmLabel: "Desactivar",
                danger: true
            });
            if (!ok) return;
        }
        onSuccess(
            updateCustomer({ id: customer._id, body: { name: customer.name, active: !customer.active } }),
            (updated) => toast.info(`${name} ${updated.active ? "reactivado" : "desactivado"}`)
        );
    };

    const remove = async () => {
        if (!row) return;
        const ok = await confirm({
            title: "Eliminar cliente",
            message: `Se eliminará ${titleCase(row.customer.name)} de forma permanente.`,
            confirmLabel: "Eliminar",
            danger: true
        });
        if (ok) onSuccess(deleteCustomer(row.customer._id), () => navigate("/accounts"));
    };

    return {
        isLoading: directory.isLoading,
        row,
        statement,
        visible,
        counts,
        filter,
        setFilter,
        userName,
        renaming,
        startRename: () => setRenaming(true),
        cancelRename: () => setRenaming(false),
        rename,
        toggleActive,
        remove,
        canDelete: row !== undefined && row.standing.entryCount === 0,
        openEntry: (type: CustomerAccountType) => openEntry({ customerId, type }),
        print: () => row && print(row.customer, row.standing, statement)
    };
};
