// No verificado por humano
import { useMemo } from "react";
import { useCustomerDirectory } from "../hooks/useCustomerDirectory";
import { useCustomerCreate } from "./useCustomerCreate";
import { BALANCE_META, balanceStatus } from "../domain/standing";
import type { ComboOption } from "@/shared/ui/ComboBox/useComboBox";
import { formatMoney, titleCase } from "@/shared/lib/format";

export const useCustomerPicker = () => {
    const { rows } = useCustomerDirectory();
    const resolveCreate = useCustomerCreate();

    const options = useMemo<ComboOption[]>(
        () =>
            rows
                .filter((row) => row.customer.active)
                .sort((a, b) => a.customer.name.localeCompare(b.customer.name))
                .map(({ customer, standing }) => {
                    const name = titleCase(customer.name);
                    const status = balanceStatus(standing.balance);
                    const detail =
                        status === "clear"
                            ? BALANCE_META.clear.label
                            : `${BALANCE_META[status].label} ${formatMoney(Math.abs(standing.balance))}`;
                    return { value: customer._id, label: name, display: `${name} · ${detail}` };
                }),
        [rows]
    );

    return { options, resolveCreate };
};
