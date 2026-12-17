// No verificado por humano
import { FormEvent, useEffect, useState } from "react";
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import { customerAccountCreateSchema } from "@shared/accounts/customerAccount.schema";
import { entryClosed } from "./entrySlice";
import { AdjustDirection, parseAmount, signedAmount } from "./entryAmount";
import { useCreateCustomerAccountMutation } from "../api/customerAccountsApi";
import { useCustomerDirectory } from "../hooks/useCustomerDirectory";
import { EMPTY_STANDING } from "../domain/standing";
import { ENTRY_META } from "../domain/entryTypes";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { onSuccess } from "@/shared/api/mutations";
import { toast } from "@/shared/feedback/toast/toast";
import { messageFor } from "@/shared/lib/zodErrors";
import { formatMoney, titleCase } from "@/shared/lib/format";

const focusAmount = () => requestAnimationFrame(() => document.getElementById("entry-amount")?.focus());

export const useAccountEntry = () => {
    const dispatch = useAppDispatch();
    const { open, session, ...initial } = useAppSelector((state) => state.accountEntry);
    const { byId } = useCustomerDirectory();
    const [createEntry, { isLoading }] = useCreateCustomerAccountMutation();

    const [customerId, setCustomerId] = useState("");
    const [type, setType] = useState<CustomerAccountType>("payment");
    const [direction, setDirection] = useState<AdjustDirection>("down");
    const [amount, setAmount] = useState("");
    const [touched, setTouched] = useState(false);

    useEffect(() => {
        if (!open) return;
        setCustomerId(initial.customerId);
        setType(initial.type);
        setDirection("down");
        setAmount("");
        setTouched(false);
        focusAmount();
    }, [session]);

    const row = byId.get(customerId);
    const standing = row?.standing ?? EMPTY_STANDING;
    const parsed = parseAmount(amount);
    const delta = signedAmount(type, parsed.value, direction);
    const nextBalance = standing.balance + delta;
    const parsedBody = customerAccountCreateSchema.safeParse({ customerId, type, amount: delta });

    const close = () => dispatch(entryClosed());

    const chooseType = (next: CustomerAccountType) => {
        setType(next);
        focusAmount();
    };

    const fillBalance = () => {
        if (standing.balance <= 0) return;
        setType("payment");
        setAmount(String(standing.balance));
        focusAmount();
    };

    const validate = () => {
        if (!row) return "Elegí un cliente";
        if (!row.customer.active) return "El cliente está desactivado";
        if (parsed.error) return parsed.error;
        if (parsed.value === 0) return "Ingresá un monto";
        return parsedBody.success ? undefined : messageFor(parsedBody.error.issues[0]);
    };

    const error = touched || parsed.error ? validate() : undefined;

    const submit = (event?: FormEvent) => {
        event?.preventDefault();
        setTouched(true);
        if (validate() || !parsedBody.success) return focusAmount();
        const name = titleCase(row!.customer.name);
        onSuccess(createEntry(parsedBody.data), () => {
            toast.success(`${ENTRY_META[type].label} registrado · ${name} queda en ${formatMoney(nextBalance)}`);
            close();
        });
    };

    return {
        open,
        close,
        customerId,
        setCustomerId: (id: string) => {
            setCustomerId(id);
            focusAmount();
        },
        lockedCustomer: Boolean(initial.customerId),
        customer: row?.customer,
        standing,
        type,
        chooseType,
        direction,
        setDirection,
        amount,
        setAmount,
        delta,
        nextBalance,
        canFillBalance: standing.balance > 0,
        fillBalance,
        error,
        pending: isLoading,
        submit
    };
};
