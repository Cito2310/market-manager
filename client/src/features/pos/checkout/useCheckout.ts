// No verificado por humano
import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Payment, PaymentMethod } from "@shared/sales/ticket.schema";
import { cartCleared } from "../cart/cartSlice";
import { cartTotal } from "../cart/cartTotals";
import { autoPrintSet, checkoutHidden } from "./checkoutSlice";
import { quickCashAmounts, settlePayments, sumPayments } from "./settlePayments";
import { ticketEnqueued } from "../tickets/ticketQueueSlice";
import { printTicket } from "../tickets/printSlice";
import { useAppDispatch, useAppSelector } from "@/shared/store/hooks";
import { createObjectId } from "@/shared/lib/objectId";
import { formatMoney, parseDecimal, roundMoney } from "@/shared/lib/format";
import { toast } from "@/shared/feedback/toast/toast";
import { useMethodHotkeys } from "./useMethodHotkeys";

export const useCheckout = () => {
    const { open, autoPrint } = useAppSelector((state) => state.checkout);
    const lines = useAppSelector((state) => state.cart.lines);
    const dispatch = useAppDispatch();
    const hide = () => dispatch(checkoutHidden());

    const [payments, setPayments] = useState<Payment[]>([]);
    const [method, setMethod] = useState<PaymentMethod>("cash");
    const [amount, setAmount] = useState("");

    const total = cartTotal(lines);
    const paid = sumPayments(payments);
    const remaining = Math.max(0, roundMoney(total - paid));
    const change = Math.max(0, roundMoney(paid - total));
    const quickAmounts = useMemo(() => quickCashAmounts(remaining), [remaining]);

    useEffect(() => {
        if (!open) return;
        setPayments([]);
        setMethod("cash");
        setAmount(String(total));
    }, [open, total]);

    const focusAmount = () => requestAnimationFrame(() => document.getElementById("checkout-amount")?.focus());

    const chooseMethod = (next: PaymentMethod) => {
        setMethod(next);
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
        dispatch(cartCleared());
        hide();
        toast.success(
            settled.change > 0 ? `Venta registrada · Vuelto ${formatMoney(settled.change)}` : "Venta registrada"
        );
        requestAnimationFrame(() => document.getElementById("pos-scan")?.focus());
    };

    const addPayment = (value: number) => {
        const applied = method === "cash" ? value : Math.min(value, remaining);
        if (!(applied > 0)) return payments;
        const next = [...payments, { method, amount: roundMoney(applied) }];
        setPayments(next);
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

    const payQuick = (value: number) => {
        const next = addPayment(value);
        if (sumPayments(next) >= total) confirm(next);
    };

    const removePayment = (index: number) => {
        setPayments(payments.filter((_, position) => position !== index));
        focusAmount();
    };

    return {
        open,
        close: hide,
        lines,
        total,
        paid,
        remaining,
        change,
        payments,
        method,
        chooseMethod,
        amount,
        setAmount,
        submit,
        payQuick,
        quickAmounts,
        removePayment,
        autoPrint,
        setAutoPrint: (value: boolean) => dispatch(autoPrintSet(value)),
        willConfirm: total > 0 && (remaining <= 0 || parseDecimal(amount) >= remaining)
    };
};
