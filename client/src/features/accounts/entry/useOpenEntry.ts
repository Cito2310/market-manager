// No verificado por humano
import { useCallback } from "react";
import type { CustomerAccountType } from "@shared/accounts/customerAccount.schema";
import { entryOpened } from "./entrySlice";
import { useAppDispatch } from "@/shared/store/hooks";

export const useOpenEntry = () => {
    const dispatch = useAppDispatch();
    return useCallback(
        (options: { customerId?: string; type?: CustomerAccountType } = {}) => dispatch(entryOpened(options)),
        [dispatch]
    );
};
