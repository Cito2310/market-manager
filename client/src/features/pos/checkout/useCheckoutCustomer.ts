// No verificado por humano
import { useCustomerDirectory } from "@/features/accounts/hooks/useCustomerDirectory";
import { EMPTY_STANDING, describeAge, isOverdue } from "@/features/accounts/domain/standing";
import { useOpenEntry } from "@/features/accounts/entry/useOpenEntry";
import { checkoutHidden } from "./checkoutSlice";
import { useAppDispatch } from "@/shared/store/hooks";

export const useCheckoutCustomer = (customerId: string, charge: number) => {
    const { byId } = useCustomerDirectory();
    const openEntry = useOpenEntry();
    const dispatch = useAppDispatch();
    const row = byId.get(customerId);
    const standing = row?.standing ?? EMPTY_STANDING;

    return {
        selected: Boolean(row),
        balance: standing.balance,
        nextBalance: standing.balance + Math.round(Math.max(0, charge)),
        overdue: isOverdue(standing),
        debtAge: describeAge(standing.debtSince),
        collectDebt: () => {
            dispatch(checkoutHidden());
            openEntry({ customerId, type: "payment" });
        }
    };
};
