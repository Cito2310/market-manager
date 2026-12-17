// No verificado por humano
import { FormEvent, useEffect, useState } from "react";
import type { Payment, PaymentAccount, PaymentMethod } from "@shared/sales/ticket.schema";
import { METHOD_ACCOUNTS, PAYMENT_METHODS } from "@shared/sales/ticket.schema";
import { paymentAdded, paymentRemoved, saleCompleted } from "../sales/salesSlice";
import { selectActiveSale } from "../sales/salesSelectors";
import { cartTotal } from "../cart/cartTotals";
import { autoPrintSet, checkoutHidden } from "./checkoutSlice";
import { settlePayments, sumPayments } from "./settlePayments";
import { ticketEnqueued } from "../tickets/ticketQueueSlice";
import { printTicket } from "../tickets/printSlice";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { createObjectId } from "@/shared/lib/objectId";
import { formatMoney, parseDecimal, roundMoney } from "@/shared/lib/format";
import { toast } from "@/shared/feedback/toast/toast";
import { useMethodHotkeys } from "./useMethodHotkeys";

export const useCheckout = () => {
    const { open, autoPrint } = useAppSelector((state) => state.checkout);
    const { number, lines, payments } = useAppSelector(selectActiveSale);
    const dispatch = useAppDispatch();
    const hide = () => dispatch(checkoutHidden());

    const [method, setMethod] = useState<PaymentMethod>("cash");
    const [account, setAccount] = useState<PaymentAccount>();
    const accounts = METHOD_ACCOUNTS[method];
    const [amount, setAmount] = useState("");

    const total = cartTotal(lines);
    const paid = sumPayments(payments);
    const remaining = Math.max(0, roundMoney(total - paid));
    const change = Math.max(0, roundMoney(paid - total));

    useEffect(() => {
        if (!open) return;
        setMethod("cash");
        setAccount(undefined);
        setAmount(String(remaining));
    }, [open, number]);

    const focusAmount = () => requestAnimationFrame(() => document.getElementById("checkout-amount")?.focus());

    const chooseMethod = (next: PaymentMethod) => {
        const options = METHOD_ACCOUNTS[next];
        const position = account ? options.indexOf(account) : -1;
        setMethod(next);
        setAccount(next === method ? options[(position + 1) % options.length] : options[0]);
        setAmount(String(remaining));
        focusAmount();
    };

    useMethodHotkeys(open, chooseMethod);

    const confirm = (finalPayments: Payment[]) => {
        if (lines.length === 0 || total <= 0) return;
        const settled = settlePayments(finalPayments, total);
        const ticket = {
            _id: createObjectId(),
            items: lines.map((line) => ({
                productId: line.productId,
                quantity: line.quantity,
                unitPrice: line.unitPrice
            })),
            payments: settled.payments,
            total,
            occurredAt: new Date()
        };
        dispatch(ticketEnqueued(ticket));
        if (autoPrint) dispatch(printTicket(ticket, settled.change));
        dispatch(saleCompleted());
        hide();
        toast.success(
            settled.change > 0 ? `Venta registrada · Vuelto ${formatMoney(settled.change)}` : "Venta registrada"
        );
        requestAnimationFrame(() => document.getElementById("pos-scan")?.focus());
    };

    const addPayment = (value: number) => {
        const applied = method === "cash" ? value : Math.min(value, remaining);
        if (!(applied > 0)) return payments;
        const payment: Payment = { method, account, amount: roundMoney(applied) };
        const next = [...payments, payment];
        dispatch(paymentAdded(payment));
        const nextRemaining = Math.max(0, roundMoney(total - sumPayments(next)));
        setAmount(nextRemaining > 0 ? String(nextRemaining) : "");
        return next;
    };

    const submit = (event?: FormEvent) => {
        event?.preventDefault();
        const value = parseDecimal(amount);
        const next = Number.isFinite(value) && value > 0 && remaining > 0 ? addPayment(value) : payments;
        if (sumPayments(next) >= total) confirm(next);
        else focusAmount();
    };

    const removePayment = (index: number) => {
        dispatch(paymentRemoved(index));
        focusAmount();
    };

    return {
        open,
        number,
        close: hide,
        lines,
        total,
        paid,
        remaining,
        change,
        payments,
        method,
        account,
        accounts,
        methodHotkey: String(PAYMENT_METHODS.indexOf(method) + 1),
        chooseMethod,
        chooseAccount: (next: PaymentAccount) => {
            setAccount(next);
            focusAmount();
        },
        amount,
        setAmount,
        submit,
        removePayment,
        autoPrint,
        setAutoPrint: (value: boolean) => dispatch(autoPrintSet(value)),
        willConfirm: total > 0 && (remaining <= 0 || parseDecimal(amount) >= remaining)
    };
};
